import fs from 'node:fs';
import path from 'node:path';
import type { RecordModel } from 'pocketbase';
import type {
  ApartmentPartner,
  CmsDataStore,
  CoverageZone,
  CustomerAccount,
  FaqItem,
  HeroSlide,
  NewsArticle,
  PackageItem,
  PromoCampaign,
  RuntimeDataStore,
  SubscriptionLead,
  SupportTicket,
  TutorialArticle,
} from '@/types/cms';
import { DEFAULT_CMS_DATA, DEFAULT_CUSTOMERS } from './default-cms-data';
import {
  PROMO_DESEMBER_HERO_SLIDE,
  PROMO_NATARU_CAMPAIGN,
  PROMO_NATARU_HERO_SLIDE,
} from '@/data/promoNataru';
import { createPublicPb, withPbRetry } from './pb-client';
import { hasSuperuserCredentials, isPocketBaseEnabled, withAdminPb } from './pb-admin';

const DATA_DIR = path.join(process.cwd(), 'data');
const CMS_FILE = path.join(DATA_DIR, 'cms-store.json');
const RUNTIME_FILE = path.join(DATA_DIR, 'runtime-store.json');
const CMS_CACHE_TTL_MS = 60_000;

let cachedCms: CmsDataStore | null = null;
let cachedCmsAt = 0;

function ensureDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch {
    // Ignore read-only filesystem errors
  }
}

