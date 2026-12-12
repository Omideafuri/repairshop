import React, { useState } from 'react';

export interface HeroTriageBarProps {
  options: string[];
  ctaLabel: string;
  messageTemplate: string;
  whatsappNumber: string;
  selectAriaLabel: string;
}

export default function HeroTriageBar({
  options,
  ctaLabel,
  messageTemplate,
  whatsappNumber,
  selectAriaLabel,
}: HeroTriageBarProps) {
  const [selected, setSelected] = useState(options[0] || 'Telefon');

  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const message = messageTemplate.replace('{device}', selected);
  const waHref = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bg-white border border-slate-900/10 shadow-[0_8px_24px_-6px_rgba(15,23,42,0.08)] rounded-full p-1.5 flex items-center justify-between sm:justify-start gap-1.5 w-full sm:w-auto max-w-full">
      <div className="relative flex items-center min-w-0 flex-1 sm:flex-initial">
        <select
          aria-label={selectAriaLabel}
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="appearance-none w-full sm:w-auto sm:max-w-[152px] pl-3 sm:pl-3.5 pr-6 py-2 text-[13px] sm:text-sm font-medium text-slate-800 bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5FD6] rounded-full cursor-pointer truncate"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute right-2.5 text-slate-500"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      <span className="h-5 w-px bg-slate-200 shrink-0" aria-hidden="true" />

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp_click_hero_triage"
        className="bg-[#059669] hover:bg-[#047857] text-white font-semibold text-[13px] sm:text-sm px-3.5 sm:px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 sm:gap-2 transition-colors shadow-sm whitespace-nowrap shrink-0"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>{ctaLabel} →</span>
      </a>
    </div>
  );
}
