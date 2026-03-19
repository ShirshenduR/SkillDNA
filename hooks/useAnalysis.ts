'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import type { SkillDNAResult, AnalyzeFormData } from '@/lib/types';

export function useAnalysis() {
  const router = useRouter();
  const {
    setCurrentResult,
    setAnalysisStatus,
    setAnalysisError,
    addToHistory,
    resumeParseResult,
    geminiApiKey,
    analysisStatus,
    analysisError,
  } = useStore();

  const runAnalysis = useCallback(
    async (formData: AnalyzeFormData) => {
      try {
        setAnalysisError(null);

        const hasResume = !!resumeParseResult;
        const hasGitHub = !!formData.githubUrl;
        const inputSources = hasResume && hasGitHub ? 'both' : hasResume ? 'resume' : 'github';

        if (hasResume) {
          setAnalysisStatus('parsing-resume');
        }

        if (hasGitHub) {
          setAnalysisStatus('fetching-github');
        }

        // Small delay for UX
        await new Promise((r) => setTimeout(r, 800));
        setAnalysisStatus('analyzing');

        const body = {
          githubUrl: formData.githubUrl || undefined,
          resumeText: resumeParseResult?.extractedText || undefined,
          resumeQuickFields: resumeParseResult?.quickFields || undefined,
          jobDescription: formData.jobDescription,
          candidateName: formData.candidateName || undefined,
          additionalContext: formData.additionalContext || undefined,
          deepMode: formData.deepMode,
          claimVerificationMode: formData.claimVerificationMode,
          inputSources,
          apiKey: geminiApiKey || undefined,
        };

        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ error: 'Analysis failed' }));
          throw new Error(errorData.error || `Analysis failed (${response.status})`);
        }

        const result: SkillDNAResult = await response.json();

        setAnalysisStatus('cross-referencing');
        await new Promise((r) => setTimeout(r, 500));

        setCurrentResult(result);
        addToHistory(result);
        setAnalysisStatus('done');

        router.push(`/results/${result.candidateId}`);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Analysis failed';
        setAnalysisError(message);
        setAnalysisStatus('error');
      }
    },
    [resumeParseResult, geminiApiKey, setCurrentResult, setAnalysisStatus, setAnalysisError, addToHistory, router]
  );

  const runDemo = useCallback(async () => {
    const { DEMO_RESULT } = await import('@/lib/demo-data');
    setAnalysisStatus('analyzing');
    await new Promise((r) => setTimeout(r, 1500));
    setCurrentResult(DEMO_RESULT);
    addToHistory(DEMO_RESULT);
    setAnalysisStatus('done');
    router.push(`/results/${DEMO_RESULT.candidateId}`);
  }, [setCurrentResult, setAnalysisStatus, addToHistory, router]);

  return {
    runAnalysis,
    runDemo,
    analysisStatus,
    analysisError,
  };
}
