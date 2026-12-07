import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cpu, MessageCircle, Zap } from 'lucide-react';
import type { PackageItem } from '@/types/cms';
import { SITE_CONFIG, formatBillingCycle, formatIdr } from '@/lib/site-config';
import { TawkChatButton } from './TawkChatButton';

export function PackageCard({ pkg }: { pkg: PackageItem }) {
  const discountPercent =
    pkg.normal_price_idr && pkg.normal_price_idr > pkg.price_idr
      ? Math.round(((pkg.normal_price_idr - pkg.price_idr) / pkg.normal_price_idr) * 100)
      : null;

  return (
    <article
      className={`relative flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 border transition-all duration-200 ${
        pkg.is_featured
          ? 'border-[#FF5500] shadow-xl shadow-orange-500/10 ring-1 ring-[#FF5500]/20'
          : 'border-slate-200/90 shadow-xs hover:border-[#FF5500] hover:shadow-lg'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            {pkg.speed_mbps > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-[#C23B00]">
                <Zap className="h-3.5 w-3.5" />
                Up to {pkg.speed_mbps} Mbps
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-xs font-extrabold text-sky-700">
                Internet Only
              </span>
            )}
          </div>
          {pkg.badge && (
            <span className="rounded-full bg-[#C23B00] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
              {pkg.badge}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-extrabold text-[#1A1D20]">{pkg.name}</h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {pkg.tagline}
        </p>

        {/* Price Block */}
        <div className="mt-5 pb-5 border-b border-slate-100">
          {pkg.normal_price_idr && (
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-slate-400 line-through">
                {formatIdr(pkg.normal_price_idr)}
              </span>
              {discountPercent && (
                <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-extrabold text-rose-700">
                  Hemat {discountPercent}%
                </span>
              )}
            </div>
          )}
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold tracking-tight text-[#1A1D20]">
              {formatIdr(pkg.price_idr)}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {formatBillingCycle(pkg.billing_cycle)}
            </span>
          </div>
        </div>

        {/* Device Badge */}
        {pkg.device_info && (
          <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
            <div className="flex items-center gap-2 text-slate-600">
              <Cpu className="h-4 w-4 text-[#C23B00] shrink-0" />
              <span>{pkg.device_info}</span>
            </div>
          </div>
        )}

        {/* Feature Checklist */}
        <ul className="mt-5 space-y-2.5">
          {pkg.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <CheckCircle2 className="h-4.5 w-4.5 text-[#C23B00] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-4 border-t border-slate-100 space-y-2.5">
        <TawkChatButton
          trackingSource="package_card_select"
          trackingParams={{ package_id: pkg.id }}
          packageName={pkg.name}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C23B00] py-3 text-sm font-extrabold text-white shadow-sm shadow-orange-500/20 hover:bg-[#A63200] transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Pilih Paket (Live Chat)</span>
        </TawkChatButton>
        {pkg.category === 'stream' && pkg.speed_mbps === 75 && (
          <Link
            href="/hot-news/promo-wifi-75-mbps-185-ribu-desember-2026"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-50/90 border border-orange-200/80 px-3 py-2 text-[11px] font-bold text-[#C23B00] hover:bg-orange-100/80 transition-colors text-center"
          >
            <span>Baca ulasan promo Stream 75 Mbps Rp 185rb</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        )}
        {pkg.category === 'apartment_mall' && (
          <Link
            href="/hot-news/solusi-wifi-apartemen-prabayar-tanpa-kontrak"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-sky-50/90 border border-sky-200/80 px-3 py-2 text-[11px] font-bold text-sky-800 hover:bg-sky-100/80 transition-colors text-center"
          >
            <span>Panduan WiFi apartemen prabayar tanpa kontrak</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

export function buildPackageJsonLd(packages: PackageItem[], categoryName: string) {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Paket ${categoryName} OxygenWiFi.id`,
    numberOfItems: packages.length,
    itemListElement: packages.map((pkg, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        '@id': `${baseUrl}/#service-${pkg.id}`,
        name: pkg.name,
        description: pkg.tagline,
        serviceType: 'Internet Fiber Optic Unlimited Tanpa FUP',
        image: `${baseUrl}/images/logo-oxygen.png`,
        brand: {
          '@type': 'Brand',
          name: SITE_CONFIG.brandName,
        },
        provider: {
          '@id': `${baseUrl}/#organization`,
        },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'IDR',
          price: pkg.price_idr,
          availability: 'https://schema.org/InStock',
          url: `${baseUrl}/berlangganan?package=${pkg.id}`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: pkg.price_idr,
            priceCurrency: 'IDR',
            unitCode: pkg.billing_cycle === 'yearly' ? 'ANN' : 'MON',
            unitText: pkg.billing_cycle === 'yearly' ? 'tahun' : 'bulan',
          },
        },
      },
    })),
  };
}
