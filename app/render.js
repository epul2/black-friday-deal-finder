// render.js — one job: turn deals into HTML. No filtering, no routing.
import { VERDICT_LABEL } from './data.js';
import { discountOf as discount, honestScore, scoreBreakdown, savingOf } from './filters.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function verdictBadge(deal) {
  return `<span class="verdict ${deal.verdict}">${VERDICT_LABEL[deal.verdict]}</span>`;
}

export function scoreBadge(deal) {
  return `<span class="score">Honest score ${honestScore(deal)}</span>`;
}

export function kpisHTML(deals) {
  const newlow = deals.filter((d) => d.verdict === 'newlow').length;
  // Average saving counts only deals whose usual price we trust; a padded
  // "was" would inflate it with a discount that never existed.
  const honest = deals.filter((d) => !d.padded);
  const avgOff = honest.length ? Math.round(honest.reduce((s, d) => s + discount(d), 0) / honest.length) : 0;
  const totalSaved = deals.reduce((s, d) => s + savingOf(d), 0);
  const padded = deals.filter((d) => d.padded).length;
  const stores = [...new Set(deals.map((d) => d.store))].length;
  return `<div class="kpi"><b>${deals.length}</b><span>deals checked today</span></div>
  <div class="kpi"><b>${stores}</b><span>stores</span></div>
  <div class="kpi"><b>${newlow}</b><span>lowest ever</span></div>
  <div class="kpi"><b>${avgOff}%</b><span>average saving</span></div>
  <div class="kpi"><b>${money(totalSaved)}</b><span>total saving</span></div>
  ${padded ? `<div class="kpi alert"><b>${padded}</b><span>padded “was” caught</span></div>` : ''}`;
}

export function cardHTML(deal) {
  const off = discount(deal);
  const compare = (deal.also || [])
    .map((c) => `<div>${c.store}: <b>${money(c.price)}</b></div>`)
    .join('');
  return `<article class="card">
    <div class="badges">${verdictBadge(deal)}${scoreBadge(deal)}</div>
    <h3><a href="#/deal/${deal.id}">${escapeHTML(deal.product)}</a></h3>
    <div class="store-line">${escapeHTML(deal.store)} &middot; ${escapeHTML(deal.category)}</div>
    <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="off">${off}% off</span></div>
    ${deal.padded ? `<p class="padded">Padded was: ${escapeHTML(deal.padded)}</p>` : ''}
    <p class="evidence">${escapeHTML(deal.evidence)}</p>
    <p class="meta">Checked ${escapeHTML(deal.checked)} &middot; source: ${escapeHTML(deal.source)}</p>
    ${compare ? `<div class="compare"><b>Same product elsewhere:</b>${compare}</div>` : ''}
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${escapeHTML(deal.store)} &rarr;</a>
  </article>`;
}

export function detailHTML(deal) {
  const off = discount(deal);
  const parts = scoreBreakdown(deal);
  const compare = (deal.also || [])
    .map((c) => `<div>${c.store}: <b>${money(c.price)}</b></div>`)
    .join('');
  return `<div class="detail">
    <a class="back" href="#/">&larr; All deals</a>
    <article class="card">
      <div class="badges">${verdictBadge(deal)}${scoreBadge(deal)}</div>
      <h2>${escapeHTML(deal.product)}</h2>
      <div class="store-line">${escapeHTML(deal.store)} &middot; ${escapeHTML(deal.category)}</div>
      <div class="prices"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="off">${off}% off</span></div>
      <p class="score-line">Honest score ${parts.total}/100 — ${parts.depth} for ${off}% off, +${parts.verdict} for ${VERDICT_LABEL[deal.verdict]}${parts.cheapest ? `, +${parts.cheapest} because no store we compared sells it cheaper` : ''}${parts.padded ? `, ${parts.padded} because the usual price is flagged as padded` : ''}.</p>
      ${deal.padded ? `<p class="padded">Padded was: ${escapeHTML(deal.padded)}</p>` : ''}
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
