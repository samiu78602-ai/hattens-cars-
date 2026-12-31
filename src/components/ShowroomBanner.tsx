import React from 'react';
import { motion } from 'framer-motion';

interface ShowroomBannerProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  isRtl?: boolean;
  align?: 'start' | 'center';
  className?: string;
}

export function ShowroomBanner({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  children,
  isRtl = false,
  align = 'start',
  className = '',
}: ShowroomBannerProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-[#F3EBDD]/16 bg-[#0B0B0C] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.85)] ${className}`}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          isRtl
            ? 'bg-gradient-to-l from-[#0B0B0C]/92 via-[#0B0B0C]/62 to-[#0B0B0C]/20'
            : 'bg-gradient-to-r from-[#0B0B0C]/92 via-[#0B0B0C]/62 to-[#0B0B0C]/20'
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0B0C]/80 to-transparent"
      />

      <div
        className={`relative z-10 flex min-h-[260px] flex-col justify-center px-6 py-12 sm:min-h-[320px] sm:px-10 md:px-14 ${
          align === 'center' ? 'items-center text-center' : 'items-start text-start'
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={align === 'center' ? 'max-w-2xl' : 'max-w-xl'}
        >
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C8102E]">{eyebrow}</p>
          )}
          <h2 className="headline-balance mt-2.5 text-2xl font-extrabold tracking-tight text-[#F3EBDD] sm:text-3xl md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/78 sm:text-base">
              {subtitle}
            </p>
          )}
          {children && (
            <div
              className={`mt-6 flex flex-wrap gap-3 ${
                align === 'center' ? 'justify-center' : 'justify-start'
              }`}
            >
              {children}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
