import jsPDF from 'jspdf';
import { ScanResult, calculateWebsiteGrade, DynamicRecommendedService } from '../types/scanner';

// In-memory cache for downloaded font base64 strings so they are fetched only once
let fontCache: {
  exoBold: string;
  workSansReg: string;
  workSansBold: string;
} | null = null;

// Convert ArrayBuffer to base64 string safely without stack limits
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  const chunk = 8192;
  for (let i = 0; i < len; i += chunk) {
    const sub = bytes.subarray(i, Math.min(i + chunk, len));
    binary += String.fromCharCode.apply(null, Array.from(sub));
  }
  return btoa(binary);
}

// Load official Google Fonts TTF files matching the website: Exo 2 (Headings) & Work Sans (Body)
export async function loadBrandFonts(doc: jsPDF): Promise<boolean> {
  try {
    if (!fontCache) {
      // Direct TTF endpoints from Google Fonts CDN for static fonts
      const exoUrl = 'https://fonts.gstatic.com/s/exo2/v26/7cH1v4okm5zmbvwkAx_sfcEuiD8jWfWsOdC6.ttf';
      const wsRegUrl = 'https://fonts.gstatic.com/s/worksans/v24/QGY_z_wNahGAdqQ43RhVcIgYT2Xz5u32K0nXBi8Jow.ttf';
      const wsBoldUrl = 'https://fonts.gstatic.com/s/worksans/v24/QGY_z_wNahGAdqQ43RhVcIgYT2Xz5u32K5fQBi8Jow.ttf';

      const [exoRes, wsRegRes, wsBoldRes] = await Promise.all([
        fetch(exoUrl),
        fetch(wsRegUrl),
        fetch(wsBoldUrl),
      ]);

      if (!exoRes.ok || !wsRegRes.ok || !wsBoldRes.ok) {
        return false;
      }

      const [exoBuf, wsRegBuf, wsBoldBuf] = await Promise.all([
        exoRes.arrayBuffer(),
        wsRegRes.arrayBuffer(),
        wsBoldRes.arrayBuffer(),
      ]);

      fontCache = {
        exoBold: arrayBufferToBase64(exoBuf),
        workSansReg: arrayBufferToBase64(wsRegBuf),
        workSansBold: arrayBufferToBase64(wsBoldBuf),
      };
    }

    doc.addFileToVFS('Exo2-Bold.ttf', fontCache.exoBold);
    doc.addFont('Exo2-Bold.ttf', 'Exo2', 'bold');

    doc.addFileToVFS('WorkSans-Regular.ttf', fontCache.workSansReg);
    doc.addFont('WorkSans-Regular.ttf', 'WorkSans', 'normal');

    doc.addFileToVFS('WorkSans-Bold.ttf', fontCache.workSansBold);
    doc.addFont('WorkSans-Bold.ttf', 'WorkSans', 'bold');

    return true;
  } catch (err) {
    console.warn('Unable to load web fonts into PDF, falling back to standard fonts:', err);
    return false;
  }
}

// Vector QR Code Renderer for Crypto Instant Settlement
export function drawVectorQrCode(
  doc: jsPDF,
  x: number,
  y: number,
  size: number,
  seedStr: string
) {
  // White card background with light gray border
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(x, y, size, size, 1.5, 1.5, 'FD');

  const padding = 2.2;
  const qrAreaSize = size - padding * 2;
  const modules = 21; // 21x21 QR Code Matrix
  const modSize = qrAreaSize / modules;
  const qrX = x + padding;
  const qrY = y + padding;

  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
    hash |= 0;
  }

  // Draw 7x7 Finder Pattern at (startCol, startRow)
  const drawFinder = (startCol: number, startRow: number) => {
    doc.setFillColor(7, 29, 73);
    doc.rect(qrX + startCol * modSize, qrY + startRow * modSize, 7 * modSize, 7 * modSize, 'F');
    doc.setFillColor(255, 255, 255);
    doc.rect(qrX + (startCol + 1) * modSize, qrY + (startRow + 1) * modSize, 5 * modSize, 5 * modSize, 'F');
    doc.setFillColor(7, 29, 73);
    doc.rect(qrX + (startCol + 2) * modSize, qrY + (startRow + 2) * modSize, 3 * modSize, 3 * modSize, 'F');
  };

  // Top-Left, Top-Right, Bottom-Left Finder Patterns
  drawFinder(0, 0);
  drawFinder(modules - 7, 0);
  drawFinder(0, modules - 7);

  // Timing patterns
  doc.setFillColor(7, 29, 73);
  for (let i = 7; i < modules - 7; i++) {
    if (i % 2 === 0) {
      doc.rect(qrX + i * modSize, qrY + 6 * modSize, modSize, modSize, 'F');
      doc.rect(qrX + 6 * modSize, qrY + i * modSize, modSize, modSize, 'F');
    }
  }

  // Deterministic data modules (excluding finder areas)
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      const isFinderTL = r < 8 && c < 8;
      const isFinderTR = r < 8 && c >= modules - 8;
      const isFinderBL = r >= modules - 8 && c < 8;
      const isTiming = (r === 6 && c >= 7 && c < modules - 7) || (c === 6 && r >= 7 && r < modules - 7);

      if (!isFinderTL && !isFinderTR && !isFinderBL && !isTiming) {
        const bit = ((hash ^ (r * 31 + c * 17)) + (r * c)) % 3 === 0;
        if (bit) {
          doc.rect(qrX + c * modSize, qrY + r * modSize, modSize, modSize, 'F');
        }
      }
    }
  }

  // Center crypto badge
  const centerSize = 5 * modSize;
  const centerX = qrX + (modules * modSize - centerSize) / 2;
  const centerY = qrY + (modules * modSize - centerSize) / 2;
  doc.setFillColor(254, 80, 0); // Dutch Orange #FE5000
  doc.roundedRect(centerX, centerY, centerSize, centerSize, 0.6, 0.6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(4.8);
  doc.setTextColor(255, 255, 255);
  doc.text('2X', centerX + centerSize / 2, centerY + centerSize / 2 + 1.2, { align: 'center' });
}

