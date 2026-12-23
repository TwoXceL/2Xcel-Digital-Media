import React, { useState, useEffect } from 'react';

export type KineticBlockColor = 'blue' | 'orange' | 'white' | 'navy';

interface KineticRedactionBlockProps {
  words: string | string[];
  colorVariant?: KineticBlockColor;
  isActive?: boolean;
  intervalMs?: number;
  className?: string;
}

export const KineticRedactionBlock: React.FC<KineticRedactionBlockProps> = ({
  words,
  colorVariant = 'blue',
  isActive = true,
  intervalMs = 2800,
  className = '',
}) => {
  const wordList = Array.isArray(words) ? words : [words];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  // Trigger scroll-to-reveal redaction unmasking
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        setIsRevealed(true);
      }, 140);
      return () => clearTimeout(timer);
    } else {
      setIsRevealed(false);
    }
  }, [isActive]);

  // Kinetic cycle through words if multiple provided
  useEffect(() => {
    if (!isActive || wordList.length <= 1) return;

    const interval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % wordList.length);
        setIsFlipping(false);
      }, 220); // half-flip transition
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isActive, wordList.length, intervalMs]);

  // Color schemes based strictly on 2XceL official brand logo colors
  const getColorStyles = (variant: KineticBlockColor) => {
    switch (variant) {
      case 'blue':
        // The "X" Azure Electric Blue with Deep Navy text
        return 'bg-[#199FF8] text-[#041421] shadow-[0_0_28px_rgba(25,159,248,0.35)]';
      case 'orange':
        // The "2" Brand Hyper-Gloss Orange with Black text
        return 'bg-[#FE5000] text-black shadow-[0_0_28px_rgba(254,80,0,0.4)]';
      case 'white':
        // Stark Pure White with Black text (Direct Reference 2 Style)
        return 'bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.4)]';
      case 'navy':
        // The "ceL" Deep Midnight Navy with Cyan border and White text
        return 'bg-[#041421] text-white border-2 border-[#199FF8] shadow-[0_0_25px_rgba(4,20,33,0.8)]';
      default:
        return 'bg-[#199FF8] text-[#041421]';
    }
  };

  const currentText = wordList[currentIndex] || wordList[0];

  return (
    <span
      className={`relative inline-flex items-center justify-center align-middle mx-1.5 sm:mx-2 px-3.5 sm:px-5 py-1 sm:py-2 rounded-lg sm:rounded-xl font-exo font-black tracking-normal transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none ${getColorStyles(
        colorVariant
      )} ${
        isRevealed
          ? 'scale-100 opacity-100 translate-y-0'
          : 'scale-90 opacity-0 translate-y-3'
      } ${className}`}
      style={{
        display: 'inline-flex',
        verticalAlign: 'middle',
      }}
    >
      {/* Redaction wipe sheen overlay */}
      <span
        className={`absolute inset-0 rounded-lg sm:rounded-xl bg-black transition-transform duration-500 ease-out pointer-events-none ${
          isRevealed ? 'scale-x-0 origin-right' : 'scale-x-100 origin-left'
        }`}
      />

      {/* Kinetic rolling text content */}
      <span
        className={`relative z-10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap ${
          isFlipping
            ? 'opacity-0 -translate-y-2 scale-95 blur-[1px]'
            : 'opacity-100 translate-y-0 scale-100 blur-0'
        }`}
      >
        {currentText}
      </span>
    </span>
  );
};
