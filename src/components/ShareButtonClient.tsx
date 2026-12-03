'use client';

import React, { useState } from 'react';
import { Check, Share2 } from 'lucide-react';

export function ShareButtonClient({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#FF5500] hover:text-[#FF5500] transition-colors"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-600" />
          Tautan Disalin
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          Bagikan
        </>
      )}
    </button>
  );
}
