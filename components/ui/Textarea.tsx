'use client';

import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  charCount?: number;
  maxChars?: number;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, charCount, maxChars, ...props }, ref) => {
    return (
      <div className="w-full">
        <div className="relative">
          <textarea
            ref={ref}
            className={cn(
              'w-full rounded-lg border bg-elevated text-text-primary placeholder:text-text-muted font-display text-sm',
              'transition-all duration-200 resize-none',
              'focus:outline-none focus:ring-2 focus:ring-cyan/40 focus:border-cyan/50',
              'hover:border-border-default',
              'px-4 py-3',
              error ? 'border-red/50' : 'border-border-subtle',
              className
            )}
            {...props}
          />
          {charCount !== undefined && (
            <span className="absolute bottom-2 right-3 text-[10px] font-mono text-text-muted">
              {charCount}{maxChars ? ` / ${maxChars}` : ''}
            </span>
          )}
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-red font-mono">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export { Textarea };
