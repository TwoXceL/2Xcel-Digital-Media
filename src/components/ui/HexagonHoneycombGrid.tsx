import React, { useEffect, useRef } from 'react';

interface HexagonHoneycombGridProps {
  theme?: 'dark' | 'light';
}

export const HexagonHoneycombGrid: React.FC<HexagonHoneycombGridProps> = ({ theme = 'dark' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = -1000;
    let mouseY = -1000;
    let scrollOffset = 0;

    interface TrailPoint {
      x: number;
      y: number;
      time: number;
    }
    const trail: TrailPoint[] = [];
    const MAX_TRAIL_AGE = 500; // 500ms dispersion wake

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const distFromLeft = mouseX;
      const distFromRight = width - mouseX;
      const gutterDist = Math.min(distFromLeft, distFromRight);
      const gutterWidth = Math.min(380, Math.max(220, width * 0.25));

      // ONLY record trail points when cursor is over the side gutters
      if (gutterDist < gutterWidth + 20) {
        trail.push({ x: mouseX, y: mouseY, time: performance.now() });
        if (trail.length > 20) {
          trail.shift();
        }
      }
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
      trail.length = 0;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // Exact geometric scaling matching the user's reference image
    // Reference image has ~68px horizontal spacing -> radius = 39px
    const radius = 39;
    const hexWidth = Math.sqrt(3) * radius; // ~67.5px
    const horizSpacing = hexWidth;
    const vertSpacing = 1.5 * radius; // ~58.5px

    // 12-row harmonic repeat period guarantees 100% mathematically seamless wrapping
    const loopRows = 12;
    const loopHeight = loopRows * vertSpacing;
    const driftSpeed = 0.08; // Ultra-slow, serene, and smooth speed

    // Helper to draw single pointy-topped hexagon path
    const buildHexPath = (cx: number, cy: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 30);
        const px = cx + r * Math.cos(angle);
        const py = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const now = performance.now();
      // Clean up dissipated trail points
      while (trail.length > 0 && now - trail[0].time > MAX_TRAIL_AGE) {
        trail.shift();
      }

      // Slow, continuous downward drift with seamless modulo wrapping
      scrollOffset = (scrollOffset + driftSpeed) % loopHeight;

      const cols = Math.ceil(width / horizSpacing) + 3;
      const rows = Math.ceil(height / vertSpacing) + 6;

      // Side gutters: spans outer ~25% of screen on left and right (up to 380px)
      const gutterWidth = Math.min(380, Math.max(220, width * 0.25));

      for (let row = -6; row < rows; row++) {
        // Ensure non-negative row parity for odd/even horizontal offsets
        const positiveRow = ((row % 2) + 2) % 2;
        const rowOffset = positiveRow === 0 ? 0 : hexWidth / 2;
        const cy = row * vertSpacing + scrollOffset;

        // Normalized row index within the 12-row loop cycle
        const normRow = ((row % loopRows) + loopRows) % loopRows;

        for (let col = -2; col < cols; col++) {
          const cx = col * horizSpacing + rowOffset;
          const normCol = ((col % 12) + 12) % 12;

          // Measure distance from the left or right screen edge
          const distFromLeft = cx;
          const distFromRight = width - cx;
          const gutterDist = Math.min(distFromLeft, distFromRight);

          // Calculate opacity: fully opaque on outer edges, smoothly feathering to 0 in center
          // NO big shiny blob in the middle: center is completely transparent and clean
          let gutterAlpha = 1;
          if (gutterDist > gutterWidth) {
            gutterAlpha = Math.max(0, 1 - (gutterDist - gutterWidth) / 100);
          }

          // If outside the side gutters, skip drawing to keep center 100% clean
          if (gutterAlpha <= 0) {
            continue;
          }

          // 1. Calculate side-only mouse light dispersion ripple
          let dispersionIntensity = 0;
          const dispersionRadius = 140;

          if (trail.length > 0 && gutterDist < gutterWidth + 20) {
            for (let t = trail.length - 1; t >= 0; t--) {
              const pt = trail[t];
              const age = now - pt.time;
              const ageFactor = 1 - age / MAX_TRAIL_AGE;
              const d = Math.hypot(cx - pt.x, cy - pt.y);

              if (d < dispersionRadius) {
                const ripple = Math.sin((d / dispersionRadius) * Math.PI);
                const cellIntensity = Math.pow(1 - d / dispersionRadius, 1.3) * ageFactor * (0.8 + 0.25 * ripple);
                if (cellIntensity > dispersionIntensity) {
                  dispersionIntensity = cellIntensity;
                }
              }
            }
          }

          const isLight = themeRef.current === 'light' || document.documentElement.classList.contains('light-mode');

          // 2. Draw 3D Drop Shadow underneath the tile (exact match to user's reference image)
          ctx.save();
          buildHexPath(cx, cy + (isLight ? 3 : 4), radius - 1.5);
          ctx.fillStyle = isLight
            ? `rgba(7, 37, 61, ${0.08 * gutterAlpha})`
            : `rgba(0, 0, 0, ${0.92 * gutterAlpha})`;
          ctx.fill();
          ctx.restore();

          // 3. Base Hexagon Fill with subtle 3D recessed gradient (embossed in light mode, charcoal matte in dark)
          const hexGrad = ctx.createLinearGradient(cx - radius * 0.7, cy - radius * 0.7, cx + radius * 0.7, cy + radius * 0.7);
          if (isLight) {
            hexGrad.addColorStop(0, `rgba(255, 255, 255, ${0.94 * gutterAlpha})`);
            hexGrad.addColorStop(1, `rgba(235, 240, 248, ${0.90 * gutterAlpha})`);
          } else {
            hexGrad.addColorStop(0, `rgba(24, 26, 32, ${0.88 * gutterAlpha})`);
            hexGrad.addColorStop(1, `rgba(10, 11, 14, ${0.94 * gutterAlpha})`);
          }
          buildHexPath(cx, cy, radius - 1.5);
          ctx.fillStyle = hexGrad;
          ctx.fill();

          // 4. Render Light Dispersion Shimmer (Triggered ONLY on Side Margins)
          // Exact colors scanned directly from the 2XceL Logo:
          // Orange: #FE5000 ("2") | Navy Blue: #071D49 ("ceL") | White / Black
          if (dispersionIntensity > 0.05) {
            if (isLight) {
              let strokeColor = 'rgba(7, 29, 73, 0.7)'; // Authentic Logo Navy #071D49
              let glowColor = 'rgba(7, 29, 73, 0.4)';
              let fillAccent = 'rgba(7, 29, 73, 0.08)';

              if (dispersionIntensity > 0.65) {
                strokeColor = `rgba(254, 80, 0, ${0.95 * dispersionIntensity})`; // Logo Catalyst Orange
                glowColor = `rgba(254, 80, 0, ${0.75 * dispersionIntensity})`;
                fillAccent = `rgba(254, 80, 0, ${0.22 * dispersionIntensity})`;
              } else if (dispersionIntensity > 0.35) {
                strokeColor = `rgba(254, 80, 0, ${0.85 * dispersionIntensity})`;
                glowColor = `rgba(7, 29, 73, ${0.65 * dispersionIntensity})`;
                fillAccent = `rgba(7, 29, 73, ${0.12 * dispersionIntensity})`;
              }

              ctx.fillStyle = fillAccent;
              ctx.fill();

              ctx.shadowColor = glowColor;
              ctx.shadowBlur = 10 * dispersionIntensity;
              ctx.strokeStyle = strokeColor;
              ctx.lineWidth = 1.8;
              ctx.stroke();
              ctx.shadowBlur = 0;
            } else {
              let strokeColor = 'rgba(7, 29, 73, 0.85)'; // Authentic Logo Navy
              let glowColor = 'rgba(254, 80, 0, 0.6)';
              let fillAccent = 'rgba(7, 29, 73, 0.25)';

              if (dispersionIntensity > 0.65) {
                // Wave crest: Pure White & Exact Logo Orange #FE5000
                strokeColor = `rgba(255, 255, 255, ${0.98 * dispersionIntensity})`;
                glowColor = `rgba(254, 80, 0, ${0.98 * dispersionIntensity})`;
                fillAccent = `rgba(254, 80, 0, ${0.3 * dispersionIntensity})`;
              } else if (dispersionIntensity > 0.35) {
                // Mid wave: Exact Logo Orange #FE5000 transitioning
                strokeColor = `rgba(254, 80, 0, ${0.9 * dispersionIntensity})`;
                glowColor = `rgba(254, 80, 0, ${0.75 * dispersionIntensity})`;
                fillAccent = `rgba(254, 80, 0, ${0.2 * dispersionIntensity})`;
              } else {
                // Outer wave: Authentic Logo Navy #071D49
                strokeColor = `rgba(7, 29, 73, ${0.85 * dispersionIntensity})`;
                glowColor = `rgba(7, 29, 73, ${0.65 * dispersionIntensity})`;
                fillAccent = `rgba(7, 29, 73, ${0.2 * dispersionIntensity})`;
              }

              ctx.fillStyle = fillAccent;
              ctx.fill();

              ctx.shadowColor = glowColor;
              ctx.shadowBlur = 12 * dispersionIntensity;
              ctx.strokeStyle = strokeColor;
              ctx.lineWidth = 1.8;
              ctx.stroke();
              ctx.shadowBlur = 0;
            }
          } else {
            // Ambient Logo Highlights (Veins precisely sampled from the 2XceL logo)
            const isNavyVein = (normCol + normRow * 2) % 6 === 0;
            const isOrangeVein = (normCol * 2 + normRow) % 4 === 0 && !isNavyVein;

            if (isNavyVein) {
              // Authentic Logo Navy #071D49 ambient vein with subtle crisp boundary
              ctx.strokeStyle = isLight
                ? `rgba(7, 29, 73, ${0.5 * gutterAlpha})`
                : `rgba(7, 29, 73, ${0.7 * gutterAlpha})`;
              ctx.lineWidth = 1.3;
              ctx.shadowColor = 'rgba(7, 29, 73, 0.4)';
              ctx.shadowBlur = isLight ? 2 : 4;
              ctx.stroke();
              ctx.shadowBlur = 0;
            } else if (isOrangeVein) {
              // Exact Logo "2" Orange #FE5000 ambient vein with glow
              ctx.strokeStyle = isLight
                ? `rgba(254, 80, 0, ${0.7 * gutterAlpha})`
                : `rgba(254, 80, 0, ${0.5 * gutterAlpha})`;
              ctx.lineWidth = 1.3;
              ctx.shadowColor = 'rgba(254, 80, 0, 0.35)';
              ctx.shadowBlur = isLight ? 3 : 4;
              ctx.stroke();
              ctx.shadowBlur = 0;
            } else {
              // Default subtle border matching background
              ctx.strokeStyle = isLight
                ? `rgba(7, 37, 61, ${0.09 * gutterAlpha})`
                : `rgba(32, 36, 44, ${0.6 * gutterAlpha})`;
              ctx.lineWidth = 1.0;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 will-change-transform"
      style={{
        width: '100vw',
        height: '100vh',
      }}
    />
  );
};
