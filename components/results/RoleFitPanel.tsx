'use client';

import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface RoleFitPanelProps {
  matchedSkills: string[];
  skillGaps: string[];
  timeToReady: string;
  fitSummary: string;
  resumeMatchedKeywords: string[];
  githubMatchedSignals: string[];
}

export function RoleFitPanel({
  matchedSkills,
  skillGaps,
  timeToReady,
  fitSummary,
  resumeMatchedKeywords,
  githubMatchedSignals,
}: RoleFitPanelProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h2 className="font-display font-bold text-xl text-text-primary">
        <span className="text-cyan">◈</span> ROLE FIT ANALYSIS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Matched Skills */}
        <Card variant="elevated" padding="md">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle className="w-4 h-4 text-green" />
            <h3 className="font-display font-semibold text-sm text-green">Matched Skills</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {matchedSkills.map((skill) => (
              <Badge key={skill} variant="green" size="sm">{skill}</Badge>
            ))}
          </div>
        </Card>

        {/* Skill Gaps */}
        <Card variant="elevated" padding="md">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-4 h-4 text-amber" />
            <h3 className="font-display font-semibold text-sm text-amber">Skill Gaps</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skillGaps.map((skill) => (
              <Badge key={skill} variant="amber" size="sm">{skill}</Badge>
            ))}
          </div>
        </Card>

        {/* Time to Ready */}
        <Card variant="elevated" padding="md">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-cyan" />
            <h3 className="font-display font-semibold text-sm text-cyan">Time to Ready</h3>
          </div>
          <p className="font-mono font-bold text-xl text-text-primary">{timeToReady}</p>
          <p className="text-xs text-text-secondary mt-2 leading-relaxed">{fitSummary}</p>
        </Card>
      </div>

      {/* Signal sources that matched */}
      {(resumeMatchedKeywords.length > 0 || githubMatchedSignals.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resumeMatchedKeywords.length > 0 && (
            <Card variant="default" padding="sm">
              <p className="text-[10px] font-mono text-orange uppercase mb-2">Resume Matched Keywords</p>
              <div className="flex flex-wrap gap-1.5">
                {resumeMatchedKeywords.map((kw) => (
                  <Badge key={kw} variant="orange" size="sm">{kw}</Badge>
                ))}
              </div>
            </Card>
          )}
          {githubMatchedSignals.length > 0 && (
            <Card variant="default" padding="sm">
              <p className="text-[10px] font-mono text-cyan uppercase mb-2">GitHub Matched Signals</p>
              <div className="flex flex-wrap gap-1.5">
                {githubMatchedSignals.map((sig) => (
                  <Badge key={sig} variant="cyan" size="sm">{sig}</Badge>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </motion.section>
  );
}
