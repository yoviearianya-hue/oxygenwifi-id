'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { WhatsAppLogo } from './BrandLogos';

export function FloatingWidgets() {
  const [showToTop, setShowToTop] = useState(false);
  const [showGreetingBubble, setShowGreetingBubble] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowToTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Halo Yovi Oxygen, saya ingin daftar / konsultasi paket WiFi OxygenWiFi.id.'
  );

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
          aria-label="To Top"
          className="group flex flex-col items-center gap-1 rounded-2xl bg-slate-900/90 text-white px-3 py-2.5 shadow-xl border border-white/15 hover:bg-[#C23B00] transition-colors"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 group-hover:border-white">
            <ArrowUp className="h-4 w-4" />
          </span>
          <span className="text-[10px] font-bold tracking-wide uppercase">To Top</span>
        </button>
      </div>

      {/* Floating Direct WhatsApp Contact Person Widget */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5">
        {showGreetingBubble && (
          <div className="flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md pl-3 pr-2 py-2 shadow-xl border border-emerald-200/90">
            <WhatsAppLogo className="h-5 w-5" />
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_whatsapp', { source: 'floating_greeting' })}
              className="text-xs font-extrabold text-slate-900 hover:text-[#128C7E] whitespace-nowrap"
            >
              Chat {SITE_CONFIG.contactPersonName} • {SITE_CONFIG.contactPhoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => setShowGreetingBubble(false)}
              aria-label="Tutup sapaan WhatsApp"
              className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('click_whatsapp', { source: 'floating_mascot_button' })}
          aria-label="Chat WhatsApp Langsung Yovi Oxygen (0817 9088 885)"
          title={`WhatsApp ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay})`}
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-2xl shadow-emerald-600/35 hover:scale-105 active:scale-95 transition-transform ring-2 ring-[#25D366]/80"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366]/15 to-orange-100/60 overflow-hidden">
            <img
              src="/images/oxygen/chat-mascot.webp"
              alt="Maskot OxygenWiFi.id WhatsApp"
              width={128}
              height={128}
              loading="lazy"
              decoding="async"
              className="h-13 w-13 object-contain"
            />
          </span>
          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white p-0.5 shadow-lg ring-1 ring-emerald-200">
            <WhatsAppLogo className="h-6 w-6" />
          </span>
        </a>
      </div>
    </>
  );
}
