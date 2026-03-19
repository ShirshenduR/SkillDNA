'use client';

import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'cyan' | 'amber' | 'green' | 'red' | 'purple' | 'orange';
  size?: 'sm' | 'md';
}

export function Badge({ className, variant = 'default', size = 'sm', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-mono font-medium rounded-full whitespace-nowrap',
        {
          'bg-elevated border border-border-default text-text-secondary': variant === 'default',
          'bg-cyan-dim border border-cyan/30 text-cyan': variant === 'cyan',
          'bg-amber-dim border border-amber/30 text-amber': variant === 'amber',
          'bg-green-dim border border-green/30 text-green': variant === 'green',
          'bg-red-dim border border-red/30 text-red': variant === 'red',
          'bg-purple-dim border border-purple/30 text-purple': variant === 'purple',
          'bg-orange-dim border border-orange/30 text-orange': variant === 'orange',
        },
        {
          'text-[10px] px-2 py-0.5': size === 'sm',
          'text-xs px-3 py-1': size === 'md',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
