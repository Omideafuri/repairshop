import React, { useState } from 'react';
import type { Locale } from '../../i18n/utils';

export interface TrackerEntry {
  code: string;
  device: string;
  serviceTr: string;
  serviceEn: string;
  status: 'received' | 'diagnosing' | 'repairing' | 'ready';
  etaTr: string;
  etaEn: string;
  noteTr: string;
  noteEn: string;
}

export interface RepairTrackerProps {
  locale: Locale;
  t: any;
  entries: TrackerEntry[];
}

const STEPS: Array<'received' | 'diagnosing' | 'repairing' | 'ready'> = [
  'received',
  'diagnosing',
  'repairing',
  'ready',
];

export default function RepairTracker({ locale, t, entries }: RepairTrackerProps) {
  const [query, setQuery] = useState('TR-1042');
  const [result, setResult] = useState<TrackerEntry | null>(entries[0] || null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = query.trim().toUpperCase();
    const match = entries.find((item) => item.code.toUpperCase() === normalized) || null;
    setResult(match);
    setSearched(true);
  };

  const activeIdx = result ? STEPS.indexOf(result.status) : -1;

  return (
    <div className="space-y-8">
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
        <label htmlFor="tracker-input" className="sr-only">{t.tracker.placeholder}</label>
        <input
          id="tracker-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.tracker.placeholder}
          className="flex-1 min-h-[52px] rounded-full bg-white border border-black/15 px-6 text-base font-semibold text-[#0F0F10] uppercase"
        />
        <button
          type="submit"
          className="min-h-[52px] px-8 rounded-full bg-[#0B1220] hover:bg-[#F97316] hover:text-[#0F0F10] text-white font-bold text-sm transition-colors cursor-pointer"
        >
          {t.tracker.button}
        </button>
      </form>

      {searched && !result && (
        <div role="status" className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-sm text-[#0F0F10]">
          {t.tracker.notFound}
        </div>
      )}

      {result && (
        <div className="bg-white border border-black/10 rounded-3xl p-6 md:p-8 space-y-8 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-black/10">
            <div>
              <span className="text-xs text-[#52525B] uppercase font-semibold">{t.tracker.deviceLabel}</span>
              <p className="font-display font-bold text-lg mt-0.5">{result.device}</p>
            </div>
            <div>
              <span className="text-xs text-[#52525B] uppercase font-semibold">{t.tracker.issueLabel}</span>
              <p className="font-semibold text-sm mt-1">{locale === 'tr' ? result.serviceTr : result.serviceEn}</p>
            </div>
            <div>
              <span className="text-xs text-[#52525B] uppercase font-semibold">{t.tracker.etaLabel}</span>
              <p className="font-semibold text-sm text-[#C2410C] mt-1">{locale === 'tr' ? result.etaTr : result.etaEn}</p>
            </div>
          </div>

          {/* 4-Step Progress */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {STEPS.map((stepKey, idx) => {
              const done = idx <= activeIdx;
              const isCurrent = idx === activeIdx;
              return (
                <div
                  key={stepKey}
                  className={`rounded-2xl p-4 border transition-colors ${
                    isCurrent
                      ? 'bg-[#0B1220] text-white border-[#0B1220]'
                      : done
                        ? 'bg-[#F97316]/15 border-[#F97316]/40 text-[#0F0F10]'
                        : 'bg-[#F7F5F0] border-black/5 text-[#52525B]'
                  }`}
                >
                  <span className="text-xs font-bold opacity-70">0{idx + 1}</span>
                  <p className="font-display font-bold text-sm mt-1">{t.tracker.steps[stepKey]}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-[#F7F5F0] rounded-2xl p-4 text-sm">
            <span className="font-semibold text-xs uppercase tracking-wider text-[#52525B] block mb-1">
              {t.tracker.notesLabel}
            </span>
            <p className="text-[#0F0F10]">{locale === 'tr' ? result.noteTr : result.noteEn}</p>
          </div>
        </div>
      )}
    </div>
  );
}
