'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Dna, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border-subtle backdrop-blur-xl bg-base/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Dna className="w-7 h-7 text-cyan transition-transform group-hover:rotate-180 duration-700" />
              <div className="absolute inset-0 bg-cyan/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-display font-bold text-lg text-text-primary tracking-tight">
              Skill<span className="text-cyan">DNA</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/analyze"
              className="text-sm font-display text-text-secondary hover:text-text-primary transition-colors"
            >
              Analyze
            </Link>
            <Link
              href="/compare"
              className="text-sm font-display text-text-secondary hover:text-text-primary transition-colors"
            >
              Compare
            </Link>
            <Link href="/analyze">
              <Button size="sm">◈ Start Analysis</Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-text-secondary hover:text-text-primary"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-border-subtle bg-surface"
        >
          <div className="px-4 py-4 flex flex-col gap-3">
            <Link
              href="/analyze"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-display text-text-secondary hover:text-text-primary py-2"
            >
              Analyze
            </Link>
            <Link
              href="/compare"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-display text-text-secondary hover:text-text-primary py-2"
            >
              Compare
            </Link>
            <Link href="/analyze" onClick={() => setMobileOpen(false)}>
              <Button size="sm" className="w-full">◈ Start Analysis</Button>
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
