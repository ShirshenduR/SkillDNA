'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, FileText, ArrowRight, Trophy, Minus, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ResumeUploader } from '@/components/analyze/ResumeUploader';
import { useStore } from '@/lib/store';
import type { ComparisonResult, SkillDNAResult } from '@/lib/types';
import { getScoreColor, getGradeColor } from '@/lib/utils';

function CandidateSlot({
  label,
  githubUrl,
  setGithubUrl,
}: {
  label: string;
  githubUrl: string;
  setGithubUrl: (url: string) => void;
}) {
  return (
    <Card variant="elevated" padding="md" className="space-y-4">
      <h3 className="font-display font-bold text-sm text-text-primary">{label}</h3>
      <div>
        <label className="text-[10px] font-mono text-text-muted uppercase mb-1 block">GitHub URL</label>
        <Input
          value={githubUrl}
          onChange={(e) => setGithubUrl(e.target.value)}
          placeholder="https://github.com/username"
          icon={<Github className="w-4 h-4" />}
        />
      </div>
      <div>
        <label className="text-[10px] font-mono text-text-muted uppercase mb-1 block">Resume (optional)</label>
        <ResumeUploader />
      </div>
    </Card>
  );
}

export default function ComparePage() {
  const [githubUrlA, setGithubUrlA] = useState('');
  const [githubUrlB, setGithubUrlB] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{
    candidateA: SkillDNAResult;
    candidateB: SkillDNAResult;
    comparison: ComparisonResult;
  } | null>(null);

  const { geminiApiKey } = useStore();

  const handleCompare = async () => {
    if (!githubUrlA && !githubUrlB) return;
    if (jobDescription.length < 20) return;

    setLoading(true);
    setError(null);

    try {
      const body = {
        candidateA: { githubUrl: githubUrlA },
        candidateB: { githubUrl: githubUrlB },
        jobDescription,
        apiKey: geminiApiKey || undefined,
      };

      const response = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({ error: 'Comparison failed' }));
        throw new Error(data.error || 'Comparison failed');
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Comparison failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-3">
              <span className="text-cyan">◈</span> Compare Candidates
            </h1>
            <p className="text-text-secondary font-display text-base">
              Side-by-side analysis of two candidates for the same role.
            </p>
          </motion.div>

          {!results ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CandidateSlot label="Candidate A" githubUrl={githubUrlA} setGithubUrl={setGithubUrlA} />
                <CandidateSlot label="Candidate B" githubUrl={githubUrlB} setGithubUrl={setGithubUrlB} />
              </div>

              <div>
                <label className="text-xs font-mono text-text-muted uppercase mb-2 block">
                  Job Description *
                </label>
                <Textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={6}
                  placeholder="Paste the full job description..."
                  charCount={jobDescription.length}
                />
              </div>

              {error && (
                <div className="rounded-lg border border-red/30 bg-red-dim/30 p-4 text-sm text-red font-mono">{error}</div>
              )}

              <Button
                size="xl"
                className="w-full h-14"
                disabled={(!githubUrlA && !githubUrlB) || jobDescription.length < 20 || loading}
                onClick={handleCompare}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Comparing...
                  </>
                ) : (
                  <>
                    <ArrowRight className="w-5 h-5" />
                    Compare Candidates
                  </>
                )}
              </Button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Winner Declaration */}
              <Card variant="gradient" padding="lg" glow="cyan" className="text-center">
                <Trophy className="w-8 h-8 text-amber mx-auto mb-3" />
                <h2 className="font-display font-bold text-xl text-text-primary mb-2">
                  {results.comparison.winnerName}
                </h2>
                <p className="text-sm text-text-secondary max-w-lg mx-auto">{results.comparison.recommendation}</p>
              </Card>

              {/* Comparison Table */}
              <Card variant="elevated" padding="md" className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border-subtle">
                      <th className="text-left py-3 px-4 font-mono text-text-muted text-xs uppercase">Metric</th>
                      <th className="text-center py-3 px-4 font-display font-semibold text-text-primary">
                        {results.candidateA.candidateName}
                      </th>
                      <th className="text-center py-3 px-4 font-display font-semibold text-text-primary">
                        {results.candidateB.candidateName}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.comparison.differentiators.map((diff, i) => (
                      <tr key={i} className="border-b border-border-subtle">
                        <td className="py-3 px-4 font-mono text-xs text-text-secondary">{diff.metric}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`font-mono text-sm ${diff.winner === 'A' ? 'text-green font-bold' : 'text-text-secondary'}`}>
                            {diff.candidateAValue}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`font-mono text-sm ${diff.winner === 'B' ? 'text-green font-bold' : 'text-text-secondary'}`}>
                            {diff.candidateBValue}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>

              <Button variant="ghost" onClick={() => setResults(null)} className="mx-auto block">
                ← New Comparison
              </Button>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
