/* Button component with enhanced features:
- Integrated icon support with dynamic sizing based on button size
- Improved accessibility by allowing both anchor and button elements
- Refined styling for better visual consistency and hover effects
- Ref forwarding for compatibility with Radix UI / Dialog Trigger
*/
import React, { forwardRef } from "react";
import { Calendar, ArrowUpRight, Moon, Target, ChevronLeft, ChevronRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string; // The text to display on the button
  href?: string; // Link URL (if provided, renders an anchor tag instead of onClick button)
  variant?: 'primary' | 'secondary' | 'ghost'; 
  icon?: 'calendar' | 'arrow' | 'moon' | 'chevronleft' | 'chevronright' | 'target'; 
  iconClassName?: string;
  size?: 'sm' | 'md' | 'lg'; // Added size prop for button dimensions
  isCircle?: boolean; // For circle buttons
}

const icons = {
  arrow: ArrowUpRight,
  calendar: Calendar,
  chevronleft: ChevronLeft,
  chevronright: ChevronRight,
  moon: Moon,
  target: Target,
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  label,
  href,
  onClick,
  variant = 'ghost',
  icon,
  iconClassName = "",
  size = 'md',
  className = "",
  type = "button",
  isCircle = false,
  ...props
}, ref) => {
  
  // Define scale based on size
  const sizeStyles = {
    sm: isCircle ? "w-10 h-10" : "px-3 py-1.5 text-sm",
    md: isCircle ? "w-12 h-12" : "px-5 py-2.5 text-sm sm:text-base",
    lg: isCircle ? "w-16 h-16" : "px-8 py-4 text-base sm:text-lg"
  };

  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 24
  };

  const baseStyles = "inline-flex items-center justify-center rounded-full tracking-widest uppercase whitespace-nowrap gap-2 transition-all duration-200 active:scale-95";

  const variantStyles = {
    primary: "bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105 hover-primary",
    secondary: "bg-white text-bg hover:bg-dsn-hover hover:scale-105",
    ghost: `
      bg-white/5 border border-white/10 text-white/50 
      hover:text-white hover:bg-white/10 
      hover:border-[#d45096]/50 
      hover:shadow-[0_0_20px_rgba(212,80,150,0.4)]
    `,
    toggle: "flex-1 z-10 bg-transparent border-none shadow-none hover:scale-100"
  };

  const IconComponent = icon ? icons[icon] : null;
  const combinedClasses = `
    ${baseStyles} 
    ${variantStyles[variant]} 
    ${sizeStyles[size]} 
    ${isCircle ? 'p-0 justify-center' : ''} 
    ${className}
  `.trim();

  const content = (
    <>
      {IconComponent && (
        <IconComponent 
          size={iconSizes[size]} 
          className={`shrink-0 ${iconClassName}`} 
        />
      )}
      {/* Only show label if it's NOT a circle */}
      {!isCircle && label}
    </>
  );

  // Link or Button?
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button 
      ref={ref}
      type={type} 
      onClick={onClick} 
      className={combinedClasses}
      {...props}
    >
      {content}
    </button>
  );
});

Button.displayName = "Button";
