import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import {
  buildInvestorEmailPayload,
  validateInvestorPayloadServer
} from './src/utils/investorEmail.ts';
import {
  buildContactEmailPayload,
  buildEnterpriseEmailPayload,
  validateContactPayloadServer,
  validateEnterprisePayloadServer
} from './src/utils/enquiryEmail.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Lightweight per-IP rate limiter for public enquiry endpoints
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

interface ResendEmailPayload {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  html: string;
  text: string;
}

async function handleEnquirySubmission<T>(
  req: Request,
  res: Response,
  options: {
    prefix: string;
    defaultFrom: string;
    validate: (body: unknown) => {
      isValid: boolean;
      errors: Record<string, string>;
      sanitized?: T;
    };
    buildEmail: (data: T, referenceId: string, fromEmail: string) => ResendEmailPayload;
  }
) {
  const clientIp = req.ip || 'unknown';
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Too many enquiries submitted recently. Please wait a few minutes before trying again.'
    });
    return;
  }

  // Silent honeypot check for automated bots
  const rawBody = req.body as Record<string, unknown> | undefined;
  if (rawBody && typeof rawBody.website === 'string' && rawBody.website.trim().length > 0) {
    res.status(200).json({
      ok: true,
      referenceId: `${options.prefix}-000000`
    });
    return;
  }

  const validation = options.validate(req.body);
  if (!validation.isValid || !validation.sanitized) {
    res.status(400).json({
      error: 'Please check all required fields and try again.',
      errors: validation.errors
    });
    return;
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    res.status(503).json({
      error: 'Email delivery service is not configured yet. Please ensure RESEND_API_KEY is set in secrets.'
    });
    return;
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || options.defaultFrom;
  const referenceId = `${options.prefix}-${crypto.randomInt(100000, 999999)}`;
  const emailPayload = options.buildEmail(validation.sanitized, referenceId, fromEmail);

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailPayload),
      signal: AbortSignal.timeout(10000)
    });

    const resendResult = (await resendResponse.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
      name?: string;
    };

    if (!resendResponse.ok) {
      console.error(
        'Resend API delivery error:',
        resendResponse.status,
        resendResult.message || resendResult.name || 'Unknown error'
      );
      res.status(502).json({
        error:
          resendResult.message ||
          'Unable to dispatch your enquiry via email right now. Please try again shortly.'
      });
      return;
    }

    res.status(200).json({
      ok: true,
      referenceId,
      emailId: resendResult.id
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error';
    console.error('Resend API request failed:', message);
    res.status(502).json({
      error: 'Failed to reach the email delivery service. Please try again in a moment.'
    });
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim())
    });
  });

  app.post('/api/investor-enquiry', async (req, res) => {
    await handleEnquirySubmission(req, res, {
      prefix: 'PAMHA-INV',
      defaultFrom: 'PAMHA Investor Relations <onboarding@resend.dev>',
      validate: validateInvestorPayloadServer,
      buildEmail: buildInvestorEmailPayload
    });
  });

  app.post('/api/contact-enquiry', async (req, res) => {
    await handleEnquirySubmission(req, res, {
      prefix: 'PAMHA-MSG',
      defaultFrom: 'PAMHA Communications <onboarding@resend.dev>',
      validate: validateContactPayloadServer,
      buildEmail: buildContactEmailPayload
    });
  });

  app.post('/api/enterprise-enquiry', async (req, res) => {
    await handleEnquirySubmission(req, res, {
      prefix: 'PAMHA-ENT',
      defaultFrom: 'PAMHA Enterprise Solutions <onboarding@resend.dev>',
      validate: validateEnterprisePayloadServer,
      buildEmail: buildEnterpriseEmailPayload
    });
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PAMHA server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
