'use client';

import { motion } from 'framer-motion';
import { Upload, FileText, Image, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { useResumeUpload } from '@/hooks/useResumeUpload';
import { formatFileSize } from '@/lib/utils';
import { Progress } from '@/components/ui/Progress';
import { Badge } from '@/components/ui/Badge';

interface ResumeUploaderProps {
  onGitHubDetected?: (url: string) => void;
}

export function ResumeUploader({ onGitHubDetected }: ResumeUploaderProps) {
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
    uploadState,
    progress,
    parseResult,
    error,
    reset,
  } = useResumeUpload();

  // Check for GitHub URL after successful parse
  if (parseResult?.quickFields?.githubUrl && onGitHubDetected) {
    onGitHubDetected(parseResult.quickFields.githubUrl);
  }

  // IDLE state: show dropzone
  if (uploadState === 'idle') {
    return (
      <div
        {...getRootProps()}
        className={`
          relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed
          transition-all duration-300 cursor-pointer min-h-[240px] p-8
          ${isDragActive
            ? 'border-orange bg-orange-dim/30 scale-[1.02]'
            : isDragReject
              ? 'border-red bg-red-dim/30'
              : 'border-border-default bg-elevated/50 hover:border-orange/50 hover:bg-orange-dim/10'
          }
        `}
      >
        <input {...getInputProps()} />
        <motion.div
          animate={isDragActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Upload className="w-12 h-12 text-orange mb-4" />
        </motion.div>
        <p className="font-display font-semibold text-text-primary text-base mb-1">
          {isDragActive ? 'Drop to upload' : 'Drop resume here'}
        </p>
        <p className="text-xs text-text-muted font-mono">
          PDF · DOCX · JPG · PNG · TXT
        </p>
        <p className="text-[10px] text-text-muted font-mono mt-2">Max 10MB</p>
      </div>
    );
  }

  // UPLOADING / PARSING state
  if (uploadState === 'uploading' || uploadState === 'parsing') {
    return (
      <div className="rounded-xl border border-orange/30 bg-elevated p-6 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="w-10 h-10 mx-auto mb-4"
        >
          <RefreshCw className="w-10 h-10 text-orange" />
        </motion.div>
        <p className="font-display text-sm text-text-primary mb-3">
          {uploadState === 'uploading' ? 'Uploading...' : 'Parsing resume...'}
        </p>
        <Progress value={progress} color="var(--orange)" className="max-w-xs mx-auto" />
        <p className="text-[10px] text-text-muted font-mono mt-2">{Math.round(progress)}%</p>
      </div>
    );
  }

  // DONE state
  if (uploadState === 'done' && parseResult) {
    const isImage = parseResult.mimeType.startsWith('image/');

    return (
      <div className="space-y-3">
        <div className="rounded-xl border border-orange/40 bg-elevated p-5 glow-orange">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-orange-dim flex items-center justify-center shrink-0">
              {isImage ? (
                <Image className="w-5 h-5 text-orange" />
              ) : (
                <FileText className="w-5 h-5 text-orange" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-mono text-sm text-text-primary truncate">
                {parseResult.fileName}
              </p>
              <p className="text-xs text-text-muted font-mono mt-0.5">
                {formatFileSize(parseResult.fileSize)}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <CheckCircle className="w-3.5 h-3.5 text-green" />
                <span className="text-xs text-green font-mono">Parsed successfully</span>
                <Badge variant="default" size="sm">{parseResult.extractionMethod}</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub URL detected banner */}
        {parseResult.quickFields?.githubUrl && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-cyan/30 bg-cyan-dim/30 p-3 flex items-center gap-2"
          >
            <span className="text-cyan text-xs">◈</span>
            <p className="text-xs text-cyan font-display">
              GitHub URL detected in resume! Auto-populating GitHub tab →
            </p>
          </motion.div>
        )}

        {/* Quick fields preview */}
        {parseResult.quickFields?.name && (
          <div className="rounded-lg border border-border-subtle bg-surface p-4 space-y-2">
            <p className="text-[10px] font-mono text-text-muted uppercase tracking-wider">AI Quick Extract</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {parseResult.quickFields.name && (
                <div><span className="text-text-muted font-mono">NAME</span> <span className="text-text-primary ml-2">{parseResult.quickFields.name}</span></div>
              )}
              {parseResult.quickFields.email && (
                <div><span className="text-text-muted font-mono">EMAIL</span> <span className="text-text-primary ml-2">{parseResult.quickFields.email}</span></div>
              )}
              {parseResult.quickFields.currentTitle && (
                <div className="col-span-2"><span className="text-text-muted font-mono">TITLE</span> <span className="text-text-primary ml-2">{parseResult.quickFields.currentTitle}</span></div>
              )}
            </div>
            {parseResult.quickFields.topSkillsRaw && parseResult.quickFields.topSkillsRaw.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {parseResult.quickFields.topSkillsRaw.slice(0, 8).map((skill) => (
                  <Badge key={skill} variant="orange" size="sm">{skill}</Badge>
                ))}
              </div>
            )}
          </div>
        )}

        <button
          onClick={reset}
          className="text-xs text-text-muted hover:text-text-secondary font-mono transition-colors"
        >
          [Change File]
        </button>
      </div>
    );
  }

  // ERROR state
  if (uploadState === 'error') {
    return (
      <div className="rounded-xl border border-red/40 bg-red-dim/30 p-6 text-center">
        <AlertCircle className="w-8 h-8 text-red mx-auto mb-3" />
        <p className="text-sm text-red font-display mb-3">{error}</p>
        <button
          onClick={reset}
          className="text-xs text-text-muted hover:text-text-secondary font-mono transition-colors"
        >
          [Try Again]
        </button>
      </div>
    );
  }

  return null;
}
