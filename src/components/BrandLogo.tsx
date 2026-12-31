import React, { useState } from 'react';

interface BrandLogoProps {
  name: string;
  logo?: string;
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function slugFromName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function BrandEmblem({ slug, sizePx }: { slug: string; sizePx: number }) {
  const common = {
    width: sizePx,
    height: sizePx,
    viewBox: '0 0 40 40',
    fill: 'none',
    'aria-hidden': true as const,
    className: 'shrink-0',
  };

  switch (slug) {
    case 'bmw':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="10.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 9.5A10.5 10.5 0 0 1 30.5 20H20V9.5Z" fill="#C8102E" fillOpacity="0.9" />
          <path d="M20 30.5A10.5 10.5 0 0 1 9.5 20H20v10.5Z" fill="currentColor" fillOpacity="0.85" />
        </svg>
      );
    case 'mercedes-benz':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="16.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M20 5.5L22.2 19L33.5 28L20 21.8L6.5 28L17.8 19L20 5.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'land-rover':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="20" rx="17" ry="10.5" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="20" cy="20" rx="13.5" ry="7.2" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
          <path d="M11 21.5L15 18.5L29 21.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'lexus':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="20" rx="16.5" ry="12" stroke="currentColor" strokeWidth="2" />
          <path d="M22.5 9.5L13 24.5H29" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'jaguar':
      return (
        <svg {...common}>
          <rect x="4" y="9" width="32" height="22" rx="6" stroke="currentColor" strokeWidth="2" />
          <path d="M11 23C14 17 20 15 29 17C26 19.5 23 20.5 20.5 22.5C18 24.5 14 25 11 23Z" fill="currentColor" />
        </svg>
      );
    case 'chevrolet':
      return (
        <svg {...common}>
          <path
            d="M4 17H15V12.5H25V17H36L34 23H25V27.5H15V23H6L4 17Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M9 20H31" stroke="#C8102E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'nissan':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="14.5" stroke="currentColor" strokeWidth="2" strokeDasharray="36 10" />
          <rect x="4.5" y="16" width="31" height="8" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
          <line x1="10" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'honda':
      return (
        <svg {...common}>
          <path d="M7 9C7 7 9 6 20 6C31 6 33 7 33 9L31 30C30.5 32.5 28 34 20 34C12 34 9.5 32.5 9 30L7 9Z" stroke="currentColor" strokeWidth="2" />
          <path d="M14 12L15.5 28M26 12L24.5 28M15 21H25" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'geely':
      return (
        <svg {...common}>
          <path d="M7 9L20 5L33 9V22C33 28 27 32.5 20 35C13 32.5 7 28 7 22V9Z" stroke="currentColor" strokeWidth="2" />
          <path d="M11 16H29M11 23H29M20 9V31" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'mini':
      return (
        <svg {...common}>
          <path d="M3 16H12M28 16H37M5 20H11.5M28.5 20H35M7 24H12.5M27.5 24H33" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="20" cy="20" r="8.5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="4" fill="#C8102E" fillOpacity="0.88" />
        </svg>
      );
    case 'maserati':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="20" rx="12" ry="16" stroke="currentColor" strokeWidth="1.8" />
          <path d="M20 9V31M13.5 14V18.5C13.5 21 16 22 20 22C24 22 26.5 21 26.5 18.5V14M16 26H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'infiniti':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="20" rx="16.5" ry="11.5" stroke="currentColor" strokeWidth="2" />
          <path d="M13 28.5L20 12L27 28.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cadillac':
      return (
        <svg {...common}>
          <path d="M6 12H34V22C34 28 27.5 32.5 20 34.5C12.5 32.5 6 28 6 22V12Z" stroke="currentColor" strokeWidth="2" />
          <path d="M6 20H34M20 12V34" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
          <rect x="8" y="13.5" width="10" height="5" fill="#C8102E" fillOpacity="0.85" />
        </svg>
      );
    case 'dfm':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="15.5" stroke="currentColor" strokeWidth="2" />
          <path d="M11 22C13.5 14 21 12 29 14C24 16 22 19 20 24C18 19 15 18 11 22Z" fill="currentColor" />
        </svg>
      );
    case 'toyota':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="20" rx="16.5" ry="11.5" stroke="currentColor" strokeWidth="1.9" />
          <ellipse cx="20" cy="20" rx="6" ry="11.5" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="20" cy="15.5" rx="11.5" ry="4.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'porsche':
      return (
        <svg {...common}>
          <path d="M8 7H32V21C32 28.5 26 33 20 35C14 33 8 28.5 8 21V7Z" stroke="currentColor" strokeWidth="2" />
          <path d="M8 17H32M20 7V35" stroke="currentColor" strokeWidth="1.3" opacity="0.65" />
          <path d="M10 19H18V24H10Z" fill="#C8102E" fillOpacity="0.85" />
        </svg>
      );
    case 'volkswagen':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2" />
          <path d="M12 10L20 23L28 10M9 17L16 30L20 22L24 30L31 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'kia':
      return (
        <svg {...common}>
          <path d="M6 27V13L16 25V13M22 27L28 13L34 27" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mitsubishi':
      return (
        <svg {...common}>
          <path d="M20 7L24 14L20 21L16 14L20 7Z" fill="#C8102E" />
          <path d="M12 21L20 21L16 29L8 29L12 21Z" fill="currentColor" />
          <path d="M28 21L20 21L24 29L32 29L28 21Z" fill="currentColor" />
        </svg>
      );
    case 'haval':
      return (
        <svg {...common}>
          <rect x="6" y="11" width="28" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
          <path d="M14 15V25M26 15V25M14 20H26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'lynk-co':
      return (
        <svg {...common}>
          <rect x="5" y="11" width="13" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
          <rect x="22" y="11" width="13" height="18" rx="3" fill="#C8102E" fillOpacity="0.9" />
        </svg>
      );
    case 'forthing':
      return (
        <svg {...common}>
          <path d="M9 8L20 5L31 8L29 24C28 29 24.5 32.5 20 35C15.5 32.5 12 29 11 24L9 8Z" stroke="currentColor" strokeWidth="2" />
          <path d="M15 15H25L22 22H16L15 27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="2" />
          <path d="M12 20H28" stroke="#C8102E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function BrandLogo({
  name,
  logo,
  variant = 'dark',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const [failed, setFailed] = useState(!logo);
  const slug = slugFromName(name);

  const sizeMap = {
    sm: { icon: 22, text: 'text-xs font-extrabold tracking-[0.06em]' },
    md: { icon: 30, text: 'text-base font-extrabold tracking-[0.05em]' },
    lg: { icon: 42, text: 'text-2xl md:text-3xl font-extrabold tracking-[0.04em]' },
  };

  const imgHeights = {
    sm: 'h-6 max-w-[96px]',
    md: 'h-9 max-w-[132px]',
    lg: 'h-12 max-w-[180px]',
  };

  if (!failed && logo) {
    return (
      <img
        src={logo}
        alt={name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`object-contain ${imgHeights[size]} ${
          variant === 'dark' ? 'brightness-0 invert opacity-92' : ''
        } ${className}`}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap ${
        variant === 'dark' ? 'text-[#F3EBDD]' : 'text-[#0B0B0C]'
      } ${className}`}
    >
      <BrandEmblem slug={slug} sizePx={sizeMap[size].icon} />
      <span className={sizeMap[size].text}>{name}</span>
    </span>
  );
}
