'use client';

import { motion } from 'framer-motion';
import { useCountUp } from '@/hooks/useCountUp';

const stats = [
  { label: 'PDF · DOCX · Image', value: '', isText: true },
  { label: 'signals per candidate', value: '20', suffix: '+', target: 20 },
  { label: 'match accuracy vs ATS', value: '94', suffix: '%', target: 94 },
  { label: 'average analysis time', value: '10', prefix: '< ', suffix: 's', target: 10 },
];

function AnimatedStat({ stat }: { stat: typeof stats[0] }) {
  const count = useCountUp(stat.target || 0, 1200);

  return (
    <div className="text-center">
      <div className="font-mono font-bold text-2xl sm:text-3xl text-text-primary mb-1">
        {stat.isText ? (
          <span className="text-cyan text-lg">{stat.label}</span>
        ) : (
          <>
            {stat.prefix && <span className="text-text-muted">{stat.prefix}</span>}
            <span className="text-cyan">{count}</span>
            {stat.suffix && <span className="text-cyan">{stat.suffix}</span>}
          </>
        )}
      </div>
      {!stat.isText && (
        <p className="text-xs text-text-muted font-display">{stat.label}</p>
      )}
      {stat.isText && (
        <p className="text-xs text-text-muted font-display">resume formats supported</p>
      )}
    </div>
  );
}

export function StatsBanner() {
  return (
    <section className="py-16 border-y border-border-subtle bg-surface/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <AnimatedStat key={i} stat={stat} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
