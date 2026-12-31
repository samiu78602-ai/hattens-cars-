import type { BodyType, CarRecord } from '../types/showroom';

export const SHOWROOM_MEDIA = {
  heroBanner: '/src/assets/images/hero_showroom_banner_1798705440049.jpg',
  latestBanner: '/src/assets/images/banner_latest_cars_1798705440417.jpg',
  suvDarkBanner: '/src/assets/images/banner_suv_collection_1798705441186.jpg',
  sedanCard: '/src/assets/images/card_car_sedan_1798705441021.jpg',
  hatchbackCard: '/src/assets/images/card_car_hatchback_1798705440861.jpg',
  coupeCard: '/src/assets/images/card_car_coupe_1798705441806.jpg',
} as const;

function stableHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getStudioPreviewForCar(car: CarRecord): string {
  const pick = stableHash(car.id) % 2;
  switch (car.bodyType) {
    case 'SUV':
      return pick === 0 ? SHOWROOM_MEDIA.suvDarkBanner : SHOWROOM_MEDIA.latestBanner;
    case 'Sedan':
      return pick === 0 ? SHOWROOM_MEDIA.sedanCard : SHOWROOM_MEDIA.heroBanner;
    case 'Hatchback':
      return SHOWROOM_MEDIA.hatchbackCard;
    case 'Coupe':
      return SHOWROOM_MEDIA.coupeCard;
    default:
      return SHOWROOM_MEDIA.suvDarkBanner;
  }
}

export function getBannerForBodyType(bodyTypes: BodyType[]): string {
  if (bodyTypes.includes('Coupe')) return SHOWROOM_MEDIA.coupeCard;
  if (bodyTypes.includes('Sedan') && !bodyTypes.includes('SUV')) return SHOWROOM_MEDIA.heroBanner;
  if (bodyTypes.includes('Hatchback') && !bodyTypes.includes('SUV')) return SHOWROOM_MEDIA.hatchbackCard;
  return SHOWROOM_MEDIA.suvDarkBanner;
}
