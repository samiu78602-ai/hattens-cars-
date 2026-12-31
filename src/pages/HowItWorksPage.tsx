import React, { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { buildWhatsAppUrl } from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { LiquidButton } from '../components/LiquidButton';
import { Reveal } from '../components/Reveal';

interface HowItWorksPageProps {
  lang: Language;
  dict: Dictionary;
}

export function HowItWorksPage({ lang, dict }: HowItWorksPageProps) {
  const isRtl = lang === 'ar';
  const whatsappUrl = buildWhatsAppUrl(dict.whatsappTemplates.general);

  useEffect(() => {
    document.title = dict.seo.howTitle;
  }, [dict.seo.howTitle]);

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F3EBDD]">
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
        <AmbientBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl}>
            <h1 className="headline-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
              {dict.sections.howItWorksTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#F3EBDD]/76 sm:text-lg">
              {dict.sections.howItWorksSubtitle}
            </p>
            <p className="mt-3 text-xs font-medium text-[#C8102E]">
              {dict.sections.howItWorksEditableNote}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08} isRtl={isRtl}>
                <LiquidGlassCard variant="dark" className="h-full p-7">
                  <span className="text-3xl font-extrabold tabular-nums text-[#C8102E]">
                    {step.number}
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-[#F3EBDD]">{step.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/74">
                    {step.description}
                  </p>
                </LiquidGlassCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <LiquidButton as="link" to={`/${lang}/cars`} variant="primary">
              {dict.cta.viewCars}
            </LiquidButton>
            <LiquidButton
              as="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass-dark"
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
