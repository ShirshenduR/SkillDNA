'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CandidateHeader } from '@/components/results/CandidateHeader';
import { HiddenGemBanner } from '@/components/results/HiddenGemBanner';
import { ScoreCards } from '@/components/results/ScoreCards';
import { ResumeIntelligencePanel } from '@/components/results/ResumeIntelligencePanel';
import { CrossReferencePanel } from '@/components/results/CrossReferencePanel';
import { SkillBreakdown } from '@/components/results/SkillBreakdown';
import { SkillGraph } from '@/components/results/SkillGraph';
import { RoleFitPanel } from '@/components/results/RoleFitPanel';
import { LearningTrajectory } from '@/components/results/LearningTrajectory';
import { AIInsightsPanel } from '@/components/results/AIInsightsPanel';
import { ExportButton } from '@/components/results/ExportButton';
import { useStore } from '@/lib/store';
import { DEMO_RESULT } from '@/lib/demo-data';

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const { currentResult, setCurrentResult, history } = useStore();

  const candidateId = params.candidateId as string;

  // Try to load result: first check current, then history, then demo
  useEffect(() => {
    if (currentResult?.candidateId === candidateId) return;

    const fromHistory = history.find((r) => r.candidateId === candidateId);
    if (fromHistory) {
      setCurrentResult(fromHistory);
      return;
    }

    // Demo fallback
    if (candidateId === DEMO_RESULT.candidateId) {
      setCurrentResult(DEMO_RESULT);
      return;
    }

    // Not found, redirect
    router.push('/analyze');
  }, [candidateId, currentResult, history, setCurrentResult, router]);

  const result = currentResult?.candidateId === candidateId ? currentResult : null;

  if (!result) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center">
          <p className="text-text-muted font-mono">Loading results...</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <CandidateHeader result={result} />
      <main className="pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Export */}
          <div className="flex justify-end">
            <ExportButton result={result} />
          </div>

          {/* Hidden Gem Banner */}
          {result.scores.isHiddenGem && (
            <HiddenGemBanner evidence={result.hiddenGemEvidence} />
          )}

          {/* Score Cards */}
          <ScoreCards
            velocityScore={result.scores.velocityScore}
            roleFitScore={result.scores.roleFitScore}
            hiddenGemScore={result.scores.hiddenGemScore}
            overallScore={result.scores.overallScore}
          />

          {/* Resume Intelligence */}
          {result.resumeData && (
            <ResumeIntelligencePanel resumeData={result.resumeData} />
          )}

          {/* Cross-Reference */}
          {result.crossReference && result.inputSources === 'both' && (
            <CrossReferencePanel
              crossReference={result.crossReference}
              grade={result.scores.resumeVsRealityGrade}
            />
          )}

          {/* Skill Breakdown */}
          <SkillBreakdown skills={result.skills} />

          {/* Skill Graph */}
          <SkillGraph skillGraph={result.skillGraph} />

          {/* Role Fit */}
          <RoleFitPanel
            matchedSkills={result.roleFit.matchedSkills}
            skillGaps={result.roleFit.skillGaps}
            timeToReady={result.roleFit.timeToReady}
            fitSummary={result.roleFit.fitSummary}
            resumeMatchedKeywords={result.roleFit.resumeMatchedKeywords}
            githubMatchedSignals={result.roleFit.githubMatchedSignals}
          />

          {/* Learning Trajectory */}
          <LearningTrajectory
            trajectory={result.learningTrajectory}
            velocityEvidence={result.velocityEvidence}
          />

          {/* AI Insights */}
          <AIInsightsPanel
            whyHire={result.insights.whyHire}
            watchOutFor={result.insights.watchOutFor}
            interviewQuestions={result.insights.interviewQuestions}
            hiringManagerSummary={result.insights.hiringManagerSummary}
            resumeVsRealityGrade={result.scores.resumeVsRealityGrade}
            resumeVsRealitySummary={result.crossReference?.resumeVsRealitySummary}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
