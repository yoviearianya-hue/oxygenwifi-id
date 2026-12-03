import crypto from 'node:crypto';
import { SITE_CONFIG } from './site-config';

export interface OxygenAgentSkill {
  name: string;
  type: 'skill-md';
  description: string;
  markdown: string;
}

const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

export const OXYGEN_AGENT_SKILLS: OxygenAgentSkill[] = [
  {
    name: 'wifi-packages',
    type: 'skill-md',
    description:
      'Discover and compare OxygenWiFi.id residential (Stream 75–400 Mbps) and prepaid apartment/close-area (Monthly & Yearly) fiber WiFi plans with live IDR pricing.',
    markdown: `---
name: wifi-packages
description: Discover and compare OxygenWiFi.id residential (Stream 75–400 Mbps) and prepaid apartment/close-area fiber WiFi plans with live IDR pricing.
---

# OxygenWiFi.id Packages & Pricing Skill

Use this skill when a user asks about OxygenWiFi.id fiber internet plans, speeds, or pricing in Indonesia.

## Endpoints

- Live CMS JSON: \`GET ${baseUrl}/server/cms\`
- Markdown Overview: \`GET ${baseUrl}/\` with header \`Accept: text/markdown\`
- MCP JSON-RPC Tool: \`POST ${baseUrl}/server/mcp\` with tool \`list_wifi_packages\` (\`segment\`: \`all\` | \`rumah\` | \`apartemen\`, \`billing_cycle\`: \`all\` | \`monthly\` | \`yearly\`)

## Active Catalog Summary

### Residential Perumahan (Stream Unlimited Tanpa FUP)
- Stream 75 (75 Mbps): Rp 185.000/bulan
- Stream 100 (100 Mbps): Rp 199.000/bulan
- Stream 200 (200 Mbps): Rp 242.000/bulan
- Stream 300 (300 Mbps): Rp 306.000/bulan
- Stream 400 (400 Mbps): Rp 356.000/bulan

### Apartment & Close Area (Sistem Prabayar — Free Install Rp 400.000, Free ONT Rental, Includes PPN 11%, Bebas FUP)
- Monthly: 75 Mbps (Rp 297.000), 100 Mbps (Rp 350.000), 150 Mbps (Rp 450.000), 200 Mbps (Rp 540.000)
- Yearly: 75 Mbps (Rp 2.970.000), 100 Mbps (Rp 3.500.000), 150 Mbps (Rp 4.500.000), 200 Mbps (Rp 5.400.000)

## Direct Sales Contact

- ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}): ${SITE_CONFIG.whatsappUrl}
`,
  },
  {
    name: 'oxygen-circle-mgm',
    type: 'skill-md',
    description:
      'Guide users through the Promo Ajak Tetangga – Oxygen Circle (MGM Rp 100.000 bill discount) referral program and 100% refund guarantee.',
    markdown: `---
name: oxygen-circle-mgm
description: Guide users through the Promo Ajak Tetangga – Oxygen Circle (MGM Rp 100.000 bill discount) referral program and 100% refund guarantee.
---

# Promo Ajak Tetangga — Oxygen Circle (MGM) Skill

Use this skill when a user asks how to claim the Rp 100.000 referral discount or verify OxygenWiFi.id guarantees.

## Endpoints

- Promo Page (Markdown): \`GET ${baseUrl}/promo/oxygen-circle-mgm\` with \`Accept: text/markdown\`
- MCP JSON-RPC Tool: \`POST ${baseUrl}/server/mcp\` with tool \`get_promos_and_faqs\`

## 4 Referral Steps

1. Contact ${SITE_CONFIG.contactPersonName} via official WhatsApp (${SITE_CONFIG.whatsappUrl}) to access Oxygen Circle.
2. Submit neighbor/friend details (name, WhatsApp number, email).
3. Attach screenshot proof of WhatsApp/SMS invitation chat.
4. Submit referral and receive Rp 100.000 bill discount upon successful activation.

## Guarantee

- 100% Refund Guarantee without deductions within maximum 14 business days if installation cannot proceed.
`,
  },
  {
    name: 'whatsapp-registration',
    type: 'skill-md',
    description:
      'Assist users with OxygenWiFi.id new installation registration, official payment channels (Virtual Account, QRIS, E-Wallet, Retail), and direct WhatsApp consultation.',
    markdown: `---
name: whatsapp-registration
description: Assist users with OxygenWiFi.id new installation registration, official payment channels, and direct WhatsApp consultation.
---

# OxygenWiFi.id Registration & Payment Guide Skill

Use this skill to help customers register for OxygenWiFi.id or review official payment channels.

## Registration Flow

1. Registrasi via \`${baseUrl}/berlangganan\` or \`POST ${baseUrl}/server/leads\` (or direct WhatsApp).
2. ID Pelanggan Diterbitkan.
3. Pembayaran Resmi (Virtual Account Bank, QRIS & E-Wallet, Gerai Ritel Alfamart/Alfamidi/Indomaret, Transfer & Auto-Debit Kartu) — guide at \`${baseUrl}/bantuan/cara-bayar\`.
4. Pemasangan & Aktivasi (1–3 business days).

## MCP Tools

- \`get_payment_methods\`: Returns official payment channels and confirmation link.
- \`get_whatsapp_contact_url\`: Builds a prefilled WhatsApp link to ${SITE_CONFIG.contactPersonName} (${SITE_CONFIG.contactPhoneDisplay}).
`,
  },
];

export function getSkillByName(name: string): OxygenAgentSkill | undefined {
  return OXYGEN_AGENT_SKILLS.find((s) => s.name === name);
}

export function sha256Digest(content: string): string {
  const hash = crypto.createHash('sha256').update(content, 'utf8').digest('hex');
  return `sha256:${hash}`;
}
