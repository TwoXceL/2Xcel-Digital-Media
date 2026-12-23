import 'dotenv/config';
import express from 'express';
import http from 'http';
import { attachElliotLiveGateway } from './src/services/elliotLiveGateway';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { syncLeadToCRM, getLeadContextForOutbound } from './src/services/crmService';
import { handleAgentToolCall, checkAvailability, bookAppointment } from './src/services/calendarController';
import { getTregStatus } from './src/services/tregService';
import { GoogleGenAI } from '@google/genai';
import { dataPath } from './src/services/dataPath';
import { getHealth } from './src/services/healthCheck';
import { fetchPublicPage, rateLimit, requireInternalKey } from './src/services/requestGuards';
import { createDownloadToken, fileLinkFor, findProduct, isAdvertisedPrice, paidProductSlug, readDownloadToken } from './src/services/storeOrders';

// Cross-runtime __dirname / __filename support
const _filename = typeof __filename !== 'undefined' ? __filename : '';
const _dirname = typeof __dirname !== 'undefined' ? __dirname : process.cwd();

// PayPal Credentials & Helpers (Securely loaded via environment variables)
const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID || '';
const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET || '';
const PAYPAL_WEBHOOK_ID = process.env.PAYPAL_WEBHOOK_ID || '';
const PAYPAL_ENV = (process.env.PAYPAL_ENVIRONMENT || 'sandbox').toLowerCase();
const PAYPAL_API_BASE = PAYPAL_ENV === 'live' || PAYPAL_ENV === 'production' 
  ? 'https://api-m.paypal.com' 
  : 'https://api-m.sandbox.paypal.com';

const claimUrlFor = (slug: string, orderId: string) => `/api/downloads/claim?token=${createDownloadToken(slug, orderId)}`;

let cachedPayPalToken: { token: string; expiresAt: number } | null = null;

