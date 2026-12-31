import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Phone,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import {
  BUSINESS,
  buildCarWhatsAppUrl,
  formatKm,
  formatPrice,
  getCarById,
  getCarTitle,
  getSimilarCars,
} from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { CarPhoto } from '../components/CarPhoto';
import { CarCard } from '../components/CarCard';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { LiquidButton } from '../components/LiquidButton';
import { Reveal } from '../components/Reveal';

interface CarDetailPageProps {
  lang: Language;
  dict: Dictionary;
}

export function CarDetailPage({ lang, dict }: CarDetailPageProps) {
  const { carId } = useParams();
  const car = carId ? getCarById(carId) : undefined;
  const isRtl = lang === 'ar';

  const [photoIdx, setPhotoIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setPhotoIdx(0);
    setZoomed(false);
    setLightboxOpen(false);
    if (car) {
      document.title = `${getCarTitle(car)} ${car.year} – ${dict.brandName}`;
    }
  }, [car, dict.brandName]);

  if (!car) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0B0B0C] px-4 pt-24 text-center text-[#F3EBDD]">
        <h1 className="text-3xl font-extrabold">{dict.pages.notFoundTitle}</h1>
        <p className="mt-3 text-sm text-[#F3EBDD]/70">{dict.pages.notFoundBody}</p>
        <div className="mt-6">
          <LiquidButton as="link" to={`/${lang}/cars`} variant="primary">
            {dict.cta.backToCars}
          </LiquidButton>
        </div>
      </div>
    );
  }

  const photos = car.photos.length > 0 ? car.photos : [''];
  const currentSrc = photos[photoIdx] ?? photos[0];
  const whatsappUrl = buildCarWhatsAppUrl(car, lang, dict);
  const similarCars = getSimilarCars(car, 4);

  const statusLabel =
    car.status === 'available'
      ? dict.labels.available
      : car.status === 'reserved'
      ? dict.labels.reserved
      : dict.labels.sold;

  const specs: Array<{ label: string; value: string }> = [
    { label: dict.labels.brand, value: car.brand },
    { label: dict.labels.bodyType, value: dict.bodyTypes[car.bodyType] },
    { label: dict.labels.year, value: String(car.year) },
    { label: dict.labels.mileage, value: formatKm(car.km, lang, dict) },
    { label: dict.labels.status, value: statusLabel },
  ];

  if (car.transmission) specs.push({ label: dict.labels.transmission, value: car.transmission });
  if (car.fuel) specs.push({ label: dict.labels.fuel, value: car.fuel });
  if (car.color) specs.push({ label: dict.labels.color, value: car.color });

  const prevPhoto = () => setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
  const nextPhoto = () => setPhotoIdx((i) => (i + 1) % photos.length);

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F3EBDD]">
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
        <AmbientBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/${lang}/cars`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#F3EBDD]/70 transition-colors hover:text-[#F3EBDD]"
            >
              {isRtl ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
              <span>{dict.cta.backToCars}</span>
            </Link>
            <Link
              to={`/${lang}/brands/${car.brandSlug}`}
              className="text-xs font-semibold text-[#C8102E] hover:underline"
            >
              {car.brand}
            </Link>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
            {/* Gallery Column */}
            <div className="lg:col-span-7">
              <LiquidGlassCard variant="dark" tilt={false} className="p-3 sm:p-4">
                <div className="relative overflow-hidden rounded-[18px]">
                  <motion.div
                    animate={{ scale: zoomed ? 1.45 : 1 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className={zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}
                    onClick={() => setZoomed((z) => !z)}
                  >
                    <CarPhoto
                      car={car}
                      src={currentSrc}
                      dict={dict}
                      variant="dark"
                      aspectClass="aspect-[16/10]"
                      priority
                    />
                  </motion.div>

                  <div className="absolute end-3 top-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setZoomed((z) => !z)}
                      aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBDD]/24 bg-[#0B0B0C]/70 text-[#F3EBDD] backdrop-blur-md transition-colors hover:bg-[#C8102E]"
                    >
                      {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Full screen"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBDD]/24 bg-[#0B0B0C]/70 text-[#F3EBDD] backdrop-blur-md transition-colors hover:bg-[#C8102E]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>

                  {photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prevPhoto}
                        aria-label="Previous photo"
                        className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F3EBDD]/24 bg-[#0B0B0C]/70 text-[#F3EBDD] backdrop-blur-md transition-colors hover:bg-[#C8102E]"
                      >
                        {isRtl ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
                      </button>
                      <button
                        type="button"
                        onClick={nextPhoto}
                        aria-label="Next photo"
                        className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F3EBDD]/24 bg-[#0B0B0C]/70 text-[#F3EBDD] backdrop-blur-md transition-colors hover:bg-[#C8102E]"
                      >
                        {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                      </button>
                    </>
                  )}
                </div>

                {photos.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {photos.map((p, i) => (
                      <button
                        key={`${p}-${i}`}
                        type="button"
                        onClick={() => {
                          setPhotoIdx(i);
                          setZoomed(false);
                        }}
                        className={`w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                          i === photoIdx ? 'border-[#C8102E]' : 'border-transparent opacity-65 hover:opacity-100'
                        }`}
                      >
                        <CarPhoto car={car} src={p} dict={dict} showCaption={false} aspectClass="aspect-[16/10]" />
                      </button>
                    ))}
                  </div>
                )}
              </LiquidGlassCard>
            </div>

            {/* Purchase & Specs Column */}
            <div className="lg:col-span-5">
              <LiquidGlassCard variant="dark" tilt={false} className="p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.1em] text-[#C8102E]">
                  {car.brand} · {dict.bodyTypes[car.bodyType]}
                </p>
                <h1 className="headline-balance mt-2 text-3xl font-extrabold tracking-tight text-[#F3EBDD] sm:text-4xl">
                  {getCarTitle(car)}
                </h1>
                <p className="mt-2 text-sm tabular-nums text-[#F3EBDD]/68">
                  {car.year} · {formatKm(car.km, lang, dict)}
                </p>

                {car.possibleDuplicate && (
                  <p className="mt-4 rounded-2xl border border-[#C8102E]/40 bg-[#C8102E]/12 px-4 py-2.5 text-xs font-medium text-[#F3EBDD]">
                    {dict.labels.possibleDuplicate}
                  </p>
                )}

                <div className="mt-6 border-y border-[#F3EBDD]/14 py-5">
                  <p className="text-xs text-[#F3EBDD]/60">{dict.labels.price}</p>
                  <p className="mt-1 text-4xl font-extrabold tabular-nums text-[#F3EBDD]">
                    {formatPrice(car.priceKwd, lang, dict)}
                  </p>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <LiquidButton
                    as="a"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{dict.cta.whatsapp}</span>
                  </LiquidButton>
                  <LiquidButton
                    as="a"
                    href={`tel:${BUSINESS.phoneRaw}`}
                    variant="glass-dark"
                    className="w-full"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{dict.cta.callNow}</span>
                  </LiquidButton>
                </div>

                <div className="mt-8">
                  <h2 className="text-sm font-bold text-[#F3EBDD]">
                    {dict.sections.specificationsTitle}
                  </h2>
                  <dl className="mt-3 divide-y divide-[#F3EBDD]/10">
                    {specs.map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                        <dt className="text-[#F3EBDD]/62">{row.label}</dt>
                        <dd className="font-semibold tabular-nums text-[#F3EBDD]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {car.features && car.features.length > 0 && (
                  <div className="mt-6 border-t border-[#F3EBDD]/12 pt-5">
                    <h2 className="text-sm font-bold text-[#F3EBDD]">{dict.labels.features}</h2>
                    <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#F3EBDD]/78 sm:grid-cols-2">
                      {car.features.map((feat) => (
                        <li key={feat}>· {feat}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="mt-6 text-xs text-[#F3EBDD]/52">{dict.sections.aboutLocationNote}</p>
              </LiquidGlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Cars (Cream) */}
      {similarCars.length > 0 && (
        <section className="relative overflow-hidden bg-[#F3EBDD] py-16 text-[#0B0B0C] sm:py-20">
          <AmbientBackdrop variant="light" />
          <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <Reveal isRtl={isRtl}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-3xl font-extrabold tracking-tight">
                  {dict.sections.similarTitle}
                </h2>
                <LiquidButton as="link" to={`/${lang}/cars`} variant="ghost-light">
                  {dict.cta.viewSimilar}
                </LiquidButton>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similarCars.map((sc) => (
                <CarCard key={sc.id} car={sc} lang={lang} dict={dict} variant="light" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B0B0C]/92 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full screen"
              className="fixed end-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F3EBDD]/24 bg-[#141416] text-[#F3EBDD] hover:bg-[#C8102E]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="w-full max-w-5xl">
              <CarPhoto
                car={car}
                src={currentSrc}
                dict={dict}
                variant="dark"
                aspectClass="aspect-[16/10]"
                priority
              />
              <p className="mt-4 text-center text-sm font-semibold text-[#F3EBDD]">
                {getCarTitle(car)} ({car.year})
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
