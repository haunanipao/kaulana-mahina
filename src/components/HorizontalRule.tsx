import React from 'react';

// Import assets
import hrArrows from '../assets/hr-arrows-space.svg';
import hrStars from '../assets/hr-stars.svg';
import hrStars2 from '../assets/hr-stars2.svg';
import hrSparkle from '../assets/hr-sparkle.svg';
import hrDiamond from '../assets/hr-diamond.svg';
import hrStarburst from '../assets/hr-starburst.svg';
import hrMoons from '../assets/hr-moons.svg';

/**
 * Available variants for the HorizontalRule component.
 */
export type HRVariant = 'arrows' | 'stars' | 'stars2' | 'sparkle' | 'diamond' | 'starburst' | 'moons';

interface HorizontalRuleProps {
  /** The decorative style variant to use */
  variant?: HRVariant;
  /** Optional custom SVG source */
  customSrc?: string;
  /** Extra Tailwind classes */
  className?: string;
  /** Width class (default: w-full) */
  width?: string;
  /** Opacity class (default: opacity-50) */
  opacity?: string;
  /** Height class (default: h-10 md:h-16) */
  height?: string;
  /** Vertical margin (Margin-Y) following Base 10 rule (default: my-10 md:my-20) */
  my?: string;
}

const variantMap: Record<HRVariant, string> = {
  arrows: hrArrows,
  stars: hrStars,
  stars2: hrStars2,
  sparkle: hrSparkle,
  diamond: hrDiamond,
  starburst: hrStarburst,
  moons: hrMoons,
};

/**
 * HorizontalRule Component
 * A decorative divider that uses pink-filtered SVG assets.
 * Stateless and simple.
 */
export const HorizontalRule: React.FC<HorizontalRuleProps> = ({
  variant = 'stars',
  customSrc,
  className = '',
  width = 'w-full',
  opacity = 'opacity-50',
  height = 'h-10 md:h-16',
  my = 'my-10 md:my-20',
}) => {
  const isLineVariant = ['stars', 'stars2','diamond'].includes(variant) && !customSrc;
  const imgSrc = customSrc || variantMap[variant];

  // This filter turns the white SVG into the project's soft pink accent color
  const pinkFilter = { 
    filter: 'invert(52%) sepia(35%) saturate(2171%) hue-rotate(301deg) brightness(88%) contrast(88%)'
  };

  return (
    <div className={`flex items-center justify-center ${my} px-5 ${className}`}>
      {isLineVariant ? (
        <img 
          src={imgSrc} 
          alt="" 
          style={pinkFilter}
          className={`${width} ${height} ${opacity} object-contain pointer-events-none select-none max-w-7xl`}
        />
      ) : (
        <div className={`flex items-center gap-5 md:gap-10 ${width} max-w-7xl`}>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--color-accent-soft)]/40 to-transparent" />
          <img 
            src={imgSrc} 
            alt="horizontal rule" 
            style={pinkFilter}
            className={`${height} w-auto object-contain pointer-events-none select-none ${opacity}`}
          />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[var(--color-accent-soft)]/40 to-transparent" />
        </div>
      )}
    </div>
  );
};

export default HorizontalRule;
