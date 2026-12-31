import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { buildWhatsAppUrl } from '../utils/catalog';

interface NavbarProps {
  lang: Language;
  dict: Dictionary;
}

export function Navbar({ lang, dict }: NavbarProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = [
    { label: dict.nav.home, to: `/${lang}` },
    { label: dict.nav.brands, to: `/${lang}/brands` },
    { label: dict.nav.allCars, to: `/${lang}/cars` },
    { label: dict.nav.howItWorks, to: `/${lang}/how-it-works` },
    { label: dict.nav.about, to: `/${lang}/about` },
    { label: dict.nav.contact, to: `/${lang}/contact` },
  ];

  const isActive = (to: string) => {
    if (to === `/${lang}`) return location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
    return location.pathname.startsWith(to);
  };

  const switchLanguage = (nextLang: Language) => {
    if (nextLang === lang) return;
    try {
      localStorage.setItem('hatten_lang', nextLang);
    } catch {
      // ignore storage failure
    }
    const stripped = location.pathname.replace(/^\/(en|ar)(?=\/|$)/, '');
    navigate(`/${nextLang}${stripped}${location.search}`);
  };

  const whatsappUrl = buildWhatsAppUrl(dict.whatsappTemplates.general);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="liquid-glass-nav mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 rounded-full px-4 sm:h-16 sm:px-6">
        {/* Brand */}
        <Link
          to={`/${lang}`}
          className="flex shrink-0 items-center whitespace-nowrap text-[#F3EBDD] transition-opacity hover:opacity-85"
        >
          {!logoFailed ? (
            <img
              src="/logos/hatten-auto.png"
              alt={dict.brandName}
              onError={() => setLogoFailed(true)}
              className="h-7 w-auto object-contain sm:h-8"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="inline-flex items-center gap-2.5 text-base font-extrabold tracking-tight sm:text-lg">
              <svg
                width="26"
                height="26"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="1.5" y="1.5" width="29" height="29" rx="8" stroke="#F3EBDD" strokeWidth="1.6" strokeOpacity="0.45" />
                <path d="M9 8.5h3.5v6h7v-6H23v15h-3.5v-5.5h-7v5.5H9v-15Z" fill="#F3EBDD" />
                <rect x="9" y="25.2" width="14" height="2.2" rx="1.1" fill="#C8102E" />
              </svg>
              <span>{dict.brandName}</span>
            </span>
          )}
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative whitespace-nowrap shrink-0 text-sm font-medium transition-colors ${
                  active ? 'text-[#F3EBDD]' : 'text-[#F3EBDD]/72 hover:text-[#F3EBDD]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-1.5 h-[2px] rounded-full bg-[#C8102E]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Language Switch */}
          <div
            className="flex items-center rounded-full border border-[#F3EBDD]/20 bg-[#F3EBDD]/8 p-0.5 backdrop-blur-md"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => switchLanguage('en')}
              className={`whitespace-nowrap shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                lang === 'en'
                  ? 'bg-[#C8102E] text-[#F3EBDD]'
                  : 'text-[#F3EBDD]/75 hover:text-[#F3EBDD]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => switchLanguage('ar')}
              className={`whitespace-nowrap shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                lang === 'ar'
                  ? 'bg-[#C8102E] text-[#F3EBDD]'
                  : 'text-[#F3EBDD]/75 hover:text-[#F3EBDD]'
              }`}
            >
              العربية
            </button>
          </div>

          {/* WhatsApp CTA (desktop/tablet) */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#C8102E] px-4 py-2 text-xs font-semibold text-[#F3EBDD] shadow-[inset_0_1px_0_rgba(243,235,221,0.3)] transition-colors hover:bg-[#DF1D3C] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{dict.cta.whatsapp}</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F3EBDD]/20 bg-[#F3EBDD]/8 text-[#F3EBDD] transition-colors hover:bg-[#F3EBDD]/16 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-nav mx-auto mt-2 max-w-[1320px] rounded-[24px] p-4 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#C8102E] text-[#F3EBDD]'
                        : 'text-[#F3EBDD]/85 hover:bg-[#F3EBDD]/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
