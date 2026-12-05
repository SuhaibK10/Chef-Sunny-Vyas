"use client";

import { useState } from "react";

export default function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex items-center gap-2 rounded border-2 border-dashed border-chai bg-paper-3 px-4 py-1.5 font-mono font-bold tracking-wider text-chai-deep transition-colors hover:bg-chai hover:text-paper"
      aria-label={`Copy code ${code}`}
    >
      {code} <span className="font-sans text-xs font-medium tracking-normal">{copied ? "Copied!" : "Copy"}</span>
    </button>
  );
}
