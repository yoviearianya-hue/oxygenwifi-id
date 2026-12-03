export type PackageCategory = 'stream' | 'apartment_mall';

export type BillingCycle = 'monthly' | 'yearly';

export interface PackageItem {
  id: string;
  category: PackageCategory;
  name: string;
  tagline: string;
  speed_mbps: number;
  billing_cycle: BillingCycle;
  price_idr: number;
  normal_price_idr?: number | null;
  features: string[];
  tv_channels_count: number | null;
  ott_partners?: string[];
  device_info?: string;
  badge?: string;
  is_featured: boolean;
  status: 'active' | 'inactive';
}

export interface HeroSlide {
  id: string;
  campaign_code: string;
  title: string;
  subtitle: string;
  badge: string;
  cta_label: string;
  cta_href: string;
  image_url: string;
  accent_from: string;
  accent_to: string;
  start_date: string;
  end_date: string;
  order: number;
  active: boolean;
}

export interface PromoCampaign {
  id: string;
  title: string;
  slug: string;
  category: 'internet' | 'referral' | 'apartemen';
  excerpt: string;
  highlight_badge: string;
  banner_desktop_url: string;
  banner_mobile_url: string;
  start_date: string;
  end_date: string;
  claim_steps: string[];
  terms_and_conditions_html: string;
  cta_target_url: string;
  is_homepage_highlight?: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Pengumuman' | 'Produk' | 'Ekspansi Jaringan' | 'Siaran Pers' | 'Lifestyle';
  published_at: string;
  author: string;
  excerpt: string;
  cover_image: string;
  read_time_minutes: number;
  content_paragraphs: string[];
}

export interface TutorialArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Modem & WiFi' | 'Panduan Layanan' | 'Apartemen & Close Area' | 'Optimasi Jaringan';
  difficulty: 'Pemula' | 'Menengah';
  read_time_minutes: number;
  summary: string;
  steps: { title: string; detail: string }[];
}

export interface FaqItem {
  id: string;
  topic:
    | 'Pendaftaran'
    | 'Pemasangan'
    | 'Pembayaran'
    | 'Teknis & Gangguan'
    | 'Apartemen & Close Area';
  question: string;
  answer: string;
}

export interface ApartmentPartner {
  id: string;
  name: string;
  city: string;
  area: string;
  address: string;
  type: 'Apartemen' | 'Mall & Komersial' | 'Mixed-Use';
  towers: string;
  max_speed_mbps: number;
  odp_status: 'available' | 'limited';
  lat: number;
  lng: number;
}

export interface CoverageZone {
  id: string;
  label: string;
  city: string;
  district: string;
  segment: 'rumah' | 'apartemen' | 'both';
  odp_code: string;
  available_ports: number;
  lat: number;
  lng: number;
  radius_km: number;
  covered: boolean;
}

export interface SubscriptionLead {
  lead_id: string;
  segment: 'rumah' | 'apartemen';
  selected_package_id: string;
  selected_package_name?: string;
  addon_ids?: string[];
  full_name: string;
  nik?: string;
  phone_whatsapp: string;
  email: string;
  installation_address: string;
  building_or_unit?: string;
  latitude: number;
  longitude: number;
  coverage_status: 'covered' | 'uncovered';
  preferred_install_date?: string;
  preferred_install_slot?: string;
  ktp_file_name?: string;
  lead_type: 'subscription' | 'waiting_list';
  status: 'new' | 'verified' | 'scheduled' | 'waitlisted';
  created_at: string;
}

export interface SupportTicket {
  ticket_id: string;
  channel: 'hubungi_kami' | 'chat_widget_pengaduan' | 'chat_widget_berlangganan';
  customer_id?: string;
  full_name: string;
  phone_whatsapp: string;
  email?: string;
  topic: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  created_at: string;
}

export interface BillingInvoice {
  invoice_no: string;
  period: string;
  due_date: string;
  amount_idr: number;
  status: 'unpaid' | 'paid';
  paid_at?: string;
  payment_method?: string;
}

export interface CustomerAccount {
  customer_id: string;
  full_name: string;
  email: string;
  phone: string;
  address: string;
  segment: 'rumah' | 'apartemen';
  active_package_id: string;
  active_package_name: string;
  speed_mbps: number;
  status: 'active' | 'isolated' | 'pending';
  oxypoint_balance: number;
  ont_model: string;
  usage_gb_this_month: number;
  active_addons: string[];
  invoices: BillingInvoice[];
}

export interface CmsDataStore {
  updated_at: string;
  hero_slides: HeroSlide[];
  packages: PackageItem[];
  promos: PromoCampaign[];
  news: NewsArticle[];
  tutorials: TutorialArticle[];
  faqs: FaqItem[];
  apartments: ApartmentPartner[];
  coverage_zones: CoverageZone[];
}

export interface RuntimeDataStore {
  leads: SubscriptionLead[];
  tickets: SupportTicket[];
  customers: CustomerAccount[];
}
