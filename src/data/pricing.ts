import repairsData from './repairs.json';

export type RepairCategory = 'phone' | 'laptop' | 'appliance';

export interface EstimatorIssue {
  id: string;
  repairId?: string;
  labelTr: string;
  labelEn: string;
  minStandard: number;
  maxStandard: number;
  minOriginal: number;
  maxOriginal: number;
  timeTr: string;
  timeEn: string;
}

export interface CategoryCatalog {
  labelTr: string;
  labelEn: string;
  issues: EstimatorIssue[];
}

/**
 * Single source of truth for pricing across Sık Yapılan İşlemler and Hızlı Fiyat Hesaplayıcı.
 * Original/OEM min/max values are synchronized with repairs.json starting prices.
 */
export const PRICING_CATALOG: Record<RepairCategory, CategoryCatalog> = {
  phone: {
    labelTr: 'Telefon',
    labelEn: 'Phone',
    issues: [
      {
        id: 'screen',
        repairId: 'iphone-14-screen',
        labelTr: 'Ekran Değişimi (iPhone / Samsung)',
        labelEn: 'Screen Replacement (iPhone / Samsung)',
        minStandard: 2400,
        maxStandard: 3150,
        minOriginal: 3200,
        maxOriginal: 5400,
        timeTr: '45 dk',
        timeEn: '45 mins',
      },
      {
        id: 'battery',
        repairId: 'iphone-13-battery',
        labelTr: 'Batarya Değişimi',
        labelEn: 'Battery Replacement',
        minStandard: 1100,
        maxStandard: 1400,
        minOriginal: 1450,
        maxOriginal: 2200,
        timeTr: '30 dk',
        timeEn: '30 mins',
      },
      {
        id: 'port',
        repairId: 'xiaomi-redmi-note-12-charging',
        labelTr: 'Şarj Soketi Onarımı',
        labelEn: 'Charging Port Repair',
        minStandard: 650,
        maxStandard: 950,
        minOriginal: 750,
        maxOriginal: 1200,
        timeTr: '40 dk',
        timeEn: '40 mins',
      },
    ],
  },
  laptop: {
    labelTr: 'Laptop',
    labelEn: 'Laptop',
    issues: [
      {
        id: 'panel',
        repairId: 'macbook-air-m1-screen',
        labelTr: 'Laptop Ekran Panel Değişimi',
        labelEn: 'Laptop LCD/Retina Replacement',
        minStandard: 4200,
        maxStandard: 6200,
        minOriginal: 6800,
        maxOriginal: 9500,
        timeTr: '2–3 saat',
        timeEn: '2–3 hours',
      },
      {
        id: 'keyboard',
        repairId: 'lenovo-thinkpad-keyboard',
        labelTr: 'Klavye Değişimi',
        labelEn: 'Keyboard Replacement',
        minStandard: 950,
        maxStandard: 1400,
        minOriginal: 1200,
        maxOriginal: 2400,
        timeTr: '1–2 saat',
        timeEn: '1–2 hours',
      },
      {
        id: 'thermal',
        repairId: 'gaming-laptop-thermal-paste',
        labelTr: 'Fan Temizliği & Termal Macun',
        labelEn: 'Fan Cleaning & Thermal Repaste',
        minStandard: 700,
        maxStandard: 1050,
        minOriginal: 850,
        maxOriginal: 1400,
        timeTr: '60 dk',
        timeEn: '60 mins',
      },
      {
        id: 'board',
        repairId: 'laptop-motherboard-repair',
        labelTr: 'Anakart Mikro-Lehimleme',
        labelEn: 'Motherboard Micro-Soldering',
        minStandard: 1900,
        maxStandard: 3600,
        minOriginal: 2200,
        maxOriginal: 4800,
        timeTr: '1–3 iş günü',
        timeEn: '1–3 business days',
      },
    ],
  },
  appliance: {
    labelTr: 'Beyaz Eşya',
    labelEn: 'Home Appliance',
    issues: [
      {
        id: 'washer',
        repairId: 'bosch-washing-machine',
        labelTr: 'Çamaşır Makinesi Pompa / Kart',
        labelEn: 'Washing Machine Pump / PCB',
        minStandard: 900,
        maxStandard: 1800,
        minOriginal: 1250,
        maxOriginal: 2400,
        timeTr: 'Aynı gün',
        timeEn: 'Same day',
      },
      {
        id: 'fridge',
        repairId: 'arcelik-fridge-cooling',
        labelTr: 'Buzdolabı Soğutma / Fan',
        labelEn: 'Fridge Cooling / Fan Motor',
        minStandard: 1100,
        maxStandard: 2200,
        minOriginal: 1450,
        maxOriginal: 2800,
        timeTr: 'Aynı gün',
        timeEn: 'Same day',
      },
      {
        id: 'combi',
        repairId: 'combi-boiler-service',
        labelTr: 'Kombi Bakım & Arıza',
        labelEn: 'Combi Boiler Service & Fix',
        minStandard: 800,
        maxStandard: 1500,
        minOriginal: 1100,
        maxOriginal: 2100,
        timeTr: 'Aynı gün',
        timeEn: 'Same day',
      },
    ],
  },
};

export interface FeaturedRepairCard {
  id: string;
  category: RepairCategory;
  estimatorIssueId: string;
  brand: string;
  slugTr: string;
  slugEn: string;
  titleTr: string;
  titleEn: string;
  issueTr: string;
  issueEn: string;
  priceMin: number;
  priceMax: number;
  durationTr: string;
  durationEn: string;
}

const REPAIR_TO_ISSUE: Record<string, { category: RepairCategory; issueId: string }> = {
  'iphone-14-screen': { category: 'phone', issueId: 'screen' },
  'iphone-13-battery': { category: 'phone', issueId: 'battery' },
  'samsung-s23-screen': { category: 'phone', issueId: 'screen' },
  'xiaomi-redmi-note-12-charging': { category: 'phone', issueId: 'port' },
  'macbook-air-m1-screen': { category: 'laptop', issueId: 'panel' },
  'lenovo-thinkpad-keyboard': { category: 'laptop', issueId: 'keyboard' },
};

/**
 * Returns the 6 featured repair cards with prices & durations resolved from PRICING_CATALOG where mapped.
 */
export function getFeaturedRepairs(): FeaturedRepairCard[] {
  return repairsData.slice(0, 6).map((item) => {
    const mapping = REPAIR_TO_ISSUE[item.id];
    const matchedIssue = mapping
      ? PRICING_CATALOG[mapping.category].issues.find((iss) => iss.id === mapping.issueId)
      : undefined;

    // For samsung-s23-screen, use its own specific priceMin/Max from repairsData since it's a flagship service pack
    const useIssuePrice = matchedIssue && item.id !== 'samsung-s23-screen';

    return {
      id: item.id,
      category: (item.category as RepairCategory) || 'phone',
      estimatorIssueId: mapping?.issueId || 'screen',
      brand: item.brand,
      slugTr: item.slugTr,
      slugEn: item.slugEn,
      titleTr: item.titleTr,
      titleEn: item.titleEn,
      issueTr: item.issueTr,
      issueEn: item.issueEn,
      priceMin: useIssuePrice ? matchedIssue.minOriginal : item.priceMin,
      priceMax: useIssuePrice ? matchedIssue.maxOriginal : item.priceMax,
      durationTr: item.durationTr,
      durationEn: item.durationEn,
    };
  });
}