function readLocalCmsStore(): CmsDataStore {
  ensureDataDir();
  if (!fs.existsSync(CMS_FILE)) {
    try {
      fs.writeFileSync(CMS_FILE, JSON.stringify(DEFAULT_CMS_DATA, null, 2), 'utf-8');
    } catch {
      // Ignore read-only filesystem errors
    }
    return structuredClone(DEFAULT_CMS_DATA);
  }
  try {
    const raw = fs.readFileSync(CMS_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<CmsDataStore>;
    return { ...DEFAULT_CMS_DATA, ...parsed };
  } catch {
    return structuredClone(DEFAULT_CMS_DATA);
  }
}

function writeLocalCmsStore(data: CmsDataStore): CmsDataStore {
  ensureDataDir();
  const payload: CmsDataStore = { ...data, updated_at: new Date().toISOString() };
  try {
    fs.writeFileSync(CMS_FILE, JSON.stringify(payload, null, 2), 'utf-8');
  } catch {
    // Ignore read-only filesystem errors
  }
  cachedCms = payload;
  cachedCmsAt = Date.now();
  return payload;
}

function readLocalRuntimeStore(): RuntimeDataStore {
  ensureDataDir();
  if (!fs.existsSync(RUNTIME_FILE)) {
    const initial: RuntimeDataStore = {
      leads: [],
      tickets: [],
      customers: structuredClone(DEFAULT_CUSTOMERS),
    };
    try {
      fs.writeFileSync(RUNTIME_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    } catch {
      // Ignore read-only filesystem errors
    }
    return initial;
  }
  try {
    const raw = fs.readFileSync(RUNTIME_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<RuntimeDataStore>;
    return {
      leads: parsed.leads ?? [],
      tickets: parsed.tickets ?? [],
      customers:
        parsed.customers && parsed.customers.length > 0
          ? parsed.customers
          : structuredClone(DEFAULT_CUSTOMERS),
    };
  } catch {
    return {
      leads: [],
      tickets: [],
      customers: structuredClone(DEFAULT_CUSTOMERS),
    };
  }
}

function writeLocalRuntimeStore(data: RuntimeDataStore): RuntimeDataStore {
  ensureDataDir();
  fs.writeFileSync(RUNTIME_FILE, JSON.stringify(data, null, 2), 'utf-8');
  return data;
}

function mapPackageRecord(r: RecordModel): PackageItem {
  return {
    id: String(r.slug || r.id),
    category: r.category,
    name: r.name,
    tagline: r.tagline,
    speed_mbps: Number(r.speed_mbps || 0),
    billing_cycle: r.billing_cycle,
    price_idr: Number(r.price_idr || 0),
    normal_price_idr: Number(r.normal_price_idr) > 0 ? Number(r.normal_price_idr) : null,
    features: Array.isArray(r.features) ? r.features : [],
    tv_channels_count: Number(r.tv_channels_count) > 0 ? Number(r.tv_channels_count) : null,
    ott_partners:
      Array.isArray(r.ott_partners) && r.ott_partners.length > 0 ? r.ott_partners : undefined,
    device_info: r.device_info ? String(r.device_info) : undefined,
    badge: r.badge ? String(r.badge) : undefined,
    is_featured: Boolean(r.is_featured),
    status: r.status || 'active',
  };
}

function mapHeroRecord(r: RecordModel): HeroSlide {
  return {
    id: String(r.slug || r.id),
    campaign_code: r.campaign_code,
    title: r.title,
    subtitle: r.subtitle,
    badge: r.badge,
    cta_label: r.cta_label,
    cta_href: r.cta_href,
    image_url: r.image_url,
    accent_from: r.accent_from || '#FF5500',
    accent_to: r.accent_to || '#E11D48',
    start_date: r.start_date,
    end_date: r.end_date,
    order: Number(r.sort_order ?? 1),
    active: Boolean(r.active),
  };
}

function mapPromoRecord(r: RecordModel): PromoCampaign {
  return {
    id: String(r.id),
    title: r.title,
    slug: r.slug,
    category: r.category,
    excerpt: r.excerpt,
    highlight_badge: r.highlight_badge,
    banner_desktop_url: r.banner_desktop_url,
    banner_mobile_url: r.banner_mobile_url,
    start_date: r.start_date,
    end_date: r.end_date,
    claim_steps: Array.isArray(r.claim_steps) ? r.claim_steps : [],
    terms_and_conditions_html: r.terms_and_conditions_html || '',
    cta_target_url: r.cta_target_url || '/berlangganan',
    is_homepage_highlight: Boolean(r.is_homepage_highlight),
  };
}

function mapNewsRecord(r: RecordModel): NewsArticle {
  return {
    id: String(r.id),
    slug: r.slug,
    title: r.title,
    category: r.category,
    published_at: r.published_at,
    author: r.author,
    excerpt: r.excerpt,
    cover_image: r.cover_image,
    read_time_minutes: Number(r.read_time_minutes || 3),
    content_paragraphs: Array.isArray(r.content_paragraphs) ? r.content_paragraphs : [],
  };
}

function mapTutorialRecord(r: RecordModel): TutorialArticle {
  return {
    id: String(r.id),
    slug: r.slug,
    title: r.title,
    category: r.category,
    difficulty: r.difficulty,
    read_time_minutes: Number(r.read_time_minutes || 3),
    summary: r.summary,
    steps: Array.isArray(r.steps) ? r.steps : [],
  };
}

function mapFaqRecord(r: RecordModel): FaqItem {
  return {
    id: String(r.slug || r.id),
    topic: r.topic,
    question: r.question,
    answer: r.answer,
  };
}

function mapApartmentRecord(r: RecordModel): ApartmentPartner {
  return {
    id: String(r.slug || r.id),
    name: r.name,
    city: r.city,
    area: r.area,
    address: r.address,
    type: r.type,
    towers: r.towers || '',
    max_speed_mbps: Number(r.max_speed_mbps || 200),
    odp_status: r.odp_status || 'available',
    lat: Number(r.lat),
    lng: Number(r.lng),
  };
}

function mapCoverageRecord(r: RecordModel): CoverageZone {
  return {
    id: String(r.slug || r.id),
    label: r.label,
    city: r.city,
    district: r.district,
    segment: r.segment,
    odp_code: r.odp_code,
    available_ports: Number(r.available_ports || 0),
    lat: Number(r.lat),
    lng: Number(r.lng),
    radius_km: Number(r.radius_km || 3),
    covered: Boolean(r.covered),
  };
}

function normalizePublicCtaHref(href: string): string {
  if (!href) return href;
  if (href.startsWith('/berlangganan?')) return '/berlangganan';
  if (href.startsWith('/paket?segment=apartemen')) return '/apartemen-prabayar';
  if (href.startsWith('/paket?segment=rumah')) return '/paket/stream';
  if (
    href === '/promo/promo-12-12-oxygen' ||
    href === '/promo-1212' ||
    href === '/promo/promo-nataru-2026-oxylite'
  ) {
    return '/promo-nataru-2026';
  }
  return href;
}

function isExpired1212Slide(s: HeroSlide): boolean {
  const hay = `${s.id} ${s.campaign_code} ${s.cta_href} ${s.title}`.toLowerCase();
  return hay.includes('12-12') || hay.includes('1212') || hay.includes('12.12');
}

function isExpired1212Promo(p: PromoCampaign): boolean {
  const hay = `${p.id} ${p.slug} ${p.title}`.toLowerCase();
  return hay.includes('12-12') || hay.includes('1212') || hay.includes('12.12');
}

function withActiveCampaignOverrides(store: CmsDataStore): CmsDataStore {
  const normalizedSlides = store.hero_slides
    .filter(
      (s) =>
        s.id !== PROMO_NATARU_HERO_SLIDE.id &&
        s.campaign_code !== PROMO_NATARU_HERO_SLIDE.campaign_code &&
        s.id !== PROMO_DESEMBER_HERO_SLIDE.id &&
        s.campaign_code !== PROMO_DESEMBER_HERO_SLIDE.campaign_code &&
        s.id !== 'slide-wifi-super-cepat' &&
        (!isExpired1212Slide(s) || s.id === PROMO_DESEMBER_HERO_SLIDE.id)
    )
    .map((s) => ({
      ...s,
      cta_href: normalizePublicCtaHref(s.cta_href),
    }));
  const hero_slides = [PROMO_NATARU_HERO_SLIDE, PROMO_DESEMBER_HERO_SLIDE, ...normalizedSlides];

  const normalizedPromos = store.promos
    .filter((p) => !isExpired1212Promo(p) && p.slug !== PROMO_NATARU_CAMPAIGN.slug)
    .map((p) => ({
      ...p,
      cta_target_url: normalizePublicCtaHref(p.cta_target_url),
    }));
  const promos = [PROMO_NATARU_CAMPAIGN, ...normalizedPromos];

  const packages = store.packages.map((pkg) => {
    if (pkg.id === 'stream-100') {
      return { ...pkg, name: 'Stream 100 Promo', badge: 'Promo' };
    }
    if (pkg.id === 'stream-200' || pkg.id === 'stream-300' || pkg.id === 'stream-400') {
      return {
        ...pkg,
        badge: 'Bln Ke-2 Rp 134.561',
        features: pkg.features.map((feat) =>
          /12\.12|1212|12\s*get\s*12|3\s*get\s*1|Gratis Cek Jalur ODP/i.test(feat)
            ? 'Promo Desember: Bulan ke-2 hanya Rp 134.561 (s.d. 31 Des 2026)'
            : feat
        ),
      };
    }
    return pkg;
  });

  return {
    ...store,
    hero_slides,
    promos,
    packages,
  };
}

export async function readCmsStore(): Promise<CmsDataStore> {
  if (!isPocketBaseEnabled()) {
    return withActiveCampaignOverrides(readLocalCmsStore());
  }

  if (cachedCms && Date.now() - cachedCmsAt < CMS_CACHE_TTL_MS) {
    return withActiveCampaignOverrides(cachedCms);
  }

  try {
    const store = await withPbRetry(async () => {
      const pb = createPublicPb();
      const [packages, heroSlides, promos, news, tutorials, faqs, apartments, zones] =
        await Promise.all([
          pb.collection('packages').getFullList({ sort: 'created' }),
          pb.collection('hero_slides').getFullList({ sort: 'sort_order' }),
          pb.collection('promos').getFullList({ sort: 'created' }),
          pb.collection('news').getFullList({ sort: '-published_at' }),
          pb.collection('tutorials').getFullList({ sort: 'created' }),
          pb.collection('faqs').getFullList({ sort: 'created' }),
          pb.collection('apartments').getFullList({ sort: 'created' }),
          pb.collection('coverage_zones').getFullList({ sort: 'created' }),
        ]);

      return {
        updated_at: new Date().toISOString(),
        packages: packages.map(mapPackageRecord),
        hero_slides: heroSlides.map(mapHeroRecord),
        promos: promos.map(mapPromoRecord),
        news: news.map(mapNewsRecord),
        tutorials: tutorials.map(mapTutorialRecord),
        faqs: faqs.map(mapFaqRecord),
        apartments: apartments.map(mapApartmentRecord),
        coverage_zones: zones.map(mapCoverageRecord),
      };
    });

    const enriched = withActiveCampaignOverrides(store);
    cachedCms = enriched;
    cachedCmsAt = Date.now();
    return enriched;
  } catch (err) {
    console.warn('[cms-store] PocketBase fetch failed; using fallback store:', err);
    return withActiveCampaignOverrides(cachedCms || readLocalCmsStore());
  }
}

export async function writeCmsStore(data: CmsDataStore): Promise<CmsDataStore> {
  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    return writeLocalCmsStore(data);
  }

  await withAdminPb(async (pb) => {
    // Sync packages
    const existingPackages = await pb.collection('packages').getFullList();
    const pkgBySlug = new Map(existingPackages.map((r) => [String(r.slug), r.id]));
    const nextPkgSlugs = new Set(data.packages.map((p) => p.id));
    for (const r of existingPackages) {
      if (!nextPkgSlugs.has(String(r.slug))) {
        await pb.collection('packages').delete(r.id);
      }
    }
    for (const p of data.packages) {
      const payload = {
        slug: p.id,
        category: p.category,
        name: p.name,
        tagline: p.tagline,
        speed_mbps: p.speed_mbps,
        billing_cycle: p.billing_cycle,
        price_idr: p.price_idr,
        normal_price_idr: p.normal_price_idr ?? 0,
        features: p.features,
        tv_channels_count: p.tv_channels_count ?? 0,
        ott_partners: p.ott_partners ?? [],
        device_info: p.device_info ?? '',
        badge: p.badge ?? '',
        is_featured: Boolean(p.is_featured),
        status: p.status,
      };
      const existingId = pkgBySlug.get(p.id);
      if (existingId) {
        await pb.collection('packages').update(existingId, payload);
      } else {
        await pb.collection('packages').create(payload);
      }
    }

    // Sync hero_slides
    const existingHeroes = await pb.collection('hero_slides').getFullList();
    const heroBySlug = new Map(existingHeroes.map((r) => [String(r.slug), r.id]));
    const nextHeroSlugs = new Set(data.hero_slides.map((s) => s.id));
    for (const r of existingHeroes) {
      if (!nextHeroSlugs.has(String(r.slug))) {
        await pb.collection('hero_slides').delete(r.id);
      }
    }
    for (const s of data.hero_slides) {
      const payload = {
        slug: s.id,
        campaign_code: s.campaign_code,
        title: s.title,
        subtitle: s.subtitle,
        badge: s.badge,
        cta_label: s.cta_label,
        cta_href: s.cta_href,
        image_url: s.image_url,
        accent_from: s.accent_from,
        accent_to: s.accent_to,
        start_date: s.start_date,
        end_date: s.end_date,
        sort_order: s.order,
        active: Boolean(s.active),
      };
      const existingId = heroBySlug.get(s.id);
      if (existingId) {
        await pb.collection('hero_slides').update(existingId, payload);
      } else {
        await pb.collection('hero_slides').create(payload);
      }
    }

    // Sync promos
    const existingPromos = await pb.collection('promos').getFullList();
    const promoBySlug = new Map(existingPromos.map((r) => [String(r.slug), r.id]));
    const nextPromoSlugs = new Set(data.promos.map((pr) => pr.slug));
    for (const r of existingPromos) {
      if (!nextPromoSlugs.has(String(r.slug))) {
        await pb.collection('promos').delete(r.id);
      }
    }
    for (const pr of data.promos) {
      const payload = {
        slug: pr.slug,
        title: pr.title,
        category: pr.category,
        excerpt: pr.excerpt,
        highlight_badge: pr.highlight_badge,
        banner_desktop_url: pr.banner_desktop_url,
        banner_mobile_url: pr.banner_mobile_url,
        start_date: pr.start_date,
        end_date: pr.end_date,
        claim_steps: pr.claim_steps,
        terms_and_conditions_html: pr.terms_and_conditions_html,
        cta_target_url: pr.cta_target_url,
        is_homepage_highlight: Boolean(pr.is_homepage_highlight),
      };
      const existingId = promoBySlug.get(pr.slug);
      if (existingId) {
        await pb.collection('promos').update(existingId, payload);
      } else {
        await pb.collection('promos').create(payload);
      }
    }

    // Sync news
    const existingNews = await pb.collection('news').getFullList();
    const newsBySlug = new Map(existingNews.map((r) => [String(r.slug), r.id]));
    const nextNewsSlugs = new Set(data.news.map((n) => n.slug));
    for (const r of existingNews) {
      if (!nextNewsSlugs.has(String(r.slug))) {
        await pb.collection('news').delete(r.id);
      }
    }
    for (const n of data.news) {
      const payload = {
        slug: n.slug,
        title: n.title,
        category: n.category,
        published_at: n.published_at,
        author: n.author,
        excerpt: n.excerpt,
        cover_image: n.cover_image,
        read_time_minutes: n.read_time_minutes,
        content_paragraphs: n.content_paragraphs,
      };
      const existingId = newsBySlug.get(n.slug);
      if (existingId) {
        await pb.collection('news').update(existingId, payload);
      } else {
        await pb.collection('news').create(payload);
      }
    }

    // Sync tutorials
    const existingTutorials = await pb.collection('tutorials').getFullList();
    const tutBySlug = new Map(existingTutorials.map((r) => [String(r.slug), r.id]));
    const nextTutSlugs = new Set(data.tutorials.map((t) => t.slug));
    for (const r of existingTutorials) {
      if (!nextTutSlugs.has(String(r.slug))) {
        await pb.collection('tutorials').delete(r.id);
      }
    }
    for (const t of data.tutorials) {
      const payload = {
        slug: t.slug,
        title: t.title,
        category: t.category,
        difficulty: t.difficulty,
        read_time_minutes: t.read_time_minutes,
        summary: t.summary,
        steps: t.steps,
      };
      const existingId = tutBySlug.get(t.slug);
      if (existingId) {
        await pb.collection('tutorials').update(existingId, payload);
      } else {
        await pb.collection('tutorials').create(payload);
      }
    }

    // Sync faqs
    const existingFaqs = await pb.collection('faqs').getFullList();
    const faqBySlug = new Map(existingFaqs.map((r) => [String(r.slug), r.id]));
    const nextFaqSlugs = new Set(data.faqs.map((f) => f.id));
    for (const r of existingFaqs) {
      if (!nextFaqSlugs.has(String(r.slug))) {
        await pb.collection('faqs').delete(r.id);
      }
    }
    for (const f of data.faqs) {
      const payload = {
        slug: f.id,
        topic: f.topic,
        question: f.question,
        answer: f.answer,
      };
      const existingId = faqBySlug.get(f.id);
      if (existingId) {
        await pb.collection('faqs').update(existingId, payload);
      } else {
        await pb.collection('faqs').create(payload);
      }
    }
  });

  cachedCms = null;
  cachedCmsAt = 0;
  return readCmsStore();
}

export async function listSubscriptionLeads(): Promise<SubscriptionLead[]> {
  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    return readLocalRuntimeStore().leads;
  }

  return withAdminPb(async (pb) => {
    const records = await pb.collection('subscription_leads').getFullList({ sort: '-created' });
    return records.map((r) => ({
      lead_id: r.lead_id,
      segment: r.segment,
      selected_package_id: r.selected_package_id,
      selected_package_name: r.selected_package_name || undefined,
      addon_ids: Array.isArray(r.addon_ids) ? r.addon_ids : [],
      full_name: r.full_name,
      nik: r.nik || undefined,
      phone_whatsapp: r.phone_whatsapp,
      email: r.email,
      installation_address: r.installation_address,
      building_or_unit: r.building_or_unit || undefined,
      latitude: Number(r.latitude || 0),
      longitude: Number(r.longitude || 0),
      coverage_status: r.coverage_status,
      preferred_install_date: r.preferred_install_date || undefined,
      preferred_install_slot: r.preferred_install_slot || undefined,
      ktp_file_name: r.ktp_file_name || undefined,
      lead_type: r.lead_type,
      status: r.status || 'new',
      created_at: r.created || new Date().toISOString(),
    }));
  });
}

export async function createSubscriptionLead(lead: SubscriptionLead): Promise<SubscriptionLead> {
  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    const runtime = readLocalRuntimeStore();
    runtime.leads = [lead, ...runtime.leads];
    writeLocalRuntimeStore(runtime);
    return lead;
  }

  await withAdminPb(async (pb) => {
    await pb.collection('subscription_leads').create({
      lead_id: lead.lead_id,
      segment: lead.segment,
      selected_package_id: lead.selected_package_id,
      selected_package_name: lead.selected_package_name || '',
      addon_ids: lead.addon_ids || [],
      full_name: lead.full_name,
      nik: lead.nik || '',
      phone_whatsapp: lead.phone_whatsapp,
      email: lead.email,
      installation_address: lead.installation_address,
      building_or_unit: lead.building_or_unit || '',
      latitude: lead.latitude,
      longitude: lead.longitude,
      coverage_status: lead.coverage_status,
      preferred_install_date: lead.preferred_install_date || '',
      preferred_install_slot: lead.preferred_install_slot || '',
      ktp_file_name: lead.ktp_file_name || '',
      lead_type: lead.lead_type,
      status: lead.status,
      website: '',
    });
  });

  return lead;
}

