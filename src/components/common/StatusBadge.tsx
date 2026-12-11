import React from 'react';
import { ModuleStatus } from '../../types/pamha';
import { ReadinessStatus } from '../../data/capabilities';

interface StatusBadgeProps {
  status: ModuleStatus | 'Active' | ReadinessStatus;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  // Rendering clean, unboxed metadata adhering to anti-pill guidelines
  if (status === 'Existing technical foundation') {
    return <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-300 tracking-tight ${className}`}>{status}</span>;
  }

  if (status === 'Implemented but provisional') {
    return <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-sky-300 tracking-tight ${className}`}>{status}</span>;
  }

  if (status === 'Under active development') {
    return <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-amber-300 tracking-tight ${className}`}>{status}</span>;
  }

  if (status === 'Planned future capability') {
    return <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-400 tracking-tight ${className}`}>{status}</span>;
  }

  if (status === 'Reference Available') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-300 tracking-tight ${className}`}>
        <span>Reference Available</span>
      </span>
    );
  }

  if (status === 'Active') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-400 tracking-tight ${className}`}>
        <span>Configured</span>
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

  if (status === 'Partially Implemented') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-sky-300 tracking-tight ${className}`}>
        <span>Partially Implemented</span>
      </span>
    );
  }

  if (status === 'Architectural Boundary') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-violet-300 tracking-tight ${className}`}>
        <span>Architectural Boundary</span>
      </span>
    );
  }

  if (status === 'Not Implemented') {
    return (
      <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-400 tracking-tight ${className}`}>
        <span>Not Implemented</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-400 tracking-tight ${className}`}>
      <span>Planned</span>
    </span>
  );
};
