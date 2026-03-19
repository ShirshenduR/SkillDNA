'use client';

import { useCallback } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { SkillDNAResult } from '@/lib/types';

interface ExportButtonProps {
  result: SkillDNAResult;
}

export function ExportButton({ result }: ExportButtonProps) {
  const handleExportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skilldna-${result.candidateId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [result]);

  const handleExportText = useCallback(() => {
    const sections: string[] = [
      `SKILLDNA INTELLIGENCE REPORT`,
      `Generated: ${result.analyzedAt}`,
      `Input Sources: ${result.inputSources}`,
      '',
      `CANDIDATE: ${result.candidateName}`,
      `Title: ${result.inferredTitle}`,
      `Seniority: ${result.inferredSeniority}`,
      `GitHub: ${result.githubUsername || 'N/A'}`,
      '',
      '--- SCORES ---',
      `Overall Score: ${result.scores.overallScore}/100`,
      `Learning Velocity: ${result.scores.velocityScore}/100`,
      `Role Fit: ${result.scores.roleFitScore}/100`,
      `Hidden Gem: ${result.scores.hiddenGemScore}/100`,
      result.scores.claimVerificationRate !== null ? `Claim Verification Rate: ${result.scores.claimVerificationRate}%` : '',
      result.scores.resumeVsRealityGrade ? `Resume vs Reality Grade: ${result.scores.resumeVsRealityGrade}` : '',
      '',
      '--- SKILLS ---',
      ...result.skills.map(s => `${s.name}: ${s.proficiency}/100 [${s.source}] - ${s.evidenceSnippet}`),
      '',
      '--- ROLE FIT ---',
      `Matched: ${result.roleFit.matchedSkills.join(', ')}`,
      `Gaps: ${result.roleFit.skillGaps.join(', ')}`,
      `Time to Ready: ${result.roleFit.timeToReady}`,
      `Summary: ${result.roleFit.fitSummary}`,
    ];

    if (result.crossReference) {
      sections.push(
        '',
        '--- CROSS-REFERENCE ---',
        `Verified Claims: ${result.crossReference.verifiedClaims.map(c => c.skill).join(', ')}`,
        `Unverified Claims: ${result.crossReference.unverifiedClaims.map(c => c.skill).join(', ')}`,
        `GitHub Skills Not on Resume: ${result.crossReference.githubSkillsNotOnResume.map(c => c.skill).join(', ')}`,
        `Summary: ${result.crossReference.crossReferenceSummary}`,
      );
    }

    sections.push(
      '',
      '--- AI INSIGHTS ---',
      `Why Hire:`,
      ...result.insights.whyHire.map(r => `  + ${r}`),
      `Watch Out For:`,
      ...result.insights.watchOutFor.map(r => `  ! ${r}`),
      '',
      `Hiring Manager Summary: ${result.insights.hiringManagerSummary}`,
    );

    const blob = new Blob([sections.filter(Boolean).join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skilldna-${result.candidateId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [result]);

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="sm" onClick={handleExportText}>
        <Download className="w-3.5 h-3.5" />
        Export TXT
      </Button>
      <Button variant="ghost" size="sm" onClick={handleExportJSON}>
        <Download className="w-3.5 h-3.5" />
        JSON
      </Button>
    </div>
  );
}
