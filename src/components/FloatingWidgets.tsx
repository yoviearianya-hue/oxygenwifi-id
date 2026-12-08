'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { openTawkChat } from '@/lib/tawk';
import { trackEvent } from '@/lib/analytics';
import { WhatsAppLogo } from './BrandLogos';

export function FloatingWidgets() {
  const [showToTop, setShowToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowToTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
      {/* Back-to-Top Button ("To Top") */}
      <div
        className={`transition-all duration-300 ${
          showToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="cursor-pointer group flex flex-col items-center gap-0.5 rounded-2xl bg-[#0F172A]/95 text-white px-2.5 py-2 shadow-xl border border-white/15 hover:bg-[#C23B00] transition-colors"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 group-hover:border-white">
            <ArrowUp className="h-3.5 w-3.5" />
          </span>
          <span className="text-[9px] font-bold tracking-wide uppercase">To Top</span>
        </button>
      </div>

      {/* Direct WhatsApp Phone Backlink Pill */}
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent('click_whatsapp', {
            source: 'floating_whatsapp_pill',
            channel: 'whatsapp',
          })
        }
        aria-label={`Chat WhatsApp ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay})`}
        className="pointer-events-auto group flex items-center gap-2.5 rounded-full bg-[#12783C] hover:bg-[#0E6030] pl-2 pr-4 py-1.5 text-left text-white shadow-xl shadow-emerald-950/30 ring-1 ring-emerald-300/45 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-xs group-hover:scale-105 transition-transform">
          <WhatsAppLogo className="h-5 w-5" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-extrabold tracking-tight text-white whitespace-nowrap">
            {SITE_CONFIG.contactPhoneDisplay}
          </span>
          <span className="text-[9.5px] font-semibold text-emerald-100 whitespace-nowrap">
            WhatsApp • {SITE_CONFIG.contactPersonName}
          </span>
        </span>
      </a>

      {/* Custom Floating Live Chat Pill Button (Tawk.to — OxygenWiFi.id Theme) */}
      <button
        id="live-chat-widget"
        data-live-chat-widget="true"
        type="button"
        onClick={() => openTawkChat('floating_live_chat_button')}
        aria-label="Chat Sales / Cek Area — Online OxygenWiFi.id"
        className="pointer-events-auto cursor-pointer group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] pl-2 pr-4 py-2 text-left text-white shadow-2xl shadow-slate-950/40 ring-1 ring-[#FF5500]/60 hover:ring-[#FF6B24] hover:-translate-y-0.5 hover:shadow-orange-600/30 active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B24] to-[#C23B00] text-white shadow-md shadow-orange-700/40 group-hover:scale-105 transition-transform">
          <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
        </span>

        <span className="flex flex-col leading-tight">
          <span className="text-xs font-extrabold tracking-tight text-white whitespace-nowrap">
            Chat Sales / Cek Area
          </span>
          <span className="mt-0.5 inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Online • Live Chat</span>
          </span>
        </span>
      </button>
    </div>
  );
}
