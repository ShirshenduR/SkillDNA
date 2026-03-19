'use client';

import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              'w-full rounded-lg border bg-elevated text-text-primary placeholder:text-text-muted font-display text-sm',
              'transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-cyan/40 focus:border-cyan/50',
              'hover:border-border-default',
              icon ? 'pl-10 pr-4 py-3' : 'px-4 py-3',
              error ? 'border-red/50' : 'border-border-subtle',
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-red font-mono">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export { Input };
