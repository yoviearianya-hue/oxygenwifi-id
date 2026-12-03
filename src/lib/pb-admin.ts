import PocketBase from 'pocketbase';

let cachedAdmin: PocketBase | null = null;

export function isPocketBaseEnabled(): boolean {
  return Boolean(
    process.env.PB_URL ||
      (process.env.PB_SUPERUSER_EMAIL && process.env.PB_SUPERUSER_PASSWORD)
  );
}

export function hasSuperuserCredentials(): boolean {
  return Boolean(process.env.PB_SUPERUSER_EMAIL && process.env.PB_SUPERUSER_PASSWORD);
}

export async function getAdminPb(forceReauth = false): Promise<PocketBase> {
  const url = (process.env.PB_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://oxygenwifi.id')
    .replace(/\/+$/, '')
    .replace(/\/api$/, '');
  const email = process.env.PB_SUPERUSER_EMAIL || '';
  const password = process.env.PB_SUPERUSER_PASSWORD || '';

  if (!email || !password) {
    throw new Error('PB_SUPERUSER_EMAIL and PB_SUPERUSER_PASSWORD are required on server.');
  }

  if (!cachedAdmin) {
    cachedAdmin = new PocketBase(url);
    cachedAdmin.autoCancellation(false);
  }

  if (forceReauth || !cachedAdmin.authStore.isValid) {
    await cachedAdmin.collection('_superusers').authWithPassword(email, password);
  }

  return cachedAdmin;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function withAdminPb<T>(fn: (pb: PocketBase) => Promise<T>): Promise<T> {
  let pb = await getAdminPb(false);
  try {
    return await fn(pb);
  } catch (err: unknown) {
    const status = (err as { status?: number })?.status;
    if (status === 401) {
      pb = await getAdminPb(true);
      return await fn(pb);
    }
    if (status === 503 || status === 502 || status === 0) {
      await sleep(2500);
      return await fn(pb);
    }
    throw err;
  }
}
