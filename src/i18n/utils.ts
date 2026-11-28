import tr from './tr.json';
import en from './en.json';
import { siteConfig } from '../site.config';

export type Locale = 'tr' | 'en';
export const translations = { tr, en } as const;

export function getTranslations(locale: Locale) {
  return translations[locale];
}

/**
 * Replaces {PLACEHOLDER} tokens from siteConfig or custom vars.
 */
export function tFormat(template: string, vars: Record<string, string | number> = {}): string {
  const merged: Record<string, string | number> = {
    SHOP_NAME: siteConfig.SHOP_NAME,
    DISTRICT: siteConfig.DISTRICT,
    CITY: siteConfig.CITY,
    WARRANTY_DAYS: siteConfig.WARRANTY_DAYS,
    REVIEW_COUNT: siteConfig.REVIEW_COUNT,
    RATING: siteConfig.RATING,
    ...vars,
  };
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    merged[key] !== undefined ? String(merged[key]) : `{${key}}`
  );
}

/**
 * Formats currency in Turkish style: 1.250 ₺
 */
export function formatTL(amount: number): string {
  return `${new Intl.NumberFormat('tr-TR').format(amount)} ₺`;
}

/**
 * Builds contextual WhatsApp link using siteConfig.WHATSAPP_NUMBER
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds mailto link with prefilled subject
 */
export function buildMailtoUrl(subject: string, body = ''): string {
  const params = new URLSearchParams({ subject });
  if (body) params.set('body', body);
  return `mailto:${siteConfig.EMAIL}?${params.toString()}`;
}

/**
 * Route mapping between TR and EN so language switcher preserves equivalent page.
 */
export const routeMap: Record<string, { tr: string; en: string }> = {
  home: { tr: '/', en: '/en/' },
  phone: { tr: '/telefon-tamiri', en: '/en/phone-repair' },
  laptop: { tr: '/laptop-tamiri', en: '/en/laptop-repair' },
  appliance: { tr: '/beyaz-esya-tamiri', en: '/en/appliance-repair' },
  tracker: { tr: '/tamir-takip', en: '/en/repair-tracker' },
  blog: { tr: '/blog', en: '/en/blog' },
  about: { tr: '/hakkimizda', en: '/en/about' },
  contact: { tr: '/iletisim', en: '/en/contact' },
  kvkk: { tr: '/kvkk', en: '/en/privacy' },
  cookies: { tr: '/cerez-politikasi', en: '/en/cookies' },
};

export function getAlternatePath(currentPath: string, targetLocale: Locale): string {
  const normalized = currentPath.length > 1 && currentPath.endsWith('/')
    ? currentPath.slice(0, -1)
    : currentPath;

  for (const pair of Object.values(routeMap)) {
    const trNorm = pair.tr.length > 1 && pair.tr.endsWith('/') ? pair.tr.slice(0, -1) : pair.tr;
    const enNorm = pair.en.length > 1 && pair.en.endsWith('/') ? pair.en.slice(0, -1) : pair.en;
    if (normalized === trNorm || normalized === enNorm) {
      return pair[targetLocale];
    }
  }

  // Fallback for dynamic blog/repair pages if not explicitly passed
  if (targetLocale === 'en') {
    return normalized.startsWith('/en') ? currentPath : `/en${normalized === '/' ? '/' : normalized}`;
  }
  return normalized.startsWith('/en') ? normalized.replace(/^\/en/, '') || '/' : currentPath;
}
