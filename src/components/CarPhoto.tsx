import React, { useEffect, useState } from 'react';
import type { CarRecord, Dictionary } from '../types/showroom';
import { getCarTitle } from '../utils/catalog';
import { getStudioPreviewForCar } from '../utils/media';

interface CarPhotoProps {
  car: CarRecord;
  src?: string;
  dict: Dictionary;
  variant?: 'dark' | 'light';
  aspectClass?: string;
  showCaption?: boolean;
  priority?: boolean;
}

export function CarPhoto({
  car,
  src,
  aspectClass = 'aspect-[16/10]',
  priority = false,
}: CarPhotoProps) {
  const primarySrc = src ?? car.photos[0];
  const fallbackSrc = getStudioPreviewForCar(car);
  const [activeSrc, setActiveSrc] = useState(primarySrc || fallbackSrc);

  useEffect(() => {
    setActiveSrc(primarySrc || fallbackSrc);
  }, [primarySrc, fallbackSrc]);

  const handleError = () => {
    if (activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    }
  };

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden rounded-[18px] bg-[#141416]`}>
      <img
        src={activeSrc}
        alt={`${getCarTitle(car)} ${car.year}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleError}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0B0C]/65 via-[#0B0B0C]/15 to-transparent"
      />
    </div>
  );
}
