'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FlaskConical, Settings2, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export function StagingBanner() {
  const [visible, setVisible] = useState(true);
  const [isProductionHost, setIsProductionHost] = useState(true);

  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    setIsProductionHost(host.includes('oxygenwifi.id'));
  }, []);

  if (SITE_CONFIG.appEnv !== 'staging' || isProductionHost || !visible) {
    return null;
  }

  return (
    <div className="bg-amber-400 text-slate-950 text-xs font-semibold border-b border-amber-500/40">
      <div className="oxy-container py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-3.5 w-3.5 shrink-0" />
          <span>
            <strong>STAGING PREVIEW</strong> ({SITE_CONFIG.appVersion}) —{' '}
            <code className="rounded bg-slate-950/10 px-1 py-0.5 font-mono text-[11px]">
              oxygenwifi.id
            </code>{' '}
            • WhatsApp {SITE_CONFIG.contactPersonName}: {SITE_CONFIG.contactPhoneDisplay}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 rounded bg-slate-950 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 hover:bg-slate-800 transition-colors"
          >
            <Settings2 className="h-3 w-3" />
            Admin CMS & Leads
          </Link>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Sembunyikan banner staging"
            className="rounded p-0.5 hover:bg-slate-950/10 transition-colors"
            title="Sembunyikan sementara"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
