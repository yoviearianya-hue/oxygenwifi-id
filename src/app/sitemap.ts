import type { MetadataRoute } from 'next';
import { readCmsStore } from '@/lib/cms-store';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'daily', priority: 1.0 },
  { path: '/tentang-kami', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/paket', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/paket/stream', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/paket/apartment-mall', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/promo', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/news', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/business', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/berlangganan', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/bantuan/cara-bayar', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/bantuan/tips-tutorial', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/bantuan/faq', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/bantuan/hubungi-kami', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/syarat-ketentuan', changeFrequency: 'monthly', priority: 0.6 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const cms = await readCmsStore();
  const lastModified = cms.updated_at ? new Date(cms.updated_at) : new Date();

  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const promo of cms.promos) {
    entries.push({
      url: `${baseUrl}/promo/${promo.slug}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  for (const article of cms.news) {
    entries.push({
      url: `${baseUrl}/news/${article.slug}`,
      lastModified: article.published_at ? new Date(article.published_at) : lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  return entries;
}