export async function listSupportTickets(): Promise<SupportTicket[]> {
  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    return readLocalRuntimeStore().tickets;
  }

  return withAdminPb(async (pb) => {
    const records = await pb.collection('support_tickets').getFullList({ sort: '-created' });
    return records.map((r) => ({
      ticket_id: r.ticket_id,
      channel: r.channel,
      customer_id: r.customer_id || undefined,
      full_name: r.full_name,
      phone_whatsapp: r.phone_whatsapp,
      email: r.email || undefined,
      topic: r.topic,
      message: r.message,
      status: r.status || 'open',
      created_at: r.created || new Date().toISOString(),
    }));
  });
}

export async function createSupportTicket(ticket: SupportTicket): Promise<SupportTicket> {
  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    const runtime = readLocalRuntimeStore();
    runtime.tickets = [ticket, ...runtime.tickets];
    writeLocalRuntimeStore(runtime);
    return ticket;
  }

  await withAdminPb(async (pb) => {
    await pb.collection('support_tickets').create({
      ticket_id: ticket.ticket_id,
      channel: ticket.channel,
      customer_id: ticket.customer_id || '',
      full_name: ticket.full_name,
      phone_whatsapp: ticket.phone_whatsapp,
      email: ticket.email || '',
      topic: ticket.topic,
      message: ticket.message,
      status: ticket.status,
      website: '',
    });
  });

  return ticket;
}

