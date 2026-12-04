'use client';
import { useState } from 'react';

const COMMAND = 'npx expo install @magrinj/expo-quick-look';

export function Install() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="flex min-h-[52px] max-w-full min-w-0 items-center gap-3.5 rounded-[10px] bg-panel pl-[18px] pr-2 font-mono text-[15px] shadow-[inset_0_0_0_1px_var(--hi-line)]">
      <code className="min-w-0 overflow-x-auto whitespace-nowrap">
        <span className="text-fg3">$ </span>
        {COMMAND}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copied' : 'Copy the install command'}
        className="press flex size-10 items-center justify-center rounded-lg text-fg2 hover:text-fg"
      >
        {copied ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="2" /><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" /></svg>
        )}
      </button>
    </div>
  );
}
