import PocketBase from 'pocketbase';
import { SITE_CONFIG } from './site-config';

export function getPocketBaseUrl(): string {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return (process.env.PB_URL || SITE_CONFIG.siteUrl || 'https://oxygenwifi.id')
    .replace(/\/+$/, '')
    .replace(/\/api$/, '');
}

export function createPublicPb(): PocketBase {
  const pb = new PocketBase(getPocketBaseUrl());
  pb.autoCancellation(false);
  return pb;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function withPbRetry<T>(fn: () => Promise<T>): Promise<T> {
  const delays = [800, 2000];
  let lastError: unknown;
  for (let attempt = 0; attempt <= delays.length; attempt += 1) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status = Number((err as { status?: number })?.status ?? 0);
      const retryable = status === 0 || status === 404 || status === 429 || status >= 500;
      if (!retryable || attempt >= delays.length) {
        throw err;
      }
      await sleep(delays[attempt]);
    }
  }
  throw lastError;
}
