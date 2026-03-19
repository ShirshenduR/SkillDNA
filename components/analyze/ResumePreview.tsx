'use client';

import { useState } from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { Copy, CheckCircle } from 'lucide-react';
import type { ResumeParseResult } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

interface ResumePreviewProps {
  parseResult: ResumeParseResult;
}

export function ResumePreview({ parseResult }: ResumePreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(parseResult.extractedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <TabsPrimitive.Root defaultValue="parsed" className="w-full">
      <TabsPrimitive.List className="flex border-b border-border-subtle mb-4">
        <TabsPrimitive.Trigger
          value="parsed"
          className="px-4 py-2 text-xs font-display text-text-secondary data-[state=active]:text-cyan data-[state=active]:border-b-2 data-[state=active]:border-cyan transition-colors"
        >
          Parsed Text
        </TabsPrimitive.Trigger>
        <TabsPrimitive.Trigger
          value="extract"
          className="px-4 py-2 text-xs font-display text-text-secondary data-[state=active]:text-cyan data-[state=active]:border-b-2 data-[state=active]:border-cyan transition-colors"
        >
          AI Quick Extract
        </TabsPrimitive.Trigger>
      </TabsPrimitive.List>

      <TabsPrimitive.Content value="parsed">
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-text-muted">
              {parseResult.characterCount.toLocaleString()} characters
            </span>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-[10px] font-mono text-text-muted hover:text-cyan transition-colors"
            >
              {copied ? <CheckCircle className="w-3 h-3 text-green" /> : <Copy className="w-3 h-3" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="rounded-lg bg-base border border-border-subtle p-4 max-h-80 overflow-y-auto">
            <pre className="font-mono text-xs text-text-secondary whitespace-pre-wrap leading-relaxed">
              {parseResult.extractedText.slice(0, 3000)}
              {parseResult.extractedText.length > 3000 && (
                <span className="text-text-muted">
                  {'\n\n'}... ({parseResult.extractedText.length - 3000} more characters)
                </span>
              )}
            </pre>
          </div>
        </div>
      </TabsPrimitive.Content>

      <TabsPrimitive.Content value="extract">
        <div className="space-y-3">
          {[
            { label: 'NAME', value: parseResult.quickFields.name },
            { label: 'EMAIL', value: parseResult.quickFields.email },
            { label: 'GITHUB URL', value: parseResult.quickFields.githubUrl, isCyan: true },
            { label: 'LINKEDIN', value: parseResult.quickFields.linkedinUrl },
            { label: 'TITLE', value: parseResult.quickFields.currentTitle },
          ].map((field) => (
            <div key={field.label} className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-text-muted w-20 shrink-0 uppercase">
                {field.label}
              </span>
              {field.value ? (
                <span className={`text-xs font-mono ${field.isCyan ? 'text-cyan' : 'text-text-primary'}`}>
                  {field.value}
                </span>
              ) : (
                <span className="text-xs font-mono text-text-muted">[not found]</span>
              )}
            </div>
          ))}

          {parseResult.quickFields.topSkillsRaw && parseResult.quickFields.topSkillsRaw.length > 0 && (
            <div>
              <span className="text-[10px] font-mono text-text-muted uppercase block mb-2">TOP SKILLS</span>
              <div className="flex flex-wrap gap-1.5">
                {parseResult.quickFields.topSkillsRaw.map((skill) => (
                  <Badge key={skill} variant="orange" size="sm">{skill}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </TabsPrimitive.Content>
    </TabsPrimitive.Root>
  );
}
