import React, { useRef, useState } from 'react';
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

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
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
  const [deviceAndProblem, setDeviceAndProblem] = useState(prefillDevice);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [kvkk, setKvkk] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const waFallbackUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    locale === 'tr'
      ? `Merhaba, cihazım için yazıyorum: ${deviceAndProblem}`
      : `Hi, I am contacting about my device: ${deviceAndProblem}`
  )}`;

  const assignFile = (file: File | null) => {
    setSelectedFile(file);
    if (fileInputRef.current) {
      if (!file) {
        fileInputRef.current.value = '';
      } else if (typeof DataTransfer !== 'undefined') {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInputRef.current.files = dt.files;
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] || null;
    if (file) assignFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot) {
      setStatus('success');
      return;
    }

    if (!name.trim() || !deviceAndProblem.trim()) {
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
      <div className={`rounded-2xl p-6 border ${dark ? 'bg-white/5 border-white/15 text-white' : 'bg-[#F4F7FA] border-slate-900/10 text-[#0F172A]'}`}>
        <h4 className="font-display font-bold text-xl mb-2">{t.form.successTitle}</h4>
        <p className={`text-sm ${dark ? 'text-white/80' : 'text-[#475569]'}`}>{t.form.successDesc}</p>
      </div>
    );
  }

  const inputBase = dark
    ? 'w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5FD6] focus:border-[#1D5FD6]'
    : 'w-full rounded-xl bg-white border border-slate-900/15 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5FD6] focus:border-[#1D5FD6]';

  const labelBase = `block text-xs font-semibold mb-1.5 ${dark ? 'text-white/80' : 'text-[#0F172A]'}`;
  const fileInputId = `cf-photo-${dark ? 'd' : 'l'}`;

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

      <div>
        <label className={labelBase} htmlFor={`cf-problem-${dark ? 'd' : 'l'}`}>{t.form.deviceAndProblem} *</label>
        <textarea
          id={`cf-problem-${dark ? 'd' : 'l'}`}
          name="problem"
          rows={4}
          required
          value={deviceAndProblem}
          onChange={(e) => setDeviceAndProblem(e.target.value)}
          placeholder={t.form.deviceAndProblemPlaceholder}
          className={inputBase}
        />
      </div>

      {/* Custom Localized Upload Zone */}
      <div>
        <span className={labelBase}>{t.form.photo}</span>
        <input
          ref={fileInputRef}
          id={fileInputId}
          name="photo"
          type="file"
          accept="image/*"
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          className="sr-only"
        />
        {!selectedFile ? (
          <label
            htmlFor={fileInputId}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex items-center gap-3.5 border border-dashed rounded-xl px-4 py-3.5 transition-colors cursor-pointer ${
              isDragging
                ? 'border-[#1D5FD6] bg-[#1D5FD6]/5'
                : 'border-slate-900/15 hover:border-[#1D5FD6]/50 bg-[#F4F7FA]/70'
            }`}
          >
            <span className="w-9 h-9 rounded-lg bg-white border border-slate-900/8 flex items-center justify-center text-[#475569] shrink-0" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-[#0F172A]">{t.form.photoDropTitle}</span>
              <span className="block text-xs text-[#475569] mt-0.5">{t.form.photoDropSub}</span>
            </span>
          </label>
        ) : (
          <div className="flex items-center justify-between gap-3 border border-slate-900/10 bg-[#F4F7FA] rounded-xl px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#0F172A] truncate">{selectedFile.name}</p>
              <p className="text-xs text-[#475569] tabular-nums">{formatBytes(selectedFile.size)}</p>
            </div>
            <button
              type="button"
              onClick={() => assignFile(null)}
              aria-label={locale === 'tr' ? 'Fotoğrafı kaldır' : 'Remove photo'}
              className="w-8 h-8 rounded-full hover:bg-slate-900/8 text-[#475569] hover:text-[#0F172A] inline-flex items-center justify-center text-sm transition-colors cursor-pointer shrink-0"
            >
              ✕
            </button>
          </div>
        )}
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
        <span className={dark ? 'text-white/80' : 'text-[#475569]'}>
          {t.form.kvkkPrefix}
          <a
            href={kvkkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1D5FD6] hover:text-[#174EB5] underline underline-offset-2 font-semibold"
          >
            {t.form.kvkkLinkText}
          </a>
          {t.form.kvkkSuffix}
        </span>
      </label>

      {errorMsg && (
        <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
          {errorMsg}
        </p>
      )}

      {status === 'error' && (
        <div role="alert" className="rounded-xl p-4 bg-red-50 border border-red-200 text-[#0F172A] space-y-2">
          <p className="font-bold text-sm">{t.form.errorTitle}</p>
          <p className="text-xs text-[#475569]">{t.form.errorDesc}</p>
          <a
            href={waFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white font-semibold text-xs px-4 py-2.5 transition-colors"
          >
            {t.cta.whatsapp}
          </a>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full min-h-[48px] rounded-full bg-[#1D5FD6] hover:bg-[#174EB5] text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer disabled:opacity-60"
        >
          {status === 'submitting' ? t.form.submitting : t.form.submit}
        </button>
        <p className="text-xs text-slate-500 text-center mt-3">
          {t.form.responseNote}
        </p>
      </div>
    </form>
  );
}
