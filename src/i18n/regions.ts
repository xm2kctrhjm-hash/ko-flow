import type { Lang } from './translations';

export type Currency =
  | 'EUR' | 'USD' | 'GBP' | 'CHF' | 'JPY' | 'AUD' | 'CAD'
  | 'SEK' | 'DKK' | 'NOK' | 'PLN' | 'CZK' | 'RON' | 'HUF'
  | 'BRL' | 'SGD' | 'KRW' | 'INR' | 'CNY' | 'HKD' | 'AED'
  | 'SAR' | 'ILS' | 'ZAR' | 'MXN' | 'NZD' | 'TWD' | 'ARS';

export type RegionGroup = 'Europe' | 'Americas' | 'Asia-Pacific' | 'MENA & Africa';

export interface Region {
  code: string;
  name: string;
  flag: string;
  lang: Lang;
  currency: Currency;
  rate: number; // 1 EUR = x of this currency
  group: RegionGroup;
}

export const REGIONS: Region[] = [
  // ── Europe ──────────────────────────────────────────────────
  { code: 'EU', name: 'European Union', flag: '🇪🇺', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'DE', name: 'Germany',        flag: '🇩🇪', lang: 'de', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'AT', name: 'Austria',        flag: '🇦🇹', lang: 'de', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'CH', name: 'Switzerland',    flag: '🇨🇭', lang: 'de', currency: 'CHF', rate: 0.94,   group: 'Europe' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', lang: 'en', currency: 'GBP', rate: 0.86,   group: 'Europe' },
  { code: 'FR', name: 'France',         flag: '🇫🇷', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'ES', name: 'Spain',          flag: '🇪🇸', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'IT', name: 'Italy',          flag: '🇮🇹', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'NL', name: 'Netherlands',    flag: '🇳🇱', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'BE', name: 'Belgium',        flag: '🇧🇪', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'PT', name: 'Portugal',       flag: '🇵🇹', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'SE', name: 'Sweden',         flag: '🇸🇪', lang: 'en', currency: 'SEK', rate: 11.4,   group: 'Europe' },
  { code: 'DK', name: 'Denmark',        flag: '🇩🇰', lang: 'en', currency: 'DKK', rate: 7.46,   group: 'Europe' },
  { code: 'NO', name: 'Norway',         flag: '🇳🇴', lang: 'en', currency: 'NOK', rate: 11.7,   group: 'Europe' },
  { code: 'FI', name: 'Finland',        flag: '🇫🇮', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'PL', name: 'Poland',         flag: '🇵🇱', lang: 'en', currency: 'PLN', rate: 4.27,   group: 'Europe' },
  { code: 'CZ', name: 'Czechia',        flag: '🇨🇿', lang: 'en', currency: 'CZK', rate: 25.1,   group: 'Europe' },
  { code: 'RO', name: 'Romania',        flag: '🇷🇴', lang: 'en', currency: 'RON', rate: 4.98,   group: 'Europe' },
  { code: 'HU', name: 'Hungary',        flag: '🇭🇺', lang: 'en', currency: 'HUF', rate: 392,    group: 'Europe' },
  { code: 'GR', name: 'Greece',         flag: '🇬🇷', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },
  { code: 'IE', name: 'Ireland',        flag: '🇮🇪', lang: 'en', currency: 'EUR', rate: 1.0,    group: 'Europe' },

  // ── Americas ────────────────────────────────────────────────
  { code: 'US', name: 'United States',  flag: '🇺🇸', lang: 'en', currency: 'USD', rate: 1.09,   group: 'Americas' },
  { code: 'CA', name: 'Canada',         flag: '🇨🇦', lang: 'en', currency: 'CAD', rate: 1.49,   group: 'Americas' },
  { code: 'BR', name: 'Brazil',         flag: '🇧🇷', lang: 'en', currency: 'BRL', rate: 5.42,   group: 'Americas' },
  { code: 'MX', name: 'Mexico',         flag: '🇲🇽', lang: 'en', currency: 'MXN', rate: 18.5,   group: 'Americas' },
  { code: 'AR', name: 'Argentina',      flag: '🇦🇷', lang: 'en', currency: 'ARS', rate: 1000,   group: 'Americas' },

  // ── Asia-Pacific ─────────────────────────────────────────────
  { code: 'AU', name: 'Australia',      flag: '🇦🇺', lang: 'en', currency: 'AUD', rate: 1.65,   group: 'Asia-Pacific' },
  { code: 'NZ', name: 'New Zealand',    flag: '🇳🇿', lang: 'en', currency: 'NZD', rate: 1.78,   group: 'Asia-Pacific' },
  { code: 'JP', name: 'Japan',          flag: '🇯🇵', lang: 'en', currency: 'JPY', rate: 162,    group: 'Asia-Pacific' },
  { code: 'SG', name: 'Singapore',      flag: '🇸🇬', lang: 'en', currency: 'SGD', rate: 1.47,   group: 'Asia-Pacific' },
  { code: 'HK', name: 'Hong Kong',      flag: '🇭🇰', lang: 'en', currency: 'HKD', rate: 8.5,    group: 'Asia-Pacific' },
  { code: 'TW', name: 'Taiwan',         flag: '🇹🇼', lang: 'en', currency: 'TWD', rate: 35,     group: 'Asia-Pacific' },
  { code: 'KR', name: 'South Korea',    flag: '🇰🇷', lang: 'en', currency: 'KRW', rate: 1450,   group: 'Asia-Pacific' },
  { code: 'IN', name: 'India',          flag: '🇮🇳', lang: 'en', currency: 'INR', rate: 90,     group: 'Asia-Pacific' },
  { code: 'CN', name: 'China',          flag: '🇨🇳', lang: 'en', currency: 'CNY', rate: 7.9,    group: 'Asia-Pacific' },

  // ── MENA & Africa ────────────────────────────────────────────
  { code: 'AE', name: 'UAE',            flag: '🇦🇪', lang: 'en', currency: 'AED', rate: 4.0,    group: 'MENA & Africa' },
  { code: 'SA', name: 'Saudi Arabia',   flag: '🇸🇦', lang: 'en', currency: 'SAR', rate: 4.09,   group: 'MENA & Africa' },
  { code: 'IL', name: 'Israel',         flag: '🇮🇱', lang: 'en', currency: 'ILS', rate: 4.0,    group: 'MENA & Africa' },
  { code: 'ZA', name: 'South Africa',   flag: '🇿🇦', lang: 'en', currency: 'ZAR', rate: 20.5,   group: 'MENA & Africa' },
];

export const REGION_GROUPS: RegionGroup[] = ['Europe', 'Americas', 'Asia-Pacific', 'MENA & Africa'];

export const DEFAULT_REGION = REGIONS[0]; // EU

export function formatPrice(eurPrice: number, region: Region): string {
  const converted = Math.round(eurPrice * region.rate);
  try {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency: region.currency,
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }).format(converted);
  } catch {
    return `${region.currency} ${converted.toLocaleString()}`;
  }
}
