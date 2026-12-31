import React from 'react';
import { Link } from 'react-router-dom';
import { Car, MessageCircle, Phone } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { BUSINESS, buildWhatsAppUrl } from '../utils/catalog';

interface MobileBottomBarProps {
  lang: Language;
  dict: Dictionary;
}

export function MobileBottomBar({ lang, dict }: MobileBottomBarProps) {
  const whatsappUrl = buildWhatsAppUrl(dict.whatsappTemplates.general);

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <div className="liquid-glass-nav grid grid-cols-3 gap-1 rounded-full p-1.5">
        <a
          href={`tel:${BUSINESS.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold text-[#F3EBDD] transition-colors hover:bg-[#F3EBDD]/10"
        >
          <Phone className="h-3.5 w-3.5" />
          <span className="whitespace-nowrap">{dict.cta.call}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#C8102E] py-2.5 text-xs font-semibold text-[#F3EBDD] shadow-[inset_0_1px_0_rgba(243,235,221,0.3)]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span className="whitespace-nowrap">{dict.cta.whatsapp}</span>
        </a>
        <Link
          to={`/${lang}/cars`}
          className="flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold text-[#F3EBDD] transition-colors hover:bg-[#F3EBDD]/10"
        >
          <Car className="h-3.5 w-3.5" />
          <span className="whitespace-nowrap">{dict.cta.cars}</span>
        </Link>
      </div>
    </div>
  );
}
