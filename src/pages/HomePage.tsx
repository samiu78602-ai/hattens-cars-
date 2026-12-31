import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import {
  BUSINESS,
  buildWhatsAppUrl,
  getBrands,
  getInventoryStats,
  getLatestCars,
} from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { LiquidButton } from '../components/LiquidButton';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { BrandLogo } from '../components/BrandLogo';
import { CarCard } from '../components/CarCard';
import { BrandSlider } from '../components/BrandSlider';
import { CountUp } from '../components/CountUp';
import { Reveal } from '../components/Reveal';
import { ShowroomMap } from '../components/ShowroomMap';
import { ContactFormCard } from '../components/ContactFormCard';
import { ShowroomBanner } from '../components/ShowroomBanner';
import { SHOWROOM_MEDIA } from '../utils/media';

interface HomePageProps {
  lang: Language;
  dict: Dictionary;
}

export function HomePage({ lang, dict }: HomePageProps) {
  const isRtl = lang === 'ar';
  const brands = getBrands();
  const latestCars = getLatestCars(8);
  const stats = getInventoryStats();
  const whatsappUrl = buildWhatsAppUrl(dict.whatsappTemplates.general);
  const words = dict.hero.headline.split(' ');

  useEffect(() => {
    document.title = dict.seo.homeTitle;
  }, [dict.seo.homeTitle]);

  return (
    <div className="w-full overflow-x-clip">
      {/* 2. Animated Hero (Black) */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0B0B0C] pb-16 pt-28 sm:pt-32">
        <img
          src={SHOWROOM_MEDIA.heroBanner}
          alt={dict.brandName}
          decoding="async"
          referrerPolicy="no-referrer"
          className="ha-hero-ambient pointer-events-none absolute inset-0 h-full w-full object-cover opacity-72"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#0B0B0C]/92 via-[#0B0B0C]/68 to-[#0B0B0C]/32'
              : 'bg-gradient-to-r from-[#0B0B0C]/92 via-[#0B0B0C]/68 to-[#0B0B0C]/32'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/45"
        />
        {/* Subtle studio light floor reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F3EBDD]/20 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#F3EBDD]/72"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
                <span>{dict.hero.kicker}</span>
              </motion.p>

              <h1 className="headline-balance mt-5 text-[clamp(2.35rem,5.4vw,4.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#F3EBDD]">
                {words.map((word, idx) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.065,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="me-[0.26em] inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[#F3EBDD]/76 sm:text-lg"
              >
                {dict.hero.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <LiquidButton as="link" to={`/${lang}/cars`} variant="primary">
                  <span>{dict.cta.viewCars}</span>
                  {isRtl ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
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
              </motion.div>
            </div>

            {/* Real Showroom Figures Glass Card */}
            <motion.div
              initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <LiquidGlassCard variant="dark" className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[#F3EBDD]/60">{dict.hero.statsCaption}</p>
                <div className="mt-6 grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-4xl font-extrabold text-[#F3EBDD]">
                      <CountUp value={stats.totalCars} />
                    </p>
                    <p className="mt-1 text-xs text-[#F3EBDD]/68">{dict.labels.vehicles}</p>
                  </div>
                  <div>
                    <p className="text-4xl font-extrabold text-[#F3EBDD]">
                      <CountUp value={stats.totalBrands} />
                    </p>
                    <p className="mt-1 text-xs text-[#F3EBDD]/68">{dict.labels.brandsCount}</p>
                  </div>
                </div>
                <div className="mt-6 border-t border-[#F3EBDD]/14 pt-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs text-[#F3EBDD]/65">{dict.labels.newestYear}</span>
                    <span className="text-2xl font-extrabold tabular-nums text-[#C8102E]">
                      <CountUp value={stats.newestYear} durationMs={850} />
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#F3EBDD]/55">
                    {dict.labels.location}
                  </p>
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Brand Logo Section (Cream) */}
      <section className="relative overflow-hidden bg-[#F3EBDD] py-20 text-[#0B0B0C] sm:py-24">
        <AmbientBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C8102E]">
                  {dict.sections.brandsEyebrow}
                </p>
                <h2 className="headline-balance mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {dict.sections.brandsTitle}
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-[#0B0B0C]/70 sm:text-base">
                  {dict.sections.brandsSubtitle}
                </p>
              </div>
              <LiquidButton as="link" to={`/${lang}/brands`} variant="ghost-light">
                <span>{dict.cta.viewAll}</span>
                {isRtl ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </LiquidButton>
            </div>
          </Reveal>
        </div>

        {/* Endless Marquee pausing on hover */}
        <div className="ha-marquee relative z-10 mt-10 overflow-hidden py-3">
          <div className="ha-marquee-track gap-4 px-2">
            {[...brands, ...brands].map((brand, idx) => (
              <Link
                key={`${brand.slug}-${idx}`}
                to={`/${lang}/brands/${brand.slug}`}
                className="shrink-0"
              >
                <div className="liquid-glass-light flex h-20 min-w-[170px] flex-col items-center justify-center gap-1 px-6 transition-transform duration-200 hover:-translate-y-0.5">
                  <BrandLogo name={brand.name} logo={brand.logo} variant="light" size="sm" />
                  <span className="text-[11px] font-medium tabular-nums text-[#0B0B0C]/58">
                    {brand.count} {dict.labels.vehicles}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Complete clickable brand glass grid */}
        <div className="relative z-10 mx-auto mt-10 max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {brands.map((brand, i) => (
              <Reveal key={brand.slug} delay={Math.min(i * 0.025, 0.3)} isRtl={isRtl}>
                <Link to={`/${lang}/brands/${brand.slug}`} className="block h-full">
                  <LiquidGlassCard
                    variant="light"
                    className="flex h-24 flex-col items-center justify-center gap-1.5 p-4 text-center"
                  >
                    <BrandLogo name={brand.name} logo={brand.logo} variant="light" size="sm" />
                    <span className="text-[11px] font-medium tabular-nums text-[#0B0B0C]/62">
                      {brand.count} {dict.labels.vehicles}
                    </span>
                  </LiquidGlassCard>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Latest Cars (Black) */}
      <section className="relative overflow-hidden bg-[#0B0B0C] py-20 text-[#F3EBDD] sm:py-24">
        <AmbientBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl} className="mb-12">
            <ShowroomBanner
              imageSrc={SHOWROOM_MEDIA.latestBanner}
              imageAlt={dict.sections.latestTitle}
              eyebrow={dict.labels.newestYear}
              title={dict.sections.latestTitle}
              subtitle={dict.sections.latestSubtitle}
              isRtl={isRtl}
            >
              <LiquidButton as="link" to={`/${lang}/cars`} variant="primary">
                <span>{dict.cta.viewCars}</span>
                {isRtl ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </LiquidButton>
            </ShowroomBanner>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestCars.map((car, i) => (
              <Reveal key={car.id} delay={Math.min(i * 0.04, 0.28)} isRtl={isRtl}>
                <CarCard car={car} lang={lang} dict={dict} variant="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Separate Section for Every Brand (Alternating Cream / Black) */}
      <section className="relative overflow-hidden bg-[#F3EBDD] py-20 text-[#0B0B0C] sm:py-24">
        <AmbientBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl}>
            <div className="mb-8 border-b border-[#0B0B0C]/12 pb-6">
              <h2 className="headline-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
                {dict.sections.byBrandTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-[#0B0B0C]/70 sm:text-base">
                {dict.sections.byBrandSubtitle}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative z-10">
          {brands.map((brand, idx) => {
            const isLight = idx % 2 === 0;
            return (
              <div
                key={brand.slug}
                className={`relative overflow-hidden py-8 ${
                  isLight ? 'bg-[#F3EBDD] text-[#0B0B0C]' : 'bg-[#0B0B0C] text-[#F3EBDD]'
                }`}
              >
                <AmbientBackdrop variant={isLight ? 'light' : 'dark'} />
                <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
                  <Reveal isRtl={isRtl}>
                    <BrandSlider
                      brand={brand}
                      lang={lang}
                      dict={dict}
                      variant={isLight ? 'light' : 'dark'}
                    />
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. How It Works (Cream) */}
      <section className="relative overflow-hidden bg-[#F3EBDD] py-20 text-[#0B0B0C] sm:py-24">
        <AmbientBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="headline-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {dict.sections.howItWorksTitle}
                </h2>
                <p className="mt-3 max-w-2xl text-sm text-[#0B0B0C]/72 sm:text-base">
                  {dict.sections.howItWorksSubtitle}
                </p>
              </div>
              <span className="text-xs font-medium text-[#0B0B0C]/55">
                {dict.sections.howItWorksEditableNote}
              </span>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.06} isRtl={isRtl}>
                <LiquidGlassCard variant="light" className="h-full p-6">
                  <span className="text-sm font-extrabold tabular-nums text-[#C8102E]">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0B0B0C]">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0B0B0C]/72">
                    {step.description}
                  </p>
                </LiquidGlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. About (Black) */}
      <section className="relative overflow-hidden bg-[#0B0B0C] py-20 text-[#F3EBDD] sm:py-24">
        <AmbientBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal isRtl={isRtl} className="lg:col-span-6">
              <h2 className="headline-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
                {dict.sections.aboutTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F3EBDD]/78 sm:text-lg">
                {dict.sections.aboutLead}
              </p>
              <p className="mt-4 text-xs text-[#F3EBDD]/58">{dict.sections.aboutLocationNote}</p>
              <div className="mt-7">
                <LiquidButton as="link" to={`/${lang}/about`} variant="glass-dark">
                  <span>{dict.nav.about}</span>
                  {isRtl ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </LiquidButton>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              <Reveal delay={0.08} isRtl={isRtl}>
                <LiquidGlassCard variant="dark" className="h-full p-6">
                  <h3 className="text-lg font-bold text-[#F3EBDD]">
                    {dict.sections.aboutOfferTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">
                    {dict.sections.aboutOfferBody}
                  </p>
                </LiquidGlassCard>
              </Reveal>
              <Reveal delay={0.14} isRtl={isRtl}>
                <LiquidGlassCard variant="dark" className="h-full p-6">
                  <h3 className="text-lg font-bold text-[#F3EBDD]">
                    {dict.sections.aboutVisitTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">
                    {dict.sections.aboutVisitBody}
                  </p>
                </LiquidGlassCard>
              </Reveal>
            </div>
          </div>

          <Reveal isRtl={isRtl} className="mt-14">
            <ShowroomBanner
              imageSrc={SHOWROOM_MEDIA.suvDarkBanner}
              imageAlt={dict.labels.location}
              eyebrow={dict.labels.location}
              title={isRtl ? 'عاين سيارتك القادمة في العارضية' : 'Inspect Your Next Drive in Ardiya'}
              subtitle={dict.sections.contactSubtitle}
              isRtl={isRtl}
            >
              <LiquidButton
                as="a"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{dict.cta.whatsapp}</span>
              </LiquidButton>
              <LiquidButton as="link" to={`/${lang}/cars`} variant="glass-dark">
                <span>{dict.cta.viewCars}</span>
              </LiquidButton>
            </ShowroomBanner>
          </Reveal>
        </div>
      </section>

      {/* 8. Contact Details & Map (Cream) */}
      <section className="relative overflow-hidden bg-[#F3EBDD] py-20 text-[#0B0B0C] sm:py-24">
        <AmbientBackdrop variant="light" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal isRtl={isRtl}>
            <h2 className="headline-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
              {dict.sections.contactTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#0B0B0C]/72 sm:text-base">
              {dict.sections.contactSubtitle}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <LiquidGlassCard variant="light" className="p-5">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B0B0C]/60">{dict.cta.callNow}</p>
                      <a
                        href={`tel:${BUSINESS.phoneRaw}`}
                        dir="ltr"
                        className="mt-1 block text-lg font-bold tabular-nums text-[#0B0B0C] hover:text-[#C8102E]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </LiquidGlassCard>

                <LiquidGlassCard variant="light" className="p-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B0B0C]/60">{dict.sections.mapTitle}</p>
                      <p className="mt-1 text-base font-bold text-[#0B0B0C]">
                        {dict.labels.location}
                      </p>
                      <p className="mt-1 text-xs text-[#0B0B0C]/55">{dict.labels.hoursEditable}</p>
                    </div>
                  </div>
                </LiquidGlassCard>

                <LiquidGlassCard variant="light" className="p-5">
                  <div className="flex items-start gap-3">
                    <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
                    <div>
                      <p className="text-xs font-semibold text-[#0B0B0C]/60">{dict.cta.instagram}</p>
                      <a
                        href={BUSINESS.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="mt-1 block text-base font-bold text-[#0B0B0C] hover:text-[#C8102E]"
                      >
                        {BUSINESS.instagramHandle}
                      </a>
                    </div>
                  </div>
                </LiquidGlassCard>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactFormCard lang={lang} dict={dict} variant="light" />
            </div>
          </div>

          <div className="mt-8">
            <ShowroomMap lang={lang} dict={dict} variant="light" />
          </div>
        </div>
      </section>
    </div>
  );
}
