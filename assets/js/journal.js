(() => {
 'use strict';
 const cards = [...document.querySelectorAll('[data-journal-category]')];
 if (!cards.length) return;
 const search = document.querySelector('#journal-search');
 const buttons = [...document.querySelectorAll('[data-journal-filter]')];
 const reader = document.querySelector('#journal-reader');
 let category = 'all';
 function filter() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  cards.forEach(card => { card.hidden = (category !== 'all' && card.dataset.journalCategory !== category) || !card.textContent.toLowerCase().includes(query); if (!card.hidden) count++; });
  document.querySelector('#journal-count').textContent = `${count} ${count === 1 ? 'story' : 'stories'} to explore`;
  document.querySelector('#journal-empty').hidden = count > 0;
 }
 buttons.forEach(button => button.addEventListener('click', () => { category = button.dataset.journalFilter; buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button))); filter(); }));
 search.addEventListener('input', filter);
 function openArticle() {
  const id = location.hash.slice(1);
  const template = [...document.querySelectorAll('template[data-article]')].find(item => item.dataset.article === id);
  if (!template) { if (reader.open) reader.close(); return; }
  document.querySelector('#journal-reader-content').replaceChildren(template.content.cloneNode(true));
  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
 }
 reader.addEventListener('close', () => { if (location.hash.startsWith('#article-')) history.replaceState(null, '', location.pathname + location.search); });
 document.addEventListener('click', event => { const link = event.target.closest('a[href^="#article-"]'); if (link && link.hash === location.hash) { event.preventDefault(); openArticle(); } });
 window.addEventListener('hashchange', openArticle);
 filter(); openArticle();
})();
