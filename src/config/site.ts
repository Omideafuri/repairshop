/**
 * Single source of truth for all business data for CNH Teknik Servis (Konak, İzmir).
 */
export const siteConfig = {
  SHOP_NAME: 'Cep Telefonu Notebook Hastanesi — CNH Teknik Servis',
  SHORT_NAME: 'Cep & Notebook Hastanesi',
  COPYRIGHT_NAME: 'Cep Telefonu Notebook Hastanesi (CNH Teknik Servis)',
  TAGLINE_TR: 'Telefon, Laptop & Elektronik Onarım Merkezi',
  TAGLINE_EN: 'Phone, Laptop & Electronics Repair Studio',

  PHONE: '+905077221090',
  PHONE_DISPLAY: '+90 507 722 10 90',
  WHATSAPP_NUMBER: '905077221090',
  EMAIL: '', // Leave empty until a real business email is configured

  ADDRESS: 'İsmet Kaptan, Şair Eşref Blv. No:24/B, 35220',
  BUILDING_NOTE_TR: 'Musullugil İş Merkezi',
  BUILDING_NOTE_EN: 'Musullugil Business Center',
  PLUS_CODE: 'C4GQ+9R Konak, İzmir, Türkiye',
  DISTRICT: 'Konak',
  CITY: 'İzmir',

  // TODO: Confirm exact closing hour with client
  HOURS: {
    TR: 'Pzt–Cmt: 09:00 – 19:00 · Pazar: Kapalı',
    EN: 'Mon–Sat: 09:00 – 19:00 · Sun: Closed',
    SCHEMA: 'Mo-Sa 09:00-19:00',
  },

  GEO: {
    LAT: 38.4234,
    LNG: 27.1396,
  },
  MAP_QUERY: 'Cep Telefonu Notebook Hastanesi - CNH Teknik Servis, İsmet Kaptan, Şair Eşref Blv. No:24/B, 35220 Konak/İzmir, Türkiye',
  GOOGLE_MAPS_URL: 'https://maps.app.goo.gl/h4dpj31w47enUg6S7',
  INSTAGRAM: '',

  WARRANTY_DAYS: 180,
  REVIEW_COUNT: 74,
  RATING: '4.4',
  YEARS_IN_BUSINESS: 9,
  DEVICES_REPAIRED: '14.500+',
  SITE_URL: 'https://repairshop-phi.vercel.app',
  TURNSTILE_SITE_KEY: '1x00000000000000000000AA', // Cloudflare Turnstile test key; replace in production
  ANALYTICS_ID: '', // Optional GA4 or Plausible domain loaded only after cookie consent
} as const;

export type SiteConfig = typeof siteConfig;
