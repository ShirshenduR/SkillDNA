'use client';

import { cn } from '@/lib/utils';

interface ProgressProps {
  value: number;
  max?: number;
  color?: string;
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function Progress({ value, max = 100, color, className, showLabel, size = 'sm' }: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn('w-full', className)}>
      <div
        className={cn(
          'w-full rounded-full bg-elevated overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${percentage}%`,
            backgroundColor: color || 'var(--cyan)',
          }}
        />
      </div>
      {showLabel && (
        <span className="text-[10px] font-mono text-text-muted mt-1 block text-right">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}
