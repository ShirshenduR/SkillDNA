'use client';

import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, PlusCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SignalSourceBadge } from './SignalSourceBadge';
import type { CrossReference } from '@/lib/types';
import { getScoreColor, getGradeColor } from '@/lib/utils';

interface CrossReferencePanelProps {
  crossReference: CrossReference;
  grade: string | null;
}

export function CrossReferencePanel({ crossReference, grade }: CrossReferencePanelProps) {
  const verificationRate = crossReference.claimVerificationRate;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl text-purple">
            ◈ CROSS-REFERENCE ANALYSIS
          </h2>
          <p className="text-sm text-text-secondary font-display mt-1">
            Resume claims vs. GitHub reality
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="text-center px-3 py-1.5 rounded-lg border border-border-subtle bg-surface">
            <p className="text-[10px] font-mono text-text-muted">CLAIM VERIFICATION</p>
            <p className="text-lg font-mono font-bold" style={{ color: getScoreColor(verificationRate) }}>
              {verificationRate}%
            </p>
          </div>
          {grade && (
            <div className="text-center px-4 py-1.5 rounded-lg border border-border-subtle bg-surface">
              <p className="text-[10px] font-mono text-text-muted">GRADE</p>
              <p className="text-2xl font-mono font-bold" style={{ color: getGradeColor(grade) }}>
                {grade}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 3-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Verified Claims */}
        <Card variant="elevated" padding="md" className="border-green/20">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-4 h-4 text-green" />
            <h3 className="font-display font-semibold text-sm text-green">VERIFIED CLAIMS</h3>
            <Badge variant="green" size="sm">{crossReference.verifiedClaims.length}</Badge>
          </div>
          <div className="space-y-3">
            {crossReference.verifiedClaims.map((claim, i) => (
              <div key={i} className="pb-3 border-b border-border-subtle last:border-0 last:pb-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-display font-semibold text-text-primary">{claim.skill}</span>
                  <SignalSourceBadge source="both" />
                </div>
                <p className="text-[10px] text-text-muted leading-relaxed">{claim.resumeClaim}</p>
                <p className="text-[10px] text-green leading-relaxed mt-0.5">{claim.githubEvidence}</p>
              </div>
            ))}
            {crossReference.verifiedClaims.length === 0 && (
              <p className="text-xs text-text-muted italic">No verified claims yet</p>
            )}
          </div>
        </Card>

        {/* Unverified Claims */}
        <Card variant="elevated" padding="md" className="border-amber/20">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 text-amber" />
            <h3 className="font-display font-semibold text-sm text-amber">UNVERIFIED CLAIMS</h3>
            <Badge variant="amber" size="sm">{crossReference.unverifiedClaims.length}</Badge>
          </div>
          <div className="space-y-3">
            {crossReference.unverifiedClaims.map((claim, i) => (
              <div key={i} className="pb-3 border-b border-border-subtle last:border-0 last:pb-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-display font-semibold text-text-primary">{claim.skill}</span>
                  <SignalSourceBadge source="resume" />
                </div>
                <p className="text-[10px] text-text-muted leading-relaxed">{claim.resumeClaim}</p>
                <p className="text-[10px] text-amber leading-relaxed mt-0.5">{claim.note}</p>
              </div>
            ))}
            {crossReference.unverifiedClaims.length === 0 && (
              <p className="text-xs text-text-muted italic">No unverified claims</p>
            )}
          </div>
        </Card>

        {/* GitHub Skills Not on Resume */}
        <Card variant="elevated" padding="md" className="border-cyan/20">
          <div className="flex items-center gap-2 mb-4">
            <PlusCircle className="w-4 h-4 text-cyan" />
            <h3 className="font-display font-semibold text-sm text-cyan">HIDDEN ON RESUME</h3>
            <Badge variant="cyan" size="sm">{crossReference.githubSkillsNotOnResume.length}</Badge>
          </div>
          <div className="space-y-3">
            {crossReference.githubSkillsNotOnResume.map((skill, i) => (
              <div key={i} className="pb-3 border-b border-border-subtle last:border-0 last:pb-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-display font-semibold text-text-primary">{skill.skill}</span>
                  <SignalSourceBadge source="github" />
                </div>
                <p className="text-[10px] text-cyan leading-relaxed">{skill.githubEvidence}</p>
                <p className="text-[10px] text-text-muted leading-relaxed mt-0.5">{skill.note}</p>
              </div>
            ))}
            {crossReference.githubSkillsNotOnResume.length === 0 && (
              <p className="text-xs text-text-muted italic">No hidden skills found</p>
            )}
          </div>
        </Card>
      </div>

      {/* Cross-Reference Summary */}
      <Card variant="elevated" padding="md" className="border-l-4 border-l-purple">
        <p className="text-sm text-text-secondary leading-relaxed">
          {crossReference.crossReferenceSummary}
        </p>
      </Card>

      {/* Resume vs Reality */}
      <Card variant="elevated" padding="lg" className="text-center">
        <h3 className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-4">
          RESUME VS. REALITY ASSESSMENT
        </h3>
        {grade && (
          <p
            className="font-mono font-bold text-[64px] leading-none mb-4"
            style={{ color: getGradeColor(grade) }}
          >
            {grade}
          </p>
        )}
        <p className="text-sm text-text-secondary max-w-xl mx-auto leading-relaxed">
          {crossReference.resumeVsRealitySummary}
        </p>
        <p className="text-[10px] text-text-muted font-mono mt-3">
          Grade based on {crossReference.verifiedClaims.length} verified, {crossReference.unverifiedClaims.length} unverified claims
        </p>
      </Card>
    </motion.section>
  );
}
