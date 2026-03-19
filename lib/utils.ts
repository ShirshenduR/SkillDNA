import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function extractGitHubUsername(url: string): string | null {
  const match = url.match(/github\.com\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'var(--green)';
  if (score >= 60) return 'var(--cyan)';
  if (score >= 40) return 'var(--amber)';
  return 'var(--red)';
}

export function getGradeColor(grade: string): string {
  switch (grade) {
    case 'A': return 'var(--green)';
    case 'B': return 'var(--cyan)';
    case 'C': return 'var(--amber)';
    case 'D': return 'var(--orange)';
    case 'F': return 'var(--red)';
    default: return 'var(--text-muted)';
  }
}

export function getSourceColor(source: string): string {
  switch (source) {
    case 'resume': return 'var(--source-resume)';
    case 'github': return 'var(--source-github)';
    case 'both': return 'var(--source-both)';
    default: return 'var(--text-muted)';
  }
}

export function getSourceLabel(source: string): string {
  switch (source) {
    case 'resume': return 'R';
    case 'github': return 'G';
    case 'both': return 'R+G';
    default: return '?';
  }
}

export function getCategoryColor(category: string): string {
  switch (category) {
    case 'language': return 'var(--skill-language)';
    case 'framework': return 'var(--skill-framework)';
    case 'tool': return 'var(--skill-tool)';
    case 'concept': return 'var(--skill-concept)';
    case 'adjacent': return 'var(--skill-adjacent)';
    default: return 'var(--text-muted)';
  }
}

export function generateCandidateId(name: string): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const slug = slugify(name || 'unknown');
  return `${slug}-${date}`;
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
