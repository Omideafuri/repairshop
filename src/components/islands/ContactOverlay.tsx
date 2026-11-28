import React, { useEffect, useRef, useState } from 'react';
import type { Locale } from '../../i18n/utils';
import ContactForm from './ContactForm';

export interface ContactOverlayProps {
  locale: Locale;
  trUrl: string;
  enUrl: string;
  t: any;
  config: {
    SHOP_NAME: string;
    PHONE: string;
    PHONE_DISPLAY: string;
    WHATSAPP_NUMBER: string;
    EMAIL: string;
    ADDRESS: string;
    DISTRICT: string;
    CITY: string;
    HOURS: string;
    INSTAGRAM: string;
    TURNSTILE_SITE_KEY: string;
  };
}

export default function ContactOverlay({
  locale,
  trUrl,
  enUrl,
  t,
  config,
}: ContactOverlayProps) {
  const [open, setOpen] = useState(false);
  const [prefillDevice, setPrefillDevice] = useState('');
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.device) setPrefillDevice(detail.device);
      setOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('open-contact-overlay', onOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('open-contact-overlay', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const waUrl = `https://wa.me/${config.WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(
    locale === 'tr'
      ? 'Merhaba, tamir hakkında bilgi almak istiyorum.'
      : 'Hi, I would like to ask about a repair.'
  )}`;
  const mailUrl = `mailto:${config.EMAIL}?subject=${encodeURIComponent(
    locale === 'tr' ? 'Tamir Talebi' : 'Repair Inquiry'
  )}`;
  const kvkkUrl = locale === 'tr' ? '/kvkk' : '/en/privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.letsTalk}
      className="fixed inset-0 z-50 bg-[#0B1220] text-[#F7F5F0] overflow-y-auto"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-6 md:py-10 min-h-screen flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 pb-8 border-b border-white/10">
          <span className="font-display font-extrabold text-xl tracking-tight">{config.SHOP_NAME}</span>
          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-full bg-white/10 p-1 text-xs font-semibold">
              <a
                href={trUrl}
                className={`px-3 py-1.5 rounded-full ${locale === 'tr' ? 'bg-[#F97316] text-[#0F0F10]' : 'text-white/75'}`}
              >
                TR
              </a>
              <a
                href={enUrl}
                className={`px-3 py-1.5 rounded-full ${locale === 'en' ? 'bg-[#F97316] text-[#0F0F10]' : 'text-white/75'}`}
              >
                EN
              </a>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-[48px] px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {t.overlay.close} ✕
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-10 flex-1 items-start">
          {/* Left: Huge Stacked Headline + Direct Contact */}
          <div className="lg:col-span-6 space-y-10">
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight">
              <span className="block">{t.overlay.headlineLine1}</span>
              <span className="block text-[#F97316]">{t.overlay.headlineLine2}</span>
              <span className="block">{t.overlay.headlineLine3}</span>
            </h2>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-widest text-white/50 font-semibold">
                {t.overlay.directTitle}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-[#25D366] text-[#0F0F10] font-bold text-sm px-6 py-3 hover:brightness-105 transition"
                >
                  {t.cta.whatsapp}
                </a>
                <a
                  href={`tel:${config.PHONE.replace(/\s+/g, '')}`}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-white text-[#0F0F10] font-bold text-sm px-6 py-3 hover:bg-[#F97316] transition"
                >
                  {config.PHONE_DISPLAY}
                </a>
                <a
                  href={mailUrl}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-full border border-white/20 text-white font-semibold text-sm px-6 py-3 hover:border-[#F97316] transition"
                >
                  {config.EMAIL}
                </a>
              </div>
            </div>

            <div className="text-sm text-white/65 space-y-1">
              <p>{config.ADDRESS}, {config.DISTRICT}/{config.CITY}</p>
              <p>{config.HOURS}</p>
              <p className="pt-2">
                <a href={config.INSTAGRAM} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#F97316]">
                  Instagram ↗
                </a>
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-6 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8">
            <h3 className="font-display font-bold text-xl mb-5">{t.overlay.formTitle}</h3>
            <ContactForm
              locale={locale}
              t={t}
              whatsappNumber={config.WHATSAPP_NUMBER}
              turnstileSiteKey={config.TURNSTILE_SITE_KEY}
              kvkkUrl={kvkkUrl}
              prefillDevice={prefillDevice}
              dark
            />
          </div>
        </div>
      </div>
    </div>
  );
}
