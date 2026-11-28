// render.js — one job: turn deals into HTML. No filtering, no routing.
import { VERDICT_LABEL } from './data.js';
import { discountOf as discount } from './filters.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function verdictBadge(deal) {
  return `<span class="verdict ${deal.verdict}">${VERDICT_LABEL[deal.verdict]}</span>`;
}

export function cardHTML(deal) {
  const off = discount(deal);
  const compare = (deal.also || [])
    .map((c) => `<div>${c.store}: <b>${money(c.price)}</b></div>`)
    .join('');
  return `<article class="card">
    ${verdictBadge(deal)}
    <h3><a href="#/deal/${deal.id}">${escapeHTML(deal.product)}</a></h3>
    <div class="store-line">${escapeHTML(deal.store)} &middot; ${escapeHTML(deal.category)}</div>
    <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="off">${off}% off</span></div>
    <p class="evidence">${escapeHTML(deal.evidence)}</p>
    <p class="meta">Checked ${escapeHTML(deal.checked)} &middot; source: ${escapeHTML(deal.source)}</p>
    ${compare ? `<div class="compare"><b>Same product elsewhere:</b>${compare}</div>` : ''}
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHTML(deal.store)} &rarr;</a>
  </article>`;
}

export function detailHTML(deal) {
  const off = discount(deal);
  const compare = (deal.also || [])
    .map((c) => `<div>${c.store}: <b>${money(c.price)}</b></div>`)
    .join('');
  return `<div class="detail">
    <a class="back" href="#/">&larr; All deals</a>
    <article class="card">
      ${verdictBadge(deal)}
      <h2>${escapeHTML(deal.product)}</h2>
      <div class="store-line">${escapeHTML(deal.store)} &middot; ${escapeHTML(deal.category)}</div>
      <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="off">${off}% off</span></div>
      <p class="evidence">${escapeHTML(deal.evidence)}</p>
      <p class="meta">Price checked ${escapeHTML(deal.checked)}. Read at: ${escapeHTML(deal.source)}.</p>
      ${compare ? `<div class="compare"><b>Same product elsewhere:</b>${compare}</div>` : ''}
      <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHTML(deal.store)} &rarr;</a>
    </article>
  </div>`;
}

export function escapeHTML(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
