'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { SignalSourceBadge } from './SignalSourceBadge';
import { Tooltip } from '@/components/ui/Tooltip';
import type { Skill } from '@/lib/types';
import { getCategoryColor } from '@/lib/utils';

interface SkillBreakdownProps {
  skills: Skill[];
}

export function SkillBreakdown({ skills }: SkillBreakdownProps) {
  const sorted = [...skills].sort((a, b) => b.proficiency - a.proficiency);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h2 className="font-display font-bold text-xl text-text-primary">
        <span className="text-cyan">◈</span> SKILL BREAKDOWN
      </h2>

      <Card variant="elevated" padding="md">
        <div className="space-y-3">
          {sorted.map((skill, i) => {
            const color = getCategoryColor(skill.category);
            const isBoth = skill.source === 'both';

            return (
              <Tooltip
                key={skill.name}
                content={
                  <div className="max-w-xs">
                    <p className="font-semibold">{skill.name}</p>
                    <p className="text-text-muted mt-1">
                      {skill.source === 'both'
                        ? 'Detected in resume AND verified in GitHub'
                        : skill.source === 'resume'
                          ? 'Resume only — not verified on GitHub'
                          : 'GitHub only — not on resume'}
                    </p>
                    <p className="text-text-muted mt-1">{skill.evidenceSnippet}</p>
                  </div>
                }
              >
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 group cursor-default"
                >
                  <div className="w-28 sm:w-36 flex items-center gap-2 shrink-0">
                    <span className={`text-xs font-display ${isBoth ? 'font-bold' : 'font-medium'} text-text-primary truncate`}>
                      {skill.name}
                    </span>
                    <SignalSourceBadge source={skill.source} />
                  </div>

                  <div className="flex-1 h-2 rounded-full bg-elevated overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 0.8, delay: i * 0.05, ease: 'easeOut' }}
                    />
                  </div>

                  <span className="text-xs font-mono text-text-secondary w-8 text-right shrink-0">
                    {skill.proficiency}
                  </span>
                </motion.div>
              </Tooltip>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-border-subtle">
          {[
            { label: 'Language', color: 'var(--skill-language)' },
            { label: 'Framework', color: 'var(--skill-framework)' },
            { label: 'Tool', color: 'var(--skill-tool)' },
            { label: 'Concept', color: 'var(--skill-concept)' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
              <span className="text-[10px] font-mono text-text-muted">{item.label}</span>
            </div>
          ))}
          <div className="h-3 w-px bg-border-subtle mx-1" />
          <div className="flex items-center gap-1.5">
            <SignalSourceBadge source="resume" />
            <span className="text-[10px] font-mono text-text-muted">Resume</span>
          </div>
          <div className="flex items-center gap-1.5">
            <SignalSourceBadge source="github" />
            <span className="text-[10px] font-mono text-text-muted">GitHub</span>
          </div>
          <div className="flex items-center gap-1.5">
            <SignalSourceBadge source="both" />
            <span className="text-[10px] font-mono text-text-muted">Verified by Both</span>
          </div>
        </div>
      </Card>
    </motion.section>
  );
}
