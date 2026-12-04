# OxygenWiFi.id — Official Web Portal

Portal web resmi **OxygenWiFi.id** (*Powered by MoraRepublic / PT Ekamas Mora Republik Tbk*) untuk layanan internet **100% Fiber Optic (FTTH) True Unlimited Tanpa FUP** bagi **Perumahan** dan **Apartemen / Close Area Prabayar**.

Dibangun dengan **Next.js 15 (App Router, TypeScript, Tailwind CSS v4)**, **PocketBase Headless CMS** (dengan caching & fallback otomatis), **Meta Pixel**, serta dukungan **AI Agent-Ready** penuh.

## Fitur Utama

- **Paket Perumahan (Stream Unlimited Tanpa FUP):** Stream 75 (Rp 185.000/bln), Stream 100 (Rp 199.000/bln), Stream 200 (Rp 242.000/bln), Stream 300 (Rp 306.000/bln), Stream 400 (Rp 356.000/bln).
- **Paket Apartemen & Close Area (Sistem Prabayar):** Bulanan (75–200 Mbps: Rp 297.000–Rp 540.000/bln) dan Yearly (Rp 2.970.000–Rp 5.400.000/thn), sudah termasuk gratis instalasi Rp 400.000, sewa ONT, dan PPN 11%.
- **Promo Ajak Tetangga — Oxygen Circle (MGM):** Potongan tagihan Rp 100.000 per referral.
- **Kontak Person Langsung WhatsApp:** Seluruh CTA dan tombol bantuan terhubung langsung ke WhatsApp resmi **Yovi Oxygen (`0817 9088 885` / `https://wa.me/628179088885`)**.
- **Info Cara Bayar Resmi (`/bantuan/cara-bayar`):** Panduan Virtual Account Bank, QRIS & E-Wallet, Gerai Ritel Modern, serta Auto-Debit Kartu.
- **Meta Pixel (`950893266947685`):** Pelacakan `PageView` (SSR + SPA navigation), `<noscript>` fallback, serta event konversi `Lead` & `Contact`.
- **AI Agent-Ready:**
  - `/robots.txt` statis (`public/robots.txt`) — `User-agent: *`, `Allow: /`, `Content-Signal` & pointer `Sitemap`
  - `/sitemap.xml` statis (`public/sitemap.xml`, perbarui manual saat menambah promo/berita baru) + canonical tags & Schema.org JSON-LD multi-tipe (`Organization`, `WebSite`, `Service`, `ItemList`, `Product`, `Offer`, `FAQPage`, `Article`)
  - `/llms.txt` & negosiasi `Accept: text/markdown` via `src/middleware.ts`
  - Header respons `Link` RFC 8288 (`api-catalog`, `service-desc`, `service-doc`, `describedby`)
  - `/.well-known/api-catalog` (RFC 9727 `application/linkset+json`) & `/server/openapi.json` (OpenAPI 3.1.0)
  - `/.well-known/mcp/server-card.json` (SEP-1649) + Streamable HTTP JSON-RPC 2.0 MCP di `/server/mcp`
  - WebMCP (`navigator.modelContext.registerTool` + form deklaratif `find_oxygen_wifi_package`)

## Menjalankan Secara Lokal

```bash
# 1. Install dependensi (0 vulnerabilities, PostCSS 8.5.34 override)
npm install

# 2. Salin template environment
cp .env.example .env.local

# 3. Jalankan mode development
npm run dev

# 4. Build & verifikasi tipe produksi
npm run build
npm run typecheck
```

## Kontak Resmi

- **Kontak Person / WhatsApp:** Yovi Oxygen — `0817 9088 885` (`https://wa.me/628179088885`)
- **Alamat Kantor Pusat:** Cervino Village, Jl. KH Abdullah Syafei No.27, Tebet, Jakarta Selatan, Indonesia - 12820
- **Website Live:** https://oxygenwifi.id