export async function getRuntimeStats(): Promise<{
  leads_count: number;
  tickets_count: number;
  customers_count: number;
}> {
  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    const runtime = readLocalRuntimeStore();
    return {
      leads_count: runtime.leads.length,
      tickets_count: runtime.tickets.length,
      customers_count: runtime.customers.length,
    };
  }

  try {
    return await withAdminPb(async (pb) => {
      const [leads, tickets, customers] = await Promise.all([
        pb.collection('subscription_leads').getList(1, 1),
        pb.collection('support_tickets').getList(1, 1),
        pb.collection('customers').getList(1, 1),
      ]);
      return {
        leads_count: leads.totalItems,
        tickets_count: tickets.totalItems,
        customers_count: customers.totalItems,
      };
    });
  } catch (err) {
    console.warn('[cms-store] getRuntimeStats PB fallback:', err);
    const runtime = readLocalRuntimeStore();
    return {
      leads_count: runtime.leads.length,
      tickets_count: runtime.tickets.length,
      customers_count: runtime.customers.length,
    };
  }
}

function mapCustomerRecord(r: RecordModel): CustomerAccount {
  return {
    customer_id: r.customer_id,
    full_name: r.full_name,
    email: r.email,
    phone: r.phone,
    address: r.address,
    segment: r.segment,
    active_package_id: r.active_package_id,
    active_package_name: r.active_package_name,
    speed_mbps: Number(r.speed_mbps || 0),
    status: r.status,
    oxypoint_balance: Number(r.oxypoint_balance || 0),
    ont_model: r.ont_model || '',
    usage_gb_this_month: Number(r.usage_gb_this_month || 0),
    active_addons: Array.isArray(r.active_addons) ? r.active_addons : [],
    invoices: Array.isArray(r.invoices) ? r.invoices : [],
  };
}

