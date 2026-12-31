import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { BrandSummary, Dictionary, Language } from '../types/showroom';
import { BrandLogo } from './BrandLogo';
import { CarCard } from './CarCard';

interface BrandSliderProps {
  brand: BrandSummary;
  lang: Language;
  dict: Dictionary;
  variant?: 'dark' | 'light';
}

export function BrandSlider({ brand, lang, dict, variant = 'dark' }: BrandSliderProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const isRtl = lang === 'ar';
  const isLight = variant === 'light';

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 380);
    const sign = direction === 'next' ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    el.scrollBy({ left: distance * sign, behavior: 'smooth' });
  };

  return (
    <div className="py-8 first:pt-2 last:pb-2">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <BrandLogo name={brand.name} logo={brand.logo} variant={variant} size="md" />
          <span
            className={`text-xs font-medium tabular-nums ${
              isLight ? 'text-[#0B0B0C]/60' : 'text-[#F3EBDD]/60'
            }`}
          >
            · {brand.count} {dict.labels.vehicles}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {brand.cars.length > 2 && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollByStep('prev')}
                aria-label="Previous"
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  isLight
                    ? 'border-[#0B0B0C]/16 text-[#0B0B0C] hover:border-[#C8102E] hover:text-[#C8102E]'
                    : 'border-[#F3EBDD]/20 text-[#F3EBDD] hover:border-[#C8102E] hover:text-[#C8102E]'
                }`}
              >
                {isRtl ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => scrollByStep('next')}
                aria-label="Next"
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  isLight
                    ? 'border-[#0B0B0C]/16 text-[#0B0B0C] hover:border-[#C8102E] hover:text-[#C8102E]'
                    : 'border-[#F3EBDD]/20 text-[#F3EBDD] hover:border-[#C8102E] hover:text-[#C8102E]'
                }`}
              >
                {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
            </div>
          )}

          <Link
            to={`/${lang}/brands/${brand.slug}`}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              isLight
                ? 'border-[#0B0B0C]/18 text-[#0B0B0C] hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-[#F3EBDD]'
                : 'border-[#F3EBDD]/22 text-[#F3EBDD] hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-[#F3EBDD]'
            }`}
          >
            <span>{dict.cta.viewAll}</span>
            {isRtl ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
          </Link>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
      >
        {brand.cars.map((car) => (
          <div
            key={car.id}
            className="w-[84vw] max-w-[330px] shrink-0 snap-start sm:w-[320px] lg:w-[340px]"
          >
            <CarCard car={car} lang={lang} dict={dict} variant={variant} />
          </div>
        ))}
      </div>
    </div>
  );
}
