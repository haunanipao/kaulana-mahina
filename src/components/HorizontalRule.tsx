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
 * 'arrows', 'sparkle', 'diamond', and 'starburst' are decorative dividers flanked by gradient lines.
 */
export type HRVariant = 'arrows' | 'stars' | 'stars2' | 'sparkle' | 'diamond' | 'starburst';

interface HorizontalRuleProps {
  /** The decorative style variant to use */
  variant?: HRVariant;
  /** Optional custom SVG source to override the variant asset */
  customSrc?: string;
  /** Extra Tailwind classes for the container */
  className?: string;
  /** Width class (default: w-full) */
  width?: string;
  /** Opacity class (default: opacity-30) */
  opacity?: string;
  /** Height class (default: h-10 md:h-16) */
  height?: string;
  /** Vertical margin class following Base 10 rule (default: my-10 md:my-20) */
  my?: string;
  /** If true, adds a constant orb glow effect behind the rule (default: true) */
  glow?: boolean;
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
  customSrc,
  className = '',
  width = 'w-full',
  opacity = 'opacity-30',
  height = 'h-10 md:h-16',
  my = 'my-10 md:my-20',
  glow = true,
}) => {
  // Determine if the variant is a full-width line or a centered divider
  const isLineVariant = ['stars', 'stars2'].includes(variant) && !customSrc;
  
  const imgSrc = customSrc || variantMap[variant];

  return (
    <div className={`relative flex items-center justify-center ${my} px-5 ${className}`}>
      
      {/* Persistent Orb Glow behind the rule - A moon-like radial spotlight */}
      {glow && (
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-40 shadow-orb-active" 
          style={{
            background: 'radial-gradient(circle, var(--color-accent-soft) 0%, transparent 70%)',
          }}
        />
      )}

      {isLineVariant ? (
        <img 
          src={imgSrc} 
          alt="" 
          className={`relative z-10 ${width} ${height} ${opacity} object-contain pointer-events-none select-none max-w-7xl`}
        />
      ) : (
        <div className={`relative z-10 flex items-center gap-5 md:gap-10 ${width} max-w-7xl`}>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <img 
            src={imgSrc} 
            alt="horizontal rule" 
            className={`${height} w-auto object-contain pointer-events-none select-none ${opacity}`}
          />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      )}
    </div>
  );
};

export default HorizontalRule;
