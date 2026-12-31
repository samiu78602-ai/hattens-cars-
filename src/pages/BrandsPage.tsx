import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { getBrands } from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { BrandLogo } from '../components/BrandLogo';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { Reveal } from '../components/Reveal';
import { ShowroomBanner } from '../components/ShowroomBanner';
import { SHOWROOM_MEDIA } from '../utils/media';

interface BrandsPageProps {
  lang: Language;
  dict: Dictionary;
}

export function BrandsPage({ lang, dict }: BrandsPageProps) {
  const brands = getBrands();
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.title = dict.seo.brandsTitle;
  }, [dict.seo.brandsTitle]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B0B0C] pb-20 pt-28 text-[#F3EBDD] sm:pt-32">
      <AmbientBackdrop variant="dark" />
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal isRtl={isRtl}>
          <ShowroomBanner
            imageSrc={SHOWROOM_MEDIA.heroBanner}
            imageAlt={dict.pages.brandsTitle}
            eyebrow={`${brands.length} ${dict.labels.brandsCount}`}
            title={dict.pages.brandsTitle}
            subtitle={dict.pages.brandsSubtitle}
            isRtl={isRtl}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand, i) => (
            <Reveal key={brand.slug} delay={Math.min(i * 0.03, 0.25)} isRtl={isRtl}>
              <Link to={`/${lang}/brands/${brand.slug}`} className="block h-full">
                <LiquidGlassCard variant="dark" className="group flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex h-12 items-center">
                      <BrandLogo name={brand.name} logo={brand.logo} variant="dark" size="md" />
                    </div>
                    <p className="mt-4 text-xs tabular-nums text-[#F3EBDD]/65">
                      {brand.count} {dict.labels.vehicles} ·{' '}
                      {brand.bodyTypes.map((bt) => dict.bodyTypes[bt]).join(', ')}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#C8102E]">
                    <span>{dict.cta.browseBrand}</span>
                    {isRtl ? (
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    )}
                  </div>
                </LiquidGlassCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
