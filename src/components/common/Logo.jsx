import React from 'react';

const BRAND_TAGLINE_CLASS_NAME = 'text-[8px] min-[380px]:text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs font-mono font-extrabold tracking-[0.02em] sm:tracking-[0.04em] leading-tight mt-0.5 select-none whitespace-nowrap uppercase text-[#40536D] dark:text-[#AAB6D0]';

export default function Logo({ 
  className = '', 
  imgClassName = 'w-9 h-9 sm:w-11 sm:h-11 lg:w-[68px] lg:h-[68px]', 
  showText = true, 
  showTagline = true,
  tagline = 'EMBEDDED & EDGE AI',
  taglineClassName,
  href = '/', 
  _variant = 'default',
  onClick
}) {
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
      return;
    }
    if (href === '/' || href === '#') {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent('aiegx-navigate', { detail: '/' }));
    }
  };

  return (
    <a 
      href={href} 
      onClick={handleClick}
      className={`inline-flex items-center gap-2 sm:gap-3 lg:gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4F0] rounded-2xl p-0.5 ${className}`}
      aria-label="AIEGX Homepage"
    >
      {/* Official AIEGX Logo Mark: 64-72px on desktop, cleanly contained */}
      <div className="relative rounded-2xl overflow-hidden shadow-md shadow-[#3285FF]/20 group-hover:shadow-[#2DD4F0]/40 transition-all duration-300 transform group-hover:scale-105 flex-shrink-0 border border-white/10">
        <img 
          src="/images/aiegx-logo-official.png" 
          alt="AIEGX Logo" 
          className={`${imgClassName} object-contain rounded-2xl`}
        />
      </div>

      {/* Brand Wordmark & Compact Tagline */}
      {showText && (
        <div className="flex flex-col justify-center">
          <span className="aiegx-wordmark text-[1.2rem] sm:text-2xl lg:text-[1.85rem] tracking-wider leading-none select-none">
            AIEGX
          </span>
          {showTagline && (
            <span className={taglineClassName || BRAND_TAGLINE_CLASS_NAME}>
              {tagline}
            </span>
          )}
        </div>
      )}
    </a>
  );
}
