// filters.js — one job: narrow the deal list by what the shopper asks for,
// and order it the way they asked. Pure functions, no DOM.
import { VERDICT_RANK } from './data.js';

// The discount that is real: for a deal whose "was" is flagged as padded,
// measure against the honest reference price (honestUsual) when we have one;
// with no honest reference the discount is 0, not the padded headline.
export function discountOf(deal) {
  const ref = deal.padded ? (deal.honestUsual ?? null) : deal.usual;
  if (!ref || ref <= 0) return 0;
  return Math.max(0, Math.round((1 - deal.sale / ref) * 100));
}

// The saving that is real, for the KPI strip: a padded "was" contributes
// only what the honest reference price supports (0 when there is none).
export function savingOf(deal) {
  const ref = deal.padded ? (deal.honestUsual ?? deal.sale) : deal.usual;
  return Math.max(0, ref - deal.sale);
}

// Honest score, 0-100, shown on every card and explained in the footer:
// discount depth (up to 65) + verdict bonus + 5 when no store we compared
// sells it cheaper. A shallow routine discount scores low on purpose.
const VERDICT_BONUS = { newlow: 25, strong: 15, routine: 0 };

export function scoreBreakdown(deal) {
  const depth = Math.min(discountOf(deal) * 1.2, 65);
  const verdict = VERDICT_BONUS[deal.verdict] || 0;
  const compared = deal.also || [];
  const cheapest = compared.length > 0 && compared.every((c) => deal.sale <= c.price) ? 5 : 0;
  // A flagged padded "was" costs 10: the headline discount is not real.
  const padded = deal.padded ? -10 : 0;
  return { depth: Math.round(depth), verdict, cheapest, padded, total: Math.max(0, Math.min(100, Math.round(depth + verdict + cheapest + padded))) };
}

export function honestScore(deal) {
  return scoreBreakdown(deal).total;
}

export function filterDeals(deals, { q, category, store, minDiscount }) {
  const needle = (q || '').trim().toLowerCase();
  return deals.filter((d) => {
    if (category && category !== 'all' && d.category !== category) return false;
    if (store && d.store !== store) return false;
    if (minDiscount && discountOf(d) < minDiscount) return false;
    if (needle) {
      const hay = `${d.product} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sortKey) {
  const list = [...deals];
  if (sortKey === 'discount') list.sort((a, b) => discountOf(b) - discountOf(a));
  else if (sortKey === 'score') list.sort((a, b) => honestScore(b) - honestScore(a));
  else if (sortKey === 'price') list.sort((a, b) => a.sale - b.sale);
  else if (sortKey === 'name') list.sort((a, b) => a.product.localeCompare(b.product));
  else list.sort((a, b) => VERDICT_RANK[b.verdict] - VERDICT_RANK[a.verdict] || discountOf(b) - discountOf(a));
  return list;
}

export function storeNames(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}
