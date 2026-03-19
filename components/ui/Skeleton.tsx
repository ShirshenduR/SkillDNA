'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'line' | 'circle' | 'card';
}

export function Skeleton({ className, variant = 'line' }: SkeletonProps) {
  return (
    <div
      className={cn(
        'bg-elevated shimmer rounded',
        {
          'h-4 w-full rounded': variant === 'line',
          'h-10 w-10 rounded-full': variant === 'circle',
          'h-32 w-full rounded-xl': variant === 'card',
        },
        className
      )}
    />
  );
}
