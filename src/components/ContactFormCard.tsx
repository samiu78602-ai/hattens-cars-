import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { ALL_CARS, buildWhatsAppUrl, getCarTitle } from '../utils/catalog';
import { LiquidGlassCard } from './LiquidGlassCard';
import { LiquidButton } from './LiquidButton';

interface ContactFormCardProps {
  lang: Language;
  dict: Dictionary;
  variant?: 'dark' | 'light';
  defaultCar?: string;
}

export function ContactFormCard({
  lang,
  dict,
  variant = 'dark',
  defaultCar = '',
}: ContactFormCardProps) {
  const isLight = variant === 'light';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carOfInterest, setCarOfInterest] = useState(defaultCar);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const inputClass = `w-full rounded-2xl border px-4 py-3 text-sm transition-colors focus:border-[#C8102E] focus:outline-none ${
    isLight
      ? 'border-[#0B0B0C]/16 bg-[#F3EBDD]/75 text-[#0B0B0C] placeholder:text-[#0B0B0C]/45'
      : 'border-[#F3EBDD]/18 bg-[#0B0B0C]/55 text-[#F3EBDD] placeholder:text-[#F3EBDD]/45'
  }`;

  const labelClass = `mb-1.5 block text-xs font-semibold ${
    isLight ? 'text-[#0B0B0C]/78' : 'text-[#F3EBDD]/78'
  }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = dict.whatsappTemplates.contactForm
      .replace('{name}', name.trim() || '-')
      .replace('{phone}', phone.trim() || '-')
      .replace('{car}', carOfInterest || dict.labels.all)
      .replace('{message}', message.trim() || '-');

    const url = buildWhatsAppUrl(text);
    setSubmitted(true);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    window.setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <LiquidGlassCard variant={variant} tilt={false} className="p-6 sm:p-8">
      <h3 className={`text-xl font-bold ${isLight ? 'text-[#0B0B0C]' : 'text-[#F3EBDD]'}`}>
        {dict.sections.formTitle}
      </h3>
      <p className={`mt-1.5 text-sm ${isLight ? 'text-[#0B0B0C]/68' : 'text-[#F3EBDD]/68'}`}>
        {dict.sections.formNote}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`ha-name-${lang}`} className={labelClass}>
              {dict.labels.name}
            </label>
            <input
              id={`ha-name-${lang}`}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={dict.labels.name}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`ha-phone-${lang}`} className={labelClass}>
              {dict.labels.phoneNumber}
            </label>
            <input
              id={`ha-phone-${lang}`}
              type="tel"
              required
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+965 XXXX XXXX"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`ha-car-${lang}`} className={labelClass}>
            {dict.labels.carOfInterest} ({dict.labels.optional})
          </label>
          <select
            id={`ha-car-${lang}`}
            value={carOfInterest}
            onChange={(e) => setCarOfInterest(e.target.value)}
            className={inputClass}
          >
            <option value="">{dict.labels.all}</option>
            {ALL_CARS.map((car) => {
              const title = `${getCarTitle(car)} (${car.year})`;
              return (
                <option key={car.id} value={title} className="bg-[#0B0B0C] text-[#F3EBDD]">
                  {title}
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <label htmlFor={`ha-msg-${lang}`} className={labelClass}>
            {dict.labels.message}
          </label>
          <textarea
            id={`ha-msg-${lang}`}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={dict.labels.message}
            className={inputClass}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <LiquidButton type="submit" variant="primary" className="w-full sm:w-auto">
            <MessageCircle className="h-4 w-4" />
            <span>{dict.cta.send}</span>
          </LiquidButton>
          {submitted && (
            <span className={`text-xs font-medium ${isLight ? 'text-[#C8102E]' : 'text-[#F3EBDD]/85'}`}>
              {dict.pages.contactFormSuccess}
            </span>
          )}
        </div>
      </form>
    </LiquidGlassCard>
  );
}
