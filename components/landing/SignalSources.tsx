'use client';

import { motion } from 'framer-motion';
import { FileText, Github, Dna, FileSearch } from 'lucide-react';

export function SignalSources() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-4">
            <span className="text-cyan">◈</span> Two Sources. One Truth.
          </h2>
          <p className="text-text-secondary font-display text-base max-w-xl mx-auto">
            Most tools analyze one signal. SkillDNA cross-references both to find what neither reveals alone.
          </p>
        </motion.div>

        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-4">
          {/* Resume Source */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-64 p-6 rounded-xl border border-orange/30 bg-orange-dim/30 text-center"
          >
            <div className="w-14 h-14 mx-auto rounded-xl bg-orange-dim flex items-center justify-center mb-4">
              <FileText className="w-7 h-7 text-orange" />
            </div>
            <h3 className="font-display font-bold text-orange text-sm mb-2">📄 RESUME</h3>
            <div className="space-y-1 text-xs text-text-secondary font-mono">
              <p>PDF / DOCX / Image</p>
              <p>Parsed text & OCR</p>
              <p>Skills · Experience</p>
            </div>
          </motion.div>

          {/* Arrows + Engine */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="hidden lg:flex items-center gap-2">
              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-orange text-lg"
              >
                →
              </motion.div>
              <div className="w-48 p-5 rounded-xl border border-purple/40 bg-purple-dim/30 text-center glow-purple">
                <div className="w-12 h-12 mx-auto rounded-xl bg-purple-dim flex items-center justify-center mb-3">
                  <Dna className="w-6 h-6 text-purple" />
                </div>
                <h3 className="font-display font-bold text-purple text-xs mb-1">◈ SKILLDNA ENGINE</h3>
                <p className="text-[10px] text-text-muted font-mono">Gemini 3</p>
                <p className="text-[10px] text-text-muted font-mono">Cross-reference · Score</p>
              </div>
              <motion.div
                animate={{ x: [0, -8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-cyan text-lg"
              >
                ←
              </motion.div>
            </div>

            {/* Mobile: vertical layout */}
            <div className="lg:hidden">
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-text-muted text-center mb-2"
              >
                ↓
              </motion.div>
              <div className="w-56 p-5 rounded-xl border border-purple/40 bg-purple-dim/30 text-center glow-purple">
                <div className="w-12 h-12 mx-auto rounded-xl bg-purple-dim flex items-center justify-center mb-3">
                  <Dna className="w-6 h-6 text-purple" />
                </div>
                <h3 className="font-display font-bold text-purple text-xs mb-1">◈ SKILLDNA ENGINE</h3>
                <p className="text-[10px] text-text-muted font-mono">Gemini 3</p>
                <p className="text-[10px] text-text-muted font-mono">Cross-reference · Score</p>
              </div>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-text-muted text-center mt-2"
              >
                ↓
              </motion.div>
            </div>

            {/* Output */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="w-56 p-4 rounded-xl border border-cyan/30 bg-cyan-dim/30 text-center glow-cyan"
            >
              <FileSearch className="w-5 h-5 text-cyan mx-auto mb-2" />
              <p className="text-xs font-display font-semibold text-cyan">Intelligence Report</p>
            </motion.div>
          </motion.div>

          {/* GitHub Source */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-64 p-6 rounded-xl border border-cyan/30 bg-cyan-dim/30 text-center"
          >
            <div className="w-14 h-14 mx-auto rounded-xl bg-cyan-dim flex items-center justify-center mb-4">
              <Github className="w-7 h-7 text-cyan" />
            </div>
            <h3 className="font-display font-bold text-cyan text-sm mb-2">🐙 GITHUB</h3>
            <div className="space-y-1 text-xs text-text-secondary font-mono">
              <p>Username / URL</p>
              <p>Repos · Commits</p>
              <p>Languages · Stars</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
