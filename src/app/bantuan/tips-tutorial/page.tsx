import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ChevronRight, Home } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG } from '@/lib/site-config';
import { toIsoDateWib, toJsonLd } from '@/lib/structured-data';
import {
  ONT_TUTORIAL_GUIDES,
  TIPS_HUB_FAQS,
  VIDEO_TUTORIALS,
} from '@/data/tipsTutorial';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { TipsTutorialClient } from '@/components/TipsTutorialClient';

export const dynamic = 'force-dynamic';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const CANONICAL_URL = `${BASE_URL}/bantuan/tips-tutorial`;

export const metadata: Metadata = {
  title: {
    absolute: 'Tips & Tutorial WiFi & Setting ONT | OxygenWiFi.id',
  },
  description:
    'Panduan setting ONT Dasan, Huawei, dan ZTE (ganti SSID, password WiFi, batas user), optimasi dual band, serta 14 video tutorial resmi OxygenWiFi.id.',
  keywords: [
    'tips tutorial oxygen wifi',
    'setting ont dasan huawei zte',
    'ganti password wifi oxygen',
    'troubleshoot internet lambat oxygen',
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Tips & Tutorial WiFi & Setting ONT | OxygenWiFi.id',
    description:
      'Panduan setting ONT Dasan, Huawei, ZTE (ubah SSID, password, batas user), optimasi sinyal Dual Band, & 14 video tutorial troubleshoot OxygenWiFi.id.',
    url: CANONICAL_URL,
    siteName: SITE_CONFIG.brandName,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/images/banners/banner-stream-400.webp`,
        width: 1280,
        height: 714,
        alt: 'Tips & Tutorial Setting ONT dan Jaringan WiFi OxygenWiFi.id',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tips & Tutorial WiFi & Setting ONT | OxygenWiFi.id',
    description:
      'Panduan lengkap setting ONT Dasan, Huawei, ZTE & 14 video troubleshoot WiFi OxygenWiFi.id.',
    images: [`${BASE_URL}/images/banners/banner-stream-400.webp`],
  },
};

export default async function TipsTutorialPage() {
  const cms = await readCmsStore();

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Tips & Tutorial', item: CANONICAL_URL },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${CANONICAL_URL}#collection`,
        name: 'Tips & Tutorial WiFi Rumah dan Setting Modem ONT | OxygenWiFi.id',
        description:
          'Pusat panduan mandiri setting ONT Dasan, Huawei, ZTE serta galeri 14 video tutorial troubleshoot dan billing resmi OxygenWiFi.id.',
        url: CANONICAL_URL,
        dateModified: toIsoDateWib('2026-12-22'),
        inLanguage: 'id-ID',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ONT_TUTORIAL_GUIDES.map((guide, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: guide.title,
            url: `${CANONICAL_URL}/${guide.slug}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${CANONICAL_URL}#faq`,
        mainEntity: TIPS_HUB_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(schemaGraph) }}
      />

      <PageHeroBanner
        badgeText="Panduan Mandiri & Video Tutorial"
        badgeIcon={<BookOpen className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Tips & Tutorial"
        subtitle="Pelajari langkah setting modem ONT Dasan, Huawei, dan ZTE, optimasi sinyal dual band, hingga 14 video panduan troubleshoot dan pembayaran resmi."
        bgImage="/images/banners/banner-stream-400.jpg"
      />

      <div className="oxy-container pt-6">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-600">
          <Link href="/" className="inline-flex items-center gap-1 font-semibold hover:text-[#C23B00]">
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Beranda</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-extrabold text-slate-900">Tips &amp; Tutorial</span>
        </nav>

        <TipsTutorialClient
          ontGuides={ONT_TUTORIAL_GUIDES}
          cmsTutorials={cms.tutorials}
          videos={VIDEO_TUTORIALS}
          faqs={TIPS_HUB_FAQS}
        />
      </div>
    </div>
  );
}
