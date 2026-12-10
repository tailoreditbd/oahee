(() => {
 'use strict';
 const $ = selector => document.querySelector(selector);
 const grid = $('#shop-product-grid');
 if (!grid) return;
 const products = [...grid.children];
 const form = $('#shop-filters');
 const search = $('#shop-product-search');
 const sort = $('#shop-sort');
 const filterDialog = $('#shop-filter-dialog');
 const detailDialog = $('#shop-detail-dialog');
 let limit = 9;
 let matched = [];
 let saved;
 try { saved = JSON.parse(localStorage.getItem('oahee-preview-saved') || '[]'); } catch { saved = []; }
 if (!Array.isArray(saved)) saved = [];
 function update() {
  const values = new FormData(form);
  const category = values.get('category');
  const min = values.get('min') === '' ? 0 : Number(values.get('min'));
  const max = values.get('max') === '' ? Infinity : Number(values.get('max'));
  const query = search.value.trim().toLowerCase();
  matched = products.filter(product => (category === 'all' || product.dataset.category === category) && Number(product.dataset.price) >= min && Number(product.dataset.price) <= max && (!values.has('saved') || saved.includes(product.dataset.id)) && (!values.has('new') || product.dataset.new === 'true') && product.textContent.toLowerCase().includes(query));
  matched.sort((a, b) => sort.value === 'price-low' ? a.dataset.price - b.dataset.price : sort.value === 'price-high' ? b.dataset.price - a.dataset.price : sort.value === 'name' ? a.dataset.name.localeCompare(b.dataset.name) : Number(a.dataset.order) - Number(b.dataset.order));
  products.forEach(product => { product.hidden = true; });
  matched.forEach((product, index) => { product.hidden = index >= limit; grid.append(product); });
  const shown = Math.min(limit, matched.length);
  $('#shop-result-count').textContent = matched.length ? `Showing ${shown} of ${matched.length} preview products` : 'No matching products';
  $('#shop-pagination-count').textContent = `${shown} of ${matched.length} products shown`;
  $('#shop-more').hidden = shown >= matched.length;
  $('#shop-pagination').hidden = !matched.length;
  $('#shop-no-results').hidden = matched.length > 0;
  const applied = $('#shop-applied');
  applied.replaceChildren();
  const chips = [];
  if (category !== 'all') chips.push([form.querySelector(`input[value="${category}"]`).parentElement.querySelector('span').textContent, () => { form.elements.category.value = 'all'; }]);
  if (query) chips.push([`Search: ${search.value.trim()}`, () => { search.value = ''; }]);
  if (values.get('min') !== '' || values.get('max') !== '') chips.push(['Price range', () => { form.elements.min.value = ''; form.elements.max.value = ''; }]);
  for (const name of ['saved', 'new']) if (values.has(name)) chips.push([name === 'saved' ? 'Saved items' : 'New arrivals', () => { form.elements[name].checked = false; }]);
  for (const [label, clear] of chips) { const button = document.createElement('button'); button.type = 'button'; button.textContent = `${label} ×`; button.setAttribute('aria-label', `Remove ${label} filter`); button.addEventListener('click', () => { clear(); limit = 9; update(); }); applied.append(button); }
 }
 function reset() { form.reset(); search.value = ''; sort.value = 'featured'; limit = 9; update(); }
 form.addEventListener('input', () => { limit = 9; update(); });
 form.addEventListener('submit', event => event.preventDefault());
 search.addEventListener('input', () => { limit = 9; update(); });
 sort.addEventListener('change', update);
 document.querySelectorAll('[data-shop-reset]').forEach(button => button.addEventListener('click', reset));
 document.querySelectorAll('[data-shop-collection]').forEach(button => button.addEventListener('click', () => { form.elements.category.value = button.dataset.shopCollection; limit = 9; update(); grid.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); }));
 $('#shop-more').addEventListener('click', () => { limit += 9; update(); });
 $('#shop-open-filters').addEventListener('click', () => filterDialog.showModal());
 const mobile = matchMedia('(max-width: 900px)');
 function moveFilters() { if (filterDialog.open) filterDialog.close(); (mobile.matches ? $('#shop-mobile-filter-slot') : $('#shop-sidebar-slot')).append(form); }
 mobile.addEventListener('change', moveFilters); moveFilters();
 products.forEach(product => {
  const save = product.querySelector('.shop-save');
  save.setAttribute('aria-pressed', String(saved.includes(product.dataset.id)));
  save.addEventListener('click', () => { const id = product.dataset.id; saved = saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id]; save.setAttribute('aria-pressed', String(saved.includes(id))); try { localStorage.setItem('oahee-preview-saved', JSON.stringify(saved)); } catch {} update(); });
  product.querySelectorAll('[data-shop-view]').forEach(button => button.addEventListener('click', () => {
   const original = product.querySelector('img');
   $('#shop-detail-image').src = original.src; $('#shop-detail-image').alt = original.alt;
   $('#shop-detail-name').textContent = product.dataset.name;
   $('#shop-detail-category').textContent = product.querySelector('.shop-product-category').textContent;
   $('#shop-detail-price').textContent = product.querySelector('.shop-price strong').textContent;
   $('#shop-detail-description').textContent = product.dataset.description;
   detailDialog.showModal();
  }));
 });
 const initial = new URLSearchParams(location.search).get('category');
 if ([...form.querySelectorAll('[name="category"]')].some(input => input.value === initial)) form.elements.category.value = initial;
 update();
})();
