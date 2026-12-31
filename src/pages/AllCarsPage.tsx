import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import type { BodyType, Dictionary, Language } from '../types/showroom';
import {
  ALL_CARS,
  getAvailableBodyTypes,
  getBrands,
  getInventoryStats,
} from '../utils/catalog';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { CarCard } from '../components/CarCard';
import { LiquidButton } from '../components/LiquidButton';
import { Reveal } from '../components/Reveal';
import { ShowroomBanner } from '../components/ShowroomBanner';
import { SHOWROOM_MEDIA } from '../utils/media';

interface AllCarsPageProps {
  lang: Language;
  dict: Dictionary;
}

type SortKey = 'newest' | 'priceLow' | 'priceHigh' | 'mileageLow' | 'brandAZ';

export function AllCarsPage({ lang, dict }: AllCarsPageProps) {
  const isRtl = lang === 'ar';
  const brands = useMemo(() => getBrands(), []);
  const availableBodyTypes = useMemo(() => getAvailableBodyTypes(), []);
  const stats = useMemo(() => getInventoryStats(), []);

  const [query, setQuery] = useState('');
  const [brandSlug, setBrandSlug] = useState('');
  const [bodyType, setBodyType] = useState<'' | BodyType>('');
  const [minYear, setMinYear] = useState('');
  const [maxYear, setMaxYear] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [maxMileage, setMaxMileage] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('newest');

  useEffect(() => {
    document.title = dict.seo.carsTitle;
  }, [dict.seo.carsTitle]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const minY = minYear ? Number(minYear) : null;
    const maxY = maxYear ? Number(maxYear) : null;
    const minP = minPrice ? Number(minPrice) : null;
    const maxP = maxPrice ? Number(maxPrice) : null;
    const maxM = maxMileage ? Number(maxMileage) : null;

    const result = ALL_CARS.filter((car) => {
      if (brandSlug && car.brandSlug !== brandSlug) return false;
      if (bodyType && car.bodyType !== bodyType) return false;
      if (minY !== null && car.year < minY) return false;
      if (maxY !== null && car.year > maxY) return false;
      if (minP !== null && car.priceKwd < minP) return false;
      if (maxP !== null && car.priceKwd > maxP) return false;
      if (maxM !== null && car.km > maxM) return false;
      if (q) {
        const hay = `${car.brand} ${car.model} ${car.trim} ${car.year} ${car.bodyType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case 'priceLow':
          return a.priceKwd - b.priceKwd;
        case 'priceHigh':
          return b.priceKwd - a.priceKwd;
        case 'mileageLow':
          return a.km - b.km;
        case 'brandAZ':
          return a.brand.localeCompare(b.brand) || b.year - a.year;
        case 'newest':
        default:
          return b.year - a.year || a.km - b.km;
      }
    });

    return result;
  }, [query, brandSlug, bodyType, minYear, maxYear, minPrice, maxPrice, maxMileage, sortBy]);

  const resetAll = () => {
    setQuery('');
    setBrandSlug('');
    setBodyType('');
    setMinYear('');
    setMaxYear('');
    setMinPrice('');
    setMaxPrice('');
    setMaxMileage('');
    setSortBy('newest');
  };

  const controlClass =
    'w-full rounded-2xl border border-[#F3EBDD]/18 bg-[#0B0B0C]/65 px-3.5 py-2.5 text-sm text-[#F3EBDD] placeholder:text-[#F3EBDD]/45 focus:border-[#C8102E] focus:outline-none';

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B0B0C] pb-20 pt-28 text-[#F3EBDD] sm:pt-32">
      <AmbientBackdrop variant="dark" />
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal isRtl={isRtl}>
          <ShowroomBanner
            imageSrc={SHOWROOM_MEDIA.latestBanner}
            imageAlt={dict.pages.allCarsTitle}
            eyebrow={`${ALL_CARS.length} ${dict.labels.vehicles} · ${brands.length} ${dict.labels.brandsCount}`}
            title={dict.pages.allCarsTitle}
            subtitle={dict.pages.allCarsSubtitle}
            isRtl={isRtl}
          />
        </Reveal>

        {/* Glass Filter Bar */}
        <LiquidGlassCard variant="dark" tilt={false} className="mt-8 p-5 sm:p-6">
          {/* Dynamic body-type tabs (Pickup / Loader hidden while empty) */}
          <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-[#F3EBDD]/12 pb-4">
            <button
              type="button"
              onClick={() => setBodyType('')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                bodyType === ''
                  ? 'bg-[#C8102E] text-[#F3EBDD]'
                  : 'border border-[#F3EBDD]/18 bg-[#F3EBDD]/8 text-[#F3EBDD]/80 hover:bg-[#F3EBDD]/15'
              }`}
            >
              {dict.labels.all}
            </button>
            {availableBodyTypes.map((bt) => (
              <button
                key={bt}
                type="button"
                onClick={() => setBodyType(bt)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  bodyType === bt
                    ? 'bg-[#C8102E] text-[#F3EBDD]'
                    : 'border border-[#F3EBDD]/18 bg-[#F3EBDD]/8 text-[#F3EBDD]/80 hover:bg-[#F3EBDD]/15'
                }`}
              >
                {dict.bodyTypes[bt]}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="relative sm:col-span-2">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F3EBDD]/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.labels.searchPlaceholder}
                className={`${controlClass} ps-10`}
              />
            </div>

            {/* Brand */}
            <select
              value={brandSlug}
              onChange={(e) => setBrandSlug(e.target.value)}
              aria-label={dict.labels.brand}
              className={controlClass}
            >
              <option value="">
                {dict.labels.brand}: {dict.labels.all}
              </option>
              {brands.map((b) => (
                <option key={b.slug} value={b.slug} className="bg-[#0B0B0C]">
                  {b.name} ({b.count})
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label={dict.labels.sortBy}
              className={controlClass}
            >
              <option value="newest" className="bg-[#0B0B0C]">
                {dict.sortOptions.newest}
              </option>
              <option value="priceLow" className="bg-[#0B0B0C]">
                {dict.sortOptions.priceLow}
              </option>
              <option value="priceHigh" className="bg-[#0B0B0C]">
                {dict.sortOptions.priceHigh}
              </option>
              <option value="mileageLow" className="bg-[#0B0B0C]">
                {dict.sortOptions.mileageLow}
              </option>
              <option value="brandAZ" className="bg-[#0B0B0C]">
                {dict.sortOptions.brandAZ}
              </option>
            </select>

            {/* Year Range */}
            <input
              type="number"
              min={stats.oldestYear}
              max={stats.newestYear}
              value={minYear}
              onChange={(e) => setMinYear(e.target.value)}
              placeholder={`${dict.labels.minYear} (${stats.oldestYear})`}
              className={controlClass}
            />
            <input
              type="number"
              min={stats.oldestYear}
              max={stats.newestYear}
              value={maxYear}
              onChange={(e) => setMaxYear(e.target.value)}
              placeholder={`${dict.labels.maxYear} (${stats.newestYear})`}
              className={controlClass}
            />

            {/* Price Range */}
            <input
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder={dict.labels.minPrice}
              className={controlClass}
            />
            <input
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder={dict.labels.maxPrice}
              className={controlClass}
            />

            {/* Max Mileage */}
            <input
              type="number"
              min={0}
              step={5000}
              value={maxMileage}
              onChange={(e) => setMaxMileage(e.target.value)}
              placeholder={dict.labels.maxMileage}
              className={`${controlClass} sm:col-span-2 lg:col-span-2`}
            />

            <div className="flex items-center justify-between gap-3 sm:col-span-2">
              <span className="text-xs font-medium tabular-nums text-[#F3EBDD]/70">
                {dict.pages.showingCount
                  .replace('{count}', String(filtered.length))
                  .replace('{total}', String(ALL_CARS.length))}
              </span>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F3EBDD]/20 px-3.5 py-2 text-xs font-semibold text-[#F3EBDD]/85 transition-colors hover:border-[#C8102E] hover:text-[#C8102E]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{dict.cta.resetFilters}</span>
              </button>
            </div>
          </div>
        </LiquidGlassCard>

        {/* Duplicate owner verification note */}
        {stats.duplicateCount > 0 && (
          <p className="mt-5 text-xs text-[#F3EBDD]/55">
            {dict.pages.ownerNoteTitle}: {dict.pages.ownerNoteBody}
          </p>
        )}

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} lang={lang} dict={dict} variant="dark" />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center justify-center rounded-[24px] border border-[#F3EBDD]/14 bg-[#141416]/70 px-6 py-16 text-center">
            <h2 className="text-xl font-bold text-[#F3EBDD]">{dict.labels.noResults}</h2>
            <p className="mt-2 text-sm text-[#F3EBDD]/68">{dict.labels.noResultsHint}</p>
            <div className="mt-6">
              <LiquidButton type="button" variant="primary" onClick={resetAll}>
                {dict.cta.resetFilters}
              </LiquidButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
