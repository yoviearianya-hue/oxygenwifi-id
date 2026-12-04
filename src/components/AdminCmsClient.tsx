'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  CheckCircle2,
  Database,
  ExternalLink,
  HelpCircle,
  Lock,
  Newspaper,
  Package,
  Plus,
  RotateCcw,
  Save,
  Sliders,
  Users,
} from 'lucide-react';
import type { CmsDataStore, SubscriptionLead, SupportTicket } from '@/types/cms';
import { getStagingAnalyticsLog, type TrackedEventRecord } from '@/lib/analytics';
import { formatIdr } from '@/lib/site-config';

type AdminTab = 'hero' | 'packages' | 'news' | 'faqs' | 'leads' | 'tickets' | 'analytics';

export function AdminCmsClient({ initialCms }: { initialCms: CmsDataStore }) {
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState<AdminTab>('packages');
  const [cms, setCms] = useState<CmsDataStore>(initialCms);
  const [leads, setLeads] = useState<SubscriptionLead[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [analyticsLog, setAnalyticsLog] = useState<TrackedEventRecord[]>([]);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Quick Add Forms
  const [newFaqTopic, setNewFaqTopic] = useState<CmsDataStore['faqs'][0]['topic']>('Pendaftaran');
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');

  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsExcerpt, setNewNewsExcerpt] = useState('');
  const [newNewsCategory, setNewNewsCategory] =
    useState<CmsDataStore['news'][0]['category']>('Pengumuman');

  const fetchRuntimeData = async (activePin: string) => {
    try {
      const [leadsRes, ticketsRes] = await Promise.all([
        fetch('/server/leads', { headers: { 'x-cms-pin': activePin } }),
        fetch('/server/tickets', { headers: { 'x-cms-pin': activePin } }),
      ]);
      if (!leadsRes.ok || !ticketsRes.ok) {
        const status = !leadsRes.ok ? leadsRes.status : ticketsRes.status;
        if (status === 429) {
          setErrorMsg('Terlalu banyak percobaan PIN gagal. Silakan coba lagi beberapa menit lagi.');
        } else if (status === 503) {
          setErrorMsg('CMS_ADMIN_PIN belum dikonfigurasi pada environment server Hostinger.');
        } else {
          setErrorMsg('PIN Admin CMS salah atau tidak valid.');
        }
        return false;
      }
      const leadsJson = await leadsRes.json();
      const ticketsJson = await ticketsRes.json();
      setLeads(leadsJson.leads || []);
      setTickets(ticketsJson.tickets || []);
      setAnalyticsLog(getStagingAnalyticsLog());
      return true;
    } catch {
      setErrorMsg('Gagal memuat data admin.');
      return false;
    }
  };

  useEffect(() => {
    setAnalyticsLog(getStagingAnalyticsLog());
  }, [tab]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const ok = await fetchRuntimeData(pin);
    if (ok) {
      setUnlocked(true);
    }
  };

  const saveCms = async (nextCms: CmsDataStore, msg = 'Perubahan CMS berhasil disimpan LIVE!') => {
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      const res = await fetch('/server/cms', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-cms-pin': pin,
        },
        body: JSON.stringify({ action: 'update', data: nextCms }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || 'Gagal menyimpan CMS.');
      } else {
        setCms(json.cms as CmsDataStore);
        setStatusMsg(msg);
      }
    } catch {
      setErrorMsg('Kendala koneksi saat menyimpan CMS.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefault = async () => {
    setSaving(true);
    setStatusMsg('');
    try {
      const res = await fetch('/server/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-cms-pin': pin },
        body: JSON.stringify({ action: 'reset' }),
      });
      const json = await res.json();
      if (res.ok) {
        setCms(json.cms as CmsDataStore);
        setStatusMsg('Seluruh data CMS dikembalikan ke default baseline PRD.');
      }
    } finally {
      setSaving(false);
    }
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto rounded-3xl bg-white p-8 border border-slate-200 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-amber-400">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-[#1A1D20]">
          Headless CMS &amp; Staging Console
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Masukkan PIN Staging CMS untuk mengelola banner hero, harga paket, berita, FAQ, dan
          memantau leads masuk tanpa deployment ulang.
        </p>

        <form onSubmit={handleUnlock} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              PIN Admin CMS
            </label>
            <input
              type="password"
              value={pin}
              required
              autoComplete="current-password"
              placeholder="Masukkan PIN Admin CMS dari server"
              onChange={(e) => setPin(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-[#FF5500] focus:bg-white focus:outline-none"
            />
          </div>
          {errorMsg && <p className="text-xs font-bold text-red-600">{errorMsg}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#FF5500] py-3 text-sm font-extrabold text-white hover:bg-[#E04800]"
          >
            Buka CMS Staging Console
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="rounded-2xl bg-white p-4 sm:p-5 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'packages', label: `Paket & Harga (${cms.packages.length})`, icon: Package },
            { id: 'hero', label: `Hero Carousel (${cms.hero_slides.length})`, icon: Sliders },
            { id: 'news', label: `News (${cms.news.length})`, icon: Newspaper },
            { id: 'faqs', label: `FAQ (${cms.faqs.length})`, icon: HelpCircle },
            { id: 'leads', label: `Leads (${leads.length})`, icon: Users },
            { id: 'tickets', label: `Pengaduan (${tickets.length})`, icon: Database },
            { id: 'analytics', label: `Event QA (${analyticsLog.length})`, icon: Activity },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as AdminTab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors ${
                  tab === t.id
                    ? 'bg-[#FF5500] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#FF5500]"
          >
            Lihat Portal <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleResetDefault()}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Baseline
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-300 px-5 py-3 text-xs font-extrabold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-2xl bg-red-50 border border-red-200 px-5 py-3 text-xs font-extrabold text-red-800">
          {errorMsg}
        </div>
      )}

      {/* TAB: PACKAGES */}
      {tab === 'packages' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#1A1D20]">
                Kelola Harga, Kecepatan &amp; Status Paket
              </h2>
              <p className="text-xs text-slate-500">
                Ubah harga atau kecepatan lalu klik Simpan — langsung tampil di seluruh halaman
                katalog tanpa redeploy!
              </p>
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveCms(cms, 'Daftar Paket & Harga berhasil diperbarui!')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5500] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#E04800]"
            >
              <Save className="h-4 w-4" /> Simpan Semua Paket
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase">
                  <th className="py-2.5 pr-3">Nama Paket</th>
                  <th className="py-2.5 pr-3">Kategori</th>
                  <th className="py-2.5 pr-3">Speed (Mbps)</th>
                  <th className="py-2.5 pr-3">Harga (IDR)</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cms.packages.map((pkg, idx) => (
                  <tr key={pkg.id}>
                    <td className="py-2.5 pr-3 font-bold text-slate-900">
                      <input
                        type="text"
                        value={pkg.name}
                        onChange={(e) => {
                          const next = [...cms.packages];
                          next[idx] = { ...pkg, name: e.target.value };
                          setCms({ ...cms, packages: next });
                        }}
                        className="w-full min-w-[180px] rounded-lg border border-slate-200 px-2.5 py-1.5 font-bold"
                      />
                    </td>
                    <td className="py-2.5 pr-3 text-slate-500 uppercase font-semibold">
                      {pkg.category}
                    </td>
                    <td className="py-2.5 pr-3">
                      <input
                        type="number"
                        value={pkg.speed_mbps}
                        onChange={(e) => {
                          const next = [...cms.packages];
                          next[idx] = { ...pkg, speed_mbps: Number(e.target.value) };
                          setCms({ ...cms, packages: next });
                        }}
                        className="w-24 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono"
                      />
                    </td>
                    <td className="py-2.5 pr-3">
                      <input
                        type="number"
                        value={pkg.price_idr}
                        onChange={(e) => {
                          const next = [...cms.packages];
                          next[idx] = { ...pkg, price_idr: Number(e.target.value) };
                          setCms({ ...cms, packages: next });
                        }}
                        className="w-32 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono"
                      />
                    </td>
                    <td className="py-2.5">
                      <select
                        value={pkg.status}
                        onChange={(e) => {
                          const next = [...cms.packages];
                          next[idx] = {
                            ...pkg,
                            status: e.target.value as 'active' | 'inactive',
                          };
                          setCms({ ...cms, packages: next });
                        }}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 font-bold"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: HERO CAROUSEL */}
      {tab === 'hero' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#1A1D20]">
                Manajemen Hero Banner Carousel ({cms.hero_slides.length} Kampanye)
              </h2>
              <p className="text-xs text-slate-500">
                Atur urutan, judul kampanye, dan status tayang aktif pada beranda.
              </p>
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => void saveCms(cms, 'Hero Banner Carousel berhasil diperbarui!')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5500] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#E04800]"
            >
              <Save className="h-4 w-4" /> Simpan Carousel
            </button>
          </div>

          <div className="space-y-3">
            {cms.hero_slides.map((slide, idx) => (
              <div
                key={slide.id}
                className="rounded-2xl border border-slate-200 p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
              >
                <div className="md:col-span-1">
                  <label className="text-[10px] font-bold text-slate-400 block">Urutan</label>
                  <input
                    type="number"
                    value={slide.order}
                    onChange={(e) => {
                      const next = [...cms.hero_slides];
                      next[idx] = { ...slide, order: Number(e.target.value) };
                      setCms({ ...cms, hero_slides: next });
                    }}
                    className="w-16 rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-mono"
                  />
                </div>
                <div className="md:col-span-4">
                  <label className="text-[10px] font-bold text-slate-400 block">
                    Judul Kampanye
                  </label>
                  <input
                    type="text"
                    value={slide.title}
                    onChange={(e) => {
                      const next = [...cms.hero_slides];
                      next[idx] = { ...slide, title: e.target.value };
                      setCms({ ...cms, hero_slides: next });
                    }}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold"
                  />
                </div>
                <div className="md:col-span-5">
                  <label className="text-[10px] font-bold text-slate-400 block">Subjudul</label>
                  <input
                    type="text"
                    value={slide.subtitle}
                    onChange={(e) => {
                      const next = [...cms.hero_slides];
                      next[idx] = { ...slide, subtitle: e.target.value };
                      setCms({ ...cms, hero_slides: next });
                    }}
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="md:col-span-2 flex items-center justify-end gap-2">
                  <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={slide.active}
                      onChange={(e) => {
                        const next = [...cms.hero_slides];
                        next[idx] = { ...slide, active: e.target.checked };
                        setCms({ ...cms, hero_slides: next });
                      }}
                      className="h-4 w-4 accent-[#FF5500]"
                    />
                    Tayang
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: NEWS */}
      {tab === 'news' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-6">
          <h2 className="text-lg font-extrabold text-[#1A1D20]">
            Terbitkan Berita / Pengumuman Baru
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Judul Berita *"
              value={newNewsTitle}
              onChange={(e) => setNewNewsTitle(e.target.value)}
              className="md:col-span-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <select
              value={newNewsCategory}
              onChange={(e) =>
                setNewNewsCategory(e.target.value as CmsDataStore['news'][0]['category'])
              }
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <option>Pengumuman</option>
              <option>Produk</option>
              <option>Ekspansi Jaringan</option>
              <option>Siaran Pers</option>
              <option>Lifestyle</option>
            </select>
            <textarea
              rows={2}
              placeholder="Ringkasan & isi artikel berita *"
              value={newNewsExcerpt}
              onChange={(e) => setNewNewsExcerpt(e.target.value)}
              className="md:col-span-3 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="button"
            disabled={!newNewsTitle.trim() || !newNewsExcerpt.trim() || saving}
            onClick={() => {
              const slug = newNewsTitle
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
              const nextCms: CmsDataStore = {
                ...cms,
                news: [
                  {
                    id: `news-${Date.now()}`,
                    slug: `${slug}-${Date.now().toString().slice(-4)}`,
                    title: newNewsTitle.trim(),
                    category: newNewsCategory,
                    published_at: new Date().toISOString().slice(0, 10),
                    author: 'Admin CMS OxygenWiFi.id',
                    excerpt: newNewsExcerpt.trim(),
                    cover_image: '/images/oxygen/news-1.jpg',
                    read_time_minutes: 3,
                    content_paragraphs: [newNewsExcerpt.trim()],
                  },
                  ...cms.news,
                ],
              };
              setNewNewsTitle('');
              setNewNewsExcerpt('');
              void saveCms(nextCms, 'Artikel berita baru berhasil diterbitkan!');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5500] px-5 py-2.5 text-xs font-extrabold text-white disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Terbitkan ke Halaman News
          </button>

          <div className="pt-4 border-t border-slate-100 space-y-2">
            {cms.news.map((n) => (
              <div
                key={n.id}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs"
              >
                <div>
                  <span className="font-extrabold text-[#FF5500] mr-2">[{n.category}]</span>
                  <span className="font-bold text-slate-900">{n.title}</span>
                </div>
                <span className="text-slate-400">{n.published_at}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: FAQS */}
      {tab === 'faqs' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-5">
          <h2 className="text-lg font-extrabold text-[#1A1D20]">Tambah Item FAQ Baru</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select
              value={newFaqTopic}
              onChange={(e) =>
                setNewFaqTopic(e.target.value as CmsDataStore['faqs'][0]['topic'])
              }
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <option>Pendaftaran</option>
              <option>Pemasangan</option>
              <option>Pembayaran</option>
              <option>Teknis &amp; Gangguan</option>
              <option>Apartemen &amp; Close Area</option>
            </select>
            <input
              type="text"
              placeholder="Pertanyaan FAQ *"
              value={newFaqQuestion}
              onChange={(e) => setNewFaqQuestion(e.target.value)}
              className="md:col-span-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Jawaban lengkap *"
              value={newFaqAnswer}
              onChange={(e) => setNewFaqAnswer(e.target.value)}
              className="md:col-span-3 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="button"
            disabled={!newFaqQuestion.trim() || !newFaqAnswer.trim() || saving}
            onClick={() => {
              const nextCms: CmsDataStore = {
                ...cms,
                faqs: [
                  {
                    id: `faq-${Date.now()}`,
                    topic: newFaqTopic,
                    question: newFaqQuestion.trim(),
                    answer: newFaqAnswer.trim(),
                  },
                  ...cms.faqs,
                ],
              };
              setNewFaqQuestion('');
              setNewFaqAnswer('');
              void saveCms(nextCms, 'Item FAQ baru berhasil dipublikasikan!');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5500] px-5 py-2.5 text-xs font-extrabold text-white disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Tambah FAQ
          </button>

          <div className="pt-4 border-t border-slate-100 space-y-2">
            {cms.faqs.map((f) => (
              <div key={f.id} className="rounded-xl bg-slate-50 px-4 py-3 text-xs">
                <span className="font-extrabold text-[#FF5500] mr-2">[{f.topic}]</span>
                <span className="font-bold text-slate-900">{f.question}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: LEADS */}
      {tab === 'leads' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#1A1D20]">
              Data Leads Pendaftaran &amp; Waiting List (CRM API)
            </h2>
            <button
              type="button"
              onClick={() => void fetchRuntimeData(pin)}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold"
            >
              Muat Ulang
            </button>
          </div>
          {leads.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              Belum ada pendaftaran masuk. Coba kirim formulir di halaman{' '}
              <Link href="/berlangganan" className="text-[#FF5500] font-bold underline">
                Berlangganan
              </Link>
              .
            </p>
          ) : (
            <div className="space-y-3">
              {leads.map((lead) => (
                <div
                  key={lead.lead_id}
                  className="rounded-2xl border border-slate-200 p-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-extrabold text-[#FF5500]">
                        {lead.lead_id}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-bold uppercase">
                        {lead.lead_type} • {lead.segment}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-bold ${
                          lead.coverage_status === 'covered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {lead.coverage_status}
                      </span>
                    </div>
                    <div className="font-extrabold text-sm text-slate-900">
                      {lead.full_name} ({lead.phone_whatsapp}) — {lead.selected_package_name}
                    </div>
                    <div className="text-slate-500">{lead.installation_address}</div>
                  </div>
                  <div className="text-slate-400 text-[11px] shrink-0">
                    {new Date(lead.created_at).toLocaleString('id-ID')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: TICKETS */}
      {tab === 'tickets' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-4">
          <h2 className="text-lg font-extrabold text-[#1A1D20]">
            Tiket Pengaduan &amp; Pesan Pelanggan
          </h2>
          {tickets.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              Belum ada tiket pengaduan. Coba kirim melalui Chat Widget &quot;Layanan Pengaduan&quot;
              atau halaman Hubungi Kami.
            </p>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <div key={t.ticket_id} className="rounded-2xl border border-slate-200 p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-extrabold text-[#FF5500]">{t.ticket_id}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-bold">{t.channel}</span>
                  </div>
                  <div className="mt-1 font-extrabold text-sm text-slate-900">
                    {t.full_name} ({t.phone_whatsapp}) — {t.topic}
                  </div>
                  <p className="mt-1 text-slate-600">{t.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB: ANALYTICS EVENT LOG */}
      {tab === 'analytics' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#1A1D20]">
                Log Event GA4 / GTM &amp; Meta Pixel (PRD 7.4 QA)
              </h2>
              <p className="text-xs text-slate-500">
                Memantau event konversi secara live dari sesi browser Anda (select_segment_hero,
                view_package_detail, submit_subscription_lead, open_chat_widget, click_whatsapp).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAnalyticsLog(getStagingAnalyticsLog())}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold"
            >
              Refresh Event
            </button>
          </div>

          {analyticsLog.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              Belum ada event tercatat di sesi ini. Klik Cari Paket Internet atau Chat WhatsApp /
              Widget untuk melihat event masuk di sini.
            </p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {analyticsLog.map((ev, i) => (
                <div
                  key={`${ev.timestamp}-${i}`}
                  className="rounded-xl bg-slate-950 text-slate-200 p-3 font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <span className="text-[#FF6B24] font-bold">{ev.event}</span>{' '}
                    <span className="text-slate-400">{JSON.stringify(ev.params)}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0">
                    {new Date(ev.timestamp).toLocaleTimeString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <p className="text-right text-[11px] text-slate-400">
        Terakhir disimpan CMS: {new Date(cms.updated_at).toLocaleString('id-ID')} • Harga mulai{' '}
        {formatIdr(Math.min(...cms.packages.map((p) => p.price_idr)))}
      </p>
    </div>
  );
}
