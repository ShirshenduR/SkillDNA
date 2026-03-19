'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AnalyzeForm } from '@/components/analyze/AnalyzeForm';

export default function AnalyzePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-3">
              <span className="text-cyan">◈</span> Analyze a Candidate
            </h1>
            <p className="text-text-secondary font-display text-base max-w-lg mx-auto">
              Upload a resume, add a GitHub profile, or use both for the most powerful
              cross-reference analysis.
            </p>
          </motion.div>

          <AnalyzeForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
