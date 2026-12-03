import type { Metadata } from 'next';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import { SITE_CONFIG } from '@/lib/site-config';
import { StagingBanner } from '@/components/StagingBanner';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWidgets } from '@/components/FloatingWidgets';
import { WebMcpProvider } from '@/components/WebMcpProvider';
import { MetaPixelTracker } from '@/components/MetaPixelTracker';

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.seo.homeTitle,
    template: '%s | OxygenWiFi.id',
  },
  description: SITE_CONFIG.seo.homeDescription,
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_CONFIG.seo.homeTitle,
    description: SITE_CONFIG.seo.homeDescription,
    siteName: 'OxygenWiFi.id',
    locale: 'id_ID',
    type: 'website',
  },
};

const SITE_GRAPH_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
      legalName: SITE_CONFIG.legalCorporateName,
      url: SITE_CONFIG.siteUrl,
      logo: `${SITE_CONFIG.siteUrl}/images/logo-oxygen.png`,
      telephone: SITE_CONFIG.contactPhoneDisplay,
      sameAs: [SITE_CONFIG.whatsappUrl],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+62-817-9088-885',
        url: SITE_CONFIG.whatsappUrl,
        contactType: 'customer service',
        areaServed: 'ID',
        availableLanguage: ['Indonesian', 'English'],
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Cervino Village, Jl. KH Abdullah Syafei No.27, Tebet',
        addressLocality: 'Jakarta Selatan',
        addressRegion: 'DKI Jakarta',
        postalCode: '12820',
        addressCountry: 'ID',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.brandName,
      inLanguage: 'id-ID',
      publisher: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
    },
  ],
};

const WEBMCP_BOOTSTRAP_SCRIPT = `(function(){function registerOxygenWebMcp(){try{if(window.__oxygenWebMcpRegistered)return;var targets=[];if(window.navigator&&window.navigator.modelContext&&typeof window.navigator.modelContext.registerTool==='function'){targets.push(window.navigator.modelContext);}if(window.document&&window.document.modelContext&&typeof window.document.modelContext.registerTool==='function'&&window.document.modelContext!==window.navigator.modelContext){targets.push(window.document.modelContext);}if(!targets.length)return;var waBase=${JSON.stringify(SITE_CONFIG.whatsappUrl)};var siteUrl=${JSON.stringify(SITE_CONFIG.siteUrl)};var contactName=${JSON.stringify(SITE_CONFIG.contactPersonName)};var contactPhone=${JSON.stringify(SITE_CONFIG.contactPhoneDisplay)};var paymentChannels=[{id:'va',label:'Virtual Account Bank',partners:['BCA Virtual Account','Mandiri Virtual Account','BNI VA','BRI BRIVA','Permata VA']},{id:'ewallet',label:'E-Wallet & QRIS',partners:['GoPay','OVO','DANA','ShopeePay','QRIS Semua Bank']},{id:'ritel',label:'Gerai Ritel Modern',partners:['Alfamart','Alfamidi','Indomaret']},{id:'transfer',label:'Transfer & Auto-Debit Kartu',partners:['Visa','Mastercard','JCB','Auto-Debit Bulanan']}];var tools=[{name:'list_wifi_packages',description:'List active OxygenWiFi.id residential (Stream 75-400 Mbps) and prepaid apartment/close-area (Monthly & Yearly) WiFi packages with pricing in IDR.',inputSchema:{type:'object',properties:{segment:{type:'string',enum:['all','rumah','apartemen']},billing_cycle:{type:'string',enum:['all','monthly','yearly']}}},execute:function(args){args=args||{};return fetch('/server/cms').then(function(r){return r.json();}).then(function(data){var seg=String(args.segment||'all');var cyc=String(args.billing_cycle||'all');var pkgs=(data&&data.cms&&Array.isArray(data.cms.packages))?data.cms.packages:[];var filtered=pkgs.filter(function(p){if(p.status!=='active')return false;if(seg==='rumah'&&p.category!=='stream')return false;if(seg==='apartemen'&&p.category!=='apartment_mall')return false;if(cyc==='monthly'&&p.billing_cycle!=='monthly')return false;if(cyc==='yearly'&&p.billing_cycle!=='yearly')return false;return true;});return{content:[{type:'text',text:JSON.stringify({packages:filtered,whatsapp_url:waBase})}]};});}},{name:'get_promos_and_faqs',description:'Retrieve active OxygenWiFi.id promotions (including Oxygen Circle MGM Rp 100.000) and customer FAQs.',inputSchema:{type:'object',properties:{topic:{type:'string'}}},execute:function(args){args=args||{};return fetch('/server/cms').then(function(r){return r.json();}).then(function(data){var topic=String(args.topic||'').trim().toLowerCase();var promos=(data&&data.cms&&data.cms.promos)?data.cms.promos:[];var faqs=((data&&data.cms&&data.cms.faqs)?data.cms.faqs:[]).filter(function(f){return topic?String(f.topic||'').toLowerCase().indexOf(topic)!==-1:true;});return{content:[{type:'text',text:JSON.stringify({promos:promos,faqs:faqs})}]};});}},{name:'get_payment_methods',description:'List official OxygenWiFi.id payment channels (Virtual Account banks, QRIS, E-Wallet, retail stores, Auto-Debit) and WhatsApp confirmation contact.',inputSchema:{type:'object',properties:{channel:{type:'string',enum:['all','va','ewallet','ritel','transfer']}}},execute:function(args){args=args||{};var ch=String(args.channel||'all').trim().toLowerCase();var filtered=ch==='all'?paymentChannels:paymentChannels.filter(function(c){return c.id===ch;});var waPay=waBase+'?text='+encodeURIComponent('Halo Yovi Oxygen, saya butuh panduan atau konfirmasi pembayaran tagihan OxygenWiFi.id.');return Promise.resolve({content:[{type:'text',text:JSON.stringify({guide_url:siteUrl+'/bantuan/cara-bayar',channels:filtered,whatsapp_confirmation_url:waPay})}]});}},{name:'get_whatsapp_contact_url',description:'Generate a direct WhatsApp consultation and installation link to Yovi Oxygen (0817 9088 885).',inputSchema:{type:'object',properties:{package_name:{type:'string'},location:{type:'string'}}},execute:function(args){args=args||{};var parts=['Halo Yovi Oxygen, saya ingin daftar paket WiFi OxygenWiFi.id'];if(args.package_name)parts.push('('+String(args.package_name).trim()+')');if(args.location)parts.push('di lokasi: '+String(args.location).trim());var url=waBase+'?text='+encodeURIComponent(parts.join(' '));return Promise.resolve({content:[{type:'text',text:JSON.stringify({contact_person:contactName,phone:contactPhone,whatsapp_url:url})}]});}}];for(var i=0;i<targets.length;i++){for(var j=0;j<tools.length;j++){try{targets[i].registerTool(tools[j]);}catch(_e){}}}window.__oxygenWebMcpRegistered=true;}catch(_err){}}registerOxygenWebMcp();if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',registerOxygenWebMcp);}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_GRAPH_JSON_LD) }}
        />
        <script dangerouslySetInnerHTML={{ __html: WEBMCP_BOOTSTRAP_SCRIPT }} />
        {SITE_CONFIG.analytics.metaPixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '${SITE_CONFIG.analytics.metaPixelId}');fbq('track', 'PageView');`,
            }}
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#1A1D20] antialiased">
        {SITE_CONFIG.analytics.metaPixelId && (
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              src={`https://www.facebook.com/tr?id=${SITE_CONFIG.analytics.metaPixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        )}
        <MetaPixelTracker />
        <WebMcpProvider />
        <StagingBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}
