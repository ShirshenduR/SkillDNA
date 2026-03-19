'use client';

import { motion } from 'framer-motion';
import { ThumbsUp, AlertTriangle, MessageSquare, FileSearch } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { InterviewQuestion, ResumeVsRealityGrade } from '@/lib/types';
import { getGradeColor } from '@/lib/utils';

interface AIInsightsPanelProps {
  whyHire: string[];
  watchOutFor: string[];
  interviewQuestions: InterviewQuestion[];
  hiringManagerSummary: string;
  resumeVsRealityGrade: ResumeVsRealityGrade | null;
  resumeVsRealitySummary?: string;
}

function getTagVariant(tag: string): 'amber' | 'cyan' | 'purple' | 'green' {
  switch (tag) {
    case 'VERIFY CLAIM': return 'amber';
    case 'HIDDEN SKILL': return 'cyan';
    case 'DEEP DIVE': return 'purple';
    case 'GROWTH SIGNAL': return 'green';
    default: return 'cyan';
  }
}

function getSourceVariant(source: string): 'orange' | 'cyan' | 'purple' {
  switch (source) {
    case 'resume': return 'orange';
    case 'github': return 'cyan';
    case 'cross-reference': return 'purple';
    default: return 'cyan';
  }
}

export function AIInsightsPanel({
  whyHire,
  watchOutFor,
  interviewQuestions,
  hiringManagerSummary,
  resumeVsRealityGrade,
  resumeVsRealitySummary,
}: AIInsightsPanelProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h2 className="font-display font-bold text-xl text-text-primary">
        <span className="text-cyan">◈</span> AI INSIGHTS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Why Hire */}
        <Card variant="elevated" padding="md" className="border-green/20">
          <div className="flex items-center gap-2 mb-4">
            <ThumbsUp className="w-4 h-4 text-green" />
            <h3 className="font-display font-semibold text-sm text-green">Why Hire</h3>
          </div>
          <div className="space-y-3">
            {whyHire.map((reason, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-green text-xs mt-0.5 shrink-0">+</span>
                <p className="text-xs text-text-secondary leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Watch Out For */}
        <Card variant="elevated" padding="md" className="border-amber/20">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber" />
            <h3 className="font-display font-semibold text-sm text-amber">Watch Out For</h3>
          </div>
          <div className="space-y-3">
            {watchOutFor.map((concern, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-amber text-xs mt-0.5 shrink-0">!</span>
                <p className="text-xs text-text-secondary leading-relaxed">{concern}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Interview Questions */}
        <Card variant="elevated" padding="md" className="border-cyan/20">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-4 h-4 text-cyan" />
            <h3 className="font-display font-semibold text-sm text-cyan">Interview Intelligence</h3>
          </div>
          <div className="space-y-4">
            {interviewQuestions.map((q, i) => (
              <div key={i} className="pb-3 border-b border-border-subtle last:border-0 last:pb-0">
                <div className="flex flex-wrap gap-1.5 mb-1.5">
                  <Badge variant={getTagVariant(q.tag)} size="sm">{q.tag}</Badge>
                  <Badge variant={getSourceVariant(q.source)} size="sm">{q.source}</Badge>
                </div>
                <p className="text-xs text-text-primary leading-relaxed">{q.question}</p>
                <p className="text-[10px] text-text-muted mt-1">{q.rationale}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Resume vs Reality Assessment */}
      {resumeVsRealityGrade && (
        <Card variant="elevated" padding="md" className="border-purple/20">
          <div className="flex items-center gap-2 mb-3">
            <FileSearch className="w-4 h-4 text-purple" />
            <h3 className="font-display font-semibold text-sm text-purple">RESUME VS. REALITY ASSESSMENT</h3>
          </div>
          <div className="flex items-center gap-6">
            <p
              className="font-mono font-bold text-5xl"
              style={{ color: getGradeColor(resumeVsRealityGrade) }}
            >
              {resumeVsRealityGrade}
            </p>
            <p className="text-sm text-text-secondary leading-relaxed flex-1">
              {resumeVsRealitySummary || hiringManagerSummary}
            </p>
          </div>
        </Card>
      )}

      {/* Hiring Manager Summary */}
      <Card variant="default" padding="md" className="border-l-4 border-l-cyan">
        <p className="text-[10px] font-mono text-text-muted uppercase mb-2">HIRING MANAGER SUMMARY</p>
        <p className="text-sm text-text-secondary leading-relaxed">{hiringManagerSummary}</p>
      </Card>
    </motion.section>
  );
}
