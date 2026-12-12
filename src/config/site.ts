/**
 * Single source of truth for all business data and placeholder contact details.
 * TODO: Replace with live client info before production launch.
 */
export const siteConfig = {
  SHOP_NAME: 'Cep & Notebook Hastanesi',
  TAGLINE_TR: 'Telefon, Laptop & Beyaz Eşya Onarım Merkezi',
  TAGLINE_EN: 'Phone, Laptop & Home Appliance Repair Studio',

  // TODO: Replace with live client info
  PHONE: '+90 216 000 00 00',
  PHONE_DISPLAY: '0216 000 00 00',
  WHATSAPP_NUMBER: '905000000000', // International format without +, e.g. 905XXXXXXXXX
  EMAIL: 'merhaba@tamiratolye-ornek.com',
  ADDRESS: 'Örnek Mahallesi, Atatürk Caddesi No: 42/A',
  DISTRICT: 'Kadıköy',
  CITY: 'İstanbul',
  HOURS: {
    TR: 'Pzt–Cmt: 09:30 – 20:00',
    EN: 'Mon–Sat: 09:30 – 20:00',
    SCHEMA: 'Mo-Sa 09:30-20:00',
  },
  GEO: {
    LAT: 40.9901,
    LNG: 29.0291,
  },
  GOOGLE_MAPS_URL: 'https://maps.google.com/?q=40.9901,29.0291',
  INSTAGRAM: 'https://instagram.com/tamiratolye_ornek',

  WARRANTY_DAYS: 180,
  REVIEW_COUNT: 480,
  RATING: '4.9',
  YEARS_IN_BUSINESS: 9,
  DEVICES_REPAIRED: '14.500+',
  PRICE_RANGE: '₺₺',
  SITE_URL: 'https://tamiratolye-ornek.pages.dev',
  TURNSTILE_SITE_KEY: '1x00000000000000000000AA', // Cloudflare Turnstile test key; replace in production
  ANALYTICS_ID: '', // Optional GA4 or Plausible domain loaded only after cookie consent
} as const;

export type SiteConfig = typeof siteConfig;
