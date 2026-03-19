'use client';

import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Key, X, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useStore } from '@/lib/store';

export function ApiKeyModal() {
  const { geminiApiKey, setGeminiApiKey } = useStore();
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState(geminiApiKey || '');

  const handleSave = () => {
    setGeminiApiKey(key.trim());
    setOpen(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted hover:text-cyan transition-colors">
          <Key className="w-3 h-3" />
          {geminiApiKey ? 'API Key Set ✓' : 'Set API Key'}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md bg-surface border border-border-default rounded-xl p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <Dialog.Title className="font-display font-bold text-lg text-text-primary">
              Gemini API Key
            </Dialog.Title>
            <Dialog.Close asChild>
              <button className="text-text-muted hover:text-text-primary">
                <X className="w-4 h-4" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="text-sm text-text-secondary mb-4">
            Enter your Google Gemini API key to enable AI analysis. Your key is stored
            locally and never sent to our servers.
          </Dialog.Description>

          <Input
            type="password"
            placeholder="AIza..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
            icon={<Key className="w-4 h-4" />}
          />

          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-cyan hover:underline mt-3 font-mono"
          >
            Get free API key <ExternalLink className="w-3 h-3" />
          </a>

          <div className="flex justify-end gap-3 mt-6">
            <Dialog.Close asChild>
              <Button variant="ghost" size="sm">Cancel</Button>
            </Dialog.Close>
            <Button size="sm" onClick={handleSave} disabled={!key.trim()}>
              Save Key
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
