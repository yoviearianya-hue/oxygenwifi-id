import React from 'react';
import type { Metadata } from 'next';
import { UserPlus } from 'lucide-react';
import { readCmsStore } from '@/lib/cms-store';
import { SubscriptionWizardClient } from '@/components/SubscriptionWizardClient';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    package?: string;
    category?: string;
    segment?: string;
    address?: string;
  }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasQuery = Boolean(params.package || params.category || params.segment || params.address);

  return {
    title: 'Berlangganan — Pendaftaran Pelanggan Baru OxygenWiFi.id',
    description:
      'Daftar berlangganan internet rumah dan apartemen 100% Fiber Optic OxygenWiFi.id dalam 4 langkah mudah dengan Jaminan Pengembalian Dana 100%.',
    alternates: {
      canonical: 'https://oxygenwifi.id/berlangganan',
    },
    robots: hasQuery ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function BerlanggananPage({
  searchParams,
}: {
  searchParams: Promise<{
    package?: string;
    category?: string;
    segment?: string;
    address?: string;
  }>;
}) {
  const params = await searchParams;
  const cms = await readCmsStore();

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      <PageHeroBanner
        badgeText="Registrasi Daring"
        badgeIcon={<UserPlus className="h-3.5 w-3.5" />}
        title="Berlangganan Internet Unlimited OxygenWiFi.id"
        subtitle="Lengkapi 4 langkah pendaftaran di bawah ini untuk menjadwalkan instalasi internet 100% Fiber Optic di rumah atau apartemen Anda."
        bgImage="/images/banners/hero-main-bg.jpg"
        compact
      />

      <div className="oxy-container mt-8">
        <SubscriptionWizardClient
          packages={cms.packages}
          initialPackageId={params.package}
          initialCategory={params.category}
          initialSegment={params.segment === 'apartemen' ? 'apartemen' : 'rumah'}
          initialAddress={params.address || ''}
        />
      </div>
    </div>
  );
}
