'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/Button';

// Deterministic pseudo-random based on seed to avoid hydration mismatch
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function Particle({ index }: { index: number }) {
  const r1 = seededRandom(index * 7 + 1);
  const r2 = seededRandom(index * 7 + 2);
  const r3 = seededRandom(index * 7 + 3);
  const r4 = seededRandom(index * 7 + 4);
  const r5 = seededRandom(index * 7 + 5);
  const r6 = seededRandom(index * 7 + 6);
  const r7 = seededRandom(index * 7 + 7);

  return (
    <motion.div
      className="absolute rounded-full bg-cyan/20"
      style={{
        left: `${r1 * 100}%`,
        top: `${r2 * 100}%`,
        width: `${2 + r3 * 3}px`,
        height: `${2 + r4 * 3}px`,
      }}
      animate={{
        y: [0, -30 - r5 * 40, 0],
        x: [0, (r6 - 0.5) * 30, 0],
        opacity: [0.1, 0.5, 0.1],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 4 + r7 * 4,
        repeat: Infinity,
        delay: index * 0.15,
        ease: 'easeInOut',
      }}
    />
  );
}

export function HeroSection() {
  const particles = useMemo(() => Array.from({ length: 40 }, (_, i) => i), []);

  const handleDemo = useCallback(() => {
    // Will be handled by the results page directly
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid">
      {/* Radial cyan spotlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((i) => (
          <Particle key={i} index={i} />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Social proof pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {['◈ Resume + GitHub Fusion', '◈ Gemini 3 Vision', '◈ Cross-Reference Engine'].map(
            (pill) => (
              <span
                key={pill}
                className="text-[11px] font-mono text-text-secondary border border-border-subtle rounded-full px-4 py-1.5 bg-surface/60 backdrop-blur-sm"
              >
                {pill}
              </span>
            )
          )}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[72px] leading-tight tracking-[-0.03em] mb-6"
        >
          <span className="text-text-primary">The signal is everywhere.</span>
          <br />
          <span className="text-gradient-cyan">We find all of it.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-display text-base sm:text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          SkillDNA reads your candidates&apos; resumes AND GitHub profiles, cross-references
          every claim, detects hidden potential, and produces an intelligence report no ATS
          can match.
        </motion.p>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/analyze">
            <Button size="lg" className="text-base">
              Analyze with Resume + GitHub
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/results/priya-sharma-20260320">
            <Button variant="ghost" size="lg" onClick={handleDemo}>
              <Play className="w-4 h-4" />
              View Demo
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
