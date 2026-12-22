'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronDown,
  Clock,
  ExternalLink,
  HelpCircle,
  MessageCircle,
  Monitor,
  Play,
  Router,
  Search,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import type { TutorialArticle } from '@/types/cms';
import type {
  OntFaqItem,
  OntTutorialGuide,
  VideoTutorialCategory,
  VideoTutorialItem,
} from '@/data/tipsTutorial';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { TawkChatButton } from '@/components/TawkChatButton';
import { WhatsAppLogo } from '@/components/BrandLogos';

interface TipsTutorialClientProps {
  ontGuides: OntTutorialGuide[];
  cmsTutorials: TutorialArticle[];
  videos: VideoTutorialItem[];
  faqs: OntFaqItem[];
}

const GUIDE_FILTER_TABS = [
  { id: 'all', label: 'Semua Panduan' },
  { id: 'ont', label: 'Setting Modem ONT (Dasan / Huawei / ZTE)' },
  { id: 'general', label: 'Optimasi WiFi & Layanan' },
] as const;

const VIDEO_CATEGORIES: Array<'Semua' | VideoTutorialCategory> = [
  'Semua',
  'Troubleshoot & Jaringan',
  'Setting Modem ONT',
  'Billing & Pembayaran',
  'Layanan & Edukasi',
];

