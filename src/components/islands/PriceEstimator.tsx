import React, { useEffect, useState } from 'react';
import { PRICING_CATALOG, type RepairCategory } from '../../data/pricing';
import type { Locale } from '../../i18n/utils';

function fmtTL(val: number) {
  return `${new Intl.NumberFormat('tr-TR').format(val)} ₺`;
}

export interface PriceEstimatorProps {
  locale: Locale;
  t: any;
  whatsappNumber: string;
  warrantyDays: number;
  initialCategory?: RepairCategory;
}

export default function PriceEstimator({
  locale,
  t,
  whatsappNumber,
  warrantyDays,
  initialCategory = 'phone',
}: PriceEstimatorProps) {
  const [category, setCategory] = useState<RepairCategory>(initialCategory);
  const [issueIdx, setIssueIdx] = useState(0);
  const [tier, setTier] = useState<'standard' | 'original'>('original');

  useEffect(() => {
    const onSelectRepair = (e: Event) => {
      const detail = (e as CustomEvent<{ category?: RepairCategory; issueId?: string }>).detail;
      if (!detail?.category || !PRICING_CATALOG[detail.category]) return;
      setCategory(detail.category);
      const issues = PRICING_CATALOG[detail.category].issues;
      const idx = detail.issueId ? issues.findIndex((iss) => iss.id === detail.issueId) : 0;
      setIssueIdx(idx >= 0 ? idx : 0);
      setTier('original');
    };
    window.addEventListener('select-estimator-repair', onSelectRepair);
    return () => window.removeEventListener('select-estimator-repair', onSelectRepair);
  }, []);

  const currentCat = PRICING_CATALOG[category];
  const issue = currentCat.issues[issueIdx] || currentCat.issues[0];
  const minP = tier === 'original' ? issue.minOriginal : issue.minStandard;
  const maxP = tier === 'original' ? issue.maxOriginal : issue.maxStandard;
  const issueName = locale === 'tr' ? issue.labelTr : issue.labelEn;
  const tierName = tier === 'original' ? t.estimator.tierOriginal : t.estimator.tierStandard;

  const waUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    locale === 'tr'
      ? `Merhaba, "${issueName}" (${tierName}) için ${fmtTL(minP)} – ${fmtTL(maxP)} aralığında randevu almak istiyorum.`
      : `Hi, I'd like to book "${issueName}" (${tierName}), estimated at ${fmtTL(minP)} – ${fmtTL(maxP)}.`
  )}`;

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          {/* Category Pills */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              {t.estimator.categoryLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {(['phone', 'laptop', 'appliance'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setIssueIdx(0);
                  }}
                  className={`min-h-[48px] px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#1D5FD6] text-white'
                      : 'bg-white/10 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  {locale === 'tr' ? PRICING_CATALOG[cat].labelTr : PRICING_CATALOG[cat].labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Issue Select */}
          <div>
            <label htmlFor="estimator-issue" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              {t.estimator.issueLabel}
            </label>
            <select
              id="estimator-issue"
              value={issueIdx}
              onChange={(e) => setIssueIdx(Number(e.target.value))}
              className="w-full min-h-[48px] rounded-2xl bg-[#1E293B] border border-white/10 px-4 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D5FD6]"
            >
              {currentCat.issues.map((item, idx) => (
                <option key={item.id} value={idx} className="bg-[#0F172A] text-white">
                  {locale === 'tr' ? item.labelTr : item.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Part Tier */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              {t.estimator.tierLabel}
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTier('standard')}
                className={`min-h-[48px] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  tier === 'standard'
                    ? 'border-[#1D5FD6] bg-[#1D5FD6] text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {t.estimator.tierStandard}
              </button>
              <button
                type="button"
                onClick={() => setTier('original')}
                className={`min-h-[48px] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  tier === 'original'
                    ? 'border-[#1D5FD6] bg-[#1D5FD6] text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {t.estimator.tierOriginal}
              </button>
            </div>
          </div>
        </div>

        {/* Result Box */}
        <div className="lg:col-span-5 bg-white text-[#0F172A] border border-slate-900/8 rounded-3xl p-6 md:p-8 space-y-5">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#475569] font-semibold">
              {t.estimator.estimatedRange}
            </span>
            <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tabular-nums mt-1">
              {fmtTL(minP)} – {fmtTL(maxP)}
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-[#475569] border-t border-slate-900/10 pt-4">
            <span>{t.estimator.estimatedTime}: <strong className="text-[#0F172A] tabular-nums">{locale === 'tr' ? issue.timeTr : issue.timeEn}</strong></span>
            <span>{t.estimator.warrantyIncluded.replace('{WARRANTY_DAYS}', String(warrantyDays))}</span>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click_estimator"
            className="w-full min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm px-5 py-3 transition-colors"
          >
            {t.estimator.bookWhatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
