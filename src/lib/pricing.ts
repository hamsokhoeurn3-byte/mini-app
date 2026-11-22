import type { Listing, ListingOption } from '@/types';

export const isPerPerson = (unit: string) => unit === 'per person';
export const isDated = (unit: string) => unit === 'per night' || unit === 'per day';

export function money(n: number): string {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

export function optionPrice(o: ListingOption): string {
  return o.max_price ? `$${o.price}–${o.max_price}` : money(o.price);
}

/** Short price for cards, e.g. { amount: "From $35", unit: "per car" } */
export function cardPrice(l: Listing): { amount: string; unit: string } {
  if (!l.price || l.price <= 0) return { amount: 'Quote', unit: 'on request' };
  const from = (l.options?.length ?? 0) > 1 || /^from/i.test(l.price_label ?? '') || /–/.test(l.price_label ?? '');
  return { amount: `${from ? 'From ' : ''}${money(l.price)}`, unit: l.price_unit };
}

export function nightsBetween(start: string, end: string): number {
  if (!start || !end) return 1;
  const diff = Math.round((new Date(end).getTime() - new Date(start).getTime()) / 86400000);
  return Math.max(1, diff);
}

/** Estimated total. TOS confirms the final price before any payment. */
export function calcTotal(opts: { unit: string; price: number; guests: number; days: number }): number {
  const { unit, price, guests, days } = opts;
  if (isPerPerson(unit)) return price * guests;
  if (isDated(unit)) return price * days;
  return price; // per car / vehicle / group / tuk-tuk / ride
}