export function TipsTutorialClient({
  ontGuides,
  cmsTutorials,
  videos,
  faqs,
}: TipsTutorialClientProps) {
  const [guideQuery, setGuideQuery] = useState('');
  const [guideTab, setGuideTab] = useState<'all' | 'ont' | 'general'>('all');

  const [videoQuery, setVideoQuery] = useState('');
  const [videoCategory, setVideoCategory] = useState<'Semua' | VideoTutorialCategory>('Semua');
  const [activeVideoId, setActiveVideoId] = useState<string>(videos[0]?.youtubeId ?? 'v_GKX_AJlJ4');
  const [isPlayerLoaded, setIsPlayerLoaded] = useState<boolean>(false);

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const normalizedGuideQuery = guideQuery.trim().toLowerCase();

  const filteredOntGuides = useMemo(() => {
    if (guideTab === 'general') return [];
    if (!normalizedGuideQuery) return ontGuides;
    return ontGuides.filter((guide) =>
      `${guide.brand} ${guide.title} ${guide.summary} ${guide.gatewayIp} ${guide.secondaryKeywords.join(' ')}`
        .toLowerCase()
        .includes(normalizedGuideQuery)
    );
  }, [guideTab, normalizedGuideQuery, ontGuides]);

  const filteredCmsTutorials = useMemo(() => {
    if (guideTab === 'ont') return [];
    if (!normalizedGuideQuery) return cmsTutorials;
    return cmsTutorials.filter((tut) =>
      `${tut.title} ${tut.category} ${tut.summary} ${tut.steps.map((s) => `${s.title} ${s.detail}`).join(' ')}`
        .toLowerCase()
        .includes(normalizedGuideQuery)
    );
  }, [cmsTutorials, guideTab, normalizedGuideQuery]);

  const filteredVideos = useMemo(() => {
    const q = videoQuery.trim().toLowerCase();
    return videos.filter((vid) => {
      if (videoCategory !== 'Semua' && vid.category !== videoCategory) return false;
      if (!q) return true;
      return `${vid.title} ${vid.originalRefTitle} ${vid.category} ${vid.summary}`
        .toLowerCase()
        .includes(q);
    });
  }, [videoCategory, videoQuery, videos]);

  const activeVideo =
    videos.find((v) => v.youtubeId === activeVideoId) ?? filteredVideos[0] ?? videos[0];

  const handleSelectVideo = (youtubeId: string) => {
    setActiveVideoId(youtubeId);
    setIsPlayerLoaded(true);
  };

  const totalGuidesFound = filteredOntGuides.length + filteredCmsTutorials.length;

  return (
    <div className="space-y-12">
      {/* Bagian 1: Search & Filter Panduan Setting Modem + Optimasi */}
      <section aria-labelledby="panduan-setting-heading" className="space-y-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
                Panduan Teknis Terstruktur
              </p>
              <h2
                id="panduan-setting-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
              >
                Cari Tips &amp; Panduan Setting Modem ONT
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                Ketik merek modem Anda (Dasan, Huawei, ZTE), kata kunci SSID, password WiFi,
                atau cara membatasi jumlah perangkat yang terhubung.
              </p>
            </div>

            <div className="relative w-full lg:w-96 shrink-0">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={guideQuery}
                onChange={(e) => setGuideQuery(e.target.value)}
                aria-label="Cari tips dan panduan modem ONT"
                placeholder="Cari tips: Dasan, Huawei, ZTE, Dual Band..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF5500] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5500]/20"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {GUIDE_FILTER_TABS.map((tab) => {
              const active = guideTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setGuideTab(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                    active
                      ? 'bg-[#C23B00] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kartu Khusus 3 Merek Modem ONT (Dasan, Huawei, ZTE) */}
        {filteredOntGuides.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredOntGuides.map((guide) => (
              <article
                key={guide.id}
                className="rounded-3xl bg-white border border-slate-200 p-6 shadow-xs hover:border-[#FF5500]/60 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-[#C23B00] border border-orange-200">
                      <Router className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>ONT {guide.brand}</span>
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 font-mono">
                      {guide.gatewayIp}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-[#1A1D20] leading-snug">
                    <Link
                      href={`/bantuan/tips-tutorial/${guide.slug}`}
                      className="hover:text-[#C23B00] transition-colors"
                    >
                      {guide.shortTitle}: Ubah SSID, Sandi &amp; Batas User
                    </Link>
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {guide.summary}
                  </p>

                  <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 text-xs space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500 font-semibold">Login Default:</span>
                      <span className="font-mono font-bold text-slate-900">
                        {guide.defaultUsername} / {guide.brand === 'Dasan' ? guide.defaultPassword : 'user'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500 font-semibold">Pita WiFi:</span>
                      <span className="font-bold text-slate-800">2.4 GHz &amp; 5 GHz</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500 font-semibold">Estimasi Baca:</span>
                      <span className="font-bold text-slate-800">{guide.readTimeMinutes} menit</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    href={`/bantuan/tips-tutorial/${guide.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C23B00] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
                  >
                    <span>Buka Panduan Lengkap {guide.brand}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tabel Referensi Cepat Login & Menu Modem ONT */}
        {guideTab !== 'general' && !normalizedGuideQuery && (
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#1A1D20]">
                  Ringkasan Akses Login &amp; Pembatasan User ONT Oxygen.id
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Cocokkan merek modem yang terpasang di rumah sebelum membuka halaman konfigurasi.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1 shrink-0">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Jangan Tekan Tombol Reset Fisik</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                    <th className="py-3 px-4 font-extrabold">Merek Modem ONT</th>
                    <th className="py-3 px-4 font-extrabold">Alamat IP Gateway</th>
                    <th className="py-3 px-4 font-extrabold">Username / Password Default</th>
                    <th className="py-3 px-4 font-extrabold">Menu Ubah WiFi &amp; Batas User</th>
                    <th className="py-3 px-4 font-extrabold">Panduan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">ONT Dasan</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#C23B00]">192.168.55.1</td>
                    <td className="py-3.5 px-4 font-mono">admin / oxygen</td>
                    <td className="py-3.5 px-4">
                      Wi-Fi Setup → WiFi 2.4GHz / 5GHz Settings (Station Number 0–32)
                    </td>
                    <td className="py-3.5 px-4">
                      <Link
                        href="/bantuan/tips-tutorial/tutorial-setting-ont-dasan"
                        className="font-extrabold text-[#C23B00] hover:underline whitespace-nowrap"
                      >
                        Lihat Langkah →
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">ONT Huawei</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#C23B00]">192.168.100.1</td>
                    <td className="py-3.5 px-4 font-mono">user / user (atau stiker bawah)</td>
                    <td className="py-3.5 px-4">
                      Advanced → Wlan → 2.4GHz / 5GHz Basic Network (Max 1–32)
                    </td>
                    <td className="py-3.5 px-4">
                      <Link
                        href="/bantuan/tips-tutorial/tutorial-setting-ont-huawei"
                        className="font-extrabold text-[#C23B00] hover:underline whitespace-nowrap"
                      >
                        Lihat Langkah →
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">ONT ZTE</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#C23B00]">192.168.1.1</td>
                    <td className="py-3.5 px-4 font-mono">user / user</td>
                    <td className="py-3.5 px-4">
                      Network → Wlan (Single Band) / Local Network → WLAN Basic SSID1 &amp; SSID5
                    </td>
                    <td className="py-3.5 px-4">
                      <Link
                        href="/bantuan/tips-tutorial/tutorial-setting-ont-zte"
                        className="font-extrabold text-[#C23B00] hover:underline whitespace-nowrap"
                      >
                        Lihat Langkah →
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Panduan Tambahan dari CMS Store */}
        {filteredCmsTutorials.length > 0 && (
          <div className="space-y-5">
            {filteredCmsTutorials.map((tut) => (
              <article
                key={tut.id}
                className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-xs"
              >
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="rounded-full bg-orange-50 px-3 py-1 font-extrabold text-[#C23B00]">
                    {tut.category}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-600">
                    Level: {tut.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {tut.read_time_minutes} mnt
                  </span>
                </div>

                <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#1A1D20]">
                  {tut.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{tut.summary}</p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {tut.steps.map((st, idx) => (
                    <div
                      key={st.title}
                      className="rounded-2xl bg-slate-50 p-5 border border-slate-200/80"
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#C23B00] text-xs font-extrabold text-white">
                        {idx + 1}
                      </span>
                      <h4 className="mt-3 text-sm font-extrabold text-slate-900">{st.title}</h4>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {totalGuidesFound === 0 && (
          <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-base font-extrabold text-slate-900">
              Tidak ada panduan yang cocok dengan &ldquo;{guideQuery}&rdquo;
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Coba kata kunci seperti Dasan, Huawei, ZTE, Dual Band, atau Oxygen Circle.
            </p>
            <button
              type="button"
              onClick={() => {
                setGuideQuery('');
                setGuideTab('all');
              }}
              className="mt-4 cursor-pointer rounded-full bg-slate-900 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 transition-colors"
            >
              Reset Pencarian Panduan
            </button>
          </div>
        )}
      </section>

      {/* Bagian 2: Galeri Pemutar Video Tutorial Resmi (14 Video) */}
      <section
        id="video-tutorial"
        aria-labelledby="video-tutorial-heading"
        className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
              Video Panduan Visual Resmi
            </p>
            <h2
              id="video-tutorial-heading"
              className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1A1D20]"
            >
              Video Tutorial Troubleshoot, Modem &amp; Cara Bayar ({videos.length} Video)
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
              Pilih topik dari daftar sebelah kanan untuk memutar panduan langsung di halaman ini
              tanpa berpindah situs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {VIDEO_CATEGORIES.map((cat) => {
              const active = videoCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVideoCategory(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#C23B00] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Pemutar Utama */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-950 border border-slate-200 shadow-sm">
              {isPlayerLoaded ? (
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayerLoaded(true)}
                  aria-label={`Putar video tutorial: ${activeVideo.title}`}
                  className="group relative h-full w-full cursor-pointer text-left"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`}
                    alt={`Thumbnail video tutorial ${activeVideo.title}`}
                    width={480}
                    height={360}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FF5500] text-white shadow-lg group-hover:scale-105 transition-transform">
                      <Play className="h-7 w-7 fill-white ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="mt-3 rounded-full bg-slate-950/80 px-4 py-1.5 text-xs font-extrabold text-white backdrop-blur-xs">
                      Klik untuk Memutar Video Tutorial
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-orange-100 px-3 py-1 font-extrabold text-[#C23B00]">
                    {activeVideo.category}
                  </span>
                  <span className="text-slate-600 font-semibold">{activeVideo.publishedLabel}</span>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-slate-700 hover:text-[#C23B00] transition-colors"
                >
                  <span>Buka di YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-[#1A1D20]">
                {activeVideo.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeVideo.summary}
              </p>
            </div>
          </div>

          {/* Playlist & Pencarian Video */}
          <div className="lg:col-span-5 rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                <Monitor className="h-4 w-4 text-[#C23B00]" aria-hidden="true" />
                <span>Video Lainnya</span>
              </h3>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold text-slate-700 border border-slate-200">
                {filteredVideos.length} video
              </span>
            </div>

            <div className="relative mb-3">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={videoQuery}
                onChange={(e) => setVideoQuery(e.target.value)}
                aria-label="Cari video tutorial"
                placeholder="Cari video: port LAN, slow connection, bayar..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF5500] focus:outline-none focus:ring-2 focus:ring-[#FF5500]/20"
              />
            </div>

            <div className="space-y-2.5 max-h-[430px] overflow-y-auto pr-1">
              {filteredVideos.length > 0 ? (
                filteredVideos.map((vid) => {
                  const isActive = vid.youtubeId === activeVideo.youtubeId;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => handleSelectVideo(vid.youtubeId)}
                      className={`w-full cursor-pointer rounded-xl p-2.5 text-left transition-all border flex items-start gap-3 ${
                        isActive
                          ? 'bg-orange-50/90 border-[#FF5500] shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="relative shrink-0 w-28 aspect-video rounded-lg overflow-hidden bg-slate-200">
                        <img
                          src={`https://i.ytimg.com/vi/${vid.youtubeId}/mqdefault.jpg`}
                          alt={`Preview ${vid.title}`}
                          width={320}
                          height={180}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-1 right-1 inline-flex h-5 w-5 items-center justify-center rounded-full ${
                            isActive ? 'bg-[#C23B00] text-white' : 'bg-slate-900/80 text-white'
                          }`}
                        >
                          <Play className="h-2.5 w-2.5 fill-current" />
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-extrabold leading-snug line-clamp-2 ${
                            isActive ? 'text-[#C23B00]' : 'text-slate-900'
                          }`}
                        >
                          {vid.title}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                          <span className="font-semibold text-slate-700">{vid.category}</span>
                          <span aria-hidden="true">•</span>
                          <span>{vid.publishedLabel}</span>
                        </div>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="rounded-xl bg-white border border-slate-200 p-6 text-center text-xs text-slate-600">
                  Video dengan kata kunci tersebut tidak ditemukan.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bagian 3: Tautan Terkait & FAQ Tips Tutorial */}
      <section aria-labelledby="tips-faq-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C23B00]">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>Tanya Jawab Seputar Setting Modem</span>
          </div>
          <h2 id="tips-faq-heading" className="mt-1.5 text-2xl font-extrabold text-[#1A1D20]">
            FAQ Tips &amp; Pengaturan ONT
          </h2>

          <div className="mt-5 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full cursor-pointer px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-100/70 transition-colors"
                  >
                    <span className="text-sm font-extrabold text-slate-900">{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-xs space-y-3">
            <h3 className="text-base font-extrabold text-[#1A1D20]">
              Alat &amp; Halaman Terkait
            </h3>
            <Link
              href="/kalkulator-wifi"
              className="flex items-start gap-3 rounded-2xl border border-slate-200 p-3.5 hover:border-[#C23B00] hover:bg-orange-50/40 transition-colors"
            >
              <Calculator className="h-5 w-5 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                  Kalkulator Kebutuhan Kecepatan WiFi
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Cek apakah batas user di modem sesuai kapasitas Mbps rumah Anda.
                </p>
              </div>
            </Link>

            <Link
              href="/paket"
              className="flex items-start gap-3 rounded-2xl border border-slate-200 p-3.5 hover:border-[#C23B00] hover:bg-orange-50/40 transition-colors"
            >
              <Wifi className="h-5 w-5 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                  Daftar Tarif &amp; Upgrade Paket Internet
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Oxylite Nataru 10–75 Mbps &amp; Paket Rumah Stream 75–400 Mbps tanpa FUP.
                </p>
              </div>
            </Link>

            <Link
              href="/bantuan/cara-bayar"
              className="flex items-start gap-3 rounded-2xl border border-slate-200 p-3.5 hover:border-[#C23B00] hover:bg-orange-50/40 transition-colors"
            >
              <BookOpen className="h-5 w-5 text-[#C23B00] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                  Panduan Pembayaran Resmi OxygenWiFi.id
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Langkah bayar tagihan melalui VA Bank, QRIS, E-Wallet, &amp; Minimarket.
                </p>
              </div>
            </Link>
          </div>

          {/* CTA Konversi */}
          <div className="rounded-3xl bg-slate-900 p-6 sm:p-7 text-white space-y-4">
            <h3 className="text-lg font-extrabold leading-snug">
              Butuh Bantuan Teknis Langsung atau Cek Jaringan Area?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Tim {SITE_CONFIG.contactPersonName} siap membantu pengecekan status modem, kendala
              login ONT, hingga cek ketersediaan ODP pemasangan baru.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <TawkChatButton
                trackingSource="tips_tutorial_chat"
                className="inline-flex items-center gap-2 rounded-full bg-[#C23B00] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#A63200] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Buka Live Chat</span>
              </TawkChatButton>
              <a
                href={buildWhatsAppUrl(
                  'Halo Yovi Oxygen, saya membaca halaman Tips & Tutorial dan membutuhkan bantuan terkait setting ONT / layanan WiFi.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-xs font-extrabold text-white hover:bg-emerald-800 transition-colors"
              >
                <WhatsAppLogo className="h-4 w-4" />
                <span>WA {SITE_CONFIG.contactPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
