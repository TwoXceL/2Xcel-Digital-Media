import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type AuditVisualMode = 'story' | 'scanning' | 'result';
export type StoryActPhase = 'auto' | 'scan' | 'leaks' | 'remediated';

export interface WebAuditCommandProps {
  mode: AuditVisualMode;
  storyPhaseOverride?: StoryActPhase;
  domain: string;
  overallScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  themeColor: string;
  ttfbMs: number;
  speedScore: number;
  attributionScore: number;
  aiScore: number;
  securityScore: number;
  revenueImpactMonthly: number;
  trackingNumber: string;
  scanProgress: number;
  mobileResponsive?: boolean;
  hasGoogleAnalytics?: boolean;
  hasMetaPixel?: boolean;
  hasJsonLd?: boolean;
  hasDescription?: boolean;
  isHttps?: boolean;
}

export const WebAuditCommandComposition: React.FC<WebAuditCommandProps> = ({
  mode,
  storyPhaseOverride = 'auto',
  domain,
  overallScore,
  grade,
  themeColor,
  ttfbMs,
  speedScore,
  attributionScore,
  aiScore,
  securityScore,
  revenueImpactMonthly,
  trackingNumber,
  scanProgress,
  mobileResponsive = true,
  hasGoogleAnalytics = true,
  hasMetaPixel = true,
  hasJsonLd = true,
  hasDescription = true,
  isHttps = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 360-frame cycle (12 seconds @ 30fps)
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

  const displayScore =
    mode === 'result'
      ? overallScore
      : mode === 'scanning'
      ? Math.max(18, Math.round(scanProgress * 0.95))
      : activeAct === 'scan'
      ? Math.round(
          interpolate(cycleFrame, [0, 100], [42, 76], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.cubic),
          })
        )
      : activeAct === 'leaks'
      ? Math.round(
          interpolate(cycleFrame, [110, 145], [76, 58], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          })
        )
      : Math.round(
          interpolate(cycleFrame, [235, 275], [58, 96], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.back(1.1)),
          })
        );

  const displayGrade =
    mode === 'result'
      ? grade
      : mode === 'scanning'
      ? 'SCAN'
      : activeAct === 'scan'
      ? 'SCAN'
      : activeAct === 'leaks'
      ? 'D'
      : 'A';

  const activeColor =
    mode === 'result'
      ? themeColor
      : mode === 'scanning' || activeAct === 'scan'
      ? '#00B0FF'
      : activeAct === 'leaks'
      ? '#FE5000'
      : '#22C55E';

  const cleanDomain = (domain || 'yourcompany.com')
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split('/')[0]
    .toUpperCase();

  const speedVal = mode === 'result' ? speedScore : activeAct === 'leaks' ? 52 : 98;
  const trackingVal = mode === 'result' ? attributionScore : activeAct === 'leaks' ? 48 : 97;
  const seoVal = mode === 'result' ? aiScore : activeAct === 'leaks' ? 55 : 95;
  const secVal = mode === 'result' ? securityScore : activeAct === 'leaks' ? 78 : 99;
  const currentTtfb = mode === 'result' ? ttfbMs : activeAct === 'leaks' ? 1180 : 210;
  const loadSeconds = (currentTtfb / 1000).toFixed(2);

  const entranceSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const outerRingRotation = (frame * 0.55) % 360;
  const innerRingRotation = -(frame * 0.85) % 360;
  const radarAngle = (frame * 3.2) % 360;

  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (circumference * Math.min(100, Math.max(5, displayScore))) / 100;

  const pulseScale = interpolate(Math.sin(frame * 0.14), [-1, 1], [0.97, 1.03]);

  const topBannerLabel =
    mode === 'scanning'
      ? `SCANNING ${cleanDomain} (${scanProgress}%)`
      : mode === 'result'
      ? `VERIFIED AUDIT · ${cleanDomain}`
      : activeAct === 'scan'
      ? 'STEP 1 OF 3 · CHECKING WEBSITE VITALS'
      : activeAct === 'leaks'
      ? 'STEP 2 OF 3 · FOUND 3 TRAFFIC LEAKS'
      : 'STEP 3 OF 3 · 2XCEL GRADE-A OPTIMIZED';

  const fourPillars = [
    {
      label: 'Speed & Mobile',
      score: speedVal,
      detail: `${loadSeconds}s Load`,
      color: speedVal >= 80 ? '#22C55E' : '#FE5000',
    },
    {
      label: 'Ad & Lead Tracking',
      score: trackingVal,
      detail: trackingVal >= 85 ? 'Tags Active' : 'Tags Missing',
      color: trackingVal >= 85 ? '#00B0FF' : '#F59E0B',
    },
    {
      label: 'Google & AI SEO',
      score: seoVal,
      detail: seoVal >= 85 ? 'AI Indexed' : 'Needs Fix',
      color: seoVal >= 85 ? '#A855F7' : '#F59E0B',
    },
    {
      label: 'Website Security',
      score: secVal,
      detail: secVal >= 85 ? 'SSL Active' : 'Weak SSL',
      color: secVal >= 85 ? '#10B981' : '#EF4444',
    },
  ];

  // Dynamic plain-English bullet points explaining the grade
  const isLeakDemo = mode === 'story' && activeAct === 'leaks';
  const bulletPoints: Array<{ ok: boolean; text: string }> =
    mode === 'result'
      ? [
          {
            ok: currentTtfb <= 500 && mobileResponsive,
            text:
              currentTtfb <= 500
                ? `Fast ${loadSeconds}s page load passes Google mobile speed standards.`
                : `Slow ${loadSeconds}s load speed risks losing mobile visitors.`,
          },
          {
            ok: Boolean(hasGoogleAnalytics && hasMetaPixel),
            text:
              hasGoogleAnalytics && hasMetaPixel
                ? 'Google Analytics (GA4) & Meta Ad Pixels are actively tracking leads.'
                : !hasGoogleAnalytics && hasMetaPixel
                ? 'Meta Pixel is active, but Google Analytics (GA4) is missing.'
                : hasGoogleAnalytics && !hasMetaPixel
                ? 'Google Analytics is active, but Meta Ad Pixel is missing.'
                : 'Missing both Google Analytics & Meta Ad tracking pixels.',
          },
          {
            ok: Boolean(hasJsonLd && hasDescription),
            text:
              hasJsonLd && hasDescription
                ? 'Google search description & AI business profile are fully indexed.'
                : !hasJsonLd && !hasDescription
                ? 'Missing Google search summary & AI search profile (ChatGPT blindspot).'
                : !hasJsonLd
                ? 'Missing AI Schema profile: invisible to ChatGPT & AI search.'
                : 'Missing Google meta description tag on homepage.',
          },
          {
            ok: Boolean(isHttps),
            text: isHttps
              ? `256-Bit HTTPS security active · Est. +$${revenueImpactMonthly.toLocaleString()}/mo growth upside.`
              : 'SSL security certificate warning detected on domain.',
          },
        ]
      : isLeakDemo
      ? [
          {
            ok: false,
            text: 'Slow 1.18s mobile load time causes 28% of visitors to bounce early.',
          },
          {
            ok: false,
            text: 'Missing ad tracking pixels leave $6,800/mo in ad leads uncounted.',
          },
          {
            ok: false,
            text: 'No AI Search Schema: business is invisible to ChatGPT & Perplexity.',
          },
          {
            ok: false,
            text: 'Total estimated monthly revenue leak: -$16,400/mo in lost leads.',
          },
        ]
      : [
          {
            ok: true,
            text: 'Sub-second 0.21s mobile speed keeps visitors engaged immediately.',
          },
          {
            ok: true,
            text: 'Google Analytics & Server Ad Pixels capture 100% of ad conversions.',
          },
          {
            ok: true,
            text: 'Full Google SEO & AI Schema make you #1 on Google and ChatGPT.',
          },
          {
            ok: true,
            text: '256-Bit SSL encryption + instant SMS lead alerts unlock +$16,400/mo.',
          },
        ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #03091C 0%, #07142B 55%, #03091C 100%)',
        padding: '10px 12px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '6px',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: '#FFFFFF',
        boxSizing: 'border-box',
      }}
    >
      {/* 1. TOP STATUS BAR (AT VERY TOP OF CARD) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(15, 23, 42, 0.92)',
          border: `1.5px solid ${activeColor}66`,
          borderRadius: '12px',
          padding: '9px 14px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '999px',
              backgroundColor: activeColor,
              boxShadow: `0 0 10px ${activeColor}`,
              transform: `scale(${pulseScale})`,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '13.5px',
              fontWeight: 800,
              color: '#F8FAFC',
              letterSpacing: '0.03em',
            }}
          >
            {topBannerLabel}
          </span>
        </div>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12.5px',
            fontWeight: 700,
            color: activeColor,
          }}
        >
          #{trackingNumber}
        </span>
      </div>

      {/* 2. CENTER ANIMATED SCORE REACTOR */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '118px',
          flexShrink: 0,
        }}
      >
        <svg
          viewBox="0 0 420 156"
          style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
          <defs>
            <radialGradient id="cmdCenterGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={activeColor} stopOpacity="0.28" />
              <stop offset="70%" stopColor={activeColor} stopOpacity="0.06" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx={210} cy={78} r={80 * pulseScale} fill="url(#cmdCenterGlow)" />

          {[-1, 1].map((dir) => (
            <g key={dir}>
              <line
                x1={210 + dir * 82}
                y1={60}
                x2={210 + dir * 188}
                y2={60}
                stroke={activeColor}
                strokeWidth="1.5"
                strokeDasharray="5 5"
                strokeOpacity="0.35"
              />
              <line
                x1={210 + dir * 82}
                y1={96}
                x2={210 + dir * 188}
                y2={96}
                stroke={activeColor}
                strokeWidth="1.5"
                strokeDasharray="5 5"
                strokeOpacity="0.35"
              />
              <rect
                x={dir === -1 ? 4 : 302}
                y={52}
                width={114}
                height={52}
                rx={10}
                fill="#091326"
                stroke={activeColor}
                strokeWidth="1.4"
                strokeOpacity="0.55"
              />
              <text
                x={dir === -1 ? 61 : 359}
                y={72}
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="11"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {dir === -1 ? 'LOAD SPEED' : 'EST. IMPACT'}
              </text>
              <text
                x={dir === -1 ? 61 : 359}
                y={94}
                textAnchor="middle"
                fill={dir === -1 ? '#F8FAFC' : activeColor}
                fontSize="16.5"
                fontWeight="900"
                fontFamily="Exo, Inter, sans-serif"
              >
                {dir === -1
                  ? `${loadSeconds}s`
                  : isLeakDemo
                  ? '-$16.4k/mo'
                  : `+$${revenueImpactMonthly.toLocaleString()}/mo`}
              </text>
            </g>
          ))}

          <g transform={`translate(210, 78) rotate(${outerRingRotation})`}>
            <circle
              cx={0}
              cy={0}
              r={74}
              fill="none"
              stroke={activeColor}
              strokeWidth="1.5"
              strokeDasharray="8 10"
              strokeOpacity="0.45"
            />
          </g>

          <g transform={`translate(210, 78) rotate(${innerRingRotation})`}>
            <circle
              cx={0}
              cy={0}
              r={50}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.2"
              strokeDasharray="6 8"
              strokeOpacity="0.3"
            />
          </g>

          {(mode === 'scanning' || activeAct === 'scan') && (
            <g transform={`translate(210, 78) rotate(${radarAngle})`}>
              <line x1={0} y1={0} x2={0} y2={-70} stroke="#00B0FF" strokeWidth="2.5" />
            </g>
          )}

          <circle
            cx={210}
            cy={78}
            r={radius}
            fill="#040B1A"
            stroke="#1E293B"
            strokeWidth="10"
          />

          <circle
            cx={210}
            cy={78}
            r={radius}
            fill="none"
            stroke={activeColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 210 78)"
          />

          <rect
            x={172}
            y={34}
            width={76}
            height={20}
            rx={10}
            fill={`${activeColor}28`}
            stroke={activeColor}
            strokeWidth="1.2"
          />
          <text
            x={210}
            y={48}
            textAnchor="middle"
            fill={activeColor}
            fontSize="11.5"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            {displayGrade === 'SCAN' ? 'SCANNING' : `GRADE ${displayGrade}`}
          </text>

          <text
            x={210}
            y={92}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="40"
            fontWeight="900"
            fontFamily="Exo, Inter, sans-serif"
          >
            {displayScore}
          </text>

          <text
            x={210}
            y={111}
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            OUT OF 100
          </text>
        </svg>
      </div>

      {/* 3. UNIFORM 2x2 PLAIN-ENGLISH CATEGORY SCORES */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5px',
          flexShrink: 0,
          transform: `scale(${interpolate(entranceSpring, [0, 1], [0.96, 1])})`,
        }}
      >
        {fourPillars.map((item) => (
          <div
            key={item.label}
            style={{
              backgroundColor: 'rgba(9, 19, 38, 0.95)',
              border: `1.5px solid ${item.color}55`,
              borderRadius: '9px',
              padding: '5px 8px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '2px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#E2E8F0',
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontSize: '16px',
                  fontWeight: 900,
                  color: item.color,
                  fontFamily: 'Exo, Inter, sans-serif',
                }}
              >
                {item.score}%
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: '6px',
                  backgroundColor: '#1E293B',
                  borderRadius: '999px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${item.score}%`,
                    height: '100%',
                    backgroundColor: item.color,
                    borderRadius: '999px',
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#F8FAFC',
                  fontFamily: 'JetBrains Mono, monospace',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.detail}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 4. EXPANDED BULLET-POINT GRADE BREAKDOWN (FILLS REMAINING BOTTOM SPACE) */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          backgroundColor: 'rgba(9, 19, 38, 0.96)',
          border: `1.5px solid ${activeColor}66`,
          borderRadius: '12px',
          padding: '8px 10px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '4px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            paddingBottom: '6px',
          }}
        >
          <span
            style={{
              fontSize: '14.5px',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.01em',
            }}
          >
            {mode === 'result'
              ? `Why ${cleanDomain} Scored Grade ${grade} (${overallScore}/100):`
              : isLeakDemo
              ? 'Why Ordinary Websites Score Grade D (58/100):'
              : 'Why 2XceL Architecture Scores Grade A (96/100):'}
          </span>
          <span
            style={{
              backgroundColor: `${activeColor}22`,
              border: `1px solid ${activeColor}88`,
              color: activeColor,
              fontSize: '12.5px',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '7px',
              fontFamily: 'JetBrains Mono, monospace',
              whiteSpace: 'nowrap',
            }}
          >
            {mode === 'result'
              ? `+$${revenueImpactMonthly.toLocaleString()}/mo`
              : isLeakDemo
              ? '-$16,400/mo Leak'
              : '+$16,400/mo Value'}
          </span>
        </div>

        {/* Bullet Point List */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            flex: 1,
            gap: '6px',
          }}
        >
          {bulletPoints.map((bp, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '6px',
                fontSize: '11.5px',
                lineHeight: 1.25,
                color: '#E2E8F0',
                fontWeight: 500,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '15px',
                  height: '15px',
                  borderRadius: '999px',
                  backgroundColor: bp.ok ? 'rgba(34,197,94,0.2)' : 'rgba(245,158,11,0.22)',
                  border: `1px solid ${bp.ok ? '#22C55E' : '#F59E0B'}`,
                  color: bp.ok ? '#22C55E' : '#F59E0B',
                  fontSize: '9.5px',
                  fontWeight: 900,
                  flexShrink: 0,
                  marginTop: '1px',
                }}
              >
                {bp.ok ? '✓' : '!'}
              </span>
              <span>{bp.text}</span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
