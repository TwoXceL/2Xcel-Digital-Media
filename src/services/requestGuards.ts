import crypto from 'crypto';
import dns from 'dns';
import http from 'http';
import https from 'https';
import net from 'net';
import zlib from 'zlib';
import type { NextFunction, Request, Response } from 'express';

export function clientIp(req: http.IncomingMessage): string {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return forwarded || req.socket.remoteAddress || 'unknown';
}

/**
 * Returns a function that says whether another request is allowed.
 * x-forwarded-for can be faked, so the total cap is what bounds cost and memory.
 * shortcut: counts live in memory, move to a shared store if the site ever runs on several servers.
 */
export function createLimiter(perIp: number, total: number, windowMs = 10 * 60 * 1000) {
  let counts = new Map<string, number>();
  let used = 0;
  let resetAt = 0;
  return (ip: string): boolean => {
    if (Date.now() > resetAt) {
      counts = new Map();
      used = 0;
      resetAt = Date.now() + windowMs;
    }
    const mine = counts.get(ip) || 0;
    if (used >= total || mine >= perIp) return false;
    counts.set(ip, mine + 1);
    used++;
    return true;
  };
}

export function rateLimit(perIp: number, total: number) {
  const allow = createLimiter(perIp, total);
  return (req: Request, res: Response, next: NextFunction) => {
    if (allow(clientIp(req))) return next();
    const message = 'Too many requests. Please try again in a few minutes.';
    res.status(429).json({ success: false, status: 'error', error: message, message });
  };
}

export function safeEqual(a: string, b: string): boolean {
  const digest = (s: string) => crypto.createHash('sha256').update(s).digest();
  return crypto.timingSafeEqual(digest(a), digest(b));
}

// SHA-256 of the CRM password that was public until 2026-12-23. It stays refused even if the setting still holds it.
const LEAKED_KEY_HASH = '248e26d40615e62260782ec6c3b71e46b841a7595c606d2ef080960cf4189841';

/** Server-to-server endpoints. Refuses everyone when CRM_INTERNAL_SECRET is not set. */
export function requireInternalKey(req: Request, res: Response, next: NextFunction) {
  const expected = process.env.CRM_INTERNAL_SECRET || '';
  const given = String(req.headers['x-api-key'] || '') || String(req.headers.authorization || '').replace(/^Bearer /, '');
  const leaked = crypto.createHash('sha256').update(expected).digest('hex') === LEAKED_KEY_HASH;
  if (expected && !leaked && given && safeEqual(given, expected)) return next();
  res.status(401).json({ status: 'error', message: 'Unauthorized.' });
}

export function isOwnOrigin(req: http.IncomingMessage): boolean {
  try {
    const host = new URL(String(req.headers.origin)).host;
    return host === req.headers.host || host === '2xcel.net' || host === 'www.2xcel.net';
  } catch {
    return false;
  }
}

const blocked = new net.BlockList();
for (const [address, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['224.0.0.0', 4], ['240.0.0.0', 4],
] as const) blocked.addSubnet(address, prefix, 'ipv4');

export function isPublicIp(ip: string): boolean {
  if (net.isIPv4(ip)) return !blocked.check(ip, 'ipv4');
  // Only global unicast (2000::/3) is public; 2002::/16 and 2001::/32 can wrap a private IPv4 address.
  return net.isIPv6(ip) && /^[23][0-9a-f]{3}:/i.test(ip) && !/^(2002|2001:0{0,4}):/i.test(ip);
}

// Checked at connection time, so a hostname cannot pass a check and then point somewhere private.
const publicOnlyLookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (err, addresses) => {
    if (err) return callback(err, '', 4);
    if (!addresses.length || addresses.some((a) => !isPublicIp(a.address))) {
      return callback(new Error('That address is not a public website.'), '', 4);
    }
    if (options.all) return (callback as any)(null, addresses);
    callback(null, addresses[0].address, addresses[0].family);
  });
};

const MAX_PAGE_BYTES = 3 * 1024 * 1024;
const MAX_REDIRECTS = 5;

/** Fetches a public web page. Every redirect hop goes through the same address checks. */
export async function fetchPublicPage(startUrl: string, headers: Record<string, string>, timeoutMs: number) {
  const signal = AbortSignal.timeout(timeoutMs);
  let url = new URL(startUrl);

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const host = url.hostname.replace(/^\[|\]$/g, '');
    if (!/^https?:$/.test(url.protocol) || url.port || (net.isIP(host) && !isPublicIp(host))) {
      throw new Error('That address is not a public website.');
    }

    const response = await new Promise<http.IncomingMessage>((resolve, reject) => {
      (url.protocol === 'https:' ? https : http)
        .get(url, { headers: { ...headers, 'Accept-Encoding': 'gzip, deflate, br' }, lookup: publicOnlyLookup, signal }, resolve)
        .on('error', reject);
    });
    const status = response.statusCode || 0;

    if (status >= 300 && status < 400 && response.headers.location) {
      response.destroy();
      url = new URL(response.headers.location, url);
      continue;
    }

    const respondedAt = performance.now();
    const decoders: Record<string, () => NodeJS.ReadWriteStream> = {
      gzip: zlib.createGunzip, deflate: zlib.createInflate, br: zlib.createBrotliDecompress,
    };
    const decoder = decoders[String(response.headers['content-encoding'] || '')]?.();
    response.on('error', (err) => (decoder as any)?.destroy(err));
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of decoder ? response.pipe(decoder) : response) {
      chunks.push(chunk as Buffer);
      size += chunk.length;
      if (size >= MAX_PAGE_BYTES) break;
    }
    response.destroy();
    return { url: url.href, status, headers: response.headers, html: Buffer.concat(chunks).toString('utf8'), respondedAt };
  }
  throw new Error('That website redirects too many times.');
}
