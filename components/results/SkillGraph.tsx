'use client';

import { useCallback, useRef, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { SignalSourceBadge } from './SignalSourceBadge';
import type { SkillGraph as SkillGraphType, GraphNode } from '@/lib/types';
import { getCategoryColor, getSourceColor } from '@/lib/utils';

const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

interface SkillGraphProps {
  skillGraph: SkillGraphType;
}

export function SkillGraph({ skillGraph }: SkillGraphProps) {
  const graphRef = useRef<{ d3Force: (name: string) => { strength: (s: number) => void } }>(null);

  const graphData = useMemo(() => ({
    nodes: skillGraph.nodes.map((node) => ({ ...node })),
    links: skillGraph.links.map((link) => ({ ...link })),
  }), [skillGraph]);

  const nodeCanvasObject = useCallback(
    (node: GraphNode & { x: number; y: number }, ctx: CanvasRenderingContext2D) => {
      const size = node.isAdjacent ? 4 : 6 + (node.proficiency / 100) * 6;
      const color = node.isAdjacent ? 'rgba(255,255,255,0.18)' : getCategoryColor(node.category);

      ctx.beginPath();
      ctx.arc(node.x, node.y, size, 0, 2 * Math.PI);
      ctx.fillStyle = node.isAdjacent ? 'rgba(255,255,255,0.05)' : `${color}30`;
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = node.source === 'both' ? 2.5 : 1.5;
      ctx.stroke();

      // Label
      if (!node.isAdjacent) {
        ctx.font = '3px sans-serif';
        ctx.fillStyle = 'rgba(232, 232, 248, 0.8)';
        ctx.textAlign = 'center';
        ctx.fillText(node.label, node.x, node.y + size + 5);
      }
    },
    []
  );

  const linkColor = useCallback(
    (link: { type: string }) =>
      link.type === 'adjacency' ? 'rgba(255,255,255,0.05)' : 'rgba(0, 212, 255, 0.15)',
    []
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h2 className="font-display font-bold text-xl text-text-primary">
        <span className="text-cyan">◈</span> SKILL GRAPH
      </h2>

      <Card variant="elevated" padding="sm" className="overflow-hidden">
        <div className="h-[400px] w-full relative">
          <ForceGraph2D
            ref={graphRef}
            graphData={graphData}
            nodeCanvasObject={nodeCanvasObject as never}
            linkColor={linkColor as never}
            linkWidth={(link: { strength?: number }) => (link.strength || 0.5) * 2}
            linkDirectionalParticles={0}
            backgroundColor="transparent"
            width={typeof window !== 'undefined' ? Math.min(window.innerWidth - 80, 800) : 600}
            height={400}
            cooldownTicks={50}
            onEngineStop={() => {
              if (graphRef.current) {
                try {
                  graphRef.current.d3Force('charge')?.strength(-80);
                } catch { /* ignore */ }
              }
            }}
          />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 p-4 border-t border-border-subtle">
          {[
            { label: 'Language', color: 'var(--skill-language)' },
            { label: 'Framework', color: 'var(--skill-framework)' },
            { label: 'Tool', color: 'var(--skill-tool)' },
            { label: 'Concept', color: 'var(--skill-concept)' },
            { label: 'Adjacent', color: 'var(--skill-adjacent)' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full border" style={{ borderColor: item.color, backgroundColor: `${item.color}30` }} />
              <span className="text-[10px] font-mono text-text-muted">{item.label}</span>
            </div>
          ))}
          <div className="h-3 w-px bg-border-subtle mx-1" />
          <div className="flex items-center gap-1.5">
            <SignalSourceBadge source="resume" />
            <span className="text-[10px] text-text-muted">Resume</span>
          </div>
          <div className="flex items-center gap-1.5">
            <SignalSourceBadge source="github" />
            <span className="text-[10px] text-text-muted">GitHub</span>
          </div>
          <div className="flex items-center gap-1.5">
            <SignalSourceBadge source="both" />
            <span className="text-[10px] text-text-muted">Both</span>
          </div>
        </div>
      </Card>
    </motion.section>
  );
}
