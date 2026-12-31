import React, { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { buildWhatsAppUrl, getInventoryStats } from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { LiquidButton } from '../components/LiquidButton';
import { CountUp } from '../components/CountUp';
import { Reveal } from '../components/Reveal';
import { ShowroomBanner } from '../components/ShowroomBanner';
import { SHOWROOM_MEDIA } from '../utils/media';

interface AboutPageProps {
  lang: Language;
  dict: Dictionary;
}

export function AboutPage({ lang, dict }: AboutPageProps) {
  const isRtl = lang === 'ar';
  const stats = getInventoryStats();
  const whatsappUrl = buildWhatsAppUrl(dict.whatsappTemplates.general);

  useEffect(() => {
    document.title = dict.seo.aboutTitle;
  }, [dict.seo.aboutTitle]);

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F3EBDD]">
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
        <AmbientBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl}>
            <ShowroomBanner
              imageSrc={SHOWROOM_MEDIA.heroBanner}
              imageAlt={dict.sections.aboutTitle}
              eyebrow={dict.labels.location}
              title={dict.sections.aboutTitle}
              subtitle={dict.sections.aboutLead}
              isRtl={isRtl}
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Reveal delay={0.05} isRtl={isRtl}>
              <LiquidGlassCard variant="dark" className="h-full p-7">
                <p className="text-4xl font-extrabold text-[#F3EBDD]">
                  <CountUp value={stats.totalCars} />
                </p>
                <p className="mt-2 text-sm text-[#F3EBDD]/68">{dict.labels.vehicles}</p>
              </LiquidGlassCard>
            </Reveal>
            <Reveal delay={0.1} isRtl={isRtl}>
              <LiquidGlassCard variant="dark" className="h-full p-7">
                <p className="text-4xl font-extrabold text-[#F3EBDD]">
                  <CountUp value={stats.totalBrands} />
                </p>
                <p className="mt-2 text-sm text-[#F3EBDD]/68">{dict.labels.brandsCount}</p>
              </LiquidGlassCard>
            </Reveal>
            <Reveal delay={0.15} isRtl={isRtl}>
              <LiquidGlassCard variant="dark" className="h-full p-7">
                <p className="text-4xl font-extrabold text-[#C8102E]">
                  <CountUp value={stats.newestYear} />
                </p>
                <p className="mt-2 text-sm text-[#F3EBDD]/68">{dict.labels.newestYear}</p>
              </LiquidGlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F3EBDD] py-16 text-[#0B0B0C] sm:py-20">
        <AmbientBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal isRtl={isRtl}>
              <LiquidGlassCard variant="light" className="h-full p-8">
                <h2 className="text-2xl font-extrabold">{dict.sections.aboutOfferTitle}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#0B0B0C]/76">
                  {dict.sections.aboutOfferBody}
                </p>
              </LiquidGlassCard>
            </Reveal>
            <Reveal delay={0.08} isRtl={isRtl}>
              <LiquidGlassCard variant="light" className="h-full p-8">
                <h2 className="text-2xl font-extrabold">{dict.sections.aboutVisitTitle}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#0B0B0C]/76">
                  {dict.sections.aboutVisitBody}
                </p>
              </LiquidGlassCard>
            </Reveal>
          </div>

          <p className="mt-8 text-xs text-[#0B0B0C]/62">{dict.sections.aboutLocationNote}</p>
          <p className="mt-2 text-xs text-[#0B0B0C]/55">
            {dict.labels.hoursEditable} · {dict.labels.emailEditable}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <LiquidButton as="link" to={`/${lang}/cars`} variant="primary">
              {dict.cta.viewCars}
            </LiquidButton>
            <LiquidButton
              as="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass-light"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{dict.cta.whatsapp}</span>
            </LiquidButton>
          </div>
        </div>
      </section>
    </div>
  );
}
