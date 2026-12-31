import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import type { CarRecord, Dictionary, Language } from '../types/showroom';
import {
  buildCarWhatsAppUrl,
  formatKm,
  formatPrice,
  getCarShortTitle,
} from '../utils/catalog';
import { LiquidGlassCard } from './LiquidGlassCard';
import { CarPhoto } from './CarPhoto';
import { LiquidButton } from './LiquidButton';

interface CarCardProps {
  car: CarRecord;
  lang: Language;
  dict: Dictionary;
  variant?: 'dark' | 'light';
}

export function CarCard({ car, lang, dict, variant = 'dark' }: CarCardProps) {
  const isLight = variant === 'light';
  const detailPath = `/${lang}/cars/${car.id}`;
  const whatsappUrl = buildCarWhatsAppUrl(car, lang, dict);

  return (
    <LiquidGlassCard variant={variant} className="group h-full flex flex-col p-4">
      <Link to={detailPath} className="block focus:outline-none">
        <CarPhoto car={car} dict={dict} variant={variant} />
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div
          className={`flex items-center gap-2 text-xs ${
            isLight ? 'text-[#0B0B0C]/62' : 'text-[#F3EBDD]/62'
          }`}
        >
          <span className="font-semibold">{car.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{dict.bodyTypes[car.bodyType]}</span>
        </div>

        <Link
          to={detailPath}
          className={`mt-1.5 text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-[#C8102E] ${
            isLight ? 'text-[#0B0B0C]' : 'text-[#F3EBDD]'
          }`}
        >
          {getCarShortTitle(car)}
        </Link>

        <div
          className={`mt-3 flex items-center gap-2 text-xs tabular-nums ${
            isLight ? 'text-[#0B0B0C]/72' : 'text-[#F3EBDD]/72'
          }`}
        >
          <span>{car.year}</span>
          <span aria-hidden="true">·</span>
          <span>{formatKm(car.km, lang, dict)}</span>
        </div>

        {car.possibleDuplicate && (
          <p className="mt-2 text-[11px] font-medium text-[#C8102E]">
            {dict.labels.possibleDuplicate}
          </p>
        )}

        <div
          className={`mt-4 pt-3.5 border-t flex flex-col gap-3 ${
            isLight ? 'border-[#0B0B0C]/10' : 'border-[#F3EBDD]/12'
          }`}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span
              className={`text-xs ${isLight ? 'text-[#0B0B0C]/58' : 'text-[#F3EBDD]/58'}`}
            >
              {dict.labels.price}
            </span>
            <span
              className={`text-xl font-extrabold tabular-nums tracking-tight ${
                isLight ? 'text-[#0B0B0C]' : 'text-[#F3EBDD]'
              }`}
            >
              {formatPrice(car.priceKwd, lang, dict)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <LiquidButton
              as="link"
              to={detailPath}
              variant={isLight ? 'glass-light' : 'glass-dark'}
              className="px-3 py-2.5 text-xs w-full"
              magnetic={false}
            >
              {dict.cta.details}
            </LiquidButton>
            <LiquidButton
              as="a"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="px-3 py-2.5 text-xs w-full"
              magnetic={false}
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{dict.cta.whatsapp}</span>
            </LiquidButton>
          </div>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
