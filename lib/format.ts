import type { Currency } from './types';

export const fmtNGN = (n: number) => '₦' + new Intl.NumberFormat('en-NG').format(Math.round(n));
export const fmtUSD = (n: number) => '$' + new Intl.NumberFormat('en-US').format(Math.round(n));
export const fmtNumber = (n: number) => new Intl.NumberFormat('en-US').format(Math.round(n));

export const fmtPrice = (ngn: number, usd: number, currency: Currency) =>
  currency === 'NGN' ? fmtNGN(ngn) : fmtUSD(usd);

export const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
