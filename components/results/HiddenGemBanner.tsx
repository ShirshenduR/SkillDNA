'use client';

import { motion } from 'framer-motion';
import { Gem } from 'lucide-react';

interface HiddenGemBannerProps {
  evidence: string;
}

export function HiddenGemBanner({ evidence }: HiddenGemBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-xl border border-amber/30 bg-amber-dim/20 p-5 overflow-hidden shimmer"
    >
      <div className="relative z-10 flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-amber-dim flex items-center justify-center shrink-0">
          <Gem className="w-5 h-5 text-amber" />
        </div>
        <div>
          <h3 className="font-display font-bold text-amber text-sm mb-1">
            🔮 Hidden Gem Detected
          </h3>
          <p className="text-xs text-text-secondary leading-relaxed">
            {evidence}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
