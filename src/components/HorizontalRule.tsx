import React from 'react';

// Import assets
import hrArrows from '../assets/hr-arrows-space.svg';
import hrStars from '../assets/hr-stars.svg';
import hrStars2 from '../assets/hr-stars2.svg';
import hrSparkle from '../assets/hr-sparkle.svg';
import hrDiamond from '../assets/hr-diamond.svg';
import hrStarburst from '../assets/hr-starburst.svg';

/**
 * Available variants for the HorizontalRule component.
 * 'stars' and 'stars2' are full-width decorative lines.
 * 'arrows' and 'sparkle' are decorative dividers flanked by gradient lines.
 */
export type HRVariant = 'arrows' | 'stars' | 'stars2' | 'sparkle' | 'diamond' | 'starburst';

interface HorizontalRuleProps {
  /** The decorative style variant to use */
  variant?: HRVariant;  /** Extra Tailwind classes for the container */
  className?: string;  /** Width class (default: w-full) */
  width?: string;  /** Opacity class (default: opacity-30) */
  opacity?: string;  /** Height class (default: h-10 md:h-16) */
  height?: string;  /** Vertical margin class following Base 10 rule (default: my-10 md:my-20) */
  my?: string;
  /** If true, applies the theme's soft pink accent color via filter */
  pink?: boolean;
}

const variantMap: Record<HRVariant, string> = {
  arrows: hrArrows,
  stars: hrStars,
  stars2: hrStars2,
  sparkle: hrSparkle,
  diamond: hrDiamond,
  starburst: hrStarburst,
};

/**
 * HorizontalRule Component
 * A decorative divider that uses SVG assets to separate content sections.
 * Adheres to the "Base 10" spacing rule for vertical margins.
 */
export const HorizontalRule: React.FC<HorizontalRuleProps> = ({
  variant = 'stars',
  className = '',
  width = 'w-full',
  opacity = 'opacity-30',
  height = 'h-10 md:h-16',
  my = 'my-10 md:my-20',
  pink = false,
}) => {
  // Determine if the variant is a full-width line or a centered divider
  const isLineVariant = ['stars', 'stars2'].includes(variant);

  // Apply a filter to shift the white/grey SVGs towards the soft pink accent color
  const filterStyle = pink ? { filter: 'drop-shadow(0 0 0 var(--color-accent-soft)) brightness(1) sepia(1) hue-rotate(300deg) saturate(5)' } : {};

  return (
    <div className={`flex items-center justify-center ${my} px-5 ${className}`}>
      {isLineVariant ? (
        <img 
          src={variantMap[variant]} 
          alt="" 
          style={filterStyle}
          className={`${width} ${height} ${opacity} object-contain pointer-events-none select-none max-w-7xl`}
        />
      ) : (
        <div className={`flex items-center gap-5 md:gap-10 ${width} max-w-7xl`}>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <img 
            src={variantMap[variant]} 
            alt="horizontal rule" 
            style={filterStyle}
            className={`${height} w-auto object-contain pointer-events-none select-none ${opacity}`}
          />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      )}
    </div>
  );
};

export default HorizontalRule;
