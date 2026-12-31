import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { BodyType, Dictionary, Language } from '../types/showroom';
import { getBrandBySlug } from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { BrandLogo } from '../components/BrandLogo';
import { CarCard } from '../components/CarCard';
import { LiquidButton } from '../components/LiquidButton';
import { Reveal } from '../components/Reveal';
import { getBannerForBodyType } from '../utils/media';

interface BrandDetailPageProps {
  lang: Language;
  dict: Dictionary;
}

export function BrandDetailPage({ lang, dict }: BrandDetailPageProps) {
  const { brandSlug } = useParams();
  const brand = brandSlug ? getBrandBySlug(brandSlug) : undefined;
  const isRtl = lang === 'ar';
  const [selectedType, setSelectedType] = useState<'ALL' | BodyType>('ALL');

  useEffect(() => {
    setSelectedType('ALL');
    if (brand) {
      document.title = `${brand.name} – ${dict.brandName}`;
    }
  }, [brand, dict.brandName]);

  if (!brand) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0B0B0C] px-4 pt-24 text-center text-[#F3EBDD]">
        <h1 className="text-3xl font-extrabold">{dict.pages.notFoundTitle}</h1>
        <p className="mt-3 text-sm text-[#F3EBDD]/70">{dict.pages.notFoundBody}</p>
        <div className="mt-6">
          <LiquidButton as="link" to={`/${lang}/brands`} variant="primary">
            {dict.nav.brands}
          </LiquidButton>
        </div>
      </div>
    );
  }

  const visibleCars =
    selectedType === 'ALL' ? brand.cars : brand.cars.filter((c) => c.bodyType === selectedType);

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F3EBDD]">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
        <img
          src={getBannerForBodyType(brand.bodyTypes)}
          alt={brand.name}
          decoding="async"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/85 via-[#0B0B0C]/75 to-[#0B0B0C]"
        />
        <AmbientBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Link
            to={`/${lang}/brands`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#F3EBDD]/68 transition-colors hover:text-[#F3EBDD]"
          >
            {isRtl ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
            <span>{dict.nav.brands}</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <BrandLogo name={brand.name} logo={brand.logo} variant="dark" size="lg" />
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EBDD]/76">
                {dict.pages.brandIntroTemplate.replace('{brand}', brand.name)}
              </p>
            </div>
            <div className="text-start sm:text-end">
              <p className="text-4xl font-extrabold tabular-nums text-[#C8102E]">{brand.count}</p>
              <p className="text-xs text-[#F3EBDD]/65">{dict.labels.vehicles}</p>
            </div>
          </div>

          {/* Dynamic Category Tabs (only body types containing cars are rendered) */}
          {brand.bodyTypes.length > 1 && (
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedType('ALL')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedType === 'ALL'
                    ? 'bg-[#C8102E] text-[#F3EBDD]'
                    : 'border border-[#F3EBDD]/18 bg-[#F3EBDD]/8 text-[#F3EBDD]/80 hover:bg-[#F3EBDD]/16'
                }`}
              >
                {dict.labels.all} ({brand.count})
              </button>
              {brand.bodyTypes.map((bt) => {
                const count = brand.cars.filter((c) => c.bodyType === bt).length;
                return (
                  <button
                    key={bt}
                    type="button"
                    onClick={() => setSelectedType(bt)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      selectedType === bt
                        ? 'bg-[#C8102E] text-[#F3EBDD]'
                        : 'border border-[#F3EBDD]/18 bg-[#F3EBDD]/8 text-[#F3EBDD]/80 hover:bg-[#F3EBDD]/16'
                    }`}
                  >
                    {dict.bodyTypes[bt]} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Cars Grid (Cream alternating band) */}
      <section className="relative overflow-hidden bg-[#F3EBDD] py-16 text-[#0B0B0C] sm:py-20">
        <AmbientBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleCars.map((car, i) => (
              <Reveal key={car.id} delay={Math.min(i * 0.04, 0.25)} isRtl={isRtl}>
                <CarCard car={car} lang={lang} dict={dict} variant="light" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
