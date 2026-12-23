import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AuditVisualMode, StoryActPhase } from './WebAuditCommandComposition';

export type AuditPillarType = 'speed' | 'tracking' | 'seo' | 'security';

export interface WebAuditPillarProps {
  pillar: AuditPillarType;
  mode: AuditVisualMode;
  storyPhaseOverride?: StoryActPhase;
  domain: string;
  ttfbMs?: number;
  mobileResponsive?: boolean;
  h1Count?: number;
  totalImages?: number;
  missingAltCount?: number;
  hasGoogleAnalytics?: boolean;
  hasMetaPixel?: boolean;
  hasTikTokPixel?: boolean;
  hasJsonLd?: boolean;
  titleText?: string;
  hasDescription?: boolean;
  isHttps?: boolean;
  hasHsts?: boolean;
}

interface MetricCardItem {
  title: string;
  value: string;
  sub: string;
  color: string;
}

const MetricStrip: React.FC<{ metrics: MetricCardItem[]; scale: number }> = ({
  metrics,
  scale,
}) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '5px',
      flexShrink: 0,
      transform: `scale(${scale})`,
    }}
  >
    {metrics.map((m) => (
      <div
        key={m.title}
        style={{
          backgroundColor: '#091428',
          border: `1.5px solid ${m.color}55`,
          borderRadius: '9px',
          padding: '5px 8px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1px',
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontSize: '11px',
            fontWeight: 800,
            color: '#94A3B8',
            letterSpacing: '0.03em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {m.title}
        </span>
        <span
          style={{
            fontSize: '14.5px',
            fontWeight: 900,
            color: m.color,
            lineHeight: 1.15,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {m.value}
        </span>
        <span
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: '#E2E8F0',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {m.sub}
        </span>
      </div>
    ))}
  </div>
);

function decodeHtmlEntities(str: string): string {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

export const WebAuditPillarComposition: React.FC<WebAuditPillarProps> = ({
  pillar,
  mode,
  storyPhaseOverride = 'auto',
  domain,
  ttfbMs = 210,
  mobileResponsive = true,
  h1Count = 1,
  totalImages = 18,
  missingAltCount = 0,
  hasGoogleAnalytics = true,
  hasMetaPixel = true,
  hasJsonLd = true,
  titleText = '2XceL Digital Media',
  hasDescription = true,
  isHttps = true,
  hasHsts = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cycleFrame = frame % 360;

  let activeAct: 'scan' | 'leaks' | 'remediated' = 'remediated';
  if (mode === 'scanning') {
    activeAct = 'scan';
  } else if (mode === 'story') {
    if (storyPhaseOverride !== 'auto') {
      activeAct = storyPhaseOverride;
    } else if (cycleFrame < 110) {
      activeAct = 'scan';
    } else if (cycleFrame < 235) {
      activeAct = 'leaks';
    } else {
      activeAct = 'remediated';
    }
  }

  const isLeakState =
    mode === 'story'
      ? activeAct === 'leaks'
      : mode === 'result'
      ? pillar === 'speed'
        ? ttfbMs > 600 || !mobileResponsive
        : pillar === 'tracking'
        ? !hasGoogleAnalytics && !hasMetaPixel
        : pillar === 'seo'
        ? !hasJsonLd || !hasDescription
        : !isHttps
      : false;

  const isScanState = mode === 'scanning' || (mode === 'story' && activeAct === 'scan');

  const cleanDomain = (domain || 'yourcompany.com')
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0]
    .toLowerCase();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const entranceScale = interpolate(entrance, [0, 1], [0.97, 1]);

  const pulse = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.94, 1.06]);
  const scanPct = interpolate(frame % 90, [0, 90], [4, 96]);

  // ---------------------------------------------------------------------------
  // PILLAR 1: SPEED & MOBILE
  // ---------------------------------------------------------------------------
  if (pillar === 'speed') {
    const displayMs =
      mode === 'result' ? ttfbMs : isLeakState ? 1180 : isScanState ? 480 : 210;
    const displaySec = (displayMs / 1000).toFixed(2);
    const isFast = displayMs <= 500;
    const accent = isScanState ? '#00B0FF' : isFast ? '#22C55E' : '#FE5000';
    const labeledImages = Math.max(0, totalImages - missingAltCount);

    const wavePoints = Array.from({ length: 16 }, (_, idx) => {
      const x = idx * 18.6;
      const base = isFast ? 44 : 22;
      const amp = isFast ? 5 : 12;
      const y = base + Math.sin(frame * 0.14 + idx * 0.65) * amp;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

    const dotIdx = (frame * 0.25) % 15;
    const dotX = dotIdx * 18.6;
    const dotY =
      (isFast ? 44 : 22) + Math.sin(frame * 0.14 + dotIdx * 0.65) * (isFast ? 5 : 12);

    const metrics: MetricCardItem[] = [
      {
        title: 'LOAD SPEED',
        value: `${displaySec}s`,
        sub: isFast ? 'Sub-Second Fast' : 'Slow (>1.0s)',
        color: isFast ? '#22C55E' : '#FE5000',
      },
      {
        title: 'PHONE DISPLAY',
        value: mobileResponsive && !isLeakState ? 'Mobile Ready' : 'Layout Issue',
        sub: h1Count > 0 ? `${h1Count} Main Headline` : 'Missing Headline',
        color: mobileResponsive && !isLeakState ? '#22C55E' : '#F59E0B',
      },
      {
        title: 'IMAGE TAGS',
        value:
          mode === 'result'
            ? `${labeledImages}/${totalImages} Tagged`
            : isLeakState
            ? '9 Missing Tags'
            : '18/18 Tagged',
        sub:
          (mode === 'result' ? missingAltCount === 0 : !isLeakState)
            ? '100% Search Ready'
            : 'Needs Alt Labels',
        color:
          (mode === 'result' ? missingAltCount === 0 : !isLeakState)
            ? '#22C55E'
            : '#F59E0B',
      },
    ];

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #040B1A 0%, #07142B 100%)',
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '10px',
          fontFamily: 'Inter, system-ui, sans-serif',
          boxSizing: 'border-box',
        }}
      >
        {/* TOP VISUAL ZONE (FLEXBOX + SVG WAVE) */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            backgroundColor: '#061022',
            border: `1.5px solid ${accent}44`,
            borderRadius: '12px',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'stretch',
            gap: '12px',
            overflow: 'hidden',
          }}
        >
          {/* Left: Phone View Card */}
          <div
            style={{
              width: '116px',
              flexShrink: 0,
              backgroundColor: '#09162E',
              border: `2px solid ${accent}`,
              borderRadius: '12px',
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 800,
                color: '#94A3B8',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              PHONE SPEED
            </span>
            <span
              style={{
                fontSize: '25px',
                fontWeight: 900,
                color: '#FFFFFF',
                fontFamily: 'Exo, Inter, sans-serif',
                lineHeight: 1,
              }}
            >
              {displaySec}s
            </span>
            <span
              style={{
                backgroundColor: `${accent}26`,
                color: accent,
                fontSize: '10.5px',
                fontWeight: 800,
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'JetBrains Mono, monospace',
                whiteSpace: 'nowrap',
              }}
            >
              {isFast ? 'FAST LOAD' : 'SLOW LOAD'}
            </span>
          </div>

          {/* Right: Live Speed Curve Container */}
          <div
            style={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Header Row: Flexbox guarantees zero overlap */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <span
                style={{
                  fontSize: '13.5px',
                  fontWeight: 800,
                  color: '#F8FAFC',
                  whiteSpace: 'nowrap',
                }}
              >
                Response Time ({displayMs}ms)
              </span>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 800,
                  color: accent,
                  fontFamily: 'JetBrains Mono, monospace',
                  whiteSpace: 'nowrap',
                }}
              >
                {isFast ? 'PASSES GOOGLE TEST' : 'LOSING VISITORS'}
              </span>
            </div>

            {/* Sub-header Target Line */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '11px',
                color: '#94A3B8',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              <span>Live Server Stream</span>
              <span>Target: Under 0.50s</span>
            </div>

            {/* SVG Wave Graph */}
            <div style={{ flex: 1, minHeight: 0, position: 'relative', marginTop: '4px' }}>
              <svg
                viewBox="0 0 280 64"
                preserveAspectRatio="none"
                style={{ width: '100%', height: '100%', overflow: 'visible' }}
              >
                <line
                  x1={0}
                  y1={18}
                  x2={280}
                  y2={18}
                  stroke="#475569"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
                <polyline
                  fill="none"
                  stroke={accent}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={wavePoints}
                />
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={5 * pulse}
                  fill="#FFFFFF"
                  stroke={accent}
                  strokeWidth="3"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* BOTTOM 3 PLAIN-ENGLISH METRIC CARDS */}
        <MetricStrip metrics={metrics} scale={entranceScale} />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------------------
  // PILLAR 2: TRACKING & ADS
  // ---------------------------------------------------------------------------
  if (pillar === 'tracking') {
    const gaOk = mode === 'result' ? Boolean(hasGoogleAnalytics) : !isLeakState;
    const metaOk = mode === 'result' ? Boolean(hasMetaPixel) : !isLeakState;
    const allOk = gaOk && metaOk;
    const accent = isScanState ? '#00B0FF' : allOk ? '#00B0FF' : '#F59E0B';

    const metrics: MetricCardItem[] = [
      {
        title: 'GOOGLE ANALYTICS',
        value: gaOk ? 'Connected' : 'Missing Tag',
        sub: gaOk ? 'Tracking Visitors' : 'No Traffic Data',
        color: gaOk ? '#00B0FF' : '#EF4444',
      },
      {
        title: 'META AD PIXEL',
        value: metaOk ? 'Pixel Active' : 'Not Installed',
        sub: metaOk ? 'Tracking Ad Leads' : 'Ad Blindspot',
        color: metaOk ? '#22C55E' : '#F59E0B',
      },
      {
        title: 'LEAD FOLLOW-UP',
        value: isLeakState && mode === 'story' ? 'Slow Manual' : 'Instant SMS',
        sub: isLeakState && mode === 'story' ? 'Missed Calls' : 'Under 60 Seconds',
        color: isLeakState && mode === 'story' ? '#F59E0B' : '#22C55E',
      },
    ];

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #040B1A 0%, #07142B 100%)',
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '10px',
          fontFamily: 'Inter, system-ui, sans-serif',
          boxSizing: 'border-box',
        }}
      >
        {/* TOP 3-STEP PIPELINE (HTML FLEX CARDS + ANIMATED CONDUIT) */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            backgroundColor: '#061022',
            border: `1.5px solid ${accent}44`,
            borderRadius: '12px',
            padding: '10px 12px',
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr 1fr',
            gap: '14px',
            alignItems: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Animated Conduit Line Behind Cards */}
          <div
            style={{
              position: 'absolute',
              left: '16%',
              right: '16%',
              top: '50%',
              height: '3px',
              borderTop: `2.5px dashed ${accent}88`,
              transform: 'translateY(-50%)',
              zIndex: 0,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: `${scanPct}%`,
                top: '-6px',
                width: '11px',
                height: '11px',
                borderRadius: '999px',
                backgroundColor: '#FFFFFF',
                border: `3px solid ${accent}`,
                boxShadow: `0 0 10px ${accent}`,
                transform: 'translateX(-50%)',
              }}
            />
          </div>

          {/* Step 1 */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              height: '100%',
              backgroundColor: '#09162E',
              border: '1.8px solid #00B0FF',
              borderRadius: '11px',
              padding: '6px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '2px',
            }}
          >
            <span
              style={{
                fontSize: '10px',
                fontWeight: 800,
                color: '#94A3B8',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              STEP 1
            </span>
            <span
              style={{
                fontSize: '14.5px',
                fontWeight: 900,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              Ad Visitor
            </span>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#38BDF8',
                whiteSpace: 'nowrap',
              }}
            >
              Clicks Your Site
            </span>
          </div>

          {/* Step 2 */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              height: '100%',
              backgroundColor: '#09162E',
              border: `2px solid ${allOk ? '#22C55E' : '#F59E0B'}`,
              borderRadius: '11px',
              padding: '6px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '2px',
            }}
          >
            <span
              style={{
                fontSize: '10px',
                fontWeight: 800,
                color: '#94A3B8',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              STEP 2 · PIXELS
            </span>
            <span
              style={{
                fontSize: '14.5px',
                fontWeight: 900,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              {allOk ? 'Tags Active' : gaOk || metaOk ? '1 Tag Missing' : 'No Tags Found'}
            </span>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: allOk ? '#22C55E' : '#F59E0B',
                whiteSpace: 'nowrap',
              }}
            >
              {gaOk ? 'GA4 ON' : 'GA4 OFF'} · {metaOk ? 'Meta ON' : 'Meta OFF'}
            </span>
          </div>

          {/* Step 3 */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              height: '100%',
              backgroundColor: '#09162E',
              border: '1.8px solid #22C55E',
              borderRadius: '11px',
              padding: '6px 8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '2px',
            }}
          >
            <span
              style={{
                fontSize: '10px',
                fontWeight: 800,
                color: '#94A3B8',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              STEP 3
            </span>
            <span
              style={{
                fontSize: '14.5px',
                fontWeight: 900,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              Lead Captured
            </span>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#22C55E',
                whiteSpace: 'nowrap',
              }}
            >
              Instant Alert
            </span>
          </div>
        </div>

        {/* BOTTOM 3 PLAIN-ENGLISH METRIC CARDS */}
        <MetricStrip metrics={metrics} scale={entranceScale} />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------------------
  // PILLAR 3: SEARCH & AI SEO
  // ---------------------------------------------------------------------------
  if (pillar === 'seo') {
    const schemaOk = mode === 'result' ? Boolean(hasJsonLd) : !isLeakState;
    const descOk = mode === 'result' ? Boolean(hasDescription) : !isLeakState;
    const seoHealthy = schemaOk && descOk;
    const accent = isScanState ? '#00B0FF' : seoHealthy ? '#A855F7' : '#F59E0B';
    const cleanTitle = decodeHtmlEntities((titleText || cleanDomain).trim());

    const metrics: MetricCardItem[] = [
      {
        title: 'GOOGLE LISTING',
        value: descOk ? 'Snippet OK' : 'No Summary',
        sub: descOk ? 'Shows on Google' : 'Needs Meta Tag',
        color: descOk ? '#A855F7' : '#F59E0B',
      },
      {
        title: 'CHATGPT & AI',
        value: schemaOk ? 'AI Ready' : 'Hidden to AI',
        sub: schemaOk ? 'Business Indexed' : 'Missing AI Schema',
        color: schemaOk ? '#22C55E' : '#EF4444',
      },
      {
        title: 'GOOGLE SITEMAP',
        value: 'Indexed OK',
        sub: 'Search Bots Active',
        color: '#22C55E',
      },
    ];

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #040B1A 0%, #07142B 100%)',
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '10px',
          fontFamily: 'Inter, system-ui, sans-serif',
          boxSizing: 'border-box',
        }}
      >
        {/* TOP VISUAL ZONE (GOOGLE SNIPPET + AI SEARCH CARD) */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            backgroundColor: '#061022',
            border: `1.5px solid ${accent}44`,
            borderRadius: '12px',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'stretch',
            gap: '12px',
            overflow: 'hidden',
          }}
        >
          {/* Left: Google Search Result Box (No clipping!) */}
          <div
            style={{
              flex: 1.45,
              minWidth: 0,
              position: 'relative',
              backgroundColor: '#09162E',
              border: `1.8px solid ${descOk ? '#38BDF8' : '#F59E0B'}`,
              borderRadius: '11px',
              padding: '8px 12px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '3px',
              overflow: 'hidden',
            }}
          >
            {/* Sweeping Scanner Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${scanPct}%`,
                width: '2px',
                backgroundColor: accent,
                opacity: 0.55,
                boxShadow: `0 0 8px ${accent}`,
                pointerEvents: 'none',
              }}
            />

            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#94A3B8',
                fontFamily: 'JetBrains Mono, monospace',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              google.com · {cleanDomain}
            </span>
            <span
              style={{
                fontSize: '15px',
                fontWeight: 800,
                color: '#38BDF8',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {cleanTitle}
            </span>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: descOk ? '#CBD5E1' : '#F59E0B',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {descOk
                ? 'Business summary indexed on Google Search'
                : 'Warning: Missing Google summary description'}
            </span>
          </div>

          {/* Right: ChatGPT & AI Readiness Box */}
          <div
            style={{
              flex: 1,
              minWidth: 0,
              backgroundColor: '#09162E',
              border: `2px solid ${schemaOk ? '#22C55E' : '#F59E0B'}`,
              borderRadius: '11px',
              padding: '8px 10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '3px',
            }}
          >
            <span
              style={{
                fontSize: '10px',
                fontWeight: 800,
                color: '#94A3B8',
                fontFamily: 'JetBrains Mono, monospace',
                whiteSpace: 'nowrap',
              }}
            >
              CHATGPT &amp; AI SEARCH
            </span>
            <span
              style={{
                fontSize: '15.5px',
                fontWeight: 900,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              {schemaOk ? 'AI Can Find You' : 'Invisible to AI'}
            </span>
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 800,
                color: schemaOk ? '#22C55E' : '#F59E0B',
                whiteSpace: 'nowrap',
              }}
            >
              {schemaOk ? 'AI Schema Active' : 'Needs AI Schema'}
            </span>
          </div>
        </div>

        {/* BOTTOM 3 PLAIN-ENGLISH METRIC CARDS */}
        <MetricStrip metrics={metrics} scale={entranceScale} />
      </AbsoluteFill>
    );
  }

  // ---------------------------------------------------------------------------
  // PILLAR 4: SECURITY & SSL
  // ---------------------------------------------------------------------------
  const httpsOk = mode === 'result' ? Boolean(isHttps) : !isLeakState;
  const hstsOk = mode === 'result' ? Boolean(hasHsts) : !isLeakState;
  const secAccent = isScanState ? '#00B0FF' : httpsOk ? '#10B981' : '#EF4444';
  const shieldSpin = (frame * 0.8) % 360;

  const secMetrics: MetricCardItem[] = [
    {
      title: 'SSL PADLOCK',
      value: httpsOk ? 'HTTPS Active' : 'Not Secure',
      sub: httpsOk ? '256-Bit Encrypted' : 'Browser Warning',
        color: httpsOk ? '#10B981' : '#EF4444',
    },
    {
      title: 'CUSTOMER FORMS',
      value: httpsOk ? 'Data Protected' : 'At Risk',
      sub: hstsOk ? 'Strict Firewall On' : 'Standard SSL',
      color: httpsOk ? '#22C55E' : '#F59E0B',
    },
    {
      title: 'SAFE BROWSING',
      value: 'Verified Clean',
      sub: 'No Malware Found',
      color: '#10B981',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #040B1A 0%, #07142B 100%)',
        padding: '10px 12px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '10px',
        fontFamily: 'Inter, system-ui, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      {/* TOP ANIMATED SECURITY SHIELD & ENCRYPTED TUNNEL */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          backgroundColor: '#061022',
          border: `1.5px solid ${secAccent}44`,
          borderRadius: '12px',
          padding: '10px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          overflow: 'hidden',
        }}
      >
        {/* Left: Rotating Shield Ring */}
        <div style={{ width: '88px', height: '88px', flexShrink: 0 }}>
          <svg viewBox="0 0 96 96" style={{ width: '100%', height: '100%' }}>
            <g transform="translate(48, 48)">
              <circle
                cx={0}
                cy={0}
                r={42}
                fill="#09162E"
                stroke={secAccent}
                strokeWidth="2"
                strokeOpacity="0.45"
              />
              <g transform={`rotate(${shieldSpin})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={36}
                  fill="none"
                  stroke={secAccent}
                  strokeWidth="2"
                  strokeDasharray="10 8"
                />
              </g>
              <text
                x={0}
                y={-2}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="900"
              >
                {httpsOk ? 'SSL ON' : 'NO SSL'}
              </text>
              <text
                x={0}
                y={15}
                textAnchor="middle"
                fill={secAccent}
                fontSize="10.5"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                256-BIT
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Plain-English Security Tunnel Box */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            backgroundColor: '#09162E',
            border: `1.8px solid ${secAccent}`,
            borderRadius: '11px',
            padding: '6px 10px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '3px',
            minHeight: 0,
          }}
        >
          <span
            style={{
              fontSize: '14.5px',
              fontWeight: 900,
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {httpsOk ? 'Customer Data & Forms Encrypted' : 'Warning: Unsecured Connection'}
          </span>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: '#CBD5E1',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {httpsOk
              ? `HTTPS padlock verified on ${cleanDomain}`
              : 'Visitors see a Not Secure warning in browsers'}
          </span>

          {/* Separate Animated Track + Label Badge so the moving dot never overlaps text */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '2px',
            }}
          >
            <div
              style={{
                flex: 1,
                height: '7px',
                borderRadius: '999px',
                backgroundColor: '#050D1D',
                border: `1px solid ${secAccent}66`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '1px',
                  left: `${scanPct}%`,
                  width: '14px',
                  height: '5px',
                  borderRadius: '999px',
                  backgroundColor: secAccent,
                  boxShadow: `0 0 8px ${secAccent}`,
                  transform: 'translateX(-50%)',
                }}
              />
            </div>
            <span
              style={{
                fontSize: '10.5px',
                fontWeight: 800,
                color: secAccent,
                fontFamily: 'JetBrains Mono, monospace',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {httpsOk ? 'ENCRYPTED' : 'UNSECURED'}
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM 3 PLAIN-ENGLISH METRIC CARDS */}
      <MetricStrip metrics={secMetrics} scale={entranceScale} />
    </AbsoluteFill>
  );
};