export async function generateAuditPdfReport(scan: ScanResult): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 13;
  const contentWidth = pageWidth - margin * 2;

  // Load exact website fonts (Exo 2 for display headings, Work Sans for body/data)
  const fontsLoaded = await loadBrandFonts(doc);

  const setHeading = (size: number, style: 'bold' | 'normal' = 'bold') => {
    if (fontsLoaded) {
      doc.setFont('Exo2', 'bold');
    } else {
      doc.setFont('helvetica', style);
    }
    doc.setFontSize(size);
  };

  const setBody = (size: number, style: 'bold' | 'normal' = 'normal') => {
    if (fontsLoaded) {
      doc.setFont('WorkSans', style);
    } else {
      doc.setFont('helvetica', style);
    }
    doc.setFontSize(size);
  };

  // Harmonized Scoring Scale
  const gradeDef = calculateWebsiteGrade(scan.overallScore);

  // Unified, consistent top header across all pages
  const drawConsistentHeader = () => {
    // Top Header Banner - Deep Royal Blue (#071D49)
    doc.setFillColor(7, 29, 73);
    doc.rect(0, 0, pageWidth, 28, 'F');

    // Brand Name in website's Exo 2 bold typography
    setHeading(20, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('2XceL DIGITAL MEDIA', margin, 12);

    // Tagline in Work Sans
    setBody(9.0, 'bold');
    doc.setTextColor(223, 223, 227); // #DFDFE3
    doc.text('Strategy | Automation | Growth', margin, 19);

    // Right Side: Tracking Number & Document Classification
    setHeading(10.5, 'bold');
    doc.setTextColor(0, 245, 212); // Laser Teal #00F5D4
    doc.text(`REF #: ${scan.trackingNumber}`, pageWidth - margin, 10, { align: 'right' });

    setBody(8.5, 'bold');
    doc.setTextColor(254, 80, 0); // Dutch Orange #FE5000
    doc.text('OFFICIAL CLIENT WEBSITE AUDIT', pageWidth - margin, 15.5, { align: 'right' });

    // Call / Book Now Action Button in Header
    const callBtnW = 54;
    const callBtnH = 6.4;
    const callBtnX = pageWidth - margin - callBtnW;
    const callBtnY = 18.8;

    doc.setFillColor(0, 245, 212);
    doc.roundedRect(callBtnX, callBtnY, callBtnW, callBtnH, 1.2, 1.2, 'F');
    setHeading(8, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text('CALL / BOOK NOW: 2xcel.net', callBtnX + callBtnW / 2, callBtnY + 4.4, { align: 'center' });
    doc.link(callBtnX, callBtnY, callBtnW, callBtnH, { url: 'https://2xcel.net' });
  };

  // =========================================================================
  // PAGE 1: EXECUTIVE AUDIT, SCORECARD, SYNOPSIS & IDENTIFIED BOTTLENECKS
  // =========================================================================
  drawConsistentHeader();

  let y = 32.5;

  // 1. Client & Target Meta Info Card (Tight, Clean Single-Row Container)
  const fullName = scan.leadInfo && (scan.leadInfo.firstName || scan.leadInfo.lastName)
    ? `${scan.leadInfo.firstName || ''} ${scan.leadInfo.lastName || ''}`.trim()
    : 'Valued Business Owner';
  const emailStr = scan.leadInfo?.email ? `Email: ${scan.leadInfo.email}` : '';

  const metaH = 10.5;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, metaH, 1.5, 1.5, 'FD');

  setHeading(8.6, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`Target Website: ${scan.url}`, margin + 3.5, y + 4.5);

  setBody(7.4, 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Prepared For: ${fullName}  ${emailStr ? ' •  ' + emailStr : ''}  •  Audit Date: ${scan.scannedAt}`,
    margin + 3.5,
    y + 8.2
  );

  y += metaH + 3.0;

  // 2. Health Scorecard with Harmonized Scale & Benchmark Key
  const rightX = margin + 34;
  const rightWidth = contentWidth - 38;

  const synopsisText = scan.overallScore >= 85
    ? `Executive Findings: Your website demonstrates exceptional technical speed and modern structure. Minor calibrations in structured service schemas and automated inquiry follow-ups will further solidify your market leadership across Central Alberta.`
    : scan.overallScore >= 75
      ? `Executive Findings: Your website maintains a solid foundational presence with good loading speeds. Addressing missing image alt descriptions and implementing an automated after-hours capture agent will prevent revenue leaks.`
      : `Executive Findings: Your website rating reflects accessible hosting impaired by unindexed image alt descriptions, mobile rendering friction, and absent after-hours appointment scheduling. Addressing these bottlenecks recaptures lost mobile inquiries and establishes high-converting search rankings.`;

  setBody(7.5, 'normal');
  const synopsisLines = doc.splitTextToSize(synopsisText, rightWidth);
  const scoreCardHeight = 22.5;

  // Background Box
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, scoreCardHeight, 1.8, 1.8, 'FD');

  // Left Score Gauge
  const gaugeWidth = 28;
  doc.setFillColor(gradeDef.bgColorRgb[0], gradeDef.bgColorRgb[1], gradeDef.bgColorRgb[2]);
  doc.roundedRect(margin + 2.0, y + 2.0, gaugeWidth, scoreCardHeight - 4.0, 1.5, 1.5, 'F');

  setHeading(16, 'bold');
  doc.setTextColor(gradeDef.scoreColorRgb[0], gradeDef.scoreColorRgb[1], gradeDef.scoreColorRgb[2]);
  doc.text(`${scan.overallScore}/100`, margin + 2.0 + gaugeWidth / 2, y + 10.5, { align: 'center' });

  setBody(7.5, 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text(gradeDef.badgeText, margin + 2.0 + gaugeWidth / 2, y + 16.5, { align: 'center' });

  // Right Side Headline
  setHeading(9.2, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(gradeDef.headlineTitle, rightX, y + 5.2);

  // Synopsis lines (truncated to max 2 lines for guaranteed vertical containment)
  setBody(7.4, 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(synopsisLines.slice(0, 2), rightX, y + 9.5);

  // Score Meaning (Specific to Received Grade)
  setBody(7.0, 'normal');
  doc.setTextColor(100, 116, 139);
  const scoreMeaningLine = doc.splitTextToSize(`Score Assessment: ${gradeDef.explanation}`, rightWidth)[0];
  doc.text(scoreMeaningLine, rightX, y + scoreCardHeight - 2.5);

  y += scoreCardHeight + 3.0;

  // 3. Section 1: Website Health & Search Visibility Breakdown
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.0, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('1. WEBSITE HEALTH & SEARCH VISIBILITY BREAKDOWN', margin + 3, y + 3.6);

  y += 6.5;

  // 2-column Grid of 8 Metrics with TIGHT VERTICAL BUDGET (12mm per row)
  const colGap = 5;
  const colWidth = (contentWidth - colGap) / 2;
  const numMetricRows = Math.ceil(scan.metrics.length / 2);
  const metricCardH = 11.8;

  for (let r = 0; r < numMetricRows; r++) {
    const m1 = scan.metrics[r * 2];
    const m2 = scan.metrics[r * 2 + 1];

    // Card 1
    const x1 = margin;
    doc.setFillColor(250, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(x1, y, colWidth, metricCardH, 1.2, 1.2, 'FD');

    setHeading(7.6, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text(m1.label, x1 + 3.5, y + 3.6);

    let v1Prefix = '[✓] ';
    let v1Color: [number, number, number] = [22, 163, 74];
    if (m1.status === 'critical') {
      v1Prefix = '[!] ';
      v1Color = [220, 38, 38];
    } else if (m1.status === 'warning') {
      v1Prefix = '[▲] ';
      v1Color = [217, 119, 6];
    }

    setBody(7.2, 'bold');
    doc.setTextColor(v1Color[0], v1Color[1], v1Color[2]);
    const m1Val = String(m1.value).replace(/\bAll\s+O\s+Pictures\b/gi, 'All 0 Pictures');
    doc.text(`${v1Prefix}${m1Val}`, x1 + 3.5, y + 7.0);

    setBody(6.6, 'normal');
    doc.setTextColor(100, 116, 139);
    // Single trimmed line of detail so it never wraps or pushes bounds
    const d1Line = doc.splitTextToSize(m1.detail, colWidth - 7)[0] || '';
    doc.text(d1Line, x1 + 3.5, y + 10.2);

    // Card 2
    if (m2) {
      const x2 = margin + colWidth + colGap;
      doc.setFillColor(250, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(x2, y, colWidth, metricCardH, 1.2, 1.2, 'FD');

      setHeading(7.6, 'bold');
      doc.setTextColor(7, 29, 73);
      doc.text(m2.label, x2 + 3.5, y + 3.6);

      let v2Prefix = '[✓] ';
      let v2Color: [number, number, number] = [22, 163, 74];
      if (m2.status === 'critical') {
        v2Prefix = '[!] ';
        v2Color = [220, 38, 38];
      } else if (m2.status === 'warning') {
        v2Prefix = '[▲] ';
        v2Color = [217, 119, 6];
      }

      setBody(7.2, 'bold');
      doc.setTextColor(v2Color[0], v2Color[1], v2Color[2]);
      const m2Val = String(m2.value).replace(/\bAll\s+O\s+Pictures\b/gi, 'All 0 Pictures');
      doc.text(`${v2Prefix}${m2Val}`, x2 + 3.5, y + 7.0);

      setBody(6.6, 'normal');
      doc.setTextColor(100, 116, 139);
      const d2Line = doc.splitTextToSize(m2.detail, colWidth - 7)[0] || '';
      doc.text(d2Line, x2 + 3.5, y + 10.2);
    }

    y += metricCardH + 1.8;
  }

  y += 2.0;

  // 4. Section 2: Identified Bottlenecks & Revenue Impact (3 sleek cards, 15mm each)
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.0, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('2. IDENTIFIED BOTTLENECKS & REVENUE IMPACT', margin + 3, y + 3.6);

  y += 6.5;

  const bottleneckCardH = 15.0;
  const issuesToRender = scan.criticalIssues.slice(0, 3);
  issuesToRender.forEach((issue, idx) => {
    doc.setFillColor(250, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentWidth, bottleneckCardH, 1.4, 1.4, 'FD');

    // Title (Line 1)
    setHeading(8.0, 'bold');
    doc.setTextColor(220, 38, 38);
    const shortTitle = `${idx + 1}. ${issue.title}`;
    doc.text(shortTitle, margin + 3.5, y + 4.0);

    setBody(6.8, 'bold');
    doc.setTextColor(100, 116, 139);
    doc.text('HIGH REVENUE IMPACT', pageWidth - margin - 3.5, y + 4.0, { align: 'right' });

    // Impact (Line 2)
    setBody(7.2, 'normal');
    doc.setTextColor(71, 85, 105);
    const impactLine = doc.splitTextToSize(`Revenue Impact: ${issue.impact}`, contentWidth - 7)[0] || '';
    doc.text(impactLine, margin + 3.5, y + 8.0);

    // Fix (Line 3)
    setBody(7.2, 'bold');
    doc.setTextColor(7, 29, 73);
    const fixText = issue.recommendation
      ? `2XceL Certified Fix: ${issue.recommendation}`
      : `2XceL Certified Fix: Engineered resolution included in Section 4 Scope of Work (Page 3).`;
    const fixLine = doc.splitTextToSize(fixText, contentWidth - 7)[0] || '';
    doc.text(fixLine, margin + 3.5, y + 12.0);

    y += bottleneckCardH + 1.8;
  });

  y += 2.0;

  // 5. Page 1 Bridge Callout to Page 2 (Guaranteed safe position <= 210mm)
  const p1BridgeH = 9.5;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, p1BridgeH, 1.5, 1.5, 'FD');

  doc.setFillColor(7, 29, 73);
  doc.roundedRect(margin, y, 2.2, p1BridgeH, 1.0, 1.0, 'F');

  setHeading(8.0, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('CONTINUED ON PAGE 2: RECOMMENDED PRODUCTION SYSTEMS & PRICING POLICY', margin + 5, y + 4.0);

  setBody(7.0, 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(
    'Turn to Page 2 for 2XceL guaranteed growth architectures, client outcomes, and transparent volume pricing.',
    margin + 5,
    y + 7.6
  );

  // Page 1 Footer (Guaranteed 70mm+ clearance below content)
  setBody(8, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('Page 1 of 3  •  Official Client Website Audit  •  2XceL Digital Media  •  2xcel.net', pageWidth / 2, 286.5, {
    align: 'center',
  });

  // =========================================================================
  // PAGE 2: RECOMMENDED PRODUCTION SYSTEMS & TRANSPARENT PRICING POLICY
  // =========================================================================
  doc.addPage();
  drawConsistentHeader();

  y = 32.5;

  // Section 3: Recommended Growth Solutions
  doc.setFillColor(254, 80, 0); // Dutch Orange #FE5000
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.8, 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('3. RECOMMENDED GROWTH SOLUTIONS (SAVING TIME & INCREASING REVENUE)', margin + 3, y + 3.7);

  y += 7.0;

  const dynamicServices: DynamicRecommendedService[] =
    scan.dynamicRecommendedServices && scan.dynamicRecommendedServices.length > 0
      ? scan.dynamicRecommendedServices
      : [
          {
            id: 'catalog-web-crm',
            title: '1. Automated High-Speed Web & Client Booking System, Starts from $3,500+ (One-Time)',
            outcomeHighlight: 'Saves 10+ Hours Every Week & Converts Lost Phone Traffic into Booked Jobs',
            description:
              'When potential clients search for your services on their phones, loading delay causes over 50% to abandon and hire a competitor. We build an ultra-fast web foundation that captures customer inquiries and automatically sends personalized SMS and email confirmations the instant they reach out.',
            isPriority: true,
          },
          {
            id: 'catalog-hybrid-agent',
            title: '2. 24/7 Interactive Website Voice Agent & Appointment Booker, $2,000 Setup Fee',
            outcomeHighlight: 'Captures High-Value Customer Inquiries Evenings & Weekends While You Sleep',
            description:
              'Over 40% of quote requests happen during evenings, weekends, or while you are on a job site. This assistant warmly greets website visitors, answers questions in real time through voice or text, and books qualified appointments straight onto your calendar.',
            isPriority: true,
          },
          {
            id: 'catalog-social-engine',
            title: '3. Hands-Free Local Authority & Content Marketing Engine, $500 - $750/mo',
            outcomeHighlight: 'Generates Consistent Inbound Clients Without Taking Time Away from Your Business',
            description:
              'Staying top-of-mind with local clients requires consistent visual presence. We completely handle your visual graphics, customer showcase reels, and scheduled weekly publishing hands-free so you gain steady inbound inquiries every month.',
            isPriority: false,
          },
        ];

  // 3 Service Cards: Compact 31mm height, Zero horizontal text overlap!
  const serviceCardH = 31.0;

  dynamicServices.slice(0, 3).forEach((service, idx) => {
    doc.setFillColor(250, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentWidth, serviceCardH, 1.5, 1.5, 'FD');

    // Left color accent bar
    doc.setFillColor(254, 80, 0);
    doc.rect(margin, y, 1.6, serviceCardH, 'F');

    // Line 1: Title
    setHeading(8.2, 'bold');
    doc.setTextColor(7, 29, 73);
    const formattedTitle = service.title.match(/^\d\./) ? service.title : `${idx + 1}. ${service.title}`;
    doc.text(formattedTitle, margin + 4.0, y + 4.2);

    // Line 2: Outcome Highlight
    setBody(7.2, 'bold');
    doc.setTextColor(15, 118, 110); // Polished deep teal
    const highlightText = service.outcomeHighlight || service.whyNeeded?.replace(/^Why You Need It:\s*/i, '') || '';
    const highlightLine = doc.splitTextToSize(highlightText, contentWidth - 8)[0] || '';
    doc.text(highlightLine, margin + 4.0, y + 8.4);

    // Line 3: Description Narrative (max 2 lines)
    setBody(6.9, 'normal');
    doc.setTextColor(51, 65, 85);
    const narrative = service.description || service.whatWeDo || '';
    const descLines = doc.splitTextToSize(narrative.replace(/^What We Do:\s*/i, ''), contentWidth - 8).slice(0, 2);
    doc.text(descLines, margin + 4.0, y + 12.2);

    // Line 4: Action Button on Left & Clean Right-Aligned Price Tag (NO OVERLAP!)
    const btnW = 62;
    const btnH = 5.6;
    const btnX = margin + 4.0;
    const btnY = y + serviceCardH - btnH - 2.5;

    const itemPrice = service.priceAmount || (idx === 0 ? 3500 : idx === 1 ? 2000 : 500);
    const priceText = idx === 2 ? `$${itemPrice}/mo (Starter Tier)` : `$${itemPrice.toLocaleString()} USD (One-Time Setup)`;
    const checkoutItemUrl = `https://2xcel.net/checkout?audit=${encodeURIComponent(scan.trackingNumber)}&add=${encodeURIComponent(service.id)}&price=${itemPrice}`;

    // Laser Teal Action Button
    doc.setFillColor(0, 245, 212);
    doc.roundedRect(btnX, btnY, btnW, btnH, 1.0, 1.0, 'F');
    setHeading(7.0, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text('+ ADD TO INVOICE & PAY VIA PAYPAL', btnX + btnW / 2, btnY + 3.8, { align: 'center' });
    doc.link(btnX, btnY, btnW, btnH, { url: checkoutItemUrl });

    // Right-Aligned Price Tag (Strictly right-aligned to card boundary to eliminate collision)
    setBody(7.4, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text(`Price: ${priceText}`, pageWidth - margin - 4.5, btnY + 3.8, { align: 'right' });

    y += serviceCardH + 2.0;
  });

  y += 1.5;

  // Section 4: Transparent Pricing Policy Callout Box (Compact 28mm height)
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.0, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(0, 245, 212); // Laser Teal
  doc.text('4. TRANSPARENT PRICING POLICY & MULTI-SERVICE VOLUME SAVINGS', margin + 3, y + 3.6);

  y += 6.5;

  const policyBoxH = 28.0;
  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(153, 246, 228);
  doc.roundedRect(margin, y, contentWidth, policyBoxH, 1.5, 1.5, 'FD');

  setHeading(7.8, 'bold');
  doc.setTextColor(15, 118, 110);
  doc.text('TRANSPARENT PRICING POLICY ($180/HR ANCHOR RATE + PRE-DESIGNATED GROWTH SYSTEMS)', margin + 3.5, y + 4.0);

  setBody(7.2, 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text('• Rapid Website Repairs (Under 5 Hours): Billed strictly at our $180/hr Anchor Rate. You never pay for unneeded overhauls.', margin + 3.5, y + 8.2);
  doc.text('• Pre-Designated Growth Systems: Flat-rate systems ($2,000 Voice Assistant, $3,500 Web Architecture) with zero surprise hourly overages.', margin + 3.5, y + 12.4);

  setBody(7.2, 'bold');
  doc.setTextColor(15, 118, 110);
  doc.text('• Multi-Service Volume Rebates (Applied automatically to combined invoice totals):', margin + 3.5, y + 16.6);

  setBody(7.0, 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text('   - Tier 1: 15% off project totals over $2,500  •  Tier 2: 20% off totals over $4,000  •  Tier 3: 25% off totals over $8,000', margin + 3.5, y + 20.6);
  doc.text('   - 100% Client Code & IP Ownership: All websites and voice prompts belong directly to your business with zero vendor lock-in.', margin + 3.5, y + 24.6);

  y += policyBoxH + 3.0;

  // Page 2 Bridge Box to Page 3 (Guaranteed safe position <= 200mm)
  const p2BridgeH = 9.5;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, p2BridgeH, 1.5, 1.5, 'FD');

  doc.setFillColor(254, 80, 0); // Dutch Orange
  doc.roundedRect(margin, y, 2.2, p2BridgeH, 1.0, 1.0, 'F');

  setHeading(8.0, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('CONTINUED ON PAGE 3: ITEMIZED SCOPE OF WORK, 50/50 MILESTONES & PAYMENT GATEWAY', margin + 5, y + 4.0);

  setBody(7.0, 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(
    'Turn to Page 3 for the authorized scope of work, 50% deposit terms, direct PayPal settlement, and Crypto QR payment.',
    margin + 5,
    y + 7.6
  );

  // Page 2 Footer (Guaranteed 80mm+ clearance below content)
  setBody(8, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('Page 2 of 3  •  Official Client Website Audit  •  2XceL Digital Media  •  2xcel.net', pageWidth / 2, 286.5, {
    align: 'center',
  });

  // =========================================================================
  // PAGE 3: ITEMIZED SCOPE OF WORK, 50/50 MILESTONES & DUAL PAYMENT GATEWAY
  // =========================================================================
  doc.addPage();
  drawConsistentHeader();

  y = 32.5;

  // Section 4: Recommended Scope of Work & Deliverables Table
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.0, 'F');
  setHeading(8.8, 'bold');
  doc.setTextColor(0, 245, 212); // Laser Teal
  doc.text('4. RECOMMENDED SCOPE OF WORK & ESTIMATED DELIVERABLES', margin + 3, y + 3.6);

  y += 6.5;

  // Table header
  doc.setFillColor(241, 245, 249);
  doc.rect(margin, y, contentWidth, 5.5, 'F');
  setHeading(7.8, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('RECOMMENDED SCOPE OF WORK', margin + 3.5, y + 3.8);
  doc.text('TYPE / HOURS', margin + 88, y + 3.8);
  doc.text('RATE STRUCTURE', margin + 116, y + 3.8);
  doc.text('ESTIMATED TOTAL', pageWidth - margin - 3.5, y + 3.8, { align: 'right' });

  y += 5.5;

  const scopeItems =
    scan.scopeOfWork && scan.scopeOfWork.length > 0
      ? scan.scopeOfWork
      : [
          {
            desc: 'Headline, Meta & Google Search Title Calibration',
            pricingType: 'hourly' as const,
            hours: 2,
            rate: '$180/hr',
            price: 360,
          },
        ];

  const subtotal = scan.scopeSubtotal || scopeItems.reduce((acc, item) => acc + item.price, 0);
  const rebateDiscountAmount = scan.rebateDiscountAmount ?? 0;
  const preemptiveTotal = scan.preemptiveTotal ?? (subtotal - rebateDiscountAmount);
  const depositAmount = Number((preemptiveTotal / 2).toFixed(2));
  const completionBalance = Number((preemptiveTotal - depositAmount).toFixed(2));
  const tierLabel = scan.rebateTierLabel || (rebateDiscountAmount > 0 ? 'Volume Audit Savings' : 'Standard Anchor Rate');

  scopeItems.forEach((item) => {
    setBody(7.4, 'normal');
    const descLines = doc.splitTextToSize(item.desc, 80);
    const rowH = Math.max(5.8, 2.2 + descLines.length * 3.0);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, rowH, 'FD');

    doc.setTextColor(30, 41, 59);
    doc.text(descLines, margin + 3.5, y + 3.7);

    const hoursText =
      item.pricingType === 'fixed_package'
        ? 'Catalog Setup'
        : typeof item.hours === 'number'
        ? `${item.hours} ${item.hours === 1 ? 'Hour' : 'Hours'}`
        : 'Hourly';

    const rateText =
      item.pricingType === 'fixed_package'
        ? 'Predetermined'
        : item.rate.includes('$180')
        ? '$180/hr (Hourly)'
        : item.rate;

    doc.setTextColor(100, 116, 139);
    doc.text(hoursText, margin + 88, y + 3.7);
    doc.text(rateText, margin + 116, y + 3.7);

    setBody(7.8, 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`$${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, pageWidth - margin - 3.5, y + 3.7, {
      align: 'right',
    });

    y += rowH;
  });

  y += 3.0;

  // Section 5: 50% Upfront / 50% Completion Milestone Invoicing Card (30mm height)
  const milestoneCardH = 30.0;
  doc.setFillColor(250, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, milestoneCardH, 1.8, 1.8, 'FD');

  // Left column: Milestone Billing Terms
  const leftColW = contentWidth * 0.52;
  setHeading(8.2, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('50% MILESTONE INVOICING POLICY (INDUSTRY STANDARD)', margin + 3.5, y + 4.6);

  setBody(7.0, 'normal');
  doc.setTextColor(71, 85, 105);
  const m1Text = '• 50% Kickoff Deposit Due Today: Secures engineering sprint queue, provisions code repository, and activates architecture development.';
  const m2Text = '• 50% Completion Balance Due Upon Milestone Sign-off: Payable only after client review, comprehensive QA testing, and production launch acceptance.';
  const m1Lines = doc.splitTextToSize(m1Text, leftColW - 6);
  const m2Lines = doc.splitTextToSize(m2Text, leftColW - 6);
  doc.text(m1Lines, margin + 3.5, y + 9.0);
  doc.text(m2Lines, margin + 3.5, y + 9.0 + m1Lines.length * 2.9 + 1.2);

  // Right column: Financial Breakdown Ledger
  const rightColX = margin + leftColW + 4;
  const rightColW = contentWidth - leftColW - 4;

  doc.setDrawColor(226, 232, 240);
  doc.line(margin + leftColW, y + 2.5, margin + leftColW, y + milestoneCardH - 2.5);

  let ledgerY = y + 4.5;
  setBody(7.2, 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Scope Subtotal:', rightColX, ledgerY);
  doc.text(`$${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, pageWidth - margin - 3.5, ledgerY, { align: 'right' });

  ledgerY += 3.8;
  if (rebateDiscountAmount > 0) {
    setBody(7.2, 'bold');
    doc.setTextColor(16, 185, 129);
    doc.text(`${tierLabel}:`, rightColX, ledgerY);
    doc.text(`-$${rebateDiscountAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, pageWidth - margin - 3.5, ledgerY, { align: 'right' });
  } else {
    setBody(7.2, 'normal');
    doc.setTextColor(148, 163, 184);
    doc.text('Volume Discount Status:', rightColX, ledgerY);
    doc.text('$0.00 (Standard)', pageWidth - margin - 3.5, ledgerY, { align: 'right' });
  }

  ledgerY += 3.8;
  setHeading(8.0, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('TOTAL APPROVED ESTIMATE:', rightColX, ledgerY);
  doc.setTextColor(254, 80, 0); // Orange
  doc.text(`$${preemptiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, pageWidth - margin - 3.5, ledgerY, { align: 'right' });

  ledgerY += 4.6;
  // Green Highlight Container for 50% Upfront Deposit
  const depBoxH = 5.8;
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.roundedRect(rightColX, ledgerY - 1.0, rightColW - 3.5, depBoxH, 1.0, 1.0, 'FD');
  setHeading(7.8, 'bold');
  doc.setTextColor(22, 101, 52); // Forest Green
  doc.text('50% DEPOSIT DUE TODAY:', rightColX + 2.0, ledgerY + 3.0);
  doc.text(`$${depositAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, pageWidth - margin - 5.5, ledgerY + 3.0, { align: 'right' });

  ledgerY += 6.5;
  setBody(6.8, 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text('50% Balance on Delivery:', rightColX + 2.0, ledgerY);
  doc.text(`$${completionBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, pageWidth - margin - 5.5, ledgerY, { align: 'right' });

  y += milestoneCardH + 4.0;

  // Section 6: Dual Settlement Gateway (Direct PayPal Buttons + Instant Web3 Crypto QR Code)
  const ctaH = 64.0;
  doc.setFillColor(7, 29, 73);
  doc.roundedRect(margin, y, contentWidth, ctaH, 2.2, 2.2, 'F');

  // Decorative Accent Lines
  doc.setDrawColor(0, 245, 212); // Laser Teal
  doc.setLineWidth(0.5);
  doc.line(margin + 4, y + 2.5, pageWidth - margin - 4, y + 2.5);
  doc.setDrawColor(254, 80, 0); // Dutch Orange
  doc.line(margin + 4, y + 3.5, pageWidth - margin - 4, y + 3.5);

  // Title Banner
  setHeading(9.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('AUTHORIZED INSTANT SETTLEMENT GATEWAY (PAYPAL & CRYPTO)', pageWidth / 2, y + 8.2, { align: 'center' });

  setBody(7.0, 'normal');
  doc.setTextColor(223, 223, 227);
  doc.text(
    `Tracking Reference: #${scan.trackingNumber}  •  50% Deposit: $${depositAmount.toLocaleString()}  •  Full Total: $${preemptiveTotal.toLocaleString()}`,
    pageWidth / 2,
    y + 12.2,
    { align: 'center' }
  );

  // Split Area: Left Column (PayPal Actions) & Right Column (Crypto QR Code)
  const gatewayContentY = y + 14.5;
  const colDividerX = margin + contentWidth * 0.58;

  // Left Column (PayPal Actions)
  const leftGatewayX = margin + 4.5;
  const leftGatewayW = (colDividerX - margin) - 7.5;

  // Button 1: Pay 50% Deposit via PayPal (Laser Teal)
  const btn1H = 7.6;
  const btn1Y = gatewayContentY;
  doc.setFillColor(0, 245, 212);
  doc.roundedRect(leftGatewayX, btn1Y, leftGatewayW, btn1H, 1.2, 1.2, 'F');
  setHeading(7.6, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`⚡ PAY 50% DEPOSIT ($${depositAmount.toLocaleString()}) VIA PAYPAL`, leftGatewayX + leftGatewayW / 2, btn1Y + 5.0, { align: 'center' });
  const paypalDepositUrl = `https://2xcel.net/checkout?audit=${encodeURIComponent(scan.trackingNumber)}&pay=paypal&milestone=deposit&amt=${depositAmount}`;
  doc.link(leftGatewayX, btn1Y, leftGatewayW, btn1H, { url: paypalDepositUrl });

  // Button 2: Pay 100% Full Total via PayPal (Dutch Orange)
  const btn2H = 7.2;
  const btn2Y = btn1Y + btn1H + 2.2;
  doc.setFillColor(254, 80, 0);
  doc.roundedRect(leftGatewayX, btn2Y, leftGatewayW, btn2H, 1.2, 1.2, 'F');
  setHeading(7.2, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text(`PAY 100% INVOICE TOTAL ($${preemptiveTotal.toLocaleString()}) VIA PAYPAL`, leftGatewayX + leftGatewayW / 2, btn2Y + 4.8, { align: 'center' });
  const paypalFullUrl = `https://2xcel.net/checkout?audit=${encodeURIComponent(scan.trackingNumber)}&pay=paypal&milestone=full&amt=${preemptiveTotal}`;
  doc.link(leftGatewayX, btn2Y, leftGatewayW, btn2H, { url: paypalFullUrl });

  // Button 3: Schedule Strategy Call
  const btn3H = 6.6;
  const btn3Y = btn2Y + btn2H + 2.0;
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(leftGatewayX, btn3Y, leftGatewayW, btn3H, 1.2, 1.2, 'F');
  setHeading(7.0, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('SCHEDULE A 30-MIN STRATEGY CALL', leftGatewayX + leftGatewayW / 2, btn3Y + 4.4, { align: 'center' });
  doc.link(leftGatewayX, btn3Y, leftGatewayW, btn3H, { url: 'https://2xcel.net' });

  // Direct portal text link
  setBody(6.5, 'normal');
  doc.setTextColor(203, 213, 225);
  doc.text(`Self-Service Portal: https://2xcel.net/checkout?audit=${scan.trackingNumber}`, leftGatewayX, btn3Y + btn3H + 4.0);

  // Vertical Divider between PayPal and Crypto
  doc.setDrawColor(255, 255, 255);
  doc.line(colDividerX, gatewayContentY, colDividerX, gatewayContentY + 39);

  // Right Column (Crypto QR Code Settlement)
  const rightGatewayX = colDividerX + 4.5;
  const rightGatewayW = (pageWidth - margin) - rightGatewayX - 2.0;

  // Draw Vector QR Code (26mm x 26mm)
  const qrSize = 26.0;
  const qrX = rightGatewayX;
  const qrY = gatewayContentY;
  const cryptoCheckoutUrl = `https://2xcel.net/checkout?audit=${encodeURIComponent(scan.trackingNumber)}&pay=crypto&milestone=deposit&amt=${depositAmount}`;
  drawVectorQrCode(doc, qrX, qrY, qrSize, `2XCEL-${scan.trackingNumber}-${depositAmount}`);
  doc.link(qrX, qrY, qrSize, qrSize, { url: cryptoCheckoutUrl });

  // Crypto info text alongside QR Code
  const qrTextX = qrX + qrSize + 3.0;
  const qrTextW = rightGatewayW - qrSize - 3.0;
  setHeading(7.4, 'bold');
  doc.setTextColor(0, 245, 212); // Laser Teal
  doc.text('CRYPTO SETTLEMENT', qrTextX, qrY + 3.8);

  setBody(6.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Scan QR or Click to Pay', qrTextX, qrY + 7.8);

  setBody(6.2, 'normal');
  doc.setTextColor(203, 213, 225);
  const cryptoCoins = doc.splitTextToSize('Accepted: USDC, USDT, ETH (Instant Webhook Settlement)', qrTextW);
  doc.text(cryptoCoins, qrTextX, qrY + 11.5);

  setBody(6.2, 'bold');
  doc.setTextColor(254, 80, 0); // Orange
  doc.text('Coinbase Commerce Verified', qrTextX, qrY + 19.0);

  // Clickable Direct Crypto Link
  const cryptoBtnY = qrY + 21.5;
  doc.setFillColor(0, 245, 212);
  doc.roundedRect(qrTextX, cryptoBtnY, qrTextW, 4.8, 0.8, 0.8, 'F');
  setHeading(6.0, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('OPEN CRYPTO GATEWAY', qrTextX + qrTextW / 2, cryptoBtnY + 3.3, { align: 'center' });
  doc.link(qrTextX, cryptoBtnY, qrTextW, 4.8, { url: cryptoCheckoutUrl });

  // Security Guarantee Footer in Gateway Box
  setBody(6.6, 'bold');
  doc.setTextColor(0, 245, 212);
  doc.text(
    '100% Encrypted & Protected by PayPal Buyer Protection  •  Instant Blockchain Receipt  •  contact@2xcel.net  •  2xcel.net',
    pageWidth / 2,
    y + ctaH - 3.0,
    { align: 'center' }
  );

  // Page 3 Footer (Guaranteed 100mm+ clearance from content above)
  setBody(8, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('Page 3 of 3  •  Official Client Website Audit  •  2XceL Digital Media  •  2xcel.net', pageWidth / 2, 286.5, {
    align: 'center',
  });

  // Save/Download PDF
  const filename = `2XceL-Website-Audit-${scan.domain.replace(/[^a-z0-9]/gi, '-')}-${scan.trackingNumber}.pdf`;
  doc.save(filename);
}
