import fs from 'node:fs';
import path from 'node:path';

/**
 * Menyalin folder `public/` (termasuk robots.txt, sitemap.xml, .htaccess)
 * dan `.next/static/` ke `.next/standalone/` setelah `next build`.
 * Diperlukan karena Next.js `output: 'standalone'` tidak menyalinnya otomatis.
 */
const rootDir = process.cwd();
const standaloneDir = path.join(rootDir, '.next', 'standalone');

if (!fs.existsSync(standaloneDir)) {
  console.log('[postbuild] .next/standalone tidak ditemukan, skip penyalinan aset.');
  process.exit(0);
}

const copies = [
  {
    src: path.join(rootDir, 'public'),
    dest: path.join(standaloneDir, 'public'),
    label: 'public -> .next/standalone/public',
  },
  {
    src: path.join(rootDir, '.next', 'static'),
    dest: path.join(standaloneDir, '.next', 'static'),
    label: '.next/static -> .next/standalone/.next/static',
  },
];

for (const { src, dest, label } of copies) {
  if (!fs.existsSync(src)) continue;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true });
  console.log(`[postbuild] Copied ${label}`);
}
