'use client';

import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface LearningTrajectoryProps {
  trajectory: string[];
  velocityEvidence: string;
}

export function LearningTrajectory({ trajectory, velocityEvidence }: LearningTrajectoryProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h2 className="font-display font-bold text-xl text-text-primary">
        <span className="text-cyan">◈</span> LEARNING TRAJECTORY
      </h2>

      <Card variant="elevated" padding="md">
        <div className="space-y-4">
          {trajectory.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="flex items-start gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-cyan-dim flex items-center justify-center shrink-0 mt-0.5">
                <TrendingUp className="w-3 h-3 text-cyan" />
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{item}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border-subtle">
          <p className="text-[10px] font-mono text-text-muted uppercase mb-2">VELOCITY EVIDENCE</p>
          <p className="text-xs text-text-secondary leading-relaxed">{velocityEvidence}</p>
        </div>
      </Card>
    </motion.section>
  );
}
