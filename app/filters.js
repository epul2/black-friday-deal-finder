// filters.js — one job: narrow the deal list by what the shopper asks for,
// and order it the way they asked. Pure functions, no DOM.
import { VERDICT_RANK } from './data.js';

export function discountOf(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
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
  else if (sortKey === 'price') list.sort((a, b) => a.sale - b.sale);
  else if (sortKey === 'name') list.sort((a, b) => a.product.localeCompare(b.product));
  else list.sort((a, b) => VERDICT_RANK[b.verdict] - VERDICT_RANK[a.verdict] || discountOf(b) - discountOf(a));
  return list;
}

export function storeNames(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}
