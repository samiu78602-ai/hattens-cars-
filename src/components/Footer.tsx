import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { BUSINESS, buildWhatsAppUrl } from '../utils/catalog';

interface FooterProps {
  lang: Language;
  dict: Dictionary;
}

export function Footer({ lang, dict }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(dict.whatsappTemplates.general);

  return (
    <footer className="relative border-t border-[#F3EBDD]/12 bg-[#0B0B0C] pb-24 pt-16 text-[#F3EBDD] md:pb-12">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to={`/${lang}`} className="text-2xl font-extrabold tracking-tight text-[#F3EBDD]">
              {dict.brandName}
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#F3EBDD]/68">
              {dict.sections.footerNote}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#F3EBDD]/65">
              <span>{dict.labels.hoursEditable}</span>
              <span aria-hidden="true">·</span>
              <span>{dict.labels.emailEditable}</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#F3EBDD]">{dict.nav.allCars}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F3EBDD]/72">
              <li>
                <Link to={`/${lang}`} className="transition-colors hover:text-[#F3EBDD]">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/brands`} className="transition-colors hover:text-[#F3EBDD]">
                  {dict.nav.brands}
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/cars`} className="transition-colors hover:text-[#F3EBDD]">
                  {dict.nav.allCars}
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/how-it-works`} className="transition-colors hover:text-[#F3EBDD]">
                  {dict.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link to={`/${lang}/about`} className="transition-colors hover:text-[#F3EBDD]">
                  {dict.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#F3EBDD]">{dict.nav.contact}</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F3EBDD]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]" />
                <span>{dict.labels.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C8102E]" />
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  dir="ltr"
                  className="tabular-nums transition-colors hover:text-[#F3EBDD]"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#C8102E]" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F3EBDD]"
                >
                  {dict.cta.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-[#C8102E]" />
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="transition-colors hover:text-[#F3EBDD]"
                >
                  {BUSINESS.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F3EBDD]/10 pt-6 text-xs text-[#F3EBDD]/55 sm:flex-row sm:items-center">
          <p>{dict.sections.rights}</p>
          <p dir="ltr">{BUSINESS.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
