export type Locale = 'en' | 'id';

export const defaultLocale: Locale = 'en';

export const locales: Record<Locale, string> = {
  en: 'English',
  id: 'Bahasa Indonesia'
};

export const translations = {
  en: {
    nav: {
      services: 'Services',
      caseStudies: 'Case Studies', 
      pricing: 'Pricing',
      guides: 'Guides',
      about: 'About',
      contact: 'Contact',
      getStarted: 'Get Started'
    },
    home: {
      hero: {
        title: 'Data automation, modern dashboards, and API integrations—for Indonesian SMEs.',
        subtitle: 'Stop spreadsheet chaos, ship a modern web app, or connect your systems in weeks.',
        ctaPrimary: 'Get a free 30‑min consult',
        ctaSecondary: 'See pricing'
      }
    },
    common: {
      learnMore: 'Learn more',
      viewCase: 'View case study',
      from: 'from',
      timeline: 'Timeline',
      includes: 'Includes',
      getStarted: 'Get started'
    }
  },
  id: {
    nav: {
      services: 'Layanan',
      caseStudies: 'Studi Kasus',
      pricing: 'Harga',
      guides: 'Panduan',
      about: 'Tentang',
      contact: 'Kontak',
      getStarted: 'Mulai'
    },
    home: {
      hero: {
        title: 'Otomasi data, dashboard modern, dan integrasi API—untuk UKM Indonesia.',
        subtitle: 'Akhiri Excel ganda, modernkan aplikasi, atau hubungkan sistem dalam hitungan minggu.',
        ctaPrimary: 'Konsultasi 30 menit gratis',
        ctaSecondary: 'Lihat harga'
      }
    },
    common: {
      learnMore: 'Pelajari lebih lanjut',
      viewCase: 'Lihat studi kasus',
      from: 'mulai',
      timeline: 'Waktu',
      includes: 'Termasuk',
      getStarted: 'Mulai'
    }
  }
} as const;

export function getLocaleFromUrl(url: URL): Locale {
  const [, locale] = url.pathname.split('/');
  return locale === 'id' ? 'id' : 'en';
}

export function t(locale: Locale, key: string): string {
  const keys = key.split('.');
  let value: any = translations[locale];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}