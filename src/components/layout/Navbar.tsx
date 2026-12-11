import React, { useState } from 'react';
import { PageId } from '../../types/pamha';
import { Logo } from '../common/Logo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenDocs: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenDocs }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'platform', label: 'Platform' },
    { id: 'technology', label: 'Technology' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'developers', label: 'Developers' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'trust', label: 'Trust & Safety' },
    { id: 'resources', label: 'Resources' },
    { id: 'enterprise', label: 'Enterprise' },
    { id: 'investors', label: 'Investors' },
    { id: 'about', label: 'Company' },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070B14]/90 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        
        {/* Zone 1: Single brand wordmark element */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 hover:opacity-95 transition-opacity text-left cursor-pointer focus-visible:outline-none shrink-0"
          aria-label="PAMHA Homepage"
        >
          <Logo size="md" />
        </button>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav className="hidden xl:flex items-center gap-3 text-xs font-medium text-slate-300">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors whitespace-nowrap cursor-pointer hover:text-white py-1 ${
                  isActive
                    ? 'text-white font-semibold border-b-2 border-indigo-500'
                    : 'text-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary action & Docs affordance */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenDocs}
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono font-medium text-slate-300 hover:text-white border border-slate-700/60 hover:border-slate-600 rounded-md transition-colors cursor-pointer"
          >
            <span>Docs</span>
            <ArrowUpRight className="w-3 h-3 text-slate-400" />
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-md transition-colors whitespace-nowrap cursor-pointer shadow-sm shadow-indigo-600/20"
          >
            Early Access
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Polished Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0B1120] border-b border-slate-800 px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              Home
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.id ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenDocs();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2.5 rounded-md text-sm font-medium text-slate-300 hover:bg-slate-800/50 flex items-center justify-between"
              >
                <span>Documentation & APIs</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full text-center px-4 py-2.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-colors"
              >
                Join Early Access
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
