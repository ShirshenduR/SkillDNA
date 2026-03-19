'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-display font-semibold rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/40',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-gradient-to-r from-cyan to-[#0099cc] text-[#080810] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] active:scale-[0.98]':
              variant === 'primary',
            'bg-elevated border border-border-default text-text-primary hover:bg-hovr hover:border-cyan/30':
              variant === 'secondary',
            'bg-transparent border border-border-default text-text-secondary hover:text-text-primary hover:border-cyan/30 hover:bg-elevated':
              variant === 'ghost',
            'bg-red-dim border border-red/30 text-red hover:bg-red/20':
              variant === 'danger',
          },
          {
            'text-xs px-3 py-1.5': size === 'sm',
            'text-sm px-4 py-2': size === 'md',
            'text-base px-6 py-3': size === 'lg',
            'text-lg px-8 py-4': size === 'xl',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export { Button };
