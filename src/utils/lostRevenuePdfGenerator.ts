import jsPDF from 'jspdf';
import { loadBrandFonts, drawVectorQrCode } from './pdfGenerator';

export interface LostRevenueReportData {
  leadName: string;
  leadEmail: string;
  leadPhone: string;
  referenceNumber: string;
  weeklyMissedCalls: number;
  monthlyMissedInquiries: number;
  avgJobValue: number;
  monthlyLostCustomers: number;
  monthlyLostRevenue: number;
  annualLostRevenue: number;
  annualRecapturedRevenue: number;
  simplePaybackDays: number;
  dateStr?: string;
}

export async function generateLostRevenuePdfReport(data: LostRevenueReportData): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 13;
  const contentWidth = pageWidth - margin * 2;
  const assessmentDate = data.dateStr || new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Load exact website fonts (Exo 2 for headings, Work Sans for body)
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

  // Consistent Top Header across all pages
  const drawConsistentHeader = () => {
    // Top Header Banner: Deep Royal Blue (#071D49)
    doc.setFillColor(7, 29, 73);
    doc.rect(0, 0, pageWidth, 28, 'F');

    // Brand Name in website's Exo 2 bold typography
    setHeading(20, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('2XceL DIGITAL MEDIA', margin, 12);

    // Tagline in Work Sans
    setBody(9.0, 'bold');
    doc.setTextColor(223, 223, 227);
    doc.text('Strategy | Automation | Growth', margin, 19);

    // Right Side: Tracking Number & Document Classification
    setHeading(10.5, 'bold');
    doc.setTextColor(0, 245, 212); // Laser Teal #00F5D4
    doc.text(`REF #: ${data.referenceNumber}`, pageWidth - margin, 10, { align: 'right' });

    setBody(8.5, 'bold');
    doc.setTextColor(254, 80, 0); // Dutch Orange #FE5000
    doc.text('LOST REVENUE AUDIT', pageWidth - margin, 15.5, { align: 'right' });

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
  // PAGE 1: EXECUTIVE SCORECARD, PROBLEMS, ROOT CAUSE & HOW WE HELP (PHONE + WEB)
  // =========================================================================
  drawConsistentHeader();

  let y = 32.5;

  // 1. Client Meta Info Card
  const metaH = 11.5;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, metaH, 1.5, 1.5, 'FD');

  setHeading(8.6, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('Client Assessment Target: Lost Revenue Audit', margin + 3.5, y + 4.8);

  setBody(7.4, 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Prepared For: ${data.leadName || 'Valued Business Owner'}  •  Email: ${data.leadEmail || 'Direct Lead'}  •  Phone: ${data.leadPhone || 'Direct Client'}  •  Date: ${assessmentDate}`,
    margin + 3.5,
    y + 8.8
  );

  y += metaH + 3.5;

  // 2. Executive Financial Scorecard (3 Clean Bento Cards - Unified Light Blue Palette, Zero Green)
  const cardGap = 3.5;
  const cardW = (contentWidth - cardGap * 2) / 3;
  const cardH = 32.0;

  // Card 1: Unmanned Calls / Inquiries
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, cardW, cardH, 2.0, 2.0, 'FD');

  doc.setFillColor(7, 29, 73);
  doc.roundedRect(margin + 2.5, y + 2.5, cardW - 5.0, 5.8, 1.2, 1.2, 'F');
  setHeading(7.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('UNMANNED INQUIRIES', margin + cardW / 2, y + 6.5, { align: 'center' });

  setHeading(15, 'bold');
  doc.setTextColor(254, 80, 0); // Orange
  doc.text(`${data.weeklyMissedCalls} calls / wk`, margin + cardW / 2, y + 16.0, { align: 'center' });

  setBody(7.2, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`${data.monthlyMissedInquiries} Uncaptured Calls / Mo`, margin + cardW / 2, y + 21.8, { align: 'center' });

  setBody(6.8, 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`${data.monthlyLostCustomers} lost customer bookings / mo`, margin + cardW / 2, y + 27.2, { align: 'center' });

  // Card 2: Current Lost Revenue (Left on Table)
  const card2X = margin + cardW + cardGap;
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(248, 113, 113);
  doc.roundedRect(card2X, y, cardW, cardH, 2.0, 2.0, 'FD');

  doc.setFillColor(185, 28, 28);
  doc.roundedRect(card2X + 2.5, y + 2.5, cardW - 5.0, 5.8, 1.2, 1.2, 'F');
  setHeading(7.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('ESTIMATED LOST REVENUE', card2X + cardW / 2, y + 6.5, { align: 'center' });

  setHeading(15, 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text(`-$${data.monthlyLostRevenue.toLocaleString()} / mo`, card2X + cardW / 2, y + 16.0, { align: 'center' });

  setBody(7.2, 'bold');
  doc.setTextColor(127, 29, 29);
  doc.text(`-$${data.annualLostRevenue.toLocaleString()} / yr Lost`, card2X + cardW / 2, y + 21.8, { align: 'center' });

  setBody(6.8, 'normal');
  doc.setTextColor(153, 27, 27);
  doc.text(`Based on $${data.avgJobValue.toLocaleString()} avg job value`, card2X + cardW / 2, y + 27.2, { align: 'center' });

  // Card 3: Recoverable Revenue (Brand Light Blue & Royal Blue, Zero Green)
  const card3X = margin + (cardW + cardGap) * 2;
  doc.setFillColor(240, 249, 255); // Soft Light Blue #F0F9FF
  doc.setDrawColor(56, 189, 248);  // Light Sky Blue #38BDF8
  doc.roundedRect(card3X, y, cardW, cardH, 2.0, 2.0, 'FD');

  doc.setFillColor(7, 29, 73); // Deep Royal Blue Badge
  doc.roundedRect(card3X + 2.5, y + 2.5, cardW - 5.0, 5.8, 1.2, 1.2, 'F');
  setHeading(7.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('RECOVERABLE REVENUE', card3X + cardW / 2, y + 6.5, { align: 'center' });

  setHeading(15, 'bold');
  doc.setTextColor(2, 132, 199); // Brand Sky Blue #0284C7
  doc.text(`+$${data.annualRecapturedRevenue.toLocaleString()} / yr`, card3X + cardW / 2, y + 16.0, { align: 'center' });

  setBody(7.2, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(`Under ${data.simplePaybackDays} Days Payback`, card3X + cardW / 2, y + 21.8, { align: 'center' });

  setBody(6.8, 'normal');
  doc.setTextColor(2, 132, 199);
  doc.text('24/7 phone & web inquiry capture', card3X + cardW / 2, y + 27.2, { align: 'center' });

  y += cardH + 4.5;

  // 3. Section 1: Business Problems (The Reality of Unmanned Inquiries)
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('1. BUSINESS PROBLEMS: THE REALITY OF UNMANNED INQUIRIES', margin + 3.5, y + 3.7);

  y += 7.5;

  const probCardH = 43.0;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, probCardH, 1.8, 1.8, 'FD');

  // Bullet 1: Voicemail Abandonment
  setHeading(8.0, 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text('• Over 80% of Prospective Callers Refuse to Leave a Voicemail', margin + 4.0, y + 5.5);
  setBody(7.2, 'normal');
  doc.setTextColor(71, 85, 105);
  const p1Text = doc.splitTextToSize(
    'In competitive service markets, high-intent callers require immediate attention. When sent to voicemail, over 80% hang up without speaking. They immediately dial the next business on Google, permanently forfeiting the lead.',
    contentWidth - 8.0
  );
  doc.text(p1Text, margin + 4.0, y + 9.5);

  // Bullet 2: Speed to Lead Degradation
  setHeading(8.0, 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text('• Calling Back Even 30 Minutes Later Decreases Close Rates by 7x', margin + 4.0, y + 20.0);
  setBody(7.2, 'normal');
  doc.setTextColor(71, 85, 105);
  const p2Text = doc.splitTextToSize(
    'By the time staff review voicemail or return a missed call, the prospective customer has already spoken with a competitor, received a quote, or booked an alternate appointment.',
    contentWidth - 8.0
  );
  doc.text(p2Text, margin + 4.0, y + 24.0);

  // Bullet 3: Uncovered Hours
  setHeading(8.0, 'bold');
  doc.setTextColor(185, 28, 28);
  doc.text('• Peak Buying Intent Occurs Outside Traditional Business Hours', margin + 4.0, y + 33.5);
  setBody(7.2, 'normal');
  doc.setTextColor(71, 85, 105);
  const p3Text = doc.splitTextToSize(
    'A substantial portion of high-value inquiries arrive during evening hours, early mornings, and weekends when business lines remain completely unmanned.',
    contentWidth - 8.0
  );
  doc.text(p3Text, margin + 4.0, y + 37.5);

  y += probCardH + 4.5;

  // 4. Section 2: The Root Cause
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('2. THE ROOT CAUSE: WHY UNMANNED INQUIRIES OCCUR', margin + 3.5, y + 3.7);

  y += 7.5;

  const rootCardH = 34.0;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, rootCardH, 1.8, 1.8, 'FD');

  setHeading(8.0, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('Traditional Phone Systems Rely on Physical Availability', margin + 4.0, y + 5.5);
  setBody(7.2, 'normal');
  doc.setTextColor(71, 85, 105);
  const r1Text = doc.splitTextToSize(
    'Your team cannot realistically answer every call while meeting with clients, working on active jobs, handling counter traffic, or managing day-to-day operations. Legacy single-line routing forces secondary callers directly into voicemail.',
    contentWidth - 8.0
  );
  doc.text(r1Text, margin + 4.0, y + 9.5);

  setHeading(8.0, 'bold');
  doc.setTextColor(254, 80, 0);
  doc.text('Wasted Advertising & Marketing Capital', margin + 4.0, y + 20.0);
  setBody(7.2, 'normal');
  doc.setTextColor(71, 85, 105);
  const r2Text = doc.splitTextToSize(
    `Every missed call represents marketing capital and referral momentum already invested. Leaving ${data.monthlyMissedInquiries} monthly inquiries uncaptured forfeits approximately $${data.monthlyLostRevenue.toLocaleString()} every month directly to competing providers.`,
    contentWidth - 8.0
  );
  doc.text(r2Text, margin + 4.0, y + 24.0);

  y += rootCardH + 4.5;

  // 5. Section 3: How We Help (Omnichannel: Phone Voice Agent + Web Voice Chat Upsell)
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('3. HOW 2XCEL HELPS: OMNICHANNEL 24/7 INQUIRY CAPTURE (PHONE + WEB)', margin + 3.5, y + 3.7);

  y += 7.5;

  const helpCardH = 46.0;
  doc.setFillColor(240, 249, 255); // Soft Light Blue #F0F9FF
  doc.setDrawColor(56, 189, 248);  // Light Sky Blue #38BDF8
  doc.roundedRect(margin, y, contentWidth, helpCardH, 1.8, 1.8, 'FD');

  // Channel 1: Phone Voice Agent
  setHeading(8.0, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('Channel 1: 24/7 Inbound AI Voice Agent (Direct Phone Line Answering)', margin + 4.0, y + 5.5);
  setBody(7.2, 'normal');
  doc.setTextColor(51, 65, 85);
  const hText1 = doc.splitTextToSize(
    'Captures every caller on ring one when your staff is busy or after hours. Speaks with human warmth, answers questions regarding services and pricing, and books appointments directly onto your live calendar.',
    contentWidth - 8.0
  );
  doc.text(hText1, margin + 4.0, y + 9.5);

  // Channel 2: Web Voice Chat (Upsell)
  setHeading(8.0, 'bold');
  doc.setTextColor(2, 132, 199); // Sky Blue #0284C7
  doc.text('Channel 2 (Strategic Upsell): Interactive Live Web Voice & Chat Widget', margin + 4.0, y + 20.5);
  setBody(7.2, 'normal');
  doc.setTextColor(51, 65, 85);
  const hText2 = doc.splitTextToSize(
    'Embedded directly on your website to engage online visitors before they leave. Allows prospective clients to speak or text with an intelligent agent in real time, capturing online leads 24/7 and routing appointments directly into your calendar.',
    contentWidth - 8.0
  );
  doc.text(hText2, margin + 4.0, y + 24.5);

  setHeading(7.6, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text(
    `Projected Annual Recovery: +$${data.annualRecapturedRevenue.toLocaleString()} / yr   •   Estimated Payback Period: Under ${data.simplePaybackDays} Days`,
    margin + 4.0,
    y + 40.5
  );

  // Page 1 Footer
  setBody(7.5, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Page 1 of 2  •  Lost Revenue Audit  •  2XceL Digital Media  •  Ref: #${data.referenceNumber}`,
    pageWidth / 2,
    286.5,
    { align: 'center' }
  );

  // =========================================================================
  // PAGE 2: RECOMMENDED DUAL SOLUTION, HOW IT HELPS, ROADMAP, QUOTE & BOOKING
  // =========================================================================
  doc.addPage();
  drawConsistentHeader();

  y = 32.5;

  // 6. Section 4: Recommended Dual Solution (Inbound AI Voice Agent + Live Web Voice Widget)
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('4. RECOMMENDED SOLUTION: DUAL-CHANNEL INQUIRY CAPTURE SYSTEM', margin + 3.5, y + 3.7);

  y += 7.5;

  const solCardW = (contentWidth - cardGap) / 2;
  const solCardH = 43.0;

  // Product 1: 24/7 Inbound AI Voice Agent (Core)
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, solCardW, solCardH, 1.8, 1.8, 'FD');

  doc.setFillColor(7, 29, 73);
  doc.roundedRect(margin + 2.0, y + 2.0, solCardW - 4.0, 5.6, 1.0, 1.0, 'F');
  setHeading(7.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('CORE: 24/7 INBOUND AI VOICE AGENT', margin + solCardW / 2, y + 5.8, { align: 'center' });

  setBody(7.0, 'normal');
  doc.setTextColor(71, 85, 105);
  const sol1Lines = doc.splitTextToSize(
    '• Instant First-Ring Pickup: Answers 100% of calls 24/7/365 with zero rings lost.\n' +
    '• Natural Conversational Flow: Answers specific questions on services and pricing.\n' +
    '• Live Calendar Booking: Syncs with Google Calendar / CRM in real time.\n' +
    '• Instant SMS Dispatch: Dispatches text confirmation and sends audio transcripts to owner.',
    solCardW - 6.0
  );
  doc.text(sol1Lines, margin + 3.5, y + 11.5);

  // Product 2: Live Website Voice & Chat Widget (Upsell)
  const sol2X = margin + solCardW + cardGap;
  doc.setFillColor(240, 249, 255); // Soft Light Blue
  doc.setDrawColor(56, 189, 248);  // Light Sky Blue
  doc.roundedRect(sol2X, y, solCardW, solCardH, 1.8, 1.8, 'FD');

  doc.setFillColor(2, 132, 199); // Sky Blue #0284C7
  doc.roundedRect(sol2X + 2.0, y + 2.0, solCardW - 4.0, 5.6, 1.0, 1.0, 'F');
  setHeading(7.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('UPSELL: LIVE WEB VOICE & CHAT WIDGET', sol2X + solCardW / 2, y + 5.8, { align: 'center' });

  setBody(7.0, 'normal');
  doc.setTextColor(51, 65, 85);
  const sol2Lines = doc.splitTextToSize(
    '• Turnkey Website Embed: Real-time conversational voice assistant right on your site.\n' +
    '• Interactive Voice Streaming: Visitors can talk or type directly with zero latency.\n' +
    '• Captures Bouncing Visitors: Pre-qualifies high-intent traffic before they exit.\n' +
    '• Unified Booking Engine: Routes leads directly into your master calendar and CRM.',
    solCardW - 6.0
  );
  doc.text(sol2Lines, sol2X + 3.5, y + 11.5);

  y += solCardH + 4.5;

  // 7. Section 5: How It Helps Your Business (Direct Outcomes - Brand Light Blue & Royal Blue)
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('5. HOW IT HELPS: MEASURABLE BUSINESS OUTCOMES', margin + 3.5, y + 3.7);

  y += 7.5;

  const outcomeCardH = 26.0;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, outcomeCardH, 1.8, 1.8, 'FD');

  const outcomeW = (contentWidth - 6.0) / 3;
  const outcomes = [
    {
      title: 'Recaptured Revenue',
      metric: `+$${data.annualRecapturedRevenue.toLocaleString()} / yr`,
      metricColor: [2, 132, 199], // Sky Blue #0284C7
      desc: 'Converts missed calls and web visitors into confirmed bookings with fast ROI.',
    },
    {
      title: 'Speed to Lead Advantage',
      metric: 'Under 60 Seconds',
      metricColor: [254, 80, 0], // Orange
      desc: 'Be the first provider to answer and win the job before competitors even call back.',
    },
    {
      title: 'Zero Operational Strain',
      metric: 'Zero Added Staff',
      metricColor: [7, 29, 73], // Royal Blue
      desc: 'Relieves front-desk pressure and provides 24/7 coverage without payroll overhead.',
    },
  ];

  outcomes.forEach((item, oIdx) => {
    const ox = margin + 3.0 + oIdx * outcomeW;
    setHeading(7.4, 'bold');
    doc.setTextColor(7, 29, 73);
    doc.text(item.title, ox, y + 5.2);

    setHeading(10.0, 'bold');
    doc.setTextColor(item.metricColor[0], item.metricColor[1], item.metricColor[2]);
    doc.text(item.metric, ox, y + 11.2);

    setBody(6.8, 'normal');
    doc.setTextColor(71, 85, 105);
    const oDesc = doc.splitTextToSize(item.desc, outcomeW - 4.0);
    doc.text(oDesc, ox, y + 16.0);
  });

  y += outcomeCardH + 4.5;

  // 8. Section 6: Turnkey 7-Day Implementation Roadmap
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('6. TURNKEY 7-DAY IMPLEMENTATION ROADMAP', margin + 3.5, y + 3.7);

  y += 7.5;

  const roadCardH = 26.0;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, roadCardH, 1.8, 1.8, 'FD');

  const stageW = (contentWidth - 6.0) / 3;
  const stages = [
    {
      title: 'Stage 1: Custom Setup (Days 1-2)',
      bullet1: 'Voice agent & web widget trained on your services.',
      bullet2: 'Calendar integration & dedicated line provisioned.',
    },
    {
      title: 'Stage 2: Voice Testing (Days 3-5)',
      bullet1: 'Rigorous end-to-end test calls and edge cases.',
      bullet2: 'Tone, pacing, and phrasing custom-tuned.',
    },
    {
      title: 'Stage 3: Go Live & Recapture (Days 6-7)',
      bullet1: 'Call forwarding enabled for after-hours & overflow.',
      bullet2: '100% of phone & website inquiries captured.',
    },
  ];

  stages.forEach((stg, sIdx) => {
    const sx = margin + 3.0 + sIdx * stageW;
    setHeading(7.4, 'bold');
    doc.setTextColor(254, 80, 0); // Orange
    doc.text(stg.title, sx, y + 5.2);

    setBody(6.8, 'normal');
    doc.setTextColor(71, 85, 105);
    const sLines = doc.splitTextToSize(`• ${stg.bullet1}\n• ${stg.bullet2}`, stageW - 4.0);
    doc.text(sLines, sx, y + 10.0);
  });

  y += roadCardH + 4.5;

  // 9. Section 7: Preemptive Quote & Instant Booking (De-Cluttered, Crisp, High-Converting)
  doc.setFillColor(7, 29, 73);
  doc.rect(margin, y, contentWidth, 5.2, 'F');
  setHeading(8.6, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('7. PREEMPTIVE IMPLEMENTATION QUOTE & INSTANT BOOKING', margin + 3.5, y + 3.7);

  y += 7.5;

  // De-cluttered Container: Deep Royal Blue with Laser Teal / Sky Blue Border
  const ctaH = 72.0;
  doc.setFillColor(7, 29, 73);
  doc.setDrawColor(0, 245, 212);
  doc.roundedRect(margin, y, contentWidth, ctaH, 2.0, 2.0, 'FD');

  const innerMargin = 5.0;
  const topTextY = y + 5.5;

  // Header Line inside box
  setHeading(10.5, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Select Your Implementation Package', margin + innerMargin, topTextY);

  setBody(7.2, 'bold');
  doc.setTextColor(0, 245, 212); // Laser Teal
  doc.text(
    `Recoverable Revenue: +$${data.annualRecapturedRevenue.toLocaleString()} / yr  •  Estimated Payback: Under ${data.simplePaybackDays} Days`,
    margin + innerMargin,
    topTextY + 5.2
  );

  // Two Package Boxes: Option 1 (Core) vs Option 2 (Bundle)
  const pkgY = topTextY + 9.5;
  const pkgGap = 3.5;
  const pkgW = (contentWidth - innerMargin * 2 - 38.0 - pkgGap) / 2; // Leave 38mm for QR code on right
  const pkgH = 26.5;

  // Package 1: Core Voice Agent
  doc.setFillColor(15, 23, 42); // Slate-900
  doc.setDrawColor(255, 255, 255);
  doc.roundedRect(margin + innerMargin, pkgY, pkgW, pkgH, 1.2, 1.2, 'FD');

  setHeading(7.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('OPTION 1: INBOUND AI VOICE AGENT', margin + innerMargin + 3.0, pkgY + 4.8);

  setHeading(8.6, 'bold');
  doc.setTextColor(254, 80, 0); // Orange
  doc.text('$1,999 Setup + $349 / mo', margin + innerMargin + 3.0, pkgY + 10.0);

  setBody(6.4, 'normal');
  doc.setTextColor(203, 213, 225);
  const p1Desc = doc.splitTextToSize(
    'Dedicated phone line answering, instant calendar appointment booking, SMS dispatch, 600 monthly call minutes included, and 24/7 coverage.',
    pkgW - 6.0
  );
  doc.text(p1Desc, margin + innerMargin + 3.0, pkgY + 14.5);

  // Package 2: Omnichannel Bundle (Recommended)
  const pkg2X = margin + innerMargin + pkgW + pkgGap;
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(0, 245, 212); // Laser Teal Border for highlight
  doc.roundedRect(pkg2X, pkgY, pkgW, pkgH, 1.2, 1.2, 'FD');

  setHeading(7.4, 'bold');
  doc.setTextColor(0, 245, 212);
  doc.text('OPTION 2: OMNICHANNEL BUNDLE (RECOMMENDED)', pkg2X + 3.0, pkgY + 4.8);

  setHeading(8.6, 'bold');
  doc.setTextColor(0, 245, 212); // Laser Teal
  doc.text('$2,499 Setup + $499 / mo', pkg2X + 3.0, pkgY + 10.0);

  setBody(6.4, 'normal');
  doc.setTextColor(203, 213, 225);
  const p2Desc = doc.splitTextToSize(
    'Phone Voice Agent PLUS Live Web Voice & Chat Widget. 1,000 pooled minutes, complete phone & website coverage, unified lead dashboard.',
    pkgW - 6.0
  );
  doc.text(p2Desc, pkg2X + 3.0, pkgY + 14.5);

  // QR Code on Far Right
  const qrSize = 31.0;
  const qrX = margin + contentWidth - innerMargin - qrSize;
  const qrY = pkgY - 1.0;

  drawVectorQrCode(doc, qrX, qrY, qrSize, `2XCEL-AUDIT-${data.referenceNumber}-2499`);

  setBody(6.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Scan to Book or Deposit', qrX + qrSize / 2, qrY + qrSize + 3.5, { align: 'center' });

  setBody(5.8, 'normal');
  doc.setTextColor(0, 245, 212);
  doc.text(`Ref: #${data.referenceNumber}`, qrX + qrSize / 2, qrY + qrSize + 6.8, { align: 'center' });

  // Two Clean Action Buttons Below Packages
  const btnY = pkgY + pkgH + 4.5;
  const btnW = (contentWidth - innerMargin * 2 - 38.0 - pkgGap) / 2;
  const btnH = 8.0;

  // Button 1: Schedule Strategy Call (Orange)
  doc.setFillColor(254, 80, 0);
  doc.roundedRect(margin + innerMargin, btnY, btnW, btnH, 1.2, 1.2, 'F');
  setHeading(7.4, 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('SCHEDULE ONBOARDING CALL', margin + innerMargin + btnW / 2, btnY + 5.2, { align: 'center' });
  const bookingUrl = `https://2xcel.net/booking?ref=${encodeURIComponent(data.referenceNumber)}&service=ai-agents`;
  doc.link(margin + innerMargin, btnY, btnW, btnH, { url: bookingUrl });

  // Button 2: Secure Online Deposit (Light Blue / Teal)
  doc.setFillColor(0, 245, 212);
  doc.roundedRect(pkg2X, btnY, btnW, btnH, 1.2, 1.2, 'F');
  setHeading(7.4, 'bold');
  doc.setTextColor(7, 29, 73);
  doc.text('SECURE SETUP & DEPOSIT ($999)', pkg2X + btnW / 2, btnY + 5.2, { align: 'center' });
  const checkoutUrl = `https://2xcel.net/checkout?audit=${encodeURIComponent(data.referenceNumber)}&service=ai-agents&deposit=999`;
  doc.link(pkg2X, btnY, btnW, btnH, { url: checkoutUrl });

  // Guarantee & Security Line (Clean, Centered, De-Cluttered)
  setBody(6.4, 'normal');
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Direct Client Portal: https://2xcel.net/checkout?audit=${data.referenceNumber}   •   100% Setup Guarantee or Immediate Refund`,
    pageWidth / 2,
    y + ctaH - 3.0,
    { align: 'center' }
  );

  // Page 2 Footer
  setBody(7.5, 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Page 2 of 2  •  Lost Revenue Audit  •  2XceL Digital Media  •  Ref: #${data.referenceNumber}`,
    pageWidth / 2,
    286.5,
    { align: 'center' }
  );

  // Save/Download PDF
  const filename = `2XceL-Lost-Revenue-Audit-${data.referenceNumber}.pdf`;
  doc.save(filename);
}
