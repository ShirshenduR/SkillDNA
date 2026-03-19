'use client';

import { motion } from 'framer-motion';
import { Upload, GitBranch, Cpu, BarChart3 } from 'lucide-react';

const steps = [
  {
    step: '01',
    label: 'UPLOAD',
    icon: Upload,
    description: 'Drop resume (PDF/DOCX/image) or paste text',
    color: 'var(--orange)',
  },
  {
    step: '02',
    label: 'CONNECT',
    icon: GitBranch,
    description: 'Add GitHub profile URL (optional but powerful)',
    color: 'var(--cyan)',
  },
  {
    step: '03',
    label: 'ANALYZE',
    icon: Cpu,
    description: 'Gemini reads both, cross-references, scores',
    color: 'var(--purple)',
  },
  {
    step: '04',
    label: 'DISCOVER',
    icon: BarChart3,
    description: 'Unified intelligence report with skill graph',
    color: 'var(--green)',
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 relative bg-surface/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-4">
            <span className="text-cyan">◈</span> How It Works
          </h2>
          <p className="text-text-secondary font-display text-base max-w-lg mx-auto">
            From raw inputs to actionable intelligence in under 10 seconds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connection line (desktop only) */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-orange via-purple to-green opacity-30" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center"
              >
                {/* Step circle */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center border"
                    style={{
                      borderColor: `${step.color}40`,
                      backgroundColor: `${step.color}10`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: step.color }} />
                  </div>
                  <span
                    className="absolute -top-2 -right-2 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md"
                    style={{
                      backgroundColor: `${step.color}20`,
                      color: step.color,
                    }}
                  >
                    {step.step}
                  </span>
                </div>

                <h3 className="font-display font-bold text-sm text-text-primary mb-1 tracking-wide">
                  {step.label}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
