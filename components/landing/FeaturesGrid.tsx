'use client';

import { motion } from 'framer-motion';
import {
  FileSearch, GitBranch, Scale, ShieldAlert,
  TrendingUp, Gem, Network, MessageSquareMore,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';

const features = [
  {
    icon: FileSearch,
    title: 'Resume Intelligence',
    description: 'Extracts skills, experience, education from any resume format — PDF, DOCX, or even image scans.',
    color: 'var(--orange)',
  },
  {
    icon: GitBranch,
    title: 'GitHub Signal Mining',
    description: 'Repos, commit patterns, languages, stars, growth velocity — the real engineering fingerprint.',
    color: 'var(--cyan)',
  },
  {
    icon: Scale,
    title: 'Cross-Reference Engine',
    description: 'Compares what they claim on their resume vs. what they actually built on GitHub.',
    color: 'var(--purple)',
  },
  {
    icon: ShieldAlert,
    title: 'Claim Verification',
    description: 'Flags skills listed on resume with no GitHub evidence. Diplomatically, but clearly.',
    color: 'var(--amber)',
  },
  {
    icon: TrendingUp,
    title: 'Learning Velocity Score',
    description: 'Measures technology adoption speed from commit history and language diversity over time.',
    color: 'var(--green)',
  },
  {
    icon: Gem,
    title: 'Hidden Gem Detection',
    description: 'Finds underrated talent that traditional ATS keyword filters completely miss.',
    color: 'var(--amber)',
  },
  {
    icon: Network,
    title: 'Force Graph Visualization',
    description: 'Interactive D3-powered knowledge map of all skill relationships and adjacencies.',
    color: 'var(--cyan)',
  },
  {
    icon: MessageSquareMore,
    title: 'Interview Intelligence',
    description: 'Candidate-specific questions generated from both resume and GitHub analysis.',
    color: 'var(--purple)',
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-4">
            <span className="text-cyan">◈</span> Every Signal. One Report.
          </h2>
          <p className="text-text-secondary font-display text-base max-w-xl mx-auto">
            Eight intelligence modules working together to decode developer talent from every available source.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card
                  variant="gradient"
                  padding="md"
                  className="h-full hover:translate-y-[-2px] transition-transform duration-300"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${feature.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: feature.color }} />
                  </div>
                  <h3 className="font-display font-semibold text-sm text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
