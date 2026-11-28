// main.js — one job: wire the page together. Hash routes (#/ list, #/deal/<id>
// detail), the toolbar controls, the stats bar and the top verdict picks.
import { DEALS, CATEGORIES, VERDICT_RANK } from './data.js';
import { filterDeals, sortDeals, storeNames, discountOf, honestScore } from './filters.js';
import { cardHTML, detailHTML, kpisHTML } from './render.js';

const app = document.getElementById('app');
const stats = document.getElementById('stats');
const kpis = document.getElementById('kpis');
const picks = document.getElementById('top-picks');
const searchInput = document.getElementById('search');
const categoryBox = document.getElementById('categories');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('discount');
const sortSelect = document.getElementById('sort');

const state = { q: '', category: 'all', store: '', minDiscount: 0, sort: 'score' };

function renderStats() {
  const stores = storeNames(DEALS).length;
  stats.innerHTML = `<b>${DEALS.length} deals</b>${stores} stores &middot; checked 28 Nov 2026`;
}

function renderKpis() {
  kpis.innerHTML = kpisHTML(DEALS);
}

function renderCategories() {
  categoryBox.innerHTML = CATEGORIES.map(([value, label]) =>
    `<button class="chip" data-value="${value}" aria-pressed="${state.category === value}">${label}</button>`).join('');
  categoryBox.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.category = chip.dataset.value;
      renderCategories();
      renderList();
    });
  });
}

function renderStores() {
  storeSelect.innerHTML = '<option value="">All stores</option>' +
    storeNames(DEALS).map((s) => `<option value="${s}">${s}</option>`).join('');
}

function renderPicks() {
  // The top picks follow the shopper's current filter, so the strip never
  // disagrees with the list beneath it.
  const pool = filterDeals(DEALS, state);
  const best = [...pool]
    .sort((a, b) => honestScore(b) - honestScore(a))
    .slice(0, 3);
  if (!best.length) { picks.innerHTML = ''; picks.style.display = 'none'; return; }
  picks.style.display = '';
  picks.innerHTML = `<h2>Top honest deals</h2><div class="picks-row">${best.map(cardHTML).join('')}</div>`;
}

function renderList() {
  renderPicks();
  const found = sortDeals(filterDeals(DEALS, state), state.sort);
  const total = DEALS.length;
  app.innerHTML = `<p class="count-line">Showing ${found.length} of ${total} deals</p>` +
    (found.length
      ? `<div class="grid">${found.map(cardHTML).join('')}</div>`
      : `<p class="empty">No deals match that search. Try a different word, store or discount.</p>`);
}

function renderDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  app.innerHTML = deal ? detailHTML(deal) : `<p class="empty">That deal is not on this page.</p><p><a class="back" href="#/">&larr; All deals</a></p>`;
}

function route() {
  const hash = location.hash || '#/';
  const detailMatch = hash.match(/^#\/deal\/(.+)$/);
  const categoryMatch = hash.match(/^#\/category\/(.+)$/);
  if (detailMatch) {
    // A deal page is about one deal: the picks and KPI strips stay out of the way.
    picks.style.display = 'none';
    kpis.style.display = 'none';
    renderDetail(detailMatch[1]);
  }
  else {
    kpis.style.display = '';
    if (categoryMatch) {
      const cat = decodeURIComponent(categoryMatch[1]);
      if (CATEGORIES.some(([value]) => value === cat)) {
        state.category = cat;
        renderCategories();
      }
    }
    renderList();
  }
  window.scrollTo(0, 0);
}

searchInput.addEventListener('input', () => { state.q = searchInput.value; renderList(); });
storeSelect.addEventListener('change', () => { state.store = storeSelect.value; renderList(); });
discountSelect.addEventListener('change', () => { state.minDiscount = Number(discountSelect.value); renderList(); });
sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; renderList(); });
window.addEventListener('hashchange', route);

renderStats();
renderKpis();
renderCategories();
renderStores();
renderPicks();
route();
