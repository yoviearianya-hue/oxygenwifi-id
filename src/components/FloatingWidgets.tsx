'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { openTawkChat } from '@/lib/tawk';

export function FloatingWidgets() {
  const [showToTop, setShowToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowToTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleOpenChat = () => {
    openTawkChat('floating_live_chat_button');
  };

  return (
    <>
      {/* Back-to-Top Button ("To Top") */}
      <div
        className={`fixed bottom-24 right-5 z-40 transition-all duration-300 ${
          showToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="cursor-pointer group flex flex-col items-center gap-1 rounded-2xl bg-[#0F172A]/95 text-white px-3 py-2.5 shadow-xl border border-white/15 hover:bg-[#C23B00] transition-colors"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 group-hover:border-white">
            <ArrowUp className="h-4 w-4" />
          </span>
          <span className="text-[10px] font-bold tracking-wide uppercase">To Top</span>
        </button>
      </div>

      {/* Custom Floating Live Chat Pill Button (OxygenWiFi.id Theme) */}
      <div className="fixed bottom-5 right-5 z-50">
        <button
          type="button"
          onClick={handleOpenChat}
          aria-label="Chat Sales / Cek Area — Live Chat Online OxygenWiFi.id"
          className="cursor-pointer group flex items-center gap-3 rounded-full bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] pl-2.5 pr-4 sm:pr-5 py-2.5 text-left text-white shadow-2xl shadow-slate-950/40 ring-1 ring-[#FF5500]/55 hover:ring-[#FF6B24] hover:-translate-y-0.5 hover:shadow-orange-600/30 active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B24] to-[#C23B00] text-white shadow-md shadow-orange-700/40 group-hover:scale-105 transition-transform">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </span>

          <span className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm font-extrabold tracking-tight text-white whitespace-nowrap">
              Chat Sales / Cek Area
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>Online</span>
            </span>
          </span>
        </button>
      </div>
    </>
  );
}
