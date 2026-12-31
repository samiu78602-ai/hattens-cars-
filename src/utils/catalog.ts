import rawCars from '../data/cars.json';
import enDict from '../data/en.json';
import arDict from '../data/ar.json';
import type { BodyType, BrandSummary, CarRecord, Dictionary, Language } from '../types/showroom';

export const BUSINESS = {
  phoneRaw: '+96551198833',
  phoneDisplay: '+965 5119 8833',
  whatsappNumber: '96551198833',
  instagramHandle: '@hetteen_auto',
  instagramUrl: 'https://www.instagram.com/hetteen_auto',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Ardiya+Farwaniya+Kuwait',
};

export const BODY_TYPE_ORDER: BodyType[] = [
  'Sedan',
  'SUV',
  'Hatchback',
  'Coupe',
  'Pickup',
  'Loader / Truck',
];

export const ALL_CARS: CarRecord[] = rawCars as CarRecord[];

export function getDictionary(lang: Language): Dictionary {
  return lang === 'ar' ? (arDict as Dictionary) : (enDict as Dictionary);
}

export function getCarTitle(car: CarRecord): string {
  return [car.brand, car.model, car.trim].filter(Boolean).join(' ');
}

export function getCarShortTitle(car: CarRecord): string {
  return [car.model, car.trim].filter(Boolean).join(' ');
}

export function formatNumber(n: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'en-US' : 'en-US').format(n);
}

export function formatPrice(priceKwd: number, lang: Language, dict: Dictionary): string {
  return `${formatNumber(priceKwd, lang)} ${dict.labels.kwd}`;
}

export function formatKm(km: number, lang: Language, dict: Dictionary): string {
  return `${formatNumber(km, lang)} ${dict.labels.km}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCarWhatsAppUrl(car: CarRecord, lang: Language, dict: Dictionary): string {
  const msg = dict.whatsappTemplates.carInquiry
    .replace('{car}', getCarTitle(car))
    .replace('{year}', String(car.year))
    .replace('{km}', formatNumber(car.km, lang))
    .replace('{price}', formatNumber(car.priceKwd, lang));
  return buildWhatsAppUrl(msg);
}

export function getBrands(): BrandSummary[] {
  const buckets: Record<string, BrandSummary> = {};
  const order: string[] = [];

  for (const car of ALL_CARS) {
    if (!buckets[car.brandSlug]) {
      order.push(car.brandSlug);
      buckets[car.brandSlug] = {
        name: car.brand,
        slug: car.brandSlug,
        logo: `/logos/${car.brandSlug}.png`,
        count: 0,
        bodyTypes: [],
        cars: [],
      };
    }
    const b = buckets[car.brandSlug];
    b.count += 1;
    b.cars.push(car);
    if (!b.bodyTypes.includes(car.bodyType)) {
      b.bodyTypes.push(car.bodyType);
    }
  }

  return order.map((slug) => {
    const b = buckets[slug];
    b.bodyTypes.sort((a, c) => BODY_TYPE_ORDER.indexOf(a) - BODY_TYPE_ORDER.indexOf(c));
    return b;
  });
}

export function getBrandBySlug(slug: string): BrandSummary | undefined {
  return getBrands().find((b) => b.slug === slug);
}

export function getCarById(id: string): CarRecord | undefined {
  return ALL_CARS.find((c) => c.id === id);
}

export function getLatestCars(limit = 10): CarRecord[] {
  return [...ALL_CARS]
    .sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return a.km - b.km;
    })
    .slice(0, limit);
}

export function getAvailableBodyTypes(cars: CarRecord[] = ALL_CARS): BodyType[] {
  return BODY_TYPE_ORDER.filter((bt) => cars.some((c) => c.bodyType === bt));
}

export function getSimilarCars(car: CarRecord, limit = 4): CarRecord[] {
  return ALL_CARS.filter((c) => c.id !== car.id)
    .map((c) => {
      let score = 0;
      if (c.bodyType === car.bodyType) score += 3;
      if (c.brandSlug === car.brandSlug) score += 2;
      const priceDiff = Math.abs(c.priceKwd - car.priceKwd);
      if (priceDiff <= 1500) score += 2;
      else if (priceDiff <= 3000) score += 1;
      if (Math.abs(c.year - car.year) <= 2) score += 1;
      return { car: c, score, priceDiff };
    })
    .sort((a, b) => b.score - a.score || a.priceDiff - b.priceDiff)
    .slice(0, limit)
    .map((entry) => entry.car);
}

export function getInventoryStats() {
  const brands = getBrands();
  const years = ALL_CARS.map((c) => c.year);
  return {
    totalCars: ALL_CARS.length,
    totalBrands: brands.length,
    newestYear: Math.max(...years),
    oldestYear: Math.min(...years),
    minPrice: Math.min(...ALL_CARS.map((c) => c.priceKwd)),
    maxPrice: Math.max(...ALL_CARS.map((c) => c.priceKwd)),
    maxKm: Math.max(...ALL_CARS.map((c) => c.km)),
    duplicateCount: ALL_CARS.filter((c) => c.possibleDuplicate).length,
  };
}
