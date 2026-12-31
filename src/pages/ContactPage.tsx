import React, { useEffect } from 'react';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { BUSINESS, buildWhatsAppUrl } from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { ContactFormCard } from '../components/ContactFormCard';
import { ShowroomMap } from '../components/ShowroomMap';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  lang: Language;
  dict: Dictionary;
}

export function ContactPage({ lang, dict }: ContactPageProps) {
  const isRtl = lang === 'ar';
  const whatsappUrl = buildWhatsAppUrl(dict.whatsappTemplates.general);

  useEffect(() => {
    document.title = dict.seo.contactTitle;
  }, [dict.seo.contactTitle]);

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F3EBDD]">
      <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32">
        <AmbientBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl}>
            <h1 className="headline-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
              {dict.sections.contactTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#F3EBDD]/76">
              {dict.sections.contactSubtitle}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <LiquidGlassCard variant="dark" className="p-6">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-[#C8102E]" />
                  <div>
                    <p className="text-xs text-[#F3EBDD]/60">{dict.cta.callNow}</p>
                    <a
                      href={`tel:${BUSINESS.phoneRaw}`}
                      dir="ltr"
                      className="mt-1 block text-xl font-bold tabular-nums text-[#F3EBDD] hover:text-[#C8102E]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </LiquidGlassCard>

              <LiquidGlassCard variant="dark" className="p-6">
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 text-[#C8102E]" />
                  <div>
                    <p className="text-xs text-[#F3EBDD]/60">{dict.cta.whatsapp}</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="mt-1 block text-lg font-bold text-[#F3EBDD] hover:text-[#C8102E]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </LiquidGlassCard>

              <LiquidGlassCard variant="dark" className="p-6">
                <div className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-5 w-5 text-[#C8102E]" />
                  <div>
                    <p className="text-xs text-[#F3EBDD]/60">{dict.cta.instagram}</p>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="mt-1 block text-lg font-bold text-[#F3EBDD] hover:text-[#C8102E]"
                    >
                      {BUSINESS.instagramHandle}
                    </a>
                  </div>
                </div>
              </LiquidGlassCard>

              <LiquidGlassCard variant="dark" className="p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#C8102E]" />
                  <div>
                    <p className="text-xs text-[#F3EBDD]/60">{dict.sections.mapTitle}</p>
                    <p className="mt-1 text-base font-bold text-[#F3EBDD]">
                      {dict.labels.location}
                    </p>
                    <p className="mt-2 text-xs text-[#F3EBDD]/58">{dict.labels.hoursEditable}</p>
                    <p className="mt-1 text-xs text-[#F3EBDD]/58">{dict.labels.emailEditable}</p>
                  </div>
                </div>
              </LiquidGlassCard>
            </div>

            <div className="lg:col-span-7">
              <ContactFormCard lang={lang} dict={dict} variant="dark" />
            </div>
          </div>

          <div className="mt-10">
            <h2 className="mb-4 text-2xl font-extrabold">{dict.sections.mapTitle}</h2>
            <ShowroomMap lang={lang} dict={dict} variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
