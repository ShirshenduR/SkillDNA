'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useStore } from '@/lib/store';
import { validateResumeFile, ACCEPTED_FORMATS } from '@/lib/resume-parser';
import type { ResumeParseResult } from '@/lib/types';

type UploadState = 'idle' | 'uploading' | 'parsing' | 'done' | 'error';

export function useResumeUpload() {
  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [parseResult, setParseResult] = useState<ResumeParseResult | null>(null);

  const {
    setResumeParseResult,
    setResumeFile,
    geminiApiKey,
  } = useStore();

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      // Validate
      const validation = validateResumeFile(file);
      if (!validation.valid) {
        setError(validation.error || 'Invalid file');
        setUploadState('error');
        return;
      }

      setError(null);
      setUploadState('uploading');
      setProgress(0);

      // Fake progress animation
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + Math.random() * 15;
        });
      }, 200);

      try {
        // Handle .txt files client-side
        if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
          const text = await file.text();
          clearInterval(progressInterval);
          setProgress(100);

          const result: ResumeParseResult = {
            success: true,
            extractedText: text,
            extractionMethod: 'plain-text',
            characterCount: text.length,
            quickFields: {
              name: null,
              email: null,
              phone: null,
              location: null,
              linkedinUrl: null,
              githubUrl: null,
              portfolioUrl: null,
              currentTitle: null,
              totalExperienceYears: null,
              education: [],
              topSkillsRaw: [],
              hasGitHub: false,
              hasLinkedIn: false,
            },
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
          };

          setParseResult(result);
          setResumeParseResult(result);
          setResumeFile({ name: file.name, size: file.size, mimeType: file.type });
          setUploadState('done');
          return;
        }

        // Upload to server for PDF/DOCX/Image parsing
        setUploadState('parsing');
        const formData = new FormData();
        formData.append('resume', file);
        if (geminiApiKey) {
          formData.append('apiKey', geminiApiKey);
        }

        const response = await fetch('/api/resume', {
          method: 'POST',
          body: formData,
        });

        clearInterval(progressInterval);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ error: 'Upload failed' }));
          throw new Error(errorData.error || `Upload failed (${response.status})`);
        }

        const result: ResumeParseResult = await response.json();
        setProgress(100);
        setParseResult(result);
        setResumeParseResult(result);
        setResumeFile({ name: file.name, size: file.size, mimeType: file.type });
        setUploadState('done');
      } catch (err) {
        clearInterval(progressInterval);
        const message = err instanceof Error ? err.message : 'Upload failed';
        setError(message);
        setUploadState('error');
      }
    },
    [geminiApiKey, setResumeParseResult, setResumeFile]
  );

  const reset = useCallback(() => {
    setUploadState('idle');
    setProgress(0);
    setError(null);
    setParseResult(null);
    setResumeParseResult(null);
    setResumeFile(null);
  }, [setResumeParseResult, setResumeFile]);

  const acceptFormats = Object.entries(ACCEPTED_FORMATS).reduce(
    (acc, [mime, exts]) => {
      acc[mime] = exts;
      return acc;
    },
    {} as Record<string, string[]>
  );

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
  } = useDropzone({
    onDrop,
    accept: acceptFormats,
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    multiple: false,
  });

  return {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
    uploadState,
    progress,
    parseResult,
    error,
    reset,
  };
}
