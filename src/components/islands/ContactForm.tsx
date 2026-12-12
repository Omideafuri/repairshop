import React, { useState } from 'react';
import type { Locale } from '../../i18n/utils';

export interface ContactFormProps {
  locale: Locale;
  t: any;
  whatsappNumber: string;
  turnstileSiteKey: string;
  kvkkUrl: string;
  prefillDevice?: string;
  dark?: boolean;
}

function isValidTurkishMobile(phone: string): boolean {
  const digits = phone.replace(/[\s\-()]/g, '');
  return /^(\+90|90|0)?5\d{9}$/.test(digits);
}

export default function ContactForm({
  locale,
  t,
  whatsappNumber,
  turnstileSiteKey,
  kvkkUrl,
  prefillDevice = '',
  dark = false,
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deviceType, setDeviceType] = useState(t.form.deviceOptions[0]);
  const [brandModel, setBrandModel] = useState(prefillDevice);
  const [problem, setProblem] = useState('');
  const [kvkk, setKvkk] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const waFallbackUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    locale === 'tr'
      ? `Merhaba, ${brandModel || deviceType} cihazım için yazıyorum: ${problem}`
      : `Hi, I am contacting about my ${brandModel || deviceType}: ${problem}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot) {
      setStatus('success');
      return;
    }

    if (!name.trim() || !brandModel.trim() || !problem.trim()) {
      setErrorMsg(t.form.requiredField);
      return;
    }

    if (!isValidTurkishMobile(phone)) {
      setErrorMsg(t.form.invalidPhone);
      return;
    }

    if (!kvkk) {
      setErrorMsg(t.form.kvkkRequired);
      return;
    }

    setStatus('submitting');
    try {
      const formEl = e.currentTarget as HTMLFormElement;
      const formData = new FormData(formEl);
      formData.set('locale', locale);
      formData.set('turnstileSiteKey', turnstileSiteKey);

      const res = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Request failed');

      setStatus('success');
      const consent = localStorage.getItem('cookie_consent');
      if (consent === 'accepted' && typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'form_submit', { event_category: 'contact' });
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className={`rounded-2xl p-6 border ${dark ? 'bg-white/5 border-white/15 text-white' : 'bg-emerald-50 border-emerald-200 text-[#0F0F10]'}`}>
        <h4 className="font-display font-bold text-xl mb-2">{t.form.successTitle}</h4>
        <p className={`text-sm ${dark ? 'text-white/80' : 'text-[#52525B]'}`}>{t.form.successDesc}</p>
      </div>
    );
  }

  const inputBase = dark
    ? 'w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#246BFD] focus:border-[#246BFD]'
    : 'w-full rounded-xl bg-white border border-black/15 px-4 py-3 text-sm text-[#152238] placeholder:text-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#246BFD] focus:border-[#246BFD]';

  const labelBase = `block text-xs font-semibold mb-1.5 ${dark ? 'text-white/80' : 'text-[#0F0F10]'}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        name="_gotcha"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelBase} htmlFor={`cf-name-${dark ? 'd' : 'l'}`}>{t.form.name} *</label>
          <input
            id={`cf-name-${dark ? 'd' : 'l'}`}
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.form.namePlaceholder}
            className={inputBase}
          />
        </div>
        <div>
          <label className={labelBase} htmlFor={`cf-phone-${dark ? 'd' : 'l'}`}>{t.form.phone} *</label>
          <input
            id={`cf-phone-${dark ? 'd' : 'l'}`}
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.form.phonePlaceholder}
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelBase} htmlFor={`cf-email-${dark ? 'd' : 'l'}`}>{t.form.email}</label>
          <input
            id={`cf-email-${dark ? 'd' : 'l'}`}
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.form.emailPlaceholder}
            className={inputBase}
          />
        </div>
        <div>
          <label className={labelBase} htmlFor={`cf-type-${dark ? 'd' : 'l'}`}>{t.form.deviceType}</label>
          <select
            id={`cf-type-${dark ? 'd' : 'l'}`}
            name="deviceType"
            value={deviceType}
            onChange={(e) => setDeviceType(e.target.value)}
            className={inputBase}
          >
            {t.form.deviceOptions.map((opt: string) => (
              <option key={opt} value={opt} className="text-[#0F0F10] bg-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelBase} htmlFor={`cf-model-${dark ? 'd' : 'l'}`}>{t.form.brandModel} *</label>
        <input
          id={`cf-model-${dark ? 'd' : 'l'}`}
          name="brandModel"
          type="text"
          required
          value={brandModel}
          onChange={(e) => setBrandModel(e.target.value)}
          placeholder={t.form.brandModelPlaceholder}
          className={inputBase}
        />
      </div>

      <div>
        <label className={labelBase} htmlFor={`cf-problem-${dark ? 'd' : 'l'}`}>{t.form.problem} *</label>
        <textarea
          id={`cf-problem-${dark ? 'd' : 'l'}`}
          name="problem"
          rows={3}
          required
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder={t.form.problemPlaceholder}
          className={inputBase}
        />
      </div>

      <div>
        <label className={labelBase} htmlFor={`cf-photo-${dark ? 'd' : 'l'}`}>{t.form.photo}</label>
        <input
          id={`cf-photo-${dark ? 'd' : 'l'}`}
          name="photo"
          type="file"
          accept="image/*"
          className={`text-xs ${dark ? 'text-white/75' : 'text-[#475569]'} file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#1D5FD6] file:text-white hover:file:bg-[#174EB5] cursor-pointer`}
        />
      </div>

      {/* Cloudflare Turnstile widget container */}
      <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />

      <label className="flex items-start gap-2.5 cursor-pointer text-xs">
        <input
          type="checkbox"
          checked={kvkk}
          onChange={(e) => setKvkk(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded accent-[#1D5FD6]"
        />
        <span className={dark ? 'text-white/80' : 'text-[#52525B]'}>
          {t.form.kvkk}{' '}
          <a href={kvkkUrl} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
            ({t.form.kvkkLinkText})
          </a>
        </span>
      </label>

      {errorMsg && (
        <p role="alert" className="text-xs font-semibold text-red-400 bg-red-950/30 border border-red-500/30 rounded-xl px-3 py-2">
          {errorMsg}
        </p>
      )}

      {status === 'error' && (
        <div role="alert" className="rounded-xl p-4 bg-red-950/40 border border-red-500/40 text-white space-y-2">
          <p className="font-bold text-sm">{t.form.errorTitle}</p>
          <p className="text-xs text-white/80">{t.form.errorDesc}</p>
          <a
            href={waFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1D5FD6] hover:bg-[#174EB5] text-white font-semibold text-xs px-4 py-2.5 transition-colors"
          >
            {t.cta.whatsapp}
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full min-h-[48px] rounded-full bg-[#1D5FD6] hover:bg-[#174EB5] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer disabled:opacity-60"
      >
        {status === 'submitting' ? t.form.submitting : t.form.submit}
      </button>
    </form>
  );
}
