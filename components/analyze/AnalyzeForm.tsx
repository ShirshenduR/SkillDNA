'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { FileText, Github, Dna, Zap, Search, Sparkles, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { Badge } from '@/components/ui/Badge';
import { ResumeUploader } from './ResumeUploader';
import { ResumePreview } from './ResumePreview';
import { GitHubInput } from './GitHubInput';
import { ApiKeyModal } from './ApiKeyModal';
import { LoadingPipeline } from './LoadingPipeline';
import { useAnalysis } from '@/hooks/useAnalysis';
import { useStore } from '@/lib/store';
import type { AnalyzeFormData } from '@/lib/types';

const formSchema = z.object({
  githubUrl: z.string().optional(),
  jobDescription: z.string().min(20, 'Job description must be at least 20 characters'),
  candidateName: z.string().optional(),
  additionalContext: z.string().optional(),
  deepMode: z.boolean(),
  claimVerificationMode: z.boolean(),
  hiddenGemDetection: z.boolean(),
});

export function AnalyzeForm() {
  const { runAnalysis, runDemo, analysisStatus, analysisError } = useAnalysis();
  const { resumeParseResult, activeInputTab, setActiveInputTab } = useStore();
  const [githubUrl, setGithubUrl] = useState('');
  const [deepMode, setDeepMode] = useState(false);
  const [claimVerification, setClaimVerification] = useState(true);
  const [hiddenGem, setHiddenGem] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<AnalyzeFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      githubUrl: '',
      jobDescription: '',
      candidateName: '',
      additionalContext: '',
      deepMode: false,
      claimVerificationMode: true,
      hiddenGemDetection: true,
    },
  });

  const jobDescription = watch('jobDescription');

  const handleGitHubDetected = useCallback((url: string) => {
    setGithubUrl(url);
    if (activeInputTab === 'resume') {
      setActiveInputTab('both');
    }
  }, [activeInputTab, setActiveInputTab]);

  const onSubmit = (data: AnalyzeFormData) => {
    runAnalysis({
      ...data,
      githubUrl,
      deepMode,
      claimVerificationMode: claimVerification,
      hiddenGemDetection: hiddenGem,
    });
  };

  const isLoading = analysisStatus !== 'idle' && analysisStatus !== 'done' && analysisStatus !== 'error';
  const hasResume = !!resumeParseResult;
  const hasGitHub = !!githubUrl;
  const canSubmit = (hasResume || hasGitHub) && jobDescription?.length >= 20;

  if (isLoading) {
    return <LoadingPipeline hasResume={hasResume} hasGitHub={hasGitHub} />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Tab System */}
      <TabsPrimitive.Root
        value={activeInputTab}
        onValueChange={(v) => setActiveInputTab(v as 'resume' | 'github' | 'both')}
      >
        <TabsPrimitive.List className="flex gap-1 bg-elevated rounded-xl p-1 border border-border-subtle mb-6">
          <TabsPrimitive.Trigger
            value="resume"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-display transition-all data-[state=active]:bg-surface data-[state=active]:text-orange data-[state=active]:shadow-md text-text-muted hover:text-text-secondary"
          >
            <FileText className="w-4 h-4" />
            Resume
          </TabsPrimitive.Trigger>
          <TabsPrimitive.Trigger
            value="github"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-display transition-all data-[state=active]:bg-surface data-[state=active]:text-cyan data-[state=active]:shadow-md text-text-muted hover:text-text-secondary"
          >
            <Github className="w-4 h-4" />
            GitHub
          </TabsPrimitive.Trigger>
          <TabsPrimitive.Trigger
            value="both"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-display transition-all data-[state=active]:bg-surface data-[state=active]:text-purple data-[state=active]:shadow-md text-text-muted hover:text-text-secondary relative"
          >
            <Dna className="w-4 h-4" />
            Both
            <Badge variant="purple" size="sm" className="absolute -top-1 -right-1 text-[8px]">
              REC
            </Badge>
          </TabsPrimitive.Trigger>
        </TabsPrimitive.List>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeInputTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            {activeInputTab === 'resume' && (
              <>
                <ResumeUploader onGitHubDetected={handleGitHubDetected} />
                {resumeParseResult && (
                  <div className="mt-4">
                    <ResumePreview parseResult={resumeParseResult} />
                  </div>
                )}
              </>
            )}

            {activeInputTab === 'github' && (
              <GitHubInput
                value={githubUrl}
                onChange={setGithubUrl}
                deepMode={deepMode}
                onDeepModeChange={setDeepMode}
              />
            )}

            {activeInputTab === 'both' && (
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-mono text-text-muted uppercase mb-2 block">📄 Resume</label>
                  <ResumeUploader onGitHubDetected={handleGitHubDetected} />
                </div>

                {/* Combining indicator */}
                <div className="flex items-center justify-center gap-2 py-2">
                  <div className="h-px flex-1 bg-border-subtle" />
                  <Badge variant="purple" size="md">◈ Cross-reference mode active</Badge>
                  <div className="h-px flex-1 bg-border-subtle" />
                </div>

                <div>
                  <label className="text-xs font-mono text-text-muted uppercase mb-2 block">🐙 GitHub</label>
                  <GitHubInput
                    value={githubUrl}
                    onChange={setGithubUrl}
                    deepMode={deepMode}
                    onDeepModeChange={setDeepMode}
                  />
                </div>

                {hasResume && hasGitHub && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-purple/30 bg-purple-dim/30 p-3"
                  >
                    <p className="text-xs text-purple font-display text-center">
                      Both signals detected — enabling full cross-reference analysis
                    </p>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </TabsPrimitive.Root>

      {/* Shared Fields */}
      <div className="space-y-4">
        <div>
          <label className="text-xs font-mono text-text-muted uppercase mb-2 block">
            Target Job Description *
          </label>
          <Textarea
            {...register('jobDescription')}
            rows={6}
            placeholder="Paste the full job description — the more detail, the better the match score"
            charCount={jobDescription?.length || 0}
            error={errors.jobDescription?.message}
          />
        </div>

        <div>
          <label className="text-xs font-mono text-text-muted uppercase mb-2 block">
            Candidate Name (optional)
          </label>
          <Input
            {...register('candidateName')}
            placeholder="(optional — AI will extract from resume/GitHub)"
          />
        </div>

        <div>
          <label className="text-xs font-mono text-text-muted uppercase mb-2 block">
            Additional Context (optional)
          </label>
          <Textarea
            {...register('additionalContext')}
            rows={3}
            placeholder="Any additional context about the role or candidate..."
          />
        </div>
      </div>

      {/* Options */}
      <div className="flex flex-wrap gap-6">
        <Switch
          id="claim-verify"
          checked={claimVerification}
          onCheckedChange={setClaimVerification}
          label="🔍 Claim Verification"
        />
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="hidden-gem"
            checked={hiddenGem}
            onChange={(e) => setHiddenGem(e.target.checked)}
            className="rounded border-border-default bg-elevated text-cyan focus:ring-cyan"
          />
          <label htmlFor="hidden-gem" className="text-sm font-display text-text-primary cursor-pointer">
            🔮 Hidden Gem Detection
          </label>
        </div>
      </div>

      {/* Error */}
      {analysisError && (
        <div className="rounded-lg border border-red/30 bg-red-dim/30 p-4 text-sm text-red font-mono">
          {analysisError}
        </div>
      )}

      {/* Submit */}
      <Button
        type="submit"
        size="xl"
        className="w-full text-lg h-14"
        disabled={!canSubmit || isLoading}
      >
        <Sparkles className="w-5 h-5" />
        ◈ RUN SKILLDNA ANALYSIS
        <ArrowRight className="w-5 h-5" />
      </Button>

      {/* Links */}
      <div className="flex items-center justify-center gap-4 text-xs">
        <button
          type="button"
          onClick={() => runDemo()}
          className="text-text-muted hover:text-cyan font-mono transition-colors"
        >
          Try with demo data →
        </button>
        <span className="text-border-default">·</span>
        <ApiKeyModal />
        <span className="text-border-default">·</span>
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="text-text-muted hover:text-cyan font-mono transition-colors"
        >
          Get free Gemini API key →
        </a>
      </div>
    </form>
  );
}
