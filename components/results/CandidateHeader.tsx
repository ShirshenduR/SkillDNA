'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Download, GitCompare } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { SkillDNAResult } from '@/lib/types';

interface CandidateHeaderProps {
  result: SkillDNAResult;
}

export function CandidateHeader({ result }: CandidateHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-16 z-40 bg-base/80 backdrop-blur-xl border-b border-border-subtle py-4"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/analyze"
              className="text-text-muted hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>

            {result.profileHighlights.avatarUrl && (
              <img
                src={result.profileHighlights.avatarUrl}
                alt={result.candidateName}
                className="w-10 h-10 rounded-full border border-border-subtle"
              />
            )}

            <div>
              <h1 className="font-display font-bold text-lg text-text-primary">
                {result.candidateName}
              </h1>
              <p className="text-xs text-text-secondary font-display">
                {result.inferredTitle} · {result.inferredSeniority}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Signal source badges */}
            {(result.inputSources === 'resume' || result.inputSources === 'both') && (
              <Badge variant="orange" size="md">📄 Resume</Badge>
            )}
            {(result.inputSources === 'github' || result.inputSources === 'both') && (
              <Badge variant="cyan" size="md">🐙 GitHub</Badge>
            )}
            {result.inputSources === 'both' && (
              <Badge variant="purple" size="md">◈ Cross-Referenced</Badge>
            )}

            <div className="flex items-center gap-2 ml-2">
              <Button variant="ghost" size="sm">
                <Share2 className="w-3.5 h-3.5" />
              </Button>
              <Link href="/compare">
                <Button variant="secondary" size="sm">
                  <GitCompare className="w-3.5 h-3.5" />
                  Compare
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
