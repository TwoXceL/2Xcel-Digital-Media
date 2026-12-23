import jsPDF from 'jspdf';

export interface AuditInvoiceTelemetry {
  domain: string;
  email: string;
  businessName?: string;
  phone?: string;
  projectedMonthlyRecovery: string;
  estMissedLeads: string;
  recoveryRate: string;
  responseSpeed: string;
  trackingNumber: string;
  invoiceNumber: string;
  dateStr: string;
}

export async function generateAuditInvoicePdf(data: AuditInvoiceTelemetry): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 13;
  const contentWidth = pageWidth - margin * 2;

  const setHeading = (size: number, style: 'bold' | 'normal' = 'bold') => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
  };

  const setBody = (size: number, style: 'bold' | 'normal' = 'normal') => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
  };

  const drawHeader = (title: string, subtitle: string) => {
    // Top Banner Deep Royal Blue
    doc.setFillColor(7, 29, 73);
    doc.rect(0, 0, pageWidth, 28, 'F');

    // Brand Name
    setHeading(18, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('2XceL AI VOICE AGENTS', margin, 12);

    // Subtitle
    setBody(8.5, 'normal');
    doc.setTextColor(223, 223, 227);
    doc.text(subtitle, margin, 19);

    // Right Side Ref & Title
    setHeading(10, 'bold');
    doc.setTextColor(254, 80, 0); // Catalyst Orange
    doc.text(`REF #: ${data.trackingNumber}`, pageWidth - margin, 10, { align: 'right' });

    setBody(8.5, 'bold');
    doc.setTextColor(254, 80, 0); // Orange
    doc.text(title, pageWidth - margin, 16, { align: 'right' });

    // Callout Tag
    setBody(7.5, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text(`Target Domain: ${data.domain}`, pageWidth - margin, 21.5, { align: 'right' });
  };

  // =========================================================================
  // PAGE 1: EXECUTIVE AI PERFORMANCE AUDIT
  // =========================================================================
  drawHeader('EXECUTIVE AI PERFORMANCE AUDIT', '24/7 Voice & Chat Telemetry Analytics | 2XceL Digital Media');

  let y = 34;

  // Client Info Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 18, 2, 2, 'FD');

  setHeading(10, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`Client Audit Target: ${data.domain}`, margin + 5, y + 6);

  setBody(8.5, 'normal');
  doc.setTextColor(71, 85, 105);
  const clientInfo = `Account Email: ${data.email}${data.businessName ? `  •  Company: ${data.businessName}` : ''}  •  Audit Date: ${data.dateStr}`;
  doc.text(clientInfo, margin + 5, y + 12);

  y += 22;

  // Executive Telemetry Highlights Header
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 6, 'F');
  setHeading(9, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('1. DYNAMIC TELEMETRY & REVENUE GROWTH METRICS', margin + 4, y + 4.2);

  y += 9;

  // 4 Grid Metric Cards
  const colGap = 5;
  const colW = (contentWidth - colGap) / 2;
  const cardH = 22;

  const metrics = [
    {
      title: 'PROJECTED MONTHLY RECOVERY',
      val: data.projectedMonthlyRecovery,
      sub: 'Captured from missed calls & after-hours inquiries',
      color: [254, 80, 0] as [number, number, number] // Catalyst Orange
    },
    {
      title: 'ESTIMATED MISSED LEADS',
      val: data.estMissedLeads,
      sub: '84% reduction with 24/7 AI Voice coverage',
      color: [7, 29, 73] as [number, number, number] // Midnight Navy
    },
    {
      title: 'INBOUND CALL RECOVERY RATE',
      val: data.recoveryRate,
      sub: '32.4% increase over standard voicemail lines',
      color: [254, 80, 0] as [number, number, number] // Catalyst Orange
    },
    {
      title: 'AVERAGE RESPONSE SPEED',
      val: data.responseSpeed,
      sub: 'Sub-300ms voice synthesis & zero hold times',
      color: [7, 29, 73] as [number, number, number] // Midnight Navy
    }
  ];

  metrics.forEach((m, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cardX = margin + col * (colW + colGap);
    const cardY = y + row * (cardH + 4);

    doc.setFillColor(250, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(cardX, cardY, colW, cardH, 2, 2, 'FD');

    // Accent left stripe
    doc.setFillColor(m.color[0], m.color[1], m.color[2]);
    doc.roundedRect(cardX, cardY, 2, cardH, 1, 1, 'F');

    setHeading(7.5, 'bold');
    doc.setTextColor(100, 116, 139);
    doc.text(m.title, cardX + 5, cardY + 5.5);

    setHeading(13, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text(m.val, cardX + 5, cardY + 12.5);

    setBody(7, 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(m.sub, cardX + 5, cardY + 17.5);
  });

  y += cardH * 2 + 12;

  // 2. Local Market Benchmark Analysis
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 6, 'F');
  setHeading(9, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('2. LOCAL INDUSTRY BENCHMARK & CALL CAPTURE ANALYSIS', margin + 4, y + 4.2);

  y += 9;

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 38, 2, 2, 'FD');

  setHeading(9, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`AI Voice Agent Coverage Simulation for ${data.domain}`, margin + 5, y + 6);

  setBody(8, 'normal');
  doc.setTextColor(51, 65, 85);
  const benchText = [
    `• Inbound Call Capacity: Traditional front-desk staff miss an average of 28% to 42% of calls during peak hours or after 5:00 PM. 2XceL AI Voice Agents provide unlimited concurrent lines with 0 busy signals.`,
    `• Instant Qualification: Every caller is dynamically vetted, categorized, and booked directly into your CRM within 45 seconds of dialing.`,
    `• Projected ROI: Deploying the 2XceL AI Voice Agent is calculated to recapture ${data.estMissedLeads} each month, generating a projected monthly revenue recovery of ${data.projectedMonthlyRecovery}.`
  ];

  let bY = y + 12;
  benchText.forEach(line => {
    const splitLines = doc.splitTextToSize(line, contentWidth - 10);
    doc.text(splitLines, margin + 5, bY);
    bY += splitLines.length * 3.6 + 1.5;
  });

  y += 44;

  // 3. Technical SLA & Security Certification
  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(153, 246, 228);
  doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

  setHeading(8.5, 'bold');
  doc.setTextColor(15, 118, 110);
  doc.text('ENTERPRISE SLA & INFRASTRUCTURE GUARANTEE', margin + 5, y + 5.5);

  setBody(7.8, 'normal');
  doc.setTextColor(51, 65, 85);
  const slaText = `This custom AI Voice Agent model is pre-configured with sub-300ms response latency, 256-bit SOC2 compliant voice encryption, and direct calendar synchronization for ${data.domain}. Rate lock is guaranteed upon invoice settlement on Page 2.`;
  doc.text(doc.splitTextToSize(slaText, contentWidth - 10), margin + 5, y + 11);

  // Page 1 Footer
  setBody(8, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(`Page 1 of 2  •  Executive AI Performance Audit  •  2XceL Digital Media  •  Ref: #${data.trackingNumber}`, pageWidth / 2, 286, { align: 'center' });

  // =========================================================================
  // PAGE 2: ITEMIZED SERVICE INVOICE & DEPLOYMENT AGREEMENT
  // =========================================================================
  doc.addPage();

  drawHeader('ITEMIZED SERVICE INVOICE & AGREEMENT', 'Official Locked-Rate Deployment Invoice | 2XceL Digital Media');

  y = 34;

  // Invoice Meta Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, 'FD');

  setHeading(11, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`INVOICE NO: ${data.invoiceNumber}`, margin + 5, y + 7);

  setBody(8.5, 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`Issue Date: ${data.dateStr}  •  Due Date: Upon Receipt  •  Rate Lock Guarantee: Active`, margin + 5, y + 13);
  doc.text(`Billed To: ${data.email}${data.businessName ? ` (${data.businessName})` : ''}  •  Domain: ${data.domain}`, margin + 5, y + 18);

  y += 28;

  // Line Items Table Header
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 7, 'F');

  setHeading(8.5, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('DESCRIPTION & SERVICE SCOPE', margin + 4, y + 4.8);
  doc.text('QTY / TIER', margin + 110, y + 4.8);
  doc.text('AMOUNT (USD)', pageWidth - margin - 4, y + 4.8, { align: 'right' });

  y += 7;

  // Line Items
  const lineItems = [
    {
      desc: `2XceL AI Voice Agent Setup, Fine-Tuning & CRM Integration\nCustom voice model trained for ${data.domain} with appointment booking workflow`,
      tier: '1x Setup',
      amount: 1500.00
    },
    {
      desc: `24/7 Inbound Call Recovery & Telemetry Engine (Monthly Subscription)\nUnlimited concurrent calls, 24/7 coverage, zero latency spikes`,
      tier: '1st Month',
      amount: 2950.00
    },
    {
      desc: `Sub-300ms Response Speed SLA & SOC2 Encrypted Voice Pipeline\nEnterprise infrastructure guarantee with 99.9% uptime SLA`,
      tier: 'Included',
      amount: 0.00
    }
  ];

  lineItems.forEach((item) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, 14, 'FD');

    const descLines = item.desc.split('\n');
    setHeading(8.2, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text(descLines[0], margin + 4, y + 5);

    setBody(7.2, 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(descLines[1], margin + 4, y + 10);

    setBody(8, 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(item.tier, margin + 110, y + 7.5);

    setHeading(8.5, 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(item.amount === 0 ? 'INCLUDED' : `$${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, pageWidth - margin - 4, y + 7.5, { align: 'right' });

    y += 14;
  });

  y += 4;

  // Totals Box
  const totalsW = 90;
  const totalsX = pageWidth - margin - totalsW;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(totalsX, y, totalsW, 28, 2, 2, 'FD');

  setBody(8, 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text('Subtotal:', totalsX + 4, y + 6);
  doc.text('$4,450.00', totalsX + totalsW - 4, y + 6, { align: 'right' });

  doc.setTextColor(254, 80, 0); // Catalyst Orange
  doc.text('Audit Rate Lock Discount:', totalsX + 4, y + 12);
  doc.text('-$500.00', totalsX + totalsW - 4, y + 12, { align: 'right' });

  doc.setDrawColor(203, 213, 225);
  doc.line(totalsX + 4, y + 15, totalsX + totalsW - 4, y + 15);

  setHeading(10, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('TOTAL DUE:', totalsX + 4, y + 21);
  doc.setTextColor(254, 80, 0); // Orange
  doc.text('$3,950.00', totalsX + totalsW - 4, y + 21, { align: 'right' });

  y += 34;

  // Guarantee Banner
  doc.setFillColor(7, 29, 73);
  doc.roundedRect(margin, y, contentWidth, 34, 2, 2, 'F');

  doc.setDrawColor(254, 80, 0);
  doc.setLineWidth(0.5);
  doc.line(margin + 4, y + 3, pageWidth - margin - 4, y + 3);

  setHeading(10, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('30-DAY PERFORMANCE ROI GUARANTEE', pageWidth / 2, y + 9, { align: 'center' });

  setBody(7.8, 'normal');
  doc.setTextColor(223, 223, 227);
  const guaranteeText = `If your 2XceL AI Voice Agent does not successfully capture and recover missed inbound leads within your first 30 days of deployment, our engineering team will provide 100% complimentary optimization until performance targets are met.`;
  doc.text(doc.splitTextToSize(guaranteeText, contentWidth - 16), pageWidth / 2, y + 15, { align: 'center' });

  setBody(7.5, 'bold');
  doc.setTextColor(254, 80, 0);
  doc.text('256-Bit SSL Encrypted Payment Settlement  •  2XceL Digital Media  •  contact@2xcel.net', pageWidth / 2, y + 28, { align: 'center' });

  // Page 2 Footer
  setBody(8, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(`Page 2 of 2  •  Official Locked-Rate Invoice  •  2XceL Digital Media  •  Invoice #${data.invoiceNumber}`, pageWidth / 2, 286, { align: 'center' });

  return doc;
}

export interface SettlementAgreementData {
  invoiceNumber: string;
  trackingNumber: string;
  dateStr: string;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  oneTimeTotal: number;
  upfrontDeposit: number;
  completionBalance: number;
  monthlyTotal: number;
  isAnnualContract: boolean;
  nextBillingDate: string;
  selectedItems: { name: string; type: string; desc?: string }[];
  paypalOrderId?: string;
  paymentRail: 'paypal' | 'coinbase';
}

export async function generateSettlementAgreementPdf(data: SettlementAgreementData): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 13;
  const contentWidth = pageWidth - margin * 2;

  const setHeading = (size: number, style: 'bold' | 'normal' = 'bold') => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
  };

  const setBody = (size: number, style: 'bold' | 'normal' = 'normal') => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
  };

  const drawHeader = (title: string, subtitle: string, pageNum: number) => {
    doc.setFillColor(7, 29, 73);
    doc.rect(0, 0, pageWidth, 28, 'F');

    setHeading(18, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('2XceL DIGITAL MEDIA', margin, 12);

    setBody(8.5, 'normal');
    doc.setTextColor(223, 223, 227);
    doc.text(subtitle, margin, 19);

    setHeading(10, 'bold');
    doc.setTextColor(254, 80, 0);
    doc.text(`AGREEMENT #: ${data.invoiceNumber}`, pageWidth - margin, 10, { align: 'right' });

    setBody(8.5, 'bold');
    doc.setTextColor(254, 80, 0);
    doc.text(title, pageWidth - margin, 16, { align: 'right' });

    setBody(7.5, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text(`Order Ref: ${data.paypalOrderId || data.trackingNumber}`, pageWidth - margin, 21.5, { align: 'right' });
  };

  // =========================================================================
  // PAGE 1: PROJECT BUILD SCOPE & 50/50 MILESTONES
  // =========================================================================
  drawHeader('MASTER SERVICE & MILESTONE AGREEMENT', 'Digital Engineering & Growth Architecture Contract', 1);

  let y = 34;

  // Client Info Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 20, 2, 2, 'FD');

  setHeading(10, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`Client: ${data.fullName || data.company || 'Direct Client'}`, margin + 5, y + 6);

  setBody(8.5, 'normal');
  doc.setTextColor(71, 85, 105);
  const clientInfo = `Email: ${data.email}${data.phone ? `  •  Phone: ${data.phone}` : ''}${data.company ? `  •  Company: ${data.company}` : ''}`;
  doc.text(clientInfo, margin + 5, y + 12);
  doc.text(`Agreement Date: ${data.dateStr}  •  Settlement Gateway: ${data.paymentRail === 'paypal' ? 'PayPal Gateway' : 'Coinbase Crypto'}${data.paypalOrderId ? ` (Order ID: ${data.paypalOrderId})` : ''}`, margin + 5, y + 17);

  y += 25;

  // Scope Header
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 6, 'F');
  setHeading(9, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('1. ITEMIZED BUILD DELIVERABLES & INFRASTRUCTURE', margin + 4, y + 4.2);

  y += 9;

  // Items
  const items = data.selectedItems && data.selectedItems.length > 0 ? data.selectedItems : [
    { name: '2XceL Custom Digital Architecture & Integration', type: 'Turnkey Build', desc: 'Custom conversion architecture engineered in React & Node.js' }
  ];

  items.forEach((item) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, 12, 'FD');

    setHeading(8.5, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text(item.name, margin + 4, y + 5);

    setBody(7.5, 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(item.type || 'Custom Service', margin + 4, y + 9.5);

    y += 12;
  });

  y += 6;

  // Milestone Schedule Header
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 6, 'F');
  setHeading(9, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('2. 50/50 MILESTONE PAYMENT SCHEDULE', margin + 4, y + 4.2);

  y += 9;

  // Milestone 1
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.rect(margin, y, contentWidth, 16, 'FD');
  setHeading(9, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('MILESTONE 1: 50% KICKOFF DEPOSIT', margin + 4, y + 6);
  setBody(8, 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Secures production engineering sprint, locks architectural discovery, and initiates build.', margin + 4, y + 11);
  setHeading(11, 'bold');
  doc.setTextColor(254, 80, 0);
  doc.text(`$${data.upfrontDeposit.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`, pageWidth - margin - 4, y + 8, { align: 'right' });
  setBody(7.5, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('[STATUS: DUE TODAY / RECORDED]', pageWidth - margin - 4, y + 13, { align: 'right' });

  y += 18;

  // Milestone 2
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.rect(margin, y, contentWidth, 16, 'FD');
  setHeading(9, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('MILESTONE 2: 50% COMPLETION & HANDOVER BALANCE', margin + 4, y + 6);
  setBody(8, 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Due only after staging deployment, client walkthrough, and verified sign-off approval.', margin + 4, y + 11);
  setHeading(11, 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(`$${data.completionBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`, pageWidth - margin - 4, y + 8, { align: 'right' });
  setBody(7.5, 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text('[STATUS: BILLED ON LAUNCH]', pageWidth - margin - 4, y + 13, { align: 'right' });

  y += 20;

  // Total Build Scope Box
  const totalsW = 95;
  const totalsX = pageWidth - margin - totalsW;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(totalsX, y, totalsW, 22, 2, 2, 'FD');

  setBody(8.5, 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text('Total Project Build Scope:', totalsX + 4, y + 7);
  doc.text(`$${data.oneTimeTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`, totalsX + totalsW - 4, y + 7, { align: 'right' });

  setHeading(10, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('DUE TODAY (DEPOSIT):', totalsX + 4, y + 16);
  doc.setTextColor(254, 80, 0);
  doc.text(`$${data.upfrontDeposit.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`, totalsX + totalsW - 4, y + 16, { align: 'right' });

  // Page 1 Footer
  setBody(8, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(`Page 1 of 2  •  Master Service & Milestone Agreement  •  2XceL Digital Media`, pageWidth / 2, 286, { align: 'center' });

  // =========================================================================
  // PAGE 2: RECURRING SUBSCRIPTION & ONGOING RETAINER TERMS
  // =========================================================================
  doc.addPage();
  drawHeader('RECURRING RETAINER & SUBSCRIPTION TERMS', 'Scheduled Ongoing Service Terms & Payment Lifecycle', 2);

  y = 34;

  // Recurring Retainer Schedule Box
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 6, 'F');
  setHeading(9, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('3. ONGOING SERVICE RETAINER & FUTURE BILLING SCHEDULE', margin + 4, y + 4.2);

  y += 9;

  if (data.monthlyTotal > 0) {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, 42, 'FD');

    setHeading(9.5, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text('SCHEDULED MONTHLY RETAINER SERVICE', margin + 5, y + 8);
    setHeading(12, 'bold');
    doc.setTextColor(254, 80, 0);
    doc.text(`$${data.monthlyTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD / month`, pageWidth - margin - 5, y + 8, { align: 'right' });

    setBody(8.5, 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(`Billing Cadence: Monthly (Every 30 Days)`, margin + 5, y + 16);
    doc.text(`First Retainer Billing Date: ${data.nextBillingDate}`, margin + 5, y + 23);
    doc.text(`Next Invoice Amount: $${data.monthlyTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`, margin + 5, y + 30);
    doc.text(`Payment Gateway Protocol: Automated PayPal Billing Agreement / Scheduled Merchant Invoicing`, margin + 5, y + 37);

    y += 46;

    if (data.isAnnualContract) {
      doc.setFillColor(255, 247, 237);
      doc.setDrawColor(254, 80, 0);
      doc.roundedRect(margin, y, contentWidth, 16, 2, 2, 'FD');
      setHeading(8.5, 'bold');
      doc.setTextColor(194, 62, 0);
      doc.text('★ PROMOTIONAL TERM: 3 MONTHS FREE INCLUDED', margin + 5, y + 6);
      setBody(8, 'normal');
      doc.setTextColor(154, 52, 18);
      doc.text(`Months 1, 2, and 3 are billed at $0.00. First recurring subscription charge of $${data.monthlyTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD initiates on ${data.nextBillingDate}.`, margin + 5, y + 11);
      y += 20;
    }
  } else {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, 16, 'FD');
    setHeading(9, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text('NO RECURRING MONTHLY SERVICES SELECTED', margin + 5, y + 7);
    setBody(8, 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text('This order represents a standalone build without ongoing monthly retainer obligations.', margin + 5, y + 12);
    y += 20;
  }

  // Legal & Operational Protections Box
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 6, 'F');
  setHeading(9, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('4. CONTRACT TERMS, IP TRANSFER & CANCELLATION POLICIES', margin + 4, y + 4.2);

  y += 9;

  const policies = [
    {
      title: 'Milestone Completion Verification',
      text: 'Milestone 2 (50% Completion Balance) will only be invoiced once the deployment has been staged, verified, and accepted by the client. Work will not be pushed to production domains without written authorization.'
    },
    {
      title: 'Full Intellectual Property Ownership',
      text: 'Upon settlement of Milestone 2, 100% of custom software code, creative assets, voice models, domain DNS routing, and automation workflows transfer fully and irrevocably to the client with zero vendor lock-in.'
    },
    {
      title: 'Retainer Modification & Cancellation',
      text: 'Ongoing monthly subscriptions may be paused, modified, or canceled at any time with a 30-day written notice prior to the next scheduled billing date. There are zero penalties or hidden cancellation fees.'
    },
    {
      title: '30-Day Performance ROI Guarantee',
      text: 'If your 2XceL architecture or AI voice systems fail to meet agreed throughput or lead intake targets within 30 days of launch, our senior team provides complimentary remediation until performance benchmarks are verified.'
    }
  ];

  policies.forEach((pol) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, 16, 'FD');

    setHeading(8.5, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text(pol.title, margin + 4, y + 5);

    setBody(7.5, 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(doc.splitTextToSize(pol.text, contentWidth - 8), margin + 4, y + 9.5);

    y += 18;
  });

  y += 6;

  // Footer Sign-Off Strip
  doc.setFillColor(7, 29, 73);
  doc.roundedRect(margin, y, contentWidth, 18, 2, 2, 'F');
  setHeading(8.5, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('2XceL DIGITAL MEDIA  •  SECURE ENTERPRISE BILLING', pageWidth / 2, y + 7, { align: 'center' });
  setBody(7.5, 'normal');
  doc.setTextColor(223, 223, 227);
  doc.text('PayPal Merchant ID: 2XCEL-MEDIA-CORP  •  Contact: contact@2xcel.net  •  Calgary, AB, Canada', pageWidth / 2, y + 13, { align: 'center' });

  // Page 2 Footer
  setBody(8, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(`Page 2 of 2  •  Master Service & Milestone Agreement  •  Invoice #${data.invoiceNumber}`, pageWidth / 2, 286, { align: 'center' });

  return doc;
}
