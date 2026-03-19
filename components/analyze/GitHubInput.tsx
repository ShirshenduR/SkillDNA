'use client';

import { useState, useEffect, useCallback } from 'react';
import { Github, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useGitHub } from '@/hooks/useGitHub';
import { extractGitHubUsername } from '@/lib/utils';
import { Switch } from '@/components/ui/Switch';

interface GitHubInputProps {
  value: string;
  onChange: (url: string) => void;
  deepMode: boolean;
  onDeepModeChange: (v: boolean) => void;
}

export function GitHubInput({ value, onChange, deepMode, onDeepModeChange }: GitHubInputProps) {
  const { profile, loading, error, fetchPreview } = useGitHub();
  const [isValid, setIsValid] = useState(false);

  const validateUrl = useCallback((url: string) => {
    const username = extractGitHubUsername(url);
    setIsValid(!!username);
    return !!username;
  }, []);

  useEffect(() => {
    if (value) validateUrl(value);
  }, [value, validateUrl]);

  const handleBlur = () => {
    if (value && isValid) {
      fetchPreview(value);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Input
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            validateUrl(e.target.value);
          }}
          onBlur={handleBlur}
          placeholder="https://github.com/username"
          icon={<Github className="w-4 h-4" />}
          error={value && !isValid ? 'Invalid GitHub URL format' : undefined}
        />
        {value && isValid && (
          <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green" />
        )}
      </div>

      {/* Preview Card */}
      {loading && (
        <div className="rounded-xl border border-cyan/20 bg-elevated p-4 flex items-center gap-3 animate-pulse">
          <Loader2 className="w-5 h-5 text-cyan animate-spin" />
          <span className="text-xs text-text-muted font-mono">Fetching GitHub profile...</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red/30 bg-red-dim/30 p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red" />
          <span className="text-xs text-red font-mono">{error}</span>
        </div>
      )}

      {profile && !loading && !error && (
        <div className="rounded-xl border border-cyan/30 bg-elevated p-4 glow-cyan">
          <div className="flex items-center gap-4">
            {profile.avatarUrl && (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-12 h-12 rounded-full border border-border-subtle"
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-sm text-text-primary truncate">
                {profile.name}
              </p>
              {profile.bio && (
                <p className="text-xs text-text-secondary truncate">{profile.bio}</p>
              )}
              <div className="flex items-center gap-3 mt-2 text-[10px] font-mono text-text-muted">
                <span>{profile.publicRepos} repos</span>
                <span>{profile.followers} followers</span>
                {profile.location && <span>{profile.location}</span>}
              </div>
            </div>
          </div>
        </div>
      )}

      <Switch
        id="deep-mode"
        checked={deepMode}
        onCheckedChange={onDeepModeChange}
        label="Deep Analysis Mode"
        description="Fetches more repos & events (slower, more accurate)"
      />
    </div>
  );
}
