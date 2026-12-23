import crypto from 'crypto';
import { DIGITAL_PRODUCTS } from '../data/digitalStoreData';
import { safeEqual } from './requestGuards';

const INSTALL_SPRINT_PRICE = 497;

// Featured tools on the homepage are advertised at a different price than the full catalog.
// Both are honoured until one is chosen; then delete the losing price.
const FEATURED_PRICES: Record<string, number> = {
  'high-converting-sales-copywriting-vsl-prompt-library': 47,
  'ugc-video-ad-scripting-blueprint-storyboards': 79,
  '90-day-marketing-operations-sprint-board': 147,
  '5-minute-lead-triage-instant-sms-notification-blueprint': 97,
  'executive-real-time-marketing-kpi-dashboard-looker-studio': 89,
};

export function findProduct(slug: unknown) {
  return DIGITAL_PRODUCTS.find((p) => p.slug === slug);
}

export function isAdvertisedPrice(slug: string, amount: number): boolean {
  const product = findProduct(slug);
  if (!product) return false;
  return [product.price, product.agencyPrice, FEATURED_PRICES[slug]]
    .filter((price): price is number => typeof price === 'number')
    .some((price) => amount === price || amount === price + INSTALL_SPRINT_PRICE);
}

/** Paid files live in the STORE_FILE_LINKS setting, as JSON {"product-slug": "https://..."}, never in the code. No link, no sale. */
export function fileLinkFor(slug: string): string | undefined {
  const links = JSON.parse(process.env.STORE_FILE_LINKS || '{}');
  return Object.hasOwn(links, slug) ? links[slug] : undefined;
}

/** The product a PayPal capture really paid for, or null. Only trusts data PayPal sent. */
export function paidProductSlug(capture: any): string | null {
  const slug = capture?.custom_id;
  const paid =
    capture?.status === 'COMPLETED' &&
    capture.amount?.currency_code === 'USD' &&
    isAdvertisedPrice(slug, Number(capture.amount.value));
  return paid ? slug : null;
}

// Falls back to a key derived from the PayPal secret so links survive a server restart.
function signingKey(): string {
  const configured = process.env.TOKEN_SIGNING_SECRET;
  if (configured) return configured;
  const seed = process.env.PAYPAL_CLIENT_SECRET;
  if (!seed) throw new Error('Set TOKEN_SIGNING_SECRET to enable downloads.');
  return crypto.createHmac('sha256', seed).update('download-links').digest('hex');
}

const sign = (payload: string) => crypto.createHmac('sha256', signingKey()).update(payload).digest('hex');

export function createDownloadToken(slug: string, orderId: string, ttlHours = 72): string {
  const payload = Buffer.from(JSON.stringify({ slug, orderId, exp: Date.now() + ttlHours * 3600_000 })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function readDownloadToken(token: string): { slug: string; orderId: string } | null {
  const [payload, signature] = token.split('.');
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return null;
  const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  return Date.now() < data.exp ? data : null;
}
