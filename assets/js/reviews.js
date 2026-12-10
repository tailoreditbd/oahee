(() => {
 'use strict';
 const list = document.querySelector('#review-list');
 if (!list) return;
 const items = [...list.querySelectorAll('.review-item')];
 const search = document.querySelector('#review-search');
 const sort = document.querySelector('#review-sort');
 let rating = 'all';
 function update() {
  let count = 0;
  const ordered = [...items].sort((a, b) => sort.value === 'highest' ? Number(b.dataset.rating) - Number(a.dataset.rating) : sort.value === 'lowest' ? Number(a.dataset.rating) - Number(b.dataset.rating) : b.dataset.date.localeCompare(a.dataset.date));
  ordered.forEach(item => {
   item.hidden = !(rating === 'all' || item.dataset.rating === rating) || !item.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
   if (!item.hidden) count++;
   list.append(item);
  });
  document.querySelector('#review-count').textContent = `${count} of ${items.length} sample reviews`;
  document.querySelector('#review-no-results').hidden = count > 0;
 }
 document.querySelectorAll('[data-review-filter]').forEach(button => button.addEventListener('click', () => {
  rating = button.dataset.reviewFilter;
  document.querySelectorAll('[data-review-filter]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  update();
 }));
 search.addEventListener('input', update);
 sort.addEventListener('change', update);
 document.querySelectorAll('.review-helpful').forEach(button => button.addEventListener('click', () => {
  const active = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(active));
  button.textContent = active ? 'Marked helpful (preview)' : 'Helpful?';
 }));
 const dialog = document.querySelector('#review-compose');
 document.querySelector('#write-review').addEventListener('click', () => dialog.showModal());
 document.querySelector('#review-draft-form').addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(event.target);
  const output = document.querySelector('#review-draft-result');
  output.hidden = false;
  output.textContent = `Your review draft is ready. It has not been published.\n\n${values.get('rating')} / 5 stars\n${values.get('title')}\n${values.get('message')}`;
 });
 update();
})();
