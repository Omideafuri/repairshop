import repairsData from './repairs.json';

export type RepairCategory = 'phone' | 'laptop' | 'appliance';

export interface ServiceRepairItem {
  id: string;
  labelTr: string;
  labelEn: string;
  descTr: string;
  descEn: string;
  timeTr: string;
  timeEn: string;
}

export interface CategoryCatalog {
  labelTr: string;
  labelEn: string;
  issues: ServiceRepairItem[];
}

/**
 * Single source of truth for repair services and typical turnaround times.
 */
export const SERVICE_CATALOG: Record<RepairCategory, CategoryCatalog> = {
  phone: {
    labelTr: 'Telefon',
    labelEn: 'Phone',
    issues: [
      {
        id: 'screen',
        labelTr: 'Ekran Değişimi (iPhone / Samsung)',
        labelEn: 'Screen Replacement (iPhone / Samsung)',
        descTr: 'Kırık veya dokunmatiği çalışmayan OLED/AMOLED ekranların True Tone ve sensör kalibrasyonlu değişimi.',
        descEn: 'OLED/AMOLED display replacement for cracked or dead-touch screens with True Tone and sensor calibration.',
        timeTr: '45 dk',
        timeEn: '45 mins',
      },
      {
        id: 'battery',
        labelTr: 'Batarya Değişimi',
        labelEn: 'Battery Replacement',
        descTr: 'Sıfır döngülü pil değişimi ve kasa içi sızdırmazlık bandı yenileme.',
        descEn: 'Zero-cycle battery cell replacement with fresh perimeter adhesive sealing.',
        timeTr: '30 dk',
        timeEn: '30 mins',
      },
      {
        id: 'port',
        labelTr: 'Şarj Soketi Onarımı',
        labelEn: 'Charging Port Repair',
        descTr: 'Mikroskop altı soket temizliği, temassızlık giderme ve gerekirse alt bord değişimi.',
        descEn: 'Microscope-level port cleaning, loose connection repair, or sub-board replacement.',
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
        labelTr: 'Laptop Ekran Panel Değişimi',
        labelEn: 'Laptop LCD/Retina Replacement',
        descTr: 'MacBook Retina ve Windows IPS panellerin temiz tezgah ortamında birebir değişimi.',
        descEn: 'Precision Retina and IPS panel replacement for MacBook and Windows laptops.',
        timeTr: '2–3 saat',
        timeEn: '2–3 hours',
      },
      {
        id: 'keyboard',
        labelTr: 'Klavye Değişimi',
        labelEn: 'Keyboard Replacement',
        descTr: 'Sıvı teması veya aşınma sonrası çalışmayan tuşlar için birebir Türkçe Q / US klavye değişimi.',
        descEn: 'Exact-fit Turkish Q or US keyboard replacement for spill-damaged or worn keys.',
        timeTr: '1–2 saat',
        timeEn: '1–2 hours',
      },
      {
        id: 'thermal',
        labelTr: 'Fan Temizliği & Termal Macun',
        labelEn: 'Fan Cleaning & Thermal Repaste',
        descTr: 'Tıkalı soğutma ızgaralarının temizlenmesi ve yüksek iletkenlikli termal macun uygulaması.',
        descEn: 'Deep heatsink dust flush and high-conductivity thermal compound application.',
        timeTr: '60 dk',
        timeEn: '60 mins',
      },
      {
        id: 'board',
        labelTr: 'Anakart & Nintendo Switch Mikro-Lehimleme',
        labelEn: 'Motherboard & Nintendo Switch Micro-Soldering',
        descTr: 'Kısa devre, güç entegresi ve HDMI/şarj portu arızalarında mikroskop altında bileşen düzeyinde onarım.',
        descEn: 'Component-level micro-soldering for shorted power rails, ICs, and Nintendo Switch ports.',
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
        id: 'robot-vacuum',
        labelTr: 'Robot Süpürge LiDAR / Batarya',
        labelEn: 'Robot Vacuum LiDAR / Battery',
        descTr: 'LDS sensör hatası, istasyona dönmeme, batarya ve anakart onarımı.',
        descEn: 'LiDAR turret faults, dock charging issues, battery replacement, and PCB repair.',
        timeTr: '2 saat',
        timeEn: '2 hours',
      },
      {
        id: 'brush-motor',
        labelTr: 'Emiş & Fırça Motoru Değişimi',
        labelEn: 'Suction & Brush Motor Swap',
        descTr: 'Robot süpürge fan türbini, yan fırça motoru ve sıvı teması temizliği.',
        descEn: 'Robot vacuum fan turbine, side-brush motor, and liquid-intake cleaning.',
        timeTr: '2 saat',
        timeEn: '2 hours',
      },
      {
        id: 'fridge',
        labelTr: 'Buzdolabı Soğutma / Fan',
        labelEn: 'Fridge Cooling / Fan Motor',
        descTr: 'Alt bölme soğutmama, buzlanma ve fan motoru arızalarında yerinde arıza tespiti ve onarım.',
        descEn: 'On-site diagnostics and repair for defrost faults, cooling loss, and fan motors.',
        timeTr: 'Aynı gün',
        timeEn: 'Same day',
      },
      {
        id: 'combi',
        labelTr: 'Kombi Bakım & Arıza',
        labelEn: 'Combi Boiler Service & Fix',
        descTr: 'Sıcak su dalgalanması, basınç düşüşü ve yıllık periyodik kombi bakımı.',
        descEn: 'Ignition fault repair, pressure diagnostics, and annual combi boiler maintenance.',
        timeTr: 'Aynı gün',
        timeEn: 'Same day',
      },
    ],
  },
};

export interface FeaturedRepairCard {
  id: string;
  category: RepairCategory;
  brand: string;
  slugTr: string;
  slugEn: string;
  titleTr: string;
  titleEn: string;
  issueTr: string;
  issueEn: string;
  durationTr: string;
  durationEn: string;
}

export function getFeaturedRepairs(): FeaturedRepairCard[] {
  return repairsData.slice(0, 6).map((item) => ({
    id: item.id,
    category: (item.category as RepairCategory) || 'phone',
    brand: item.brand,
    slugTr: item.slugTr,
    slugEn: item.slugEn,
    titleTr: item.titleTr,
    titleEn: item.titleEn,
    issueTr: item.issueTr,
    issueEn: item.issueEn,
    durationTr: item.durationTr,
    durationEn: item.durationEn,
  }));
}
