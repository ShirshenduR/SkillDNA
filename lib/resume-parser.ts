// Client-side resume upload helpers
// Server-side parsing happens in /api/resume/route.ts

import type { ResumeParseResult } from './types';

export const ACCEPTED_FORMATS: Record<string, string[]> = {
  'application/pdf': ['.pdf'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/msword': ['.doc'],
  'text/plain': ['.txt'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
};

export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export function validateResumeFile(file: File): { valid: boolean; error?: string } {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: `File exceeds ${MAX_FILE_SIZE_MB}MB limit (${(file.size / 1024 / 1024).toFixed(1)}MB)` };
  }

  const acceptedMimes = Object.keys(ACCEPTED_FORMATS);
  const ext = '.' + file.name.split('.').pop()?.toLowerCase();
  const acceptedExts = Object.values(ACCEPTED_FORMATS).flat();

  if (!acceptedMimes.includes(file.type) && !acceptedExts.includes(ext)) {
    return { valid: false, error: 'Unsupported format. Use PDF, DOCX, TXT, JPG, or PNG.' };
  }

  return { valid: true };
}

export async function uploadResume(file: File, apiKey?: string): Promise<ResumeParseResult> {
  const formData = new FormData();
  formData.append('resume', file);
  if (apiKey) {
    formData.append('apiKey', apiKey);
  }

  const response = await fetch('/api/resume', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Upload failed' }));
    throw new Error(errorData.error || `Upload failed with status ${response.status}`);
  }

  return response.json();
}

export function isImageFile(file: File): boolean {
  return file.type.startsWith('image/');
}

export function isTextFile(file: File): boolean {
  return file.type === 'text/plain' || file.name.endsWith('.txt');
}

export async function readTextFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
