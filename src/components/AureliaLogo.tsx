import React from 'react';

interface GladstoneLogoProps {
  className?: string;
  showText?: boolean;
  layout?: 'horizontal' | 'vertical';
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export default function GladstoneLogo({ 
  className = '', 
  showText = true,
  layout = 'horizontal',
  size = 'sm'
}: GladstoneLogoProps) {
  // Proportional height mapping
  const iconHeights = {
    xs: 'h-5 w-auto',
    sm: 'h-6 sm:h-7 w-auto',
    md: 'h-8 sm:h-9 w-auto',
    lg: 'h-12 sm:h-14 w-auto'
  };

  const textSizes = {
    xs: { title: 'text-xs font-semibold tracking-[0.18em]', sub: 'text-[6.5px] tracking-[0.22em]' },
    sm: { title: 'text-sm sm:text-base font-bold tracking-[0.16em]', sub: 'text-[7.5px] sm:text-[8px] tracking-[0.25em]' },
    md: { title: 'text-lg sm:text-xl font-bold tracking-[0.18em]', sub: 'text-[8.5px] sm:text-[9px] tracking-[0.28em]' },
    lg: { title: 'text-2xl sm:text-3xl font-bold tracking-[0.18em]', sub: 'text-[10px] sm:text-[11px] tracking-[0.32em]' }
  };

  return (
    <div className={`inline-flex items-center ${layout === 'vertical' ? 'flex-col text-center gap-1.5' : 'flex-row gap-2 sm:gap-2.5'} ${className}`}>
      {/* High-Precision Modern 'G' Architectural Emblem */}
      <svg 
        viewBox="0 0 100 100" 
        className={`${iconHeights[size]} shrink-0 select-none transition-transform duration-300 group-hover:scale-105`}
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gladstonePrimary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="gladstoneGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#9A7B38" />
          </linearGradient>
        </defs>

        {/* Outer Hexagonal Shield / Arch Structure */}
        <path
          d="M 50 12 L 84 28 L 84 72 L 50 88 L 16 72 L 16 28 Z"
          stroke="url(#gladstonePrimary)"
          strokeWidth="3.5"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Sculpted 'G' Architectural Monogram */}
        <path
          d="M 68 34 C 62 26 50 24 38 28 C 26 33 22 46 22 56 C 22 68 32 76 48 76 C 62 76 68 68 68 56 L 46 56"
          stroke="url(#gladstoneGold)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Roof line peak inside 'G' */}
        <path
          d="M 38 42 L 50 32 L 62 42"
          stroke="url(#gladstonePrimary)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Center Pillar Detail */}
        <line x1="50" y1="56" x2="50" y2="70" stroke="url(#gladstoneGold)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Brand Text Block */}
      {showText && (
        <div className={`flex flex-col ${layout === 'vertical' ? 'items-center' : 'items-start'} justify-center`}>
          <span className={`font-serif ${textSizes[size].title} text-slate-950 leading-none tracking-[0.16em]`}>
            GLADSTONE
          </span>
          <span className={`font-sans font-bold ${textSizes[size].sub} text-[#B38E46] uppercase leading-none mt-1`}>
            PROPERTIES LIMITED
          </span>
        </div>
      )}
    </div>
  );
}

// Export alias for backward compatibility
export { GladstoneLogo as AureliaLogo };


