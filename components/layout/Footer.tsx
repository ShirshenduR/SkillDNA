'use client';

import { Dna, Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Dna className="w-6 h-6 text-cyan" />
              <span className="font-display font-bold text-lg text-text-primary">
                Skill<span className="text-cyan">DNA</span>
              </span>
            </div>
            <p className="text-sm text-text-secondary max-w-sm">
              AI-powered talent intelligence platform. Resume + GitHub fusion analysis
              for smarter hiring decisions.
            </p>
            <p className="text-xs text-text-muted mt-4 font-mono">
              Built for Eightfold AI Hackathon @ Techkriti&apos;26
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-text-primary mb-3">Product</h4>
            <div className="flex flex-col gap-2">
              <Link href="/analyze" className="text-sm text-text-secondary hover:text-cyan transition-colors">
                Analyze
              </Link>
              <Link href="/compare" className="text-sm text-text-secondary hover:text-cyan transition-colors">
                Compare
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm text-text-primary mb-3">Resources</h4>
            <div className="flex flex-col gap-2">
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-cyan transition-colors inline-flex items-center gap-1"
              >
                Get API Key <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-cyan transition-colors inline-flex items-center gap-1"
              >
                GitHub <Github className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border-subtle mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted font-mono">
            © {new Date().getFullYear()} SkillDNA · Powered by Gemini 3
          </p>
          <div className="flex items-center gap-4 text-xs text-text-muted font-mono">
            <span>◈ Resume + GitHub Fusion</span>
            <span>◈ Cross-Reference Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
