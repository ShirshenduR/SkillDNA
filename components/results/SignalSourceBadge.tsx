'use client';

import { cn, getSourceColor, getSourceLabel } from '@/lib/utils';
import type { SkillSource } from '@/lib/types';

interface SignalSourceBadgeProps {
  source: SkillSource;
  size?: 'sm' | 'md';
  className?: string;
}

export function SignalSourceBadge({ source, size = 'sm', className }: SignalSourceBadgeProps) {
  const label = getSourceLabel(source);
  const color = getSourceColor(source);

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-mono font-bold rounded',
        size === 'sm' ? 'text-[9px] px-1.5 py-0.5 min-w-[22px]' : 'text-[10px] px-2 py-0.5 min-w-[28px]',
        className
      )}
      style={{
        backgroundColor: `${color}20`,
        color: color,
        border: `1px solid ${color}40`,
      }}
      title={`Source: ${source === 'both' ? 'Resume + GitHub' : source === 'resume' ? 'Resume only' : 'GitHub only'}`}
    >
      [{label}]
    </span>
  );
}
