import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Halaman Tidak Ditemukan',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="bg-[#F5F7FA] min-h-[65vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-3xl bg-white p-8 border border-slate-200 text-center shadow-xs">
        <span className="inline-block rounded-full bg-orange-50 px-3.5 py-1 text-xs font-extrabold text-[#FF5500]">
          404 — Halaman Tidak Ditemukan
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-[#1A1D20]">
          Maaf, Halaman Tidak Tersedia
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Tautan yang Anda tuju mungkin sudah dipindahkan. Silakan kembali ke beranda atau pilih
          paket internet OxygenWiFi.id.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#FF5500] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#E04800]"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/paket"
            className="rounded-full border border-slate-300 px-6 py-2.5 text-sm font-bold text-slate-700 hover:border-[#FF5500] hover:text-[#FF5500]"
          >
            Lihat Paket &amp; Harga
          </Link>
        </div>
      </div>
    </div>
  );
}
