'use client';

import { useState, useCallback } from 'react';
import type { GitHubProfile } from '@/lib/types';
import { extractGitHubUsername } from '@/lib/utils';

export function useGitHub() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPreview = useCallback(async (url: string) => {
    const username = extractGitHubUsername(url);
    if (!username) {
      setError('Invalid GitHub URL');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/github?username=${encodeURIComponent(username)}&preview=true`);
      if (!response.ok) {
        const data = await response.json().catch(() => ({ error: 'Not found' }));
        throw new Error(data.error || 'GitHub profile not found');
      }
      const data: GitHubProfile = await response.json();
      setProfile(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch';
      setError(message);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setProfile(null);
    setLoading(false);
    setError(null);
  }, []);

  return { profile, loading, error, fetchPreview, reset };
}
