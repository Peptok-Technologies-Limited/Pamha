import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showSubtitle = false }) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-7 h-7',
    lg: 'w-9 h-9'
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl'
  };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Geometric Emblem: Central intelligence node surrounded by interconnected adaptive orbital vectors */}
      <div className={`relative ${iconSizes[size]} flex items-center justify-center shrink-0`}>
        <div className="absolute inset-0 bg-indigo-500/15 rounded-lg border border-indigo-400/30" />
        <svg viewBox="0 0 24 24" fill="none" className="w-4/5 h-4/5 relative z-10">
          {/* Hexagonal intelligence core */}
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#818CF8" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(99,102,241,0.12)" />
          {/* Adaptive node connections */}
          <line x1="12" y1="3" x2="12" y2="12" stroke="#6366F1" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="20" y1="16.5" x2="12" y2="12" stroke="#6366F1" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="4" y1="16.5" x2="12" y2="12" stroke="#6366F1" strokeWidth="1.2" strokeLinecap="round" />
          {/* Central neural nexus */}
          <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className={`font-display font-bold tracking-tight text-white ${textSizes[size]} leading-none`}>
          PAMHA
        </span>
        {showSubtitle && (
          <span className="text-[10px] text-slate-400 tracking-wider font-mono uppercase mt-0.5">
            Adaptive Mental Health AI
          </span>
        )}
      </div>
    </div>
  );
};
