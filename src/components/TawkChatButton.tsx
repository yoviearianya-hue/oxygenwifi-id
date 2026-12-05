'use client';

import React from 'react';
import { openTawkChat } from '@/lib/tawk';
import type { PrdAnalyticsEvent } from '@/lib/analytics';

export interface TawkChatButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  trackingSource?: string;
  trackingEvent?: PrdAnalyticsEvent;
  trackingParams?: Record<string, string | number | boolean | undefined>;
}

export function TawkChatButton({
  trackingSource,
  trackingEvent = 'open_chat_widget',
  trackingParams,
  onClick,
  className = '',
  type = 'button',
  children,
  ...rest
}: TawkChatButtonProps) {
  return (
    <button
      type={type}
      className={className ? `cursor-pointer ${className}` : 'cursor-pointer'}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          openTawkChat(trackingSource, trackingEvent, trackingParams);
        }
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
