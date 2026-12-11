import React from 'react';
import { PageId } from '../../types/pamha';
import { Logo } from '../common/Logo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenDocs: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDocs }) => {
  const currentYear = 2026;

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#05080F] border-t border-slate-800/80 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Brand Info Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="md" showSubtitle />
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Building platform-neutral mental-health intelligence and model infrastructure for the wider ecosystem.
            </p>
            <div className="text-xs text-slate-300 font-mono space-y-1">
              <p>Developed & owned by Peptok Technologies Limited.</p>
              <p>Platform-agnostic architecture for global healthcare & wellness.</p>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleNav('platform')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Modular Architecture
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('technology')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Technology & Model R&amp;D
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('platform')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Tenant & Consent Boundaries
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('technology')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Data Governance
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Solutions & Developers */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Integration
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleNav('solutions')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Ecosystem Solutions
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('developers')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Developer Portal
                </button>
              </li>
              <li>
                <button onClick={onOpenDocs} className="hover:text-white transition-colors cursor-pointer text-left">
                  API Reference
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('developers')} className="hover:text-white transition-colors cursor-pointer text-left">
                  API Sandbox Preview
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('pricing')} className="hover:text-white transition-colors cursor-pointer text-left">
                  API Pricing &amp; Plans
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Corporate
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer text-left">
                  About PAMHA
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('resources')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Research &amp; Resources
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('investors')} className="hover:text-white transition-colors cursor-pointer text-left font-semibold text-indigo-300">
                  Invest in PAMHA
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('enterprise')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Enterprise Licensing
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Early Access &amp; Partnerships
                </button>
              </li>
              <li>
                <a 
                  href="https://peptok.tech" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  <span>Peptok Technologies</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clinical Disclaimer & Copyright Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-300">
          <p className="max-w-2xl leading-relaxed">
            <span className="font-semibold text-slate-200">Development notice:</span> PAMHA is an independent, platform-neutral mental-health technology platform under development by Peptok Technologies Limited. It is not a clinical provider, and its emerging capabilities are not presented as generally available or clinically validated.
          </p>
          <div className="shrink-0 text-slate-300 font-mono">
            © {currentYear} Peptok Technologies Limited. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};
