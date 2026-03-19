'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Loader2, SkipForward } from 'lucide-react';
import { useStore } from '@/lib/store';

interface LoadingPipelineProps {
  hasResume: boolean;
  hasGitHub: boolean;
}

const allSteps = [
  {
    id: 'parse-resume',
    label: '◈ Reading and parsing resume document...',
    sub: 'Extracting text from PDF/DOCX/image using AI vision...',
    requiresResume: true,
    requiresGitHub: false,
  },
  {
    id: 'extract-resume',
    label: '◈ Extracting structured data from resume...',
    sub: 'Identifying skills, experience, education, and profile links...',
    requiresResume: true,
    requiresGitHub: false,
  },
  {
    id: 'fetch-github',
    label: '◈ Fetching GitHub profile and repositories...',
    sub: 'Reading repositories, commit history, language patterns...',
    requiresResume: false,
    requiresGitHub: true,
  },
  {
    id: 'mine-github',
    label: '◈ Mining GitHub signals with Gemini AI...',
    sub: 'Analyzing code patterns, growth velocity, technology adoption...',
    requiresResume: false,
    requiresGitHub: true,
  },
  {
    id: 'cross-reference',
    label: '◈ Cross-referencing resume claims against real signals...',
    sub: 'Comparing what they claim vs. what their code shows...',
    requiresResume: false,
    requiresGitHub: false,
    isPurple: true,
  },
  {
    id: 'build-graph',
    label: '◈ Building skill graph and computing final scores...',
    sub: 'Velocity score · Role fit · Hidden gem potential · Interview intelligence...',
    requiresResume: false,
    requiresGitHub: false,
  },
];

export function LoadingPipeline({ hasResume, hasGitHub }: LoadingPipelineProps) {
  const { analysisStatus } = useStore();

  // Determine which step we're on based on status
  const getActiveStepIndex = () => {
    switch (analysisStatus) {
      case 'uploading-resume':
      case 'parsing-resume':
        return 0;
      case 'fetching-github':
        return hasResume ? 2 : 0;
      case 'analyzing':
        return hasResume && hasGitHub ? 4 : hasResume ? 2 : 2;
      case 'cross-referencing':
        return 4;
      case 'done':
        return 6;
      default:
        return 0;
    }
  };

  const activeIndex = getActiveStepIndex();

  return (
    <div className="max-w-xl mx-auto py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-4"
      >
        <h2 className="font-display font-bold text-xl text-text-primary text-center mb-8">
          <span className="text-cyan">◈</span> Analyzing...
        </h2>

        {allSteps.map((step, index) => {
          const isSkipped =
            (step.requiresResume && !hasResume) ||
            (step.requiresGitHub && !hasGitHub);
          const isActive = index === activeIndex && !isSkipped;
          const isComplete = index < activeIndex || (isSkipped && index < activeIndex);
          const isPending = index > activeIndex;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                flex items-start gap-4 p-4 rounded-xl border transition-all
                ${isSkipped
                  ? 'opacity-30 border-border-subtle bg-surface'
                  : isActive
                    ? `border-${step.isPurple ? 'purple' : 'cyan'}/40 bg-${step.isPurple ? 'purple' : 'cyan'}-dim/20`
                    : isComplete
                      ? 'border-green/30 bg-green-dim/10'
                      : 'border-border-subtle bg-surface'
                }
              `}
            >
              <div className="mt-0.5">
                {isSkipped ? (
                  <SkipForward className="w-5 h-5 text-text-muted" />
                ) : isComplete ? (
                  <CheckCircle className="w-5 h-5 text-green" />
                ) : isActive ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  >
                    <Loader2 className={`w-5 h-5 ${step.isPurple ? 'text-purple' : 'text-cyan'}`} />
                  </motion.div>
                ) : (
                  <div className="w-5 h-5 rounded-full border border-border-default" />
                )}
              </div>

              <div className="flex-1">
                <p
                  className={`text-sm font-display ${
                    isSkipped ? 'text-text-muted' : isActive ? (step.isPurple ? 'text-purple' : 'text-cyan') : isComplete ? 'text-green' : 'text-text-secondary'
                  }`}
                >
                  {step.label}
                </p>
                {isSkipped ? (
                  <p className="text-[10px] font-mono text-text-muted mt-1">
                    [skipped — no {step.requiresResume ? 'resume' : 'GitHub'} provided]
                  </p>
                ) : (
                  <p className="text-xs text-text-muted mt-1">{step.sub}</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
