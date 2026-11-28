import React, { useState } from 'react';
import type { Locale } from '../../i18n/utils';

interface RepairOption {
  id: string;
  labelTr: string;
  labelEn: string;
  minStandard: number;
  maxStandard: number;
  minOriginal: number;
  maxOriginal: number;
  timeTr: string;
  timeEn: string;
}

const CATALOG: Record<'phone' | 'laptop' | 'appliance', { labelTr: string; labelEn: string; issues: RepairOption[] }> = {
  phone: {
    labelTr: 'Telefon',
    labelEn: 'Phone',
    issues: [
      { id: 'screen', labelTr: 'Ekran Değişimi (iPhone / Samsung)', labelEn: 'Screen Replacement (iPhone / Samsung)', minStandard: 2400, maxStandard: 4200, minOriginal: 3800, maxOriginal: 6800, timeTr: '45 dk', timeEn: '45 mins' },
      { id: 'battery', labelTr: 'Batarya Değişimi', labelEn: 'Battery Replacement', minStandard: 1100, maxStandard: 1700, minOriginal: 1650, maxOriginal: 2500, timeTr: '30 dk', timeEn: '30 mins' },
      { id: 'port', labelTr: 'Şarj Soketi Onarımı', labelEn: 'Charging Port Repair', minStandard: 750, maxStandard: 1200, minOriginal: 950, maxOriginal: 1500, timeTr: '40 dk', timeEn: '40 mins' },
    ],
  },
  laptop: {
    labelTr: 'Laptop',
    labelEn: 'Laptop',
    issues: [
      { id: 'thermal', labelTr: 'Fan Temizliği & Termal Macun', labelEn: 'Fan Cleaning & Thermal Repaste', minStandard: 850, maxStandard: 1200, minOriginal: 1100, maxOriginal: 1500, timeTr: '60 dk', timeEn: '60 mins' },
      { id: 'panel', labelTr: 'Laptop Ekran Panel Değişimi', labelEn: 'Laptop LCD/Retina Replacement', minStandard: 3200, maxStandard: 5400, minOriginal: 5800, maxOriginal: 9500, timeTr: '2 saat', timeEn: '2 hours' },
      { id: 'board', labelTr: 'Anakart Mikro-Lehimleme', labelEn: 'Motherboard Micro-Soldering', minStandard: 2200, maxStandard: 4500, minOriginal: 2500, maxOriginal: 4900, timeTr: '1–2 gün', timeEn: '1–2 days' },
    ],
  },
  appliance: {
    labelTr: 'Beyaz Eşya',
    labelEn: 'Home Appliance',
    issues: [
      { id: 'washer', labelTr: 'Çamaşır Makinesi Pompa / Kart', labelEn: 'Washing Machine Pump / PCB', minStandard: 900, maxStandard: 1800, minOriginal: 1250, maxOriginal: 2400, timeTr: 'Aynı gün', timeEn: 'Same day' },
      { id: 'fridge', labelTr: 'Buzdolabı Soğutma / Fan', labelEn: 'Fridge Cooling / Fan Motor', minStandard: 1100, maxStandard: 2200, minOriginal: 1450, maxOriginal: 2800, timeTr: 'Aynı gün', timeEn: 'Same day' },
      { id: 'combi', labelTr: 'Kombi Bakım & Arıza', labelEn: 'Combi Boiler Service & Fix', minStandard: 800, maxStandard: 1500, minOriginal: 1100, maxOriginal: 2100, timeTr: 'Aynı gün', timeEn: 'Same day' },
    ],
  },
};

function fmtTL(val: number) {
  return `${new Intl.NumberFormat('tr-TR').format(val)} ₺`;
}

export interface PriceEstimatorProps {
  locale: Locale;
  t: any;
  whatsappNumber: string;
  warrantyDays: number;
}

export default function PriceEstimator({ locale, t, whatsappNumber, warrantyDays }: PriceEstimatorProps) {
  const [category, setCategory] = useState<'phone' | 'laptop' | 'appliance'>('phone');
  const [issueIdx, setIssueIdx] = useState(0);
  const [tier, setTier] = useState<'standard' | 'original'>('original');

  const currentCat = CATALOG[category];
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
    <div className="bg-white border border-black/10 rounded-3xl p-6 md:p-10 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          {/* Category Pills */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2.5">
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
                      ? 'bg-[#0B1220] text-white'
                      : 'bg-[#F7F5F0] text-[#0F0F10] hover:bg-black/10'
                  }`}
                >
                  {locale === 'tr' ? CATALOG[cat].labelTr : CATALOG[cat].labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Issue Select */}
          <div>
            <label htmlFor="estimator-issue" className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2">
              {t.estimator.issueLabel}
            </label>
            <select
              id="estimator-issue"
              value={issueIdx}
              onChange={(e) => setIssueIdx(Number(e.target.value))}
              className="w-full min-h-[48px] rounded-2xl bg-[#F7F5F0] border border-black/10 px-4 py-3 text-sm font-semibold text-[#0F0F10]"
            >
              {currentCat.issues.map((item, idx) => (
                <option key={item.id} value={idx}>
                  {locale === 'tr' ? item.labelTr : item.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Part Tier */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-2.5">
              {t.estimator.tierLabel}
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTier('standard')}
                className={`min-h-[48px] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  tier === 'standard'
                    ? 'border-[#F97316] bg-[#F97316]/10 text-[#0F0F10]'
                    : 'border-black/10 bg-white text-[#52525B]'
                }`}
              >
                {t.estimator.tierStandard}
              </button>
              <button
                type="button"
                onClick={() => setTier('original')}
                className={`min-h-[48px] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  tier === 'original'
                    ? 'border-[#F97316] bg-[#F97316]/10 text-[#0F0F10]'
                    : 'border-black/10 bg-white text-[#52525B]'
                }`}
              >
                {t.estimator.tierOriginal}
              </button>
            </div>
          </div>
        </div>

        {/* Result Box */}
        <div className="lg:col-span-5 bg-[#0B1220] text-[#F7F5F0] rounded-3xl p-6 md:p-8 space-y-5">
          <div>
            <span className="text-xs uppercase tracking-wider text-white/60 font-semibold">
              {t.estimator.estimatedRange}
            </span>
            <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#F97316] mt-1">
              {fmtTL(minP)} – {fmtTL(maxP)}
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-white/80 border-t border-white/10 pt-4">
            <span>{t.estimator.estimatedTime}: <strong>{locale === 'tr' ? issue.timeTr : issue.timeEn}</strong></span>
            <span>{t.estimator.warrantyIncluded.replace('{WARRANTY_DAYS}', String(warrantyDays))}</span>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click_estimator"
            className="w-full min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#25D366] text-[#0F0F10] font-bold text-sm px-5 py-3 hover:brightness-105 transition"
          >
            {t.estimator.bookWhatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
