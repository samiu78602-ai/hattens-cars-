export type Language = 'en' | 'ar';

export type BodyType =
  | 'Sedan'
  | 'SUV'
  | 'Hatchback'
  | 'Coupe'
  | 'Pickup'
  | 'Loader / Truck';

export interface CarRecord {
  id: string;
  brand: string;
  brandSlug: string;
  model: string;
  trim: string;
  year: number;
  km: number;
  priceKwd: number;
  bodyType: BodyType;
  photos: string[];
  status: 'available' | 'reserved' | 'sold';
  possibleDuplicate?: boolean;
  duplicateNote?: string;
  transmission?: string;
  fuel?: string;
  color?: string;
  features?: string[];
}

export interface BrandSummary {
  name: string;
  slug: string;
  logo: string;
  count: number;
  bodyTypes: BodyType[];
  cars: CarRecord[];
}

export interface Dictionary {
  brandName: string;
  brandShort: string;
  nav: {
    home: string;
    brands: string;
    allCars: string;
    howItWorks: string;
    about: string;
    contact: string;
  };
  cta: {
    viewCars: string;
    viewAll: string;
    details: string;
    whatsapp: string;
    callNow: string;
    send: string;
    browseBrand: string;
    resetFilters: string;
    openMap: string;
    viewSimilar: string;
    backToCars: string;
    instagram: string;
    cars: string;
    call: string;
  };
  labels: {
    price: string;
    year: string;
    mileage: string;
    km: string;
    kwd: string;
    brand: string;
    bodyType: string;
    status: string;
    available: string;
    reserved: string;
    sold: string;
    transmission: string;
    fuel: string;
    color: string;
    features: string;
    searchPlaceholder: string;
    sortBy: string;
    all: string;
    minYear: string;
    maxYear: string;
    minPrice: string;
    maxPrice: string;
    maxMileage: string;
    vehicles: string;
    brandsCount: string;
    newestYear: string;
    noResults: string;
    noResultsHint: string;
    possibleDuplicate: string;
    photoPending: string;
    photoSlotHint: string;
    editableField: string;
    hoursEditable: string;
    emailEditable: string;
    location: string;
    phone: string;
    name: string;
    phoneNumber: string;
    carOfInterest: string;
    message: string;
    optional: string;
  };
  bodyTypes: Record<BodyType, string>;
  sortOptions: {
    newest: string;
    priceLow: string;
    priceHigh: string;
    mileageLow: string;
    brandAZ: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    statsCaption: string;
  };
  sections: {
    brandsEyebrow: string;
    brandsTitle: string;
    brandsSubtitle: string;
    latestTitle: string;
    latestSubtitle: string;
    byBrandTitle: string;
    byBrandSubtitle: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    howItWorksEditableNote: string;
    aboutTitle: string;
    aboutLead: string;
    aboutOfferTitle: string;
    aboutOfferBody: string;
    aboutVisitTitle: string;
    aboutVisitBody: string;
    aboutLocationNote: string;
    contactTitle: string;
    contactSubtitle: string;
    formTitle: string;
    formNote: string;
    mapTitle: string;
    mapSubtitle: string;
    similarTitle: string;
    specificationsTitle: string;
    footerNote: string;
    rights: string;
  };
  steps: Array<{
    number: string;
    title: string;
    description: string;
  }>;
  pages: {
    brandsTitle: string;
    brandsSubtitle: string;
    allCarsTitle: string;
    allCarsSubtitle: string;
    brandIntroTemplate: string;
    showingCount: string;
    ownerNoteTitle: string;
    ownerNoteBody: string;
    contactFormSuccess: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  whatsappTemplates: {
    general: string;
    carInquiry: string;
    contactForm: string;
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    brandsTitle: string;
    carsTitle: string;
    howTitle: string;
    aboutTitle: string;
    contactTitle: string;
  };
}
