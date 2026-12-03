import React from 'react';
import type { Metadata } from 'next';
import { Settings2 } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { AdminCmsClient } from '@/components/AdminCmsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Headless CMS & Staging QA Console',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cms = await readCmsStore();
  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <section className="bg-[#0F172A] text-white py-10">
        <div className="oxy-container">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 px-3.5 py-1 text-xs font-extrabold text-amber-300 uppercase">
            <Settings2 className="h-3.5 w-3.5" /> Headless CMS &amp; Staging QA
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold">
            OxygenWiFi.id Content Management &amp; CRM Console
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl">
            Kelola Hero Banner Carousel, harga paket, artikel News, FAQ, serta verifikasi Leads,
            Pengaduan, dan Event Analitik secara langsung.
          </p>
        </div>
      </section>

      <div className="oxy-container mt-8">
        <AdminCmsClient initialCms={cms} />
      </div>
    </div>
  );
}