export async function findCustomerByIdentifier(
  identifier: string
): Promise<{ customer: CustomerAccount; pbRecordId?: string } | null> {
  const clean = identifier.trim();
  if (!clean) return null;

  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    const runtime = readLocalRuntimeStore();
    const idLower = clean.toLowerCase();
    const digits = clean.replace(/\D/g, '');
    const customer = runtime.customers.find(
      (c) =>
        c.customer_id.toLowerCase() === idLower ||
        c.email.toLowerCase() === idLower ||
        (digits.length >= 6 && c.phone.replace(/\D/g, '') === digits)
    );
    return customer ? { customer } : null;
  }

  try {
    return await withAdminPb(async (pb) => {
      const list = await pb.collection('customers').getFullList();
      const idLower = clean.toLowerCase();
      const digits = clean.replace(/\D/g, '');
      const match = list.find(
        (r) =>
          String(r.customer_id).toLowerCase() === idLower ||
          String(r.email).toLowerCase() === idLower ||
          (digits.length >= 6 && String(r.phone).replace(/\D/g, '') === digits)
      );
      return match ? { customer: mapCustomerRecord(match), pbRecordId: match.id } : null;
    });
  } catch (err) {
    console.warn('[cms-store] findCustomerByIdentifier PB fallback:', err);
    const runtime = readLocalRuntimeStore();
    const idLower = clean.toLowerCase();
    const digits = clean.replace(/\D/g, '');
    const customer = runtime.customers.find(
      (c) =>
        c.customer_id.toLowerCase() === idLower ||
        c.email.toLowerCase() === idLower ||
        (digits.length >= 6 && c.phone.replace(/\D/g, '') === digits)
    );
    return customer ? { customer } : null;
  }
}

export async function saveCustomerAccount(
  customer: CustomerAccount,
  pbRecordId?: string
): Promise<CustomerAccount> {
  if (!isPocketBaseEnabled() || !hasSuperuserCredentials()) {
    const runtime = readLocalRuntimeStore();
    const idx = runtime.customers.findIndex(
      (c) => c.customer_id.toUpperCase() === customer.customer_id.toUpperCase()
    );
    if (idx !== -1) {
      runtime.customers[idx] = customer;
      writeLocalRuntimeStore(runtime);
    }
    return customer;
  }

  return withAdminPb(async (pb) => {
    let targetId = pbRecordId;
    if (!targetId) {
      const rec = await pb
        .collection('customers')
        .getFirstListItem(pb.filter('customer_id = {:cid}', { cid: customer.customer_id }));
      targetId = rec.id;
    }
    const updated = await pb.collection('customers').update(targetId, {
      status: customer.status,
      oxypoint_balance: customer.oxypoint_balance,
      active_addons: customer.active_addons,
      invoices: customer.invoices,
    });
    return mapCustomerRecord(updated);
  });
}
