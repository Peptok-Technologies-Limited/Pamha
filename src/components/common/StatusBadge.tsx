import React from 'react';
import { ModuleStatus } from '../../types/pamha';

interface StatusBadgeProps {
  status: ModuleStatus | 'Active';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  // Rendering clean, unboxed metadata adhering to anti-pill guidelines
  if (status === 'Operational' || status === 'Active') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-400 tracking-tight ${className}`}>
        <span>Operational</span>
      </span>
    );
  }

  if (status === 'In Development') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-amber-300 tracking-tight ${className}`}>
        <span>In Development</span>
      </span>
    );
  }

  if (status === 'Reference Available') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-300 tracking-tight ${className}`}>
        <span>Reference Available</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-400 tracking-tight ${className}`}>
      <span>Planned</span>
    </span>
  );
};
