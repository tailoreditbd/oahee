(() => {
 'use strict';
 const category = document.querySelector('#shop-category');
 const search = document.querySelector('#shop-search');
 const cards = [...document.querySelectorAll('[data-shop-category]')];
 if (category && search) {
  const selected = new URLSearchParams(location.search).get('category');
  if ([...category.options].some(option => option.value === selected)) category.value = selected;
  const filter = () => {
   let count = 0;
   cards.forEach(card => { card.hidden = !((category.value === 'all' || card.dataset.shopCategory === category.value) && card.textContent.toLowerCase().includes(search.value.trim().toLowerCase())); if (!card.hidden) count++; });
   document.querySelector('#category-count').textContent = `${count} categories`;
   document.querySelector('#no-categories').hidden = count > 0;
  };
  category.addEventListener('change', filter); search.addEventListener('input', filter); filter();
 }
 const form = document.querySelector('#contact-draft');
 if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(form);
  const draft = `Name: ${values.get('name')}\nEmail: ${values.get('email')}\nTopic: ${values.get('topic')}\n\n${values.get('message')}`;
  const output = document.querySelector('#draft-output');
  output.hidden = false;
  output.textContent = `Your message draft is ready. It has not been sent. Support contact details will be published before launch.\n\n${draft}`;
 });
})();
