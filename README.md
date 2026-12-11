# PAMHA Corporate Website

PAMHA is presented as platform-neutral mental-health intelligence and model infrastructure for licensed applications and enterprise organisations.

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

The Express server serves the Vite application in development and `dist/` in production. Public enquiry forms use `RESEND_API_KEY` and `RESEND_FROM_EMAIL` server environment variables.

## Capability accuracy

Technical readiness is maintained in `src/data/capabilities.ts`. The PAMHA core repository in the sibling `pamha-core` directory is the source of truth for API contracts and implementation boundaries.

The website does not publish:

- A hosted developer account or API-key issuance service
- A live public PAMHA sandbox
- A production SDK
- Clinical validation or regulatory certification
- Guaranteed safety, latency, or model accuracy

The `PAMHA-core` repository provides reference and provider-gated APIs. Model, provider, identity, consent, production persistence, and escalation capabilities require deployment-specific configuration.
