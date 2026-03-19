'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'gradient';
  glow?: 'none' | 'cyan' | 'orange' | 'purple' | 'green';
  padding?: 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', glow = 'none', padding = 'md', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl border transition-all duration-300',
          {
            'bg-surface border-border-subtle': variant === 'default',
            'bg-elevated border-border-subtle': variant === 'elevated',
            'gradient-border': variant === 'gradient',
          },
          {
            'p-4': padding === 'sm',
            'p-6': padding === 'md',
            'p-8': padding === 'lg',
          },
          {
            'shadow-none': glow === 'none',
            'glow-cyan': glow === 'cyan',
            'glow-orange': glow === 'orange',
            'glow-purple': glow === 'purple',
            'glow-green': glow === 'green',
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
export { Card };
