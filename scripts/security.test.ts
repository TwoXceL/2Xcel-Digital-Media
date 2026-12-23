// Run with: npm run test:security
import assert from 'node:assert/strict';
import test from 'node:test';
import { DIGITAL_PRODUCTS } from '../src/data/digitalStoreData';
import { createLimiter, fetchPublicPage, isOwnOrigin, isPublicIp } from '../src/services/requestGuards';
import { runChecks } from '../src/services/healthCheck';
import { createDownloadToken, fileLinkFor, isAdvertisedPrice, paidProductSlug, readDownloadToken } from '../src/services/storeOrders';

const product = DIGITAL_PRODUCTS[0];
const capture = (over = {}) => ({
  status: 'COMPLETED',
  custom_id: product.slug,
  amount: { currency_code: 'USD', value: product.price.toFixed(2) },
  ...over,
});

test('only a completed payment at an advertised price unlocks a product', () => {
  assert.equal(paidProductSlug(capture()), product.slug);
  assert.equal(paidProductSlug(capture({ amount: { currency_code: 'USD', value: '0.01' } })), null);
  assert.equal(paidProductSlug(capture({ amount: { currency_code: 'JPY', value: String(product.price) } })), null);
  assert.equal(paidProductSlug(capture({ status: 'PENDING' })), null);
  assert.equal(paidProductSlug(capture({ custom_id: undefined })), null);
  assert.equal(paidProductSlug(undefined), null);
});

test('every product accepts its own price, with and without the install sprint, and sells only when its file is set', () => {
  for (const p of DIGITAL_PRODUCTS) {
    assert.ok(isAdvertisedPrice(p.slug, p.price) && isAdvertisedPrice(p.slug, p.price + 497));
    assert.ok(!isAdvertisedPrice(p.slug, 1) && !isAdvertisedPrice(p.slug, NaN));
  }
  assert.equal(fileLinkFor(product.slug), undefined, 'no link set, so not for sale');
  process.env.STORE_FILE_LINKS = JSON.stringify({ [product.slug]: 'https://example.com/file' });
  assert.equal(fileLinkFor(product.slug), 'https://example.com/file');
  assert.equal(fileLinkFor('constructor'), undefined);
});

test('download links cannot be edited, forged or used after they expire', () => {
  process.env.TOKEN_SIGNING_SECRET = 'test-only';
  const token = createDownloadToken(product.slug, 'ORDER1');
  assert.equal(readDownloadToken(token)?.slug, product.slug);
  const [payload, signature] = token.split('.');
  const edited = Buffer.from(JSON.stringify({ slug: 'other', orderId: 'x', exp: Date.now() * 2 })).toString('base64url');
  assert.equal(readDownloadToken(`${edited}.${signature}`), null);
  assert.equal(readDownloadToken(payload), null);
  assert.equal(readDownloadToken(createDownloadToken(product.slug, 'ORDER1', -1)), null);
});

test('private addresses are recognised', () => {
  for (const ip of ['127.0.0.1', '10.1.2.3', '172.20.0.1', '192.168.1.1', '169.254.169.254', '100.64.0.1', '0.0.0.0', '::1', '::ffff:7f00:1', 'fd00::1', 'fe80::1', '2002:7f00:1::', '64:ff9b::7f00:1']) {
    assert.equal(isPublicIp(ip), false, ip);
  }
  for (const ip of ['8.8.8.8', '172.32.0.1', '2606:4700::1111']) assert.equal(isPublicIp(ip), true, ip);
});

test('the scanner refuses private targets, however they are written', async () => {
  for (const url of ['http://127.0.0.1/', 'http://2130706433/', 'http://[::1]/', 'http://localhost/', 'http://[::ffff:127.0.0.1]/', 'http://example.com:8080/', 'file:///etc/passwd']) {
    await assert.rejects(fetchPublicPage(url, {}, 5000), /not a public website/, url);
  }
});

test('limits apply per visitor and in total', () => {
  const allow = createLimiter(2, 3);
  assert.deepEqual([allow('a'), allow('a'), allow('a'), allow('b'), allow('c')], [true, true, false, true, false]);
});

test('a health check that breaks or hangs is reported, and the reason stays private', async () => {
  const report = await runChecks({ fine: () => 1, broken: () => { throw new Error('secret detail'); }, stuck: () => new Promise(() => {}) }, 50);
  assert.equal(report.ok, false);
  assert.deepEqual(report.checks, { fine: true, broken: false, stuck: false });
  assert.ok(!JSON.stringify(report).includes('secret'));
  assert.equal((await runChecks({ fine: () => 1 })).ok, true);
});

test('voice calls only start from our own site', () => {
  const from = (origin?: string) => isOwnOrigin({ headers: { origin, host: '2xcel.net' } } as any);
  assert.ok(from('https://2xcel.net'));
  assert.ok(!from('https://evil.example') && !from(undefined) && !from('https://2xcel.net.evil.example'));
});
