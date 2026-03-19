'use client';

import { motion } from 'framer-motion';
import { useCountUp } from '@/hooks/useCountUp';
import { getScoreColor } from '@/lib/utils';
import { Card } from '@/components/ui/Card';

interface ScoreRingProps {
  score: number;
  label: string;
  sublabel: string;
  size?: number;
}

function ScoreRing({ score, label, sublabel, size = 100 }: ScoreRingProps) {
  const animatedScore = useCountUp(score);
  const color = getScoreColor(score);
  const circumference = 2 * Math.PI * 38;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <Card variant="elevated" padding="md" className="text-center scanline-overlay">
      <div className="relative inline-flex items-center justify-center mb-3" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={38}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth={4}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={38}
            fill="none"
            stroke={color}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <span
          className="absolute font-mono font-bold text-2xl"
          style={{ color }}
        >
          {animatedScore}
        </span>
      </div>
      <p className="font-display font-semibold text-xs text-text-primary mb-0.5">{label}</p>
      <p className="text-[10px] text-text-muted font-mono">{sublabel}</p>
    </Card>
  );
}

interface ScoreCardsProps {
  velocityScore: number;
  roleFitScore: number;
  hiddenGemScore: number;
  overallScore: number;
}

export function ScoreCards({ velocityScore, roleFitScore, hiddenGemScore, overallScore }: ScoreCardsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <ScoreRing score={velocityScore} label="Learning Velocity" sublabel="Technology adoption speed" />
      <ScoreRing score={roleFitScore} label="Role Fit" sublabel="JD skill alignment" />
      <ScoreRing score={hiddenGemScore} label="Hidden Gem" sublabel="Underrated potential" />
      <ScoreRing score={overallScore} label="Overall Score" sublabel="SkillDNA composite" />
    </motion.div>
  );
}
