import React from 'react';
import type { Metadata } from 'next';
import { HelpCircle } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { toJsonLd } from '@/lib/structured-data';
import { FaqAccordionClient } from '@/components/FaqAccordionClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'FAQ — Pertanyaan yang Sering Diajukan',
  description:
    'Temukan jawaban cepat seputar paket Perumahan Stream 75–400 Mbps, Prabayar Apartemen & Close Area, Promo Oxygen Circle Rp 100.000, dan Jaminan Pengembalian Dana 100% OxygenWiFi.id.',
  alternates: {
    canonical: 'https://oxygenwifi.id/faq-pemasangan',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default async function FaqPage() {
  const cms = await readCmsStore();
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cms.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }}
      />
      <PageHeroBanner
        badgeText="Frequently Asked Questions"
        badgeIcon={<HelpCircle className="h-3.5 w-3.5" />}
        title="Pertanyaan yang Sering Diajukan (FAQ)"
        subtitle="Dikelompokkan berdasarkan topik Pendaftaran, Pemasangan, Pembayaran, Teknis & Gangguan, serta Apartemen & Close Area."
        bgImage="/images/banners/hero-main-bg.jpg"
      />
      <div className="oxy-container mt-10 max-w-4xl">
        <FaqAccordionClient faqs={cms.faqs} />
      </div>
    </div>
  );
}
