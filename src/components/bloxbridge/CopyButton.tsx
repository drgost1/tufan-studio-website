"use client";

import { useState } from "react";

const COPIED_RESET_MS = 1800;

export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch {
      // Clipboard blocked by the browser: the text stays on screen to select by hand.
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className="min-h-11 shrink-0 rounded-lg border border-white/15 px-4 text-xs font-semibold uppercase tracking-widest text-storm-light transition-colors duration-300 hover:border-storm-red/50 hover:bg-white/5"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
