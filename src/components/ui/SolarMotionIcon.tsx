import React from 'react';
import { motion as m } from 'framer-motion';

export type SolarMotionType = 
  | 'pulse'        // Duotone layer breathing rhythm
  | 'float'        // Subtle levitation
  | 'bounce'       // Lively hover spring
  | 'radar'        // Slow rotating radar/circuit sweep
  | 'glow'         // Ambient energy emission
  | 'none';

export interface SolarMotionIconProps {
  icon: React.ComponentType<{
    size?: number | string;
    color?: string;
    className?: string;
    style?: React.CSSProperties;
    [key: string]: any;
  }>;
  size?: number | string;
  color?: string;
  secondaryColor?: string;
  secondaryOpacity?: number;
  className?: string;
  motionType?: SolarMotionType;
  motion?: SolarMotionType;
  motionVariant?: SolarMotionType;
  interactive?: boolean;
}

export const SolarMotionIcon: React.FC<SolarMotionIconProps> = ({
  icon: IconComponent,
  size = 20,
  color = 'currentColor',
  secondaryColor,
  secondaryOpacity = 0.45,
  className = '',
  motionType,
  motion,
  motionVariant,
  interactive = true,
}) => {
  const activeMotion: SolarMotionType = motionType || motion || motionVariant || 'bounce';

  const customStyles: React.CSSProperties & Record<string, any> = {
    '--solar-secondary-color': secondaryColor || color,
    '--solar-secondary-opacity': secondaryOpacity,
  };

  const getMotionAnimation = () => {
    switch (activeMotion) {
      case 'float':
        return {
          animate: { y: [0, -3, 0] },
          transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const }
        };
      case 'pulse':
        return {
          animate: { scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] },
          transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const }
        };
      case 'radar':
        return {
          animate: { rotate: 360 },
          transition: { duration: 18, repeat: Infinity, ease: 'linear' as const }
        };
      case 'glow':
        return {
          animate: { filter: ['drop-shadow(0 0 2px rgba(254, 96, 48, 0.3))', 'drop-shadow(0 0 8px rgba(19, 153, 242, 0.6))', 'drop-shadow(0 0 2px rgba(254, 96, 48, 0.3))'] },
          transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const }
        };
      default:
        return {};
    }
  };

  const motionProps = getMotionAnimation();

  return (
    <m.span
      className={`inline-flex items-center justify-center shrink-0 ${interactive ? 'cursor-pointer' : ''} ${className}`}
      style={customStyles}
      whileHover={interactive ? { scale: 1.15, rotate: 3, transition: { type: 'spring', stiffness: 400, damping: 15 } } : undefined}
      whileTap={interactive ? { scale: 0.92 } : undefined}
      {...motionProps}
    >
      <IconComponent size={size} color={color} className="shrink-0" />
    </m.span>
  );
};

export default SolarMotionIcon;