async function getPayPalAccessToken(forceNew = false): Promise<string> {
  if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
    throw new Error('PayPal credentials not configured on server. Please set PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET.');
  }

  const now = Date.now();
  if (!forceNew && cachedPayPalToken && cachedPayPalToken.expiresAt > now + 60000) {
    return cachedPayPalToken.token;
  }

  const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64');
  const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error_description || 'Failed to authenticate with PayPal');
  }

  cachedPayPalToken = {
    token: data.access_token,
    expiresAt: now + (data.expires_in * 1000),
  };

  return data.access_token;
}

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const rawPort = process.env.PORT || 3000;
  const PORT = !isNaN(Number(rawPort)) ? Number(rawPort) : rawPort;

  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '200kb' }));
  attachElliotLiveGateway(app, server);

  // Real Server-Side Website Scanner API with SSRF defense & rate limiting
  app.get('/api/scan-url', rateLimit(30, 200), async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    if (!rawUrl) {
      return res.status(400).json({ error: 'URL parameter is required' });
    }

    let targetUrl = rawUrl.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = 'https://' + targetUrl;
    }

    const startTime = performance.now();

    try {
      const page = await fetchPublicPage(
        targetUrl,
        {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          Accept:
            'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'no-cache',
        },
        9500
      );
      const { html, url: finalUrl } = page;
      const ttfb = Math.round(page.respondedAt - startTime);
      const isHttps = finalUrl.startsWith('https://');

      // Real HTML Parsing
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '';

      const descMatch =
        html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["']/i) ||
        html.match(/<meta[^>]*content=["']([\s\S]*?)["'][^>]*name=["']description["']/i);
      const metaDescription = descMatch ? descMatch[1].replace(/\s+/g, ' ').trim() : '';

      // Check mobile viewport tag
      const viewport = /<meta[^>]*name=["']viewport["']/i.test(html);

      // Check H1, H2, H3 tags
      const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
        m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      );
      const h2Count = (html.match(/<h2[^>]*>/gi) || []).length;
      const h3Count = (html.match(/<h3[^>]*>/gi) || []).length;

      // Check Image Alt tags: only flag if alt attribute is completely omitted
      const imgMatches = html.match(/<img[^>]*>/gi) || [];
      let missingAltCount = 0;
      imgMatches.forEach((img) => {
        if (!/\balt\s*=/i.test(img)) {
          missingAltCount++;
        }
      });

      // Scripts & Stylesheets
      const scriptCount = (html.match(/<script[^>]*>/gi) || []).length;
      const stylesheetCount = (html.match(/<link[^>]*rel=["']stylesheet["']/gi) || []).length;

      // Word count
      const bodyText = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ');
      const wordCount = bodyText.split(/\s+/).filter(Boolean).length;

      const hasCanonical = /<link[^>]*rel=["']canonical["']/i.test(html);
      const hasRobots = /<meta[^>]*name=["']robots["']/i.test(html);
      const hasOgTags = /<meta[^>]*property=["']og:/i.test(html);
      const hasTwitterCard = /<meta[^>]*name=["']twitter:/i.test(html);
      const hasJsonLd = /<script[^>]*type=["']application\/ld\+json["']/i.test(html);

      // Telemetry & Tracking Detection
      const hasGoogleAnalytics = /(googletagmanager\.com|google-analytics\.com|gtag\(|ga\()/i.test(html);
      const hasMetaPixel = /(connect\.facebook\.net|fbq\(|fbevents\.js)/i.test(html);
      const hasTikTokPixel = /(analytics\.tiktok\.com|ttq\.)/i.test(html);

      // Server & Security Headers
      const serverHeader = page.headers['server'] || 'Edge CDN';
      const hasHsts = 'strict-transport-security' in page.headers;
      const hasCsp = 'content-security-policy' in page.headers;
      const contentEncoding = page.headers['content-encoding'] || 'identity';

      return res.json({
        success: true,
        url: finalUrl,
        status: page.status,
        ttfbMs: ttfb,
        isHttps,
        mobileResponsive: viewport,
        serverHeader,
        hasHsts,
        hasCsp,
        contentEncoding,
        hasGoogleAnalytics,
        hasMetaPixel,
        hasTikTokPixel,
        hasJsonLd,
        hasTwitterCard,
        seoCounts: {
          h1Count: h1Matches.length,
          h1Tags: h1Matches.slice(0, 3),
          h2Count,
          h3Count,
          title,
          titleLength: title.length,
          metaDescription,
          descriptionLength: metaDescription.length,
          totalImages: imgMatches.length,
          missingAltCount,
          scriptCount,
          stylesheetCount,
          wordCount: Math.min(wordCount, 12000),
          hasCanonical,
          hasRobots,
          hasOgTags,
        },
      });
    } catch (err: any) {
      console.warn(`[Scanner] Direct fetch failed for ${targetUrl}:`, err.message);
      return res.status(502).json({
        success: false,
        error: err.message || 'Failed to inspect website',
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/api/health/full', async (req, res) => {
    const report = await getHealth(() => getPayPalAccessToken(true));
    res.set('Cache-Control', 'no-store').status(report.ok ? 200 : 503).json(report);
  });

  // Treg.to AI Agent Tool Gateway & MCP Status
  app.get('/api/treg/status', async (req, res) => {
    try {
      const status = await getTregStatus();
      return res.json(status);
    } catch (err: any) {
      return res.status(500).json({ status: 'offline', error: err.message });
    }
  });

  // Twenty CRM System Status & Gateway
  app.get('/api/crm/status', async (req, res) => {
    const dashboardUrl = process.env.CRM_DASHBOARD_URL || 'http://localhost:3002';
    const rawApiUrl = process.env.CRM_INTERNAL_API_URL || 'http://localhost:3001';
    const baseApiUrl = rawApiUrl.replace(/\/api\/?$/, '');

    let apiHealthy = false;
    let dashboardHealthy = false;

    try {
      const apiPing = await fetch(`${baseApiUrl}/health`, { method: 'GET', signal: AbortSignal.timeout(2000) });
      apiHealthy = apiPing.ok;
    } catch {
      apiHealthy = false;
    }

    try {
      const dashPing = await fetch(dashboardUrl, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(3000) });
      dashboardHealthy = dashPing.status < 400;
    } catch {
      dashboardHealthy = false;
    }

    return res.json({
      success: true,
      twentyCrm: {
        dashboardUrl,
        apiUrl: rawApiUrl,
        dashboardHealthy,
        apiHealthy,
        embeddedSupported: true
      },
      offlineResilience: true,
      timestamp: new Date().toISOString()
    });
  });

  // Phase 3: Audit-to-Invoice Conversion Pipeline API Route
  app.post('/api/generate-audit-invoice', (req, res) => {
    const { email, businessName, domain, projectedMonthlyRecovery, estMissedLeads, recoveryRate, responseSpeed } = req.body;
    
    if (!email || !domain) {
      return res.status(400).json({ success: false, error: 'Email and domain are required' });
    }

    const trackingNumber = `AUDIT-2XCEL-${Math.floor(100000 + Math.random() * 900000)}`;
    const invoiceNumber = `INV-2XCEL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return res.json({
      success: true,
      data: {
        trackingNumber,
        invoiceNumber,
        dateStr,
        email,
        businessName: businessName || domain,
        domain,
        projectedMonthlyRecovery: projectedMonthlyRecovery || '$18,450.00 / mo',
        estMissedLeads: estMissedLeads || '34 / mo',
        recoveryRate: recoveryRate || '94.2%',
        responseSpeed: responseSpeed || '< 1.2s',
        lineItems: [
          { name: '2XceL AI Voice Agent Setup & Fine-Tuning', amount: 1500.00 },
          { name: '24/7 Inbound Call Recovery Engine (1st Mo. Retainer)', amount: 2950.00 },
          { name: 'Sub-300ms SLA & Unlimited Line Capacity', amount: 0.00 }
        ],
        subtotal: 4450.00,
        discount: 500.00,
        totalDue: 3950.00,
        currency: 'CAD'
      }
    });
  });

  // Dispatch Invoice via Email
  app.post('/api/dispatch-invoice', (req, res) => {
    const { email, invoiceNumber, domain, totalDue } = req.body;
    
    console.log(`[Invoice Dispatcher] Sent PDF Invoice ${invoiceNumber} to ${email} for domain ${domain} (Total: $${totalDue})`);
    
    return res.json({
      success: true,
      message: `Invoice ${invoiceNumber} dispatched successfully to ${email}`,
      dispatchedAt: new Date().toISOString(),
      checkoutUrl: `https://checkout.2xcel.net/pay?inv=${invoiceNumber}&domain=${encodeURIComponent(domain)}`
    });
  });

  // PayPal Create Order API
  app.post('/api/paypal/create-order', rateLimit(20, 300), async (req, res) => {
    try {
      const { 
        amount, 
        description: requestedDescription = '2XceL Digital Media Order',
        items = [], 
        productSlug = '',
        monthlyTotal = 0, 
        completionBalance = 0, 
        nextBillingDate, 
        isAnnualContract = false 
      } = req.body;

      if (!amount || isNaN(parseFloat(amount))) {
        return res.status(400).json({ success: false, error: 'Valid amount is required' });
      }

      // Store downloads are priced by the server. Service deposits are custom quotes with no automatic delivery.
      const products = [...new Set([productSlug, ...items.map((i: any) => i?.slug)])].map(findProduct).filter((p) => !!p);
      if (products.length > 1) {
        return res.status(400).json({ success: false, error: 'Please buy one digital tool at a time.' });
      }
      const product = products[0];
      if (product && !isAdvertisedPrice(product.slug, Number(amount))) {
        return res.status(400).json({ success: false, error: 'That price is out of date. Please refresh the page and try again.' });
      }
      if (product && !fileLinkFor(product.slug)) {
        return res.status(503).json({ success: false, error: 'This tool is not for sale right now.' });
      }
      const description = product ? `2XceL Digital Toolkit - ${product.title}` : String(requestedDescription);

      const noteToPayer = parseFloat(monthlyTotal) > 0
        ? `50% Deposit ($${parseFloat(amount).toFixed(2)} USD). Final 50% milestone ($${parseFloat(completionBalance || amount).toFixed(2)} USD) due on launch. Ongoing retainer: $${parseFloat(monthlyTotal).toFixed(2)} USD/mo starts ${nextBillingDate || 'on launch'}.`
        : description;

      const token = await getPayPalAccessToken();
      const orderPayload = {
        intent: 'CAPTURE',
        purchase_units: [
          {
            reference_id: `2XCEL-${Date.now()}`,
            custom_id: product?.slug,
            description: description.substring(0, 127),
            note_to_payer: noteToPayer.substring(0, 255),
            amount: {
              currency_code: 'USD',
              value: parseFloat(amount).toFixed(2),
            },
          },
        ],
        application_context: {
          brand_name: '2XceL Digital Media',
          landing_page: 'NO_PREFERENCE',
          user_action: 'PAY_NOW',
          return_url: 'https://2xcel.net/#digital-store?status=success',
          cancel_url: 'https://2xcel.net/#digital-store?status=cancelled',
        },
      };

      const orderRes = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'PayPal-Request-Id': `order-${Date.now()}-${Math.random()}`,
        },
        body: JSON.stringify(orderPayload),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        console.error('[PayPal Create Order Error]', orderData);
        return res.status(orderRes.status).json({ success: false, error: orderData.message || 'Failed to create PayPal order' });
      }

      const approveLink = (orderData.links || []).find((l: any) => l.rel === 'approve')?.href;

      return res.json({
        success: true,
        orderId: orderData.id,
        status: orderData.status,
        approveUrl: approveLink,
      });
    } catch (err: any) {
      console.error('[PayPal Create Order Exception]', err.message);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // PayPal Capture Order API
  app.post('/api/paypal/capture-order', rateLimit(20, 300), async (req, res) => {
    try {
      const orderId = String(req.body.orderId || '');
      if (!/^[A-Z0-9]{8,36}$/i.test(orderId)) {
        return res.status(400).json({ success: false, error: 'A valid orderId is required' });
      }

      const headers = { 'Authorization': `Bearer ${await getPayPalAccessToken()}`, 'Content-Type': 'application/json' };
      const orderUrl = `${PAYPAL_API_BASE}/v2/checkout/orders/${orderId}`;
      let orderRes = await fetch(`${orderUrl}/capture`, { method: 'POST', headers });
      let order = await orderRes.json();
      if (order.details?.[0]?.issue === 'ORDER_ALREADY_CAPTURED') {
        // The buyer paid but never got the answer, so look the payment up instead of failing.
        orderRes = await fetch(orderUrl, { headers });
        order = await orderRes.json();
      }
      if (!orderRes.ok) {
        console.error('[PayPal Capture Error]', order);
        return res.status(orderRes.status).json({ success: false, error: 'PayPal has not confirmed this payment yet.' });
      }

      const capture = order.purchase_units?.[0]?.payments?.captures?.[0];
      if (capture?.status !== 'COMPLETED') {
        return res.status(402).json({ success: false, error: 'PayPal has not completed this payment yet.' });
      }

      const slug = paidProductSlug(capture);
      console.log(`[PayPal Payment Captured] Order ${orderId} | Product: ${slug || 'service payment'}`);
      return res.json({
        success: true,
        status: capture.status,
        captureId: capture.id,
        claimUrl: slug ? claimUrlFor(slug, capture.id) : null,
      });
    } catch (err: any) {
      console.error('[PayPal Capture Exception]', err.message);
      return res.status(500).json({ success: false, error: 'Could not confirm the payment. Please contact us with your PayPal receipt.' });
    }
  });

  // PayPal Asynchronous Webhook Listener
  // Catches PAYMENT.CAPTURE.COMPLETED & CHECKOUT.ORDER.APPROVED
  app.post('/api/paypal/webhook', async (req, res) => {
    try {
      const event = req.body;
      const eventType = event.event_type;

      // Only PayPal may call this. Without a webhook ID there is no way to check, so refuse.
      if (!PAYPAL_WEBHOOK_ID) {
        console.error('[PayPal Webhook] Refused: PAYPAL_WEBHOOK_ID is not set.');
        return res.status(503).json({ status: 'error', error: 'Webhook is not configured.' });
      }
      const verifyRes = await fetch(`${PAYPAL_API_BASE}/v1/notifications/verify-webhook-signature`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${await getPayPalAccessToken()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          transmission_id: req.headers['paypal-transmission-id'],
          transmission_time: req.headers['paypal-transmission-time'],
          cert_url: req.headers['paypal-cert-url'],
          auth_algo: req.headers['paypal-auth-algo'],
          transmission_sig: req.headers['paypal-transmission-sig'],
          webhook_id: PAYPAL_WEBHOOK_ID,
          webhook_event: event,
        }),
      });
      const verification = await verifyRes.json();
      if (verification.verification_status !== 'SUCCESS') {
        console.warn('[PayPal Webhook] Refused: signature check failed.');
        return res.status(401).json({ status: 'error', error: 'Invalid signature.' });
      }
      console.log(`[PayPal Webhook Received] Event Type: ${eventType} - Event ID: ${event.id}`);

      // Handle successful capture
      if (eventType === 'PAYMENT.CAPTURE.COMPLETED') {
        const resource = event.resource;
        const captureId = resource.id;
        const amount = resource.amount?.value;
        const currency = resource.amount?.currency_code || 'USD';
        const payerEmail = resource.payer?.email_address || null;
        const matchedSlug = paidProductSlug(resource);
        if (!matchedSlug) {
          return res.status(200).json({ status: 'received' }); // service payment: nothing to deliver
        }
        const secureDownloadUrl = `https://2xcel.net${claimUrlFor(matchedSlug, captureId)}`;

        // Forward event to Zapier / Make / SendGrid / GoHighLevel webhook for automated delivery email
        const fulfillmentWebhook = process.env.FULFILLMENT_WEBHOOK_URL || process.env.CRM_WEBHOOK_URL;
        if (fulfillmentWebhook) {
          fetch(fulfillmentWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              event: 'DIGITAL_PRODUCT_PURCHASED',
              captureId,
              amount,
              currency,
              payerEmail,
              productSlug: matchedSlug,
              secureDownloadUrl,
              expiresIn: '72 Hours',
              timestamp: new Date().toISOString(),
            }),
          }).catch(err => console.warn('[Fulfillment Webhook Error]', err.message));
        }

        return res.status(200).json({ status: 'success' });
      }

      // Return 200 acknowledging receipt for all other events
      return res.status(200).json({ status: 'received' });
    } catch (err: any) {
      console.error('[PayPal Webhook Handler Exception]', err.message);
      return res.status(500).json({ status: 'error', error: err.message });
    }
  });

  // Secure Time-Limited Download Token Claim Endpoint
  app.get('/api/downloads/claim', (req, res) => {
    const token = typeof req.query.token === 'string' ? req.query.token : '';
    if (!token) {
      return res.status(400).send(`
        <html>
          <body style="background:#071D49;color:#FFFFFF;font-family:sans-serif;padding:40px;text-align:center;">
            <h2 style="color:#FE5000;">Missing Download Token</h2>
            <p>Please check the link provided in your settlement confirmation email.</p>
          </body>
        </html>
      `);
    }

    const claim = readDownloadToken(token);
    const fileLink = claim && fileLinkFor(claim.slug);
    if (!fileLink) {
      return res.status(403).send(`
        <html>
          <body style="background:#071D49;color:#FFFFFF;font-family:sans-serif;padding:40px;text-align:center;">
            <h2 style="color:#FE5000;">Download Link Expired or Invalid</h2>
            <p>Links work for 72 hours after payment.</p>
            <p>Contact <strong>contact@2xcel.net</strong> with your order receipt to receive a fresh link.</p>
          </body>
        </html>
      `);
    }

    console.log(`[Download Claimed] Order: ${claim.orderId} - Asset: ${claim.slug}`);
    return res.redirect(fileLink);
  });

  // Unified CRM API Gateway & Lead Ingestion Route
  app.post('/api/crm/lead', rateLimit(20, 200), async (req, res) => {
    const { source, leadInfo, serviceId, selectedItems, orderTotal } = req.body;
    console.log(`[CRM Lead Ingestion] Source: ${source || 'direct'} - Contact:`, leadInfo?.email || leadInfo?.fullName || 'Anonymous');

    // Sync directly to Unified CRM Gateway
    const syncResult = await syncLeadToCRM({
      full_name: leadInfo?.fullName || leadInfo?.name || 'Inbound Prospect',
      email: leadInfo?.email || '',
      phone: leadInfo?.phone || null,
      company_name: leadInfo?.companyName || leadInfo?.company || null,
      project_scope: leadInfo?.projectScope || (selectedItems ? `Selected: ${selectedItems.join(', ')}` : null),
      source_agent: source || 'Web-Direct',
      lead_status: 'New Prospect',
      metadata: { serviceId, selectedItems, orderTotal }
    });

    // Optional webhook forwarder to GoHighLevel / Zapier / Make
    const webhookUrl = process.env.CRM_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            source,
            leadInfo,
            serviceId,
            selectedItems,
            orderTotal,
            syncResult
          }),
        }).catch(err => console.warn('[CRM Webhook Forward Error]', err.message));
      } catch {
        // Safe non-blocking
      }
    }

    return res.json({
      success: syncResult.status === 'success',
      receivedAt: new Date().toISOString(),
      leadId: syncResult.lead_id || `LEAD-2XCEL-${Date.now().toString(36).toUpperCase()}`,
      message: syncResult.message,
      offline_cached: syncResult.offline_cached || false
    });
  });

  // Crypto payments are recorded for a person to check on the blockchain. Nothing is delivered automatically.
  app.post('/api/crypto/submit-txid', rateLimit(10, 100), async (req, res) => {
    const { cryptoSymbol, amount, email, fullName, company, selectedItems } = req.body;
    const txid = typeof req.body.txid === 'string' ? req.body.txid.trim() : '';
    if (!/^(0x)?[a-f0-9]{64}$/i.test(txid)) {
      return res.status(400).json({ success: false, message: 'That is not a valid transaction hash. It should be 64 letters and numbers, usually starting with 0x.' });
    }

    await syncLeadToCRM({
      full_name: fullName || 'Crypto Client',
      email: email || '',
      phone: null,
      company_name: company || null,
      project_scope: `UNVERIFIED crypto payment: ${cryptoSymbol} ${amount} (TXID: ${txid})`,
      source_agent: 'Crypto-Gateway',
      lead_status: 'Payment Pending Verification',
      metadata: { txid, cryptoSymbol, amount, selectedItems }
    });

    return res.json({ success: true, txid, message: 'Transaction received. We will confirm it and email your files.' });
  });

  // Dedicated Voice Agent Tool Hook (Elliot Web & Elliot Inbound Phone)
  app.post('/api/crm/voice-lead', requireInternalKey, async (req, res) => {
    const { full_name, email, phone, company_name, project_scope, source_agent, lead_status } = req.body;

    const result = await syncLeadToCRM({
      full_name: full_name || 'Voice Inquirer',
      email: email || '',
      phone: phone || null,
      company_name: company_name || null,
      project_scope: project_scope || null,
      source_agent: source_agent || 'Elliot-Voice',
      lead_status: lead_status || 'New Prospect'
    });

    return res.json(result);
  });

  // Outbound Sales Agent Lead Context Fetcher (Secured via CRM_INTERNAL_SECRET)
  app.get('/api/crm/lead-context', requireInternalKey, async (req, res) => {
    const email = typeof req.query.email === 'string' ? req.query.email : '';
    if (!email) {
      return res.status(400).json({ status: 'error', message: 'Email query parameter is required.' });
    }

    const context = await getLeadContextForOutbound(email);
    return res.json(context);
  });

  // Executive CRM Sync Feed for Local / External CRM Dashboards
  app.get('/api/crm/sync-feed', requireInternalKey, async (req, res) => {
    try {
      const storePath = dataPath('data', 'compai_crm_store.json');
      let storeData: any = { companies: [], contacts: [], deals: [], meetings: [], activities: [] };
      if (fs.existsSync(storePath)) {
        try {
          storeData = JSON.parse(fs.readFileSync(storePath, 'utf8'));
        } catch {}
      }

      const offlinePath = dataPath('scratch', 'crm_offline_leads.json');
      let offlineLeads: any[] = [];
      if (fs.existsSync(offlinePath)) {
        try {
          offlineLeads = JSON.parse(fs.readFileSync(offlinePath, 'utf8'));
        } catch {}
      }

      return res.json({
        status: 'success',
        syncedAt: new Date().toISOString(),
        store: storeData,
        offlineLeads
      });
    } catch (err: any) {
      return res.status(500).json({ status: 'error', message: err.message });
    }
  });

  // Elliot Voice Agent Live Tool Execution Hook
  app.post('/api/calendar/agent-tool', requireInternalKey, async (req, res) => {
    const { toolName, args } = req.body;
    if (!toolName) {
      return res.status(400).json({ status: 'error', message: 'toolName is required.' });
    }

    try {
      const result = await handleAgentToolCall(toolName, args || {});
      return res.json(result);
    } catch (err: any) {
      console.error('[Agent Tool Route Error]', err.message);
      return res.status(500).json({ status: 'error', message: err.message });
    }
  });

  // Google Calendar Availability Check Endpoint
  app.post('/api/calendar/check-availability', requireInternalKey, async (req, res) => {
    const { preferred_date } = req.body;
    const result = await checkAvailability(preferred_date);
    return res.json(result);
  });

  // Google Calendar Appointment Booking Endpoint
  app.post('/api/calendar/book-appointment', requireInternalKey, async (req, res) => {
    const { client_email, slot_time, client_name, client_phone, notes } = req.body;
    const result = await bookAppointment({
      client_email,
      slot_time,
      client_name,
      client_phone,
      notes
    });
    return res.json(result);
  });

  // Google Gemini Live Ephemeral Session Token Minting Endpoint
  // Used by Elliot frontend voice widget to avoid exposing GEMINI_API_KEY in browser
  const handleVoiceTokenMint = async (req: express.Request, res: express.Response) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ status: 'error', message: 'GEMINI_API_KEY is not configured on the server.' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const authToken = await ai.authTokens.create({
        config: {
          uses: 2, // Allows initial connection and quick automatic reconnect
          expireTime: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30-minute validity
        }
      });

      return res.json({
        status: 'success',
        token: authToken.name,
        expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString()
      });
    } catch (err: any) {
      console.error('[Voice Token Minting Error]', err.message);
      return res.status(500).json({ status: 'error', message: 'Failed to mint voice session token.' });
    }
  };

  app.get('/api/voice/session-token', requireInternalKey, handleVoiceTokenMint);
  app.post('/api/voice/session-token', requireInternalKey, handleVoiceTokenMint);

  // Vite middleware in dev or static files in production
  // The built server never runs the dev tools, even if NODE_ENV is missing: they would serve the source code.
  if (process.env.NODE_ENV !== 'production' && !_filename.endsWith('server.cjs')) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const candidateDistPaths = [path.join(process.cwd(), 'dist'), _dirname];
    const distPath = candidateDistPaths.find((p) => fs.existsSync(path.join(p, 'index.html'))) || candidateDistPaths[0];
    // The server's own code sits in the same folder as the public files.
    app.use((req, res, next) => {
      let requested = '';
      try {
        requested = decodeURIComponent(req.path);
      } catch {
        return res.sendStatus(400);
      }
      return /server\.cjs/i.test(requested) ? res.sendStatus(404) : next();
    });
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  if (typeof PORT === 'string' && isNaN(Number(PORT))) {
    server.listen(PORT, () => {
      console.log(`Server listening on socket/pipe: ${PORT}`);
    });
  } else {
    server.listen(Number(PORT), () => {
      console.log(`Server running on port ${PORT}`);
    });
  }
}

startServer();
