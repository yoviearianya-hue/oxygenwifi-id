'use client';

import React from 'react';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

export interface WhatsAppCtaLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  message?: string;
  href?: string;
  trackingSource?: string;
  trackingParams?: Record<string, string | number | boolean | undefined>;
}

export function WhatsAppCtaLink({
  message,
  href,
  trackingSource,
  trackingParams,
  onClick,
  target = '_blank',
  rel = 'noopener noreferrer',
  children,
  ...rest
}: WhatsAppCtaLinkProps) {
  const resolvedHref =
    href || (message ? buildWhatsAppUrl(message) : SITE_CONFIG.whatsappUrl);

  return (
    <a
      href={resolvedHref}
      target={target}
      rel={rel}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && trackingSource) {
          trackEvent('click_whatsapp', {
            source: trackingSource,
            channel: 'ctwa',
            ...trackingParams,
          });
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
