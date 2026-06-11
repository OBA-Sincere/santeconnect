import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'amber' | 'red' | 'or' | 'line' | 'ghost';
  className?: string;
}

export function Badge({ children, variant = 'line', className = '' }: BadgeProps) {
  return (
    <span className={`pill pill-${variant} ${className}`}>
      {children}
    </span>
  );
}
