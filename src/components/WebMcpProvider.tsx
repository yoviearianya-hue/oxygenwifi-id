'use client';

import { useEffect } from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<unknown>;
}

interface ModelContextContainer {
  registerTool?: (tool: WebMcpToolDefinition) => void;
}

declare global {
  interface Window {
    __oxygenWebMcpRegistered?: boolean;
  }
  interface Navigator {
    modelContext?: ModelContextContainer;
  }
  interface Document {
    modelContext?: ModelContextContainer;
  }
}

const PAYMENT_CHANNELS = [
  {
    id: 'va',
    label: 'Virtual Account Bank',
    partners: ['BCA Virtual Account', 'Mandiri Virtual Account', 'BNI VA', 'BRI BRIVA', 'Permata VA'],
  },
  {
    id: 'ewallet',
    label: 'E-Wallet & QRIS',
    partners: ['GoPay', 'OVO', 'DANA', 'ShopeePay', 'QRIS Semua Bank'],
  },
  {
    id: 'ritel',
    label: 'Gerai Ritel Modern',
    partners: ['Alfamart', 'Alfamidi', 'Indomaret'],
  },
  {
    id: 'transfer',
    label: 'Transfer & Auto-Debit Kartu',
    partners: ['Visa', 'Mastercard', 'JCB', 'Auto-Debit Bulanan'],
  },
];

const OXYGEN_WEBMCP_TOOLS: WebMcpToolDefinition[] = [
  {
    name: 'list_wifi_packages',
    description:
      'List active OxygenWiFi.id residential (Stream 75–400 Mbps) and prepaid apartment/close-area (Monthly & Yearly) WiFi packages with pricing in IDR.',
    inputSchema: {
      type: 'object',
      properties: {
        segment: {
          type: 'string',
          enum: ['all', 'rumah', 'apartemen'],
          description: 'Filter packages by rumah (residential) or apartemen (apartment/close area).',
        },
        billing_cycle: {
          type: 'string',
          enum: ['all', 'monthly', 'yearly'],
          description: 'Filter by monthly or yearly billing cycle.',
        },
      },
    },
    execute: async (args = {}) => {
      const res = await fetch('/server/cms');
      const data = await res.json();
      const segment = String(args.segment || 'all');
      const cycle = String(args.billing_cycle || 'all');
      const pkgs = Array.isArray(data?.cms?.packages) ? data.cms.packages : [];
      const filtered = pkgs.filter((p: Record<string, unknown>) => {
        if (p.status !== 'active') return false;
        if (segment === 'rumah' && p.category !== 'stream') return false;
        if (segment === 'apartemen' && p.category !== 'apartment_mall') return false;
        if (cycle === 'monthly' && p.billing_cycle !== 'monthly') return false;
        if (cycle === 'yearly' && p.billing_cycle !== 'yearly') return false;
        return true;
      });
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              packages: filtered,
              whatsapp_url: SITE_CONFIG.whatsappUrl,
            }),
          },
        ],
      };
    },
  },
  {
    name: 'get_promos_and_faqs',
    description:
      'Retrieve active OxygenWiFi.id promotions (including Oxygen Circle MGM Rp 100.000) and customer FAQs.',
    inputSchema: {
      type: 'object',
      properties: {
        topic: {
          type: 'string',
          description: 'Optional FAQ topic filter.',
        },
      },
    },
    execute: async (args = {}) => {
      const res = await fetch('/server/cms');
      const data = await res.json();
      const topic = String(args.topic || '').trim().toLowerCase();
      const promos = data?.cms?.promos || [];
      const faqs = (data?.cms?.faqs || []).filter((f: { topic?: string }) =>
        topic ? String(f.topic || '').toLowerCase().includes(topic) : true
      );
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ promos, faqs }),
          },
        ],
      };
    },
  },
  {
    name: 'get_payment_methods',
    description:
      'List official OxygenWiFi.id payment channels (Virtual Account banks, QRIS, E-Wallet, retail stores, Auto-Debit) and WhatsApp confirmation contact.',
    inputSchema: {
      type: 'object',
      properties: {
        channel: {
          type: 'string',
          enum: ['all', 'va', 'ewallet', 'ritel', 'transfer'],
          description: 'Optional payment channel category filter.',
        },
      },
    },
    execute: async (args = {}) => {
      const channel = String(args.channel || 'all').trim().toLowerCase();
      const filtered =
        channel === 'all'
          ? PAYMENT_CHANNELS
          : PAYMENT_CHANNELS.filter((c) => c.id === channel);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              guide_url: `${SITE_CONFIG.siteUrl}/bantuan/cara-bayar`,
              channels: filtered,
              whatsapp_confirmation_url: buildWhatsAppUrl(
                'Halo Yovi Oxygen, saya butuh panduan atau konfirmasi pembayaran tagihan OxygenWiFi.id.'
              ),
            }),
          },
        ],
      };
    },
  },
  {
    name: 'get_whatsapp_contact_url',
    description:
      'Generate a direct WhatsApp consultation and installation link to Yovi Oxygen (0817 9088 885).',
    inputSchema: {
      type: 'object',
      properties: {
        package_name: {
          type: 'string',
          description: 'Optional selected package name.',
        },
        location: {
          type: 'string',
          description: 'Optional home address or apartment building name.',
        },
      },
    },
    execute: async (args = {}) => {
      const pkgName = String(args.package_name || '').trim();
      const location = String(args.location || '').trim();
      const msg = [
        'Halo Yovi Oxygen, saya ingin daftar paket WiFi OxygenWiFi.id',
        pkgName ? `(${pkgName})` : '',
        location ? `di lokasi: ${location}` : '',
      ]
        .filter(Boolean)
        .join(' ');
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              contact_person: SITE_CONFIG.contactPersonName,
              phone: SITE_CONFIG.contactPhoneDisplay,
              whatsapp_url: buildWhatsAppUrl(msg),
            }),
          },
        ],
      };
    },
  },
];

export function WebMcpProvider() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__oxygenWebMcpRegistered) {
      return;
    }

    const targets: ModelContextContainer[] = [];
    if (window.navigator?.modelContext && typeof window.navigator.modelContext.registerTool === 'function') {
      targets.push(window.navigator.modelContext);
    }
    if (
      window.document?.modelContext &&
      typeof window.document.modelContext.registerTool === 'function' &&
      window.document.modelContext !== window.navigator?.modelContext
    ) {
      targets.push(window.document.modelContext);
    }

    if (targets.length === 0) {
      return;
    }

    for (const target of targets) {
      for (const tool of OXYGEN_WEBMCP_TOOLS) {
        try {
          target.registerTool?.(tool);
        } catch {
          // Ignore duplicate registrations on client re-mounts
        }
      }
    }
    window.__oxygenWebMcpRegistered = true;
  }, []);

  return null;
}
