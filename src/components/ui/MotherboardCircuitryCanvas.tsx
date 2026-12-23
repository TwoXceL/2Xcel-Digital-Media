import React, { useEffect, useRef } from 'react';

interface MotherboardCircuitryCanvasProps {
  theme?: 'dark' | 'light';
  className?: string;
}

interface Pulse {
  pathIndex: number;
  segmentIndex: number;
  progress: number;
  speed: number;
  color: string;
  glowColor: string;
  size: number;
}

interface CircuitPath {
  points: Array<{ x: number; y: number }>;
  baseColor: string;
}

export const MotherboardCircuitryCanvas: React.FC<MotherboardCircuitryCanvasProps> = ({
  theme = 'dark',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildPulses();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Distinct Brand Colors: Catalyst Orange, Cyan, White, Cobalt
    const BRAND_COLORS = [
      { color: '#FE5000', glow: 'rgba(254, 80, 0, 0.95)' },
      { color: '#00E5FF', glow: 'rgba(0, 229, 255, 0.95)' },
      { color: '#FFFFFF', glow: 'rgba(255, 255, 255, 0.98)' },
      { color: '#00B0FF', glow: 'rgba(0, 176, 255, 0.90)' },
    ];

    let opticalPulses: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      glow: string;
      life: number;
      maxLife: number;
    }> = [];

    const buildPulses = () => {
      opticalPulses = [];
      const count = 48;
      for (let i = 0; i < count; i++) {
        const brand = BRAND_COLORS[i % BRAND_COLORS.length];
        const isHorizontal = Math.random() > 0.45;
        opticalPulses.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: isHorizontal ? (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 2) : 0,
          vy: !isHorizontal ? (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 2) : 0,
          size: 2.5 + Math.random() * 3,
          color: brand.color,
          glow: brand.glow,
          life: Math.random() * 120,
          maxLife: 100 + Math.random() * 120,
        });
      }
    };

    buildPulses();

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Center exclusion zone so optical light surges only trace the outer perimeter
      const centerWidth = Math.min(1060, width * 0.72);
      const centerHeight = Math.min(600, height * 0.74);
      const marginX = (width - centerWidth) / 2;
      const marginY = (height - centerHeight) / 2;

      for (let i = 0; i < opticalPulses.length; i++) {
        const p = opticalPulses[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        // Wrap or redirect along perimeter bus tracks
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Turn at 45 or 90 degrees periodically to mimic PCB traces
        if (p.life % 45 === 0 && Math.random() > 0.4) {
          if (p.vx !== 0) {
            p.vy = (Math.random() > 0.5 ? 1 : -1) * Math.abs(p.vx);
            p.vx = Math.random() > 0.5 ? 0 : p.vx; // 45-degree or 90-degree bend
          } else {
            p.vx = (Math.random() > 0.5 ? 1 : -1) * Math.abs(p.vy);
            p.vy = Math.random() > 0.5 ? 0 : p.vy;
          }
        }

        // Keep pulse outside central carousel area
        if (p.x > marginX && p.x < width - marginX && p.y > marginY && p.y < height - marginY) {
          if (Math.abs(p.x - marginX) < Math.abs(p.x - (width - marginX))) {
            p.x = marginX - 10;
            p.vx = -Math.abs(p.vx || 1.5);
          } else {
            p.x = width - marginX + 10;
            p.vx = Math.abs(p.vx || 1.5);
          }
        }

        // Draw glowing optical light node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + 4, 0, Math.PI * 2);
        ctx.fillStyle = p.glow;
        ctx.globalAlpha = 0.45;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.95;
        ctx.fill();

        // Trailing luminous energy line
        ctx.beginPath();
        ctx.moveTo(p.x - p.vx * 12, p.y - p.vy * 12);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
};
