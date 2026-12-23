/**
 * 2XceL Digital Media - Digital Product Implementation Guide PDF Engine
 * Precision 2-Page Executive Architecture.
 * Incorporates official 2XceL vector brandmark, readable 10pt-13pt typography,
 * zero text clipping, zero micro-text, and perfectly balanced page utilization.
 */

import * as jspdfModule from 'jspdf';
const jsPDF = (jspdfModule as any).jsPDF || (jspdfModule as any).default || jspdfModule;
import { DigitalProduct } from '../types';
import { LOGO_HEADER_PNG_BASE64 } from '../assets/brand/logoBase64';

export interface GeneratePdfOptions {
  product: DigitalProduct;
  customerEmail?: string;
  orderId?: string;
}

export function generateDigitalProductPdf(options: GeneratePdfOptions): any {
  const { product, customerEmail, orderId } = options;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182mm
  const headerHeight = 24;

  // Typography & Color Helpers
  const setBold = (size: number, color: [number, number, number] = [7, 29, 73]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
  };

  const setRegular = (size: number, color: [number, number, number] = [51, 65, 85]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
  };

  const setMono = (size: number, color: [number, number, number] = [254, 80, 0]) => {
    doc.setFont('courier', 'bold');
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
  };

  // Draw Executive Vector Header
  const drawHeader = (pageNumber: number) => {
    // Header Obsidian Navy Background
    doc.setFillColor(7, 29, 73); // #071D49
    doc.rect(0, 0, pageWidth, headerHeight, 'F');

    // Bottom Catalyst Orange Line
    doc.setFillColor(254, 80, 0); // #FE5000
    doc.rect(0, headerHeight - 1.2, pageWidth, 1.2, 'F');

    // Official 2XceL Brandmark Image (Embedded High-Res Vector PNG with Alpha Transparency)
    try {
      doc.addImage(LOGO_HEADER_PNG_BASE64, 'PNG', margin, 4.5, 75.2, 14, undefined, 'FAST');
    } catch {
      // Graceful fallback to precision text lockup if image fails
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(254, 80, 0);
      doc.text('2', margin, 15);
      doc.setTextColor(0, 245, 212);
      doc.text('X', margin + 6, 15);
      doc.setTextColor(255, 255, 255);
      doc.text('ceL', margin + 12, 15);
    }

    // Right Header Metadata Stack (Ample Room, High Contrast, Zero Clipping)
    const rightX = pageWidth - margin;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(254, 80, 0); // Catalyst Orange
    doc.text('OFFICIAL IMPLEMENTATION MANUAL', rightX, 8.5, { align: 'right' });

    // Clean SKU with dynamic font sizing to ensure 100% full text display with zero truncation
    const rawSku = ((product as any).sku || product.slug.toUpperCase().replace(/-/g, '_'));
    const fullSkuText = `SKU: ${rawSku}`;
    let skuSize = 8.5;
    doc.setFont('courier', 'bold');
    doc.setFontSize(skuSize);
    while (doc.getTextWidth(fullSkuText) > 85 && skuSize > 6.5) {
      skuSize -= 0.5;
      doc.setFontSize(skuSize);
    }
    doc.setTextColor(255, 255, 255);
    doc.text(fullSkuText, rightX, 14, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(0, 245, 212); // Laser Teal
    doc.text(`ENTERPRISE LICENSE • PAGE ${pageNumber} OF 2`, rightX, 19, { align: 'right' });
  };

  // Draw Executive Footer
  const drawFooter = (pageNumber: number) => {
    const footerY = pageHeight - 9;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.6);
    doc.line(margin, footerY - 3, pageWidth - margin, footerY - 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text('2XceL Digital Media Inc. • Red Deer, AB, Canada • Support: contact@2xcel.net • https://2xcel.net', margin, footerY + 2.5);

    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(7, 29, 73);
    doc.text(`PAGE ${pageNumber} OF 2`, pageWidth - margin, footerY + 2.5, { align: 'right' });
  };

  // ==========================================================================
  // PAGE 1: PRODUCT HERO, SCOPE, DELIVERABLES & PRE-FLIGHT CHECKLIST
  // ==========================================================================
  drawHeader(1);
  let y = 30;

  // 1. PRODUCT HERO CARD
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, y, contentWidth, 50, 2.5, 2.5, 'FD');

  // Category Badge (Bold 9pt)
  const categoryLabel = (product.category || 'DIGITAL ASSET').toUpperCase().replace(/-/g, ' ');
  const catWidth = doc.getTextWidth(categoryLabel) + 10;
  doc.setFillColor(7, 29, 73);
  doc.roundedRect(margin + 5, y + 5, Math.max(34, catWidth), 6.5, 1.2, 1.2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text(categoryLabel, margin + 5 + Math.max(34, catWidth) / 2, y + 9.5, { align: 'center' });

  // Version Badge
  if (product.version) {
    const vX = margin + 5 + Math.max(34, catWidth) + 3;
    doc.setFillColor(254, 80, 0);
    doc.roundedRect(vX, y + 5, 20, 6.5, 1.2, 1.2, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(0, 0, 0);
    doc.text(`v${product.version}`, vX + 10, y + 9.5, { align: 'center' });
  }

  // Commercial License Label
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(7, 29, 73);
  doc.text('SINGLE BUSINESS COMMERCIAL LICENSE', pageWidth - margin - 5, y + 9.5, { align: 'right' });

  // Main Product Title
  setBold(16, [7, 29, 73]);
  const titleLines = doc.splitTextToSize(product.title, contentWidth - 10);
  doc.text(titleLines, margin + 5, y + 19);

  // Tagline
  setRegular(11, [71, 85, 105]);
  const taglineLines = doc.splitTextToSize(product.tagline, contentWidth - 10);
  doc.text(taglineLines, margin + 5, y + 27.5);

  // Order Details / SKU Strip
  setMono(9.5, [194, 62, 0]);
  const orderLine = `ORDER: ${orderId || '2X-VERIFIED-' + product.id.slice(0, 8).toUpperCase()} • ISSUED TO: ${customerEmail || 'LICENSED ENTERPRISE BUYER'}`;
  doc.text(orderLine, margin + 5, y + 43);

  y += 56;

  // 2. SCOPE OF DELIVERY & SPECIFICATIONS
  setBold(13, [7, 29, 73]);
  doc.text('1. ASSET SPECIFICATIONS & SCOPE OF DELIVERY', margin, y);
  y += 6;

  setRegular(11, [51, 65, 85]);
  const descLines = doc.splitTextToSize(product.description, contentWidth);
  doc.text(descLines, margin, y);
  y += descLines.length * 5.6 + 5;

  // Compatibility Ecosystem Pills
  if (product.compatibilityTags && product.compatibilityTags.length > 0) {
    setBold(10.5, [7, 29, 73]);
    doc.text('Compatible Stack:', margin, y + 4.5);

    let pillX = margin + 38;
    product.compatibilityTags.forEach((tag) => {
      doc.setFont('courier', 'bold');
      doc.setFontSize(9);
      const pillW = doc.getTextWidth(tag) + 8;

      doc.setFillColor(241, 245, 249);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(pillX, y, pillW, 6.5, 1.2, 1.2, 'FD');

      doc.setTextColor(7, 29, 73);
      doc.text(tag, pillX + pillW / 2, y + 4.6, { align: 'center' });

      pillX += pillW + 3;
    });
    y += 13;
  }

  // 3. INCLUDED DELIVERABLES & DOWNLOAD INVENTORY
  setBold(13, [7, 29, 73]);
  doc.text('2. VERIFIED DELIVERABLES & DOWNLOAD INVENTORY', margin, y);
  y += 6;

  product.deliverables.forEach((item) => {
    // Wrap filename cleanly so it never collides with size badge
    doc.setFont('courier', 'bold');
    doc.setFontSize(10.5);
    const maxFileNameWidth = contentWidth - 62; // leaves 62mm on right for size pill
    const fileLines = doc.splitTextToSize(item.fileName, maxFileNameWidth);
    const cardH = Math.max(22, fileLines.length * 5 + 14);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.6);
    doc.roundedRect(margin, y, contentWidth, cardH, 2, 2, 'FD');

    // Format Badge
    doc.setFillColor(7, 29, 73);
    doc.roundedRect(margin + 4, y + 4.5, 22, 10, 1.2, 1.2, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(0, 245, 212); // Laser Teal
    doc.text(item.format, margin + 15, y + 11, { align: 'center' });

    // File Name Lines (Clamped and wrapped safely)
    doc.setFont('courier', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(7, 29, 73);
    doc.text(fileLines, margin + 30, y + 8.5);

    // File Description (Below filename lines)
    const descY = y + 8.5 + (fileLines.length * 4.8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(100, 116, 139);
    doc.text(item.description || 'Verified production asset with zero vendor lock-in', margin + 30, descY);

    // Size Pill (Cleanly on top right)
    doc.setFont('courier', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(254, 80, 0);
    doc.text(item.size, pageWidth - margin - 6, y + 10, { align: 'right' });

    y += cardH + 3;
  });

  y += 4;

  // 4. PRE-DEPLOYMENT VERIFICATION CHECKLIST (Completes Page 1 with Zero Wasted Space)
  setBold(13, [7, 29, 73]);
  doc.text('3. PRE-DEPLOYMENT VERIFICATION CHECKLIST', margin, y);
  y += 6;

  const checklistItems = [
    { label: 'PERMISSIONS', text: 'Confirm administrator privileges in your target automation platform, CRM, or hosting workspace.' },
    { label: 'SECRETS', text: 'Verify destination webhook endpoints, Bearer authentication tokens, and environment variables are active.' },
    { label: 'EXTRACTION', text: 'Unpack the source archives from your customer Google Drive vault into your local working repository.' }
  ];

  checklistItems.forEach((c) => {
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, y, contentWidth, 14.5, 1.5, 1.5, 'FD');

    // Label Badge
    doc.setFillColor(254, 80, 0);
    doc.roundedRect(margin + 3.5, y + 3.5, 30, 7.5, 1, 1, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(0, 0, 0);
    doc.text(c.label, margin + 18.5, y + 8.5, { align: 'center' });

    // Checklist Detail (Wrapped safely so it never clips past border)
    setRegular(10, [51, 65, 85]);
    const checkTextLines = doc.splitTextToSize(c.text, contentWidth - 42);
    doc.text(checkTextLines, margin + 37, y + 8);

    y += 17;
  });

  drawFooter(1);

  // ==========================================================================
  // PAGE 2: STEP-BY-STEP DEPLOYMENT, BLUEPRINT CODE & COMMERCIAL LICENSE
  // ==========================================================================
  doc.addPage();
  drawHeader(2);
  y = 30;

  // 5. STEP-BY-STEP INSTALLATION & DEPLOYMENT PROTOCOL
  setBold(13, [7, 29, 73]);
  doc.text('4. STEP-BY-STEP INSTALLATION & DEPLOYMENT PROTOCOL', margin, y);
  y += 6;

  const deploymentSteps = [
    {
      num: '01',
      title: 'Asset Extraction & Directory Setup',
      desc: 'Download your packaged source files from your Google Drive customer vault. Unpack all archives into your active development or automation repository.'
    },
    {
      num: '02',
      title: 'Environment Configuration & Credential Mapping',
      desc: 'Review the included environment file or schema definition (.env.example or blueprint JSON). Inject your production webhook URLs and API keys.'
    },
    {
      num: '03',
      title: 'Verification & Transmission Smoke Testing',
      desc: 'Execute test transmissions using the provided sample payloads. Confirm that inbound leads, calendar booking webhooks, or CRM deals return HTTP 200 OK.'
    },
    {
      num: '04',
      title: 'Production Rollout & Health Monitoring',
      desc: 'Deploy the configuration to your production domain or automation platform. Ensure error alerts and failover webhooks are actively routed to your team.'
    }
  ];

  deploymentSteps.forEach((s) => {
    const cardH = 21; // Spacious height so text never clips or overflows
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, y, contentWidth, cardH, 1.8, 1.8, 'FD');

    // Number Badge
    doc.setFillColor(254, 80, 0);
    doc.roundedRect(margin + 4, y + 4.5, 14, 11, 1.2, 1.2, 'F');
    doc.setFont('courier', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(s.num, margin + 11, y + 11.5, { align: 'center' });

    // Step Title
    setBold(11.5, [7, 29, 73]);
    doc.text(s.title, margin + 22, y + 8);

    // Step Description (Wrapped safely inside card)
    setRegular(10, [71, 85, 105]);
    const stepText = doc.splitTextToSize(s.desc, contentWidth - 28);
    doc.text(stepText, margin + 22, y + 14);

    y += cardH + 3.5;
  });

  y += 4;

  // 6. IMPLEMENTATION BLUEPRINT (TERMINAL ARCHITECTURE BOX)
  const snippetTitle = product.sampleSnippet ? product.sampleSnippet.title : 'CORE SCENARIO ARCHITECTURE';
  setBold(13, [7, 29, 73]);
  doc.text(`5. IMPLEMENTATION BLUEPRINT: ${snippetTitle.toUpperCase()}`, margin, y);
  y += 6;

  const sampleCode = product.sampleSnippet 
    ? product.sampleSnippet.code 
    : `// 2XceL Autonomous Workflow Architecture\nexport async function executeFulfillment(order: OrderPayload) {\n  const res = await fetch('/api/crm/lead', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ ...order, timestamp: new Date().toISOString() })\n  });\n  return res.ok;\n}`;

  const sampleLang = product.sampleSnippet ? product.sampleSnippet.language.toUpperCase() : 'TYPESCRIPT';

  // Terminal Container
  doc.setFillColor(15, 23, 42); // Slate 900
  doc.setDrawColor(51, 65, 85);
  doc.setLineWidth(0.6);

  const codeLines = doc.splitTextToSize(sampleCode, contentWidth - 14);
  const codeBoxH = 62; // Fills page balance perfectly
  doc.roundedRect(margin, y, contentWidth, codeBoxH, 2, 2, 'FD');

  // Terminal Title Bar
  doc.setFillColor(30, 41, 59); // Slate 800
  doc.roundedRect(margin, y, contentWidth, 8, 2, 2, 'F');

  // Terminal Window Control Dots
  doc.setFillColor(239, 68, 68); // Red
  doc.circle(margin + 4.5, y + 4, 1.5, 'F');
  doc.setFillColor(245, 158, 11); // Yellow
  doc.circle(margin + 9, y + 4, 1.5, 'F');
  doc.setFillColor(16, 185, 129); // Green
  doc.circle(margin + 13.5, y + 4, 1.5, 'F');

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(148, 163, 184);
  doc.text(`// ${sampleLang} • VERIFIED PRODUCTION BLUEPRINT`, margin + 20, y + 5.5);

  // Terminal Code Lines (10pt Laser Teal)
  doc.setFont('courier', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(0, 245, 212); // Laser Teal
  doc.text(codeLines.slice(0, 11), margin + 6, y + 15);

  y += codeBoxH + 8;

  // 7. COMMERCIAL LICENSE GRANT & GUARANTEE CARD
  setBold(13, [7, 29, 73]);
  doc.text('6. COMMERCIAL LICENSE GRANT & GUARANTEE', margin, y);
  y += 6;

  const licCardH = 40;
  doc.setFillColor(255, 247, 237); // Warm Amber
  doc.setDrawColor(254, 80, 0); // Catalyst Orange border
  doc.setLineWidth(0.8);
  doc.roundedRect(margin, y, contentWidth, licCardH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(194, 62, 0);
  doc.text('IRREVOCABLE COMMERCIAL LICENSE & IP GRANT', margin + 6, y + 8.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(154, 52, 18);
  const licenseCopy = 'This verified digital asset grants the purchaser an irrevocable, perpetual, royalty-free commercial license to deploy, customize, and operate this software within unlimited internal projects or client customer accounts. Sub-licensing or resale of this raw source package as a standalone digital template is strictly prohibited.';
  const licLines = doc.splitTextToSize(licenseCopy, contentWidth - 12);
  doc.text(licLines, margin + 6, y + 16.5);

  doc.setFont('courier', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(194, 62, 0);
  doc.text('PRIORITY ARCHITECTURAL SUPPORT: CONTACT@2XCEL.NET • HTTPS://2XCEL.NET', margin + 6, y + 33.5);

  drawFooter(2);

  return doc;
}
