// DealSleuth rendering + filtering.
// Reads the deals from deals.js, renders the grid, and wires up search,
// category chips, store + discount filters and sorting. Everything runs
// client-side from the site's own files; nothing is fetched.

import { CHECKED_ON, CATEGORIES, STORES, DEALS, discountPct, savings, dealScore } from './deals.js';

const grid = document.getElementById('grid');
const countLine = document.getElementById('countLine');
const searchInput = document.getElementById('search');
const storeSelect = document.getElementById('storeFilter');
const discountSelect = document.getElementById('discountFilter');
const sortSelect = document.getElementById('sortBy');
const chipRow = document.getElementById('chips');

const money = (n) => '$' + n.toFixed(2).replace(/\.00$/, '');

let activeCategory = 'All';

function verdictClass(v) {
  return 'verdict verdict-' + v;
}

function cardHtml(d) {
  const pct = discountPct(d);
  const save = savings(d);
  const score = dealScore(d);
  return `<article class="card" data-id="${d.id}">
    <div class="card-top">
      <span class="cat">${d.category}</span>
      <span class="${verdictClass(d.verdict)}">${d.verdictLabel}</span>
    </div>
    <h3>${d.name}</h3>
    <p class="store">${d.store} &middot; <span class="score">Deal score ${score}/100</span></p>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="list">${money(d.list)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <p class="save">You save ${money(save)}</p>
    <p class="note">${d.note}</p>
    <a class="cta" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
    <p class="checked">Price checked ${CHECKED_ON} at ${d.store}</p>
  </article>`;
}

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const store = storeSelect.value;
  const minPct = Number(discountSelect.value);
  const sort = sortSelect.value;

  let list = DEALS.filter((d) => {
    if (activeCategory !== 'All' && d.category !== activeCategory) return false;
    if (store !== 'All stores' && d.store !== store) return false;
    if (discountPct(d) < minPct) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    return true;
  });

  if (sort === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === 'savings') list.sort((a, b) => savings(b) - savings(a));
  else if (sort === 'price-low') list.sort((a, b) => a.sale - b.sale);
  else if (sort === 'price-high') list.sort((a, b) => b.sale - a.sale);
  else if (sort === 'score') list.sort((a, b) => dealScore(b) - dealScore(a));
  else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  grid.innerHTML = list.length
    ? list.map(cardHtml).join('')
    : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>';

  const totalSave = list.reduce((s, d) => s + savings(d), 0);
  countLine.textContent = list.length + ' of ' + DEALS.length + ' deals shown' +
    (list.length ? ' · combined savings ' + money(totalSave) : '');
}

function buildChips() {
  chipRow.innerHTML = CATEGORIES.map((c) =>
    `<button type="button" class="chip${c === activeCategory ? ' active' : ''}" data-cat="${c}">${c}</button>`
  ).join('');
  chipRow.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      buildChips();
      applyFilters();
    });
  });
}

function buildStoreOptions() {
  storeSelect.innerHTML = STORES.map((s) => `<option value="${s}">${s}</option>`).join('');
}

function statsLine() {
  const best = DEALS.reduce((a, b) => (dealScore(b) > dealScore(a) ? b : a));
  const avg = Math.round(DEALS.reduce((s, d) => s + discountPct(d), 0) / DEALS.length);
  const total = DEALS.reduce((s, d) => s + savings(d), 0);
  document.getElementById('statDeals').textContent = DEALS.length;
  document.getElementById('statAvg').textContent = avg + '%';
  document.getElementById('statBest').textContent = best.name;
  document.getElementById('statSave').textContent = money(total);
}

searchInput.addEventListener('input', applyFilters);
storeSelect.addEventListener('change', applyFilters);
discountSelect.addEventListener('change', applyFilters);
sortSelect.addEventListener('change', applyFilters);

buildChips();
buildStoreOptions();
statsLine();
applyFilters();
