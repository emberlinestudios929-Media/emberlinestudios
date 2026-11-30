(() => {
  'use strict';
  const filters = document.querySelector('.filters');
  const entries = [...document.querySelectorAll('article[data-category]')];
  const empty = document.querySelector('#filter-empty');
  if (!filters || entries.length === 0) return;
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const filter = (category) => {
    entries.forEach((entry) => { entry.hidden = category !== 'all' && entry.dataset.category !== category; });
    buttons.forEach((button) => { button.setAttribute('aria-pressed', String(button.dataset.filter === category)); });
    if (empty) empty.hidden = entries.some((entry) => !entry.hidden);
  };
  const reveal = () => {
    let slug;
    try { slug = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const post = document.getElementById(slug);
    if (!post || !entries.includes(post)) return;
    if (post.hidden) filter('all');
    const article = post.querySelector('details');
    if (article) article.open = true;
    post.scrollIntoView();
  };
  filters.hidden = false;
  buttons.forEach((button) => button.addEventListener('click', () => filter(button.dataset.filter)));
  entries.forEach((entry) => {
    entry.querySelector('.permalink').addEventListener('click', () => { entry.querySelector('details').open = true; });
  });
  window.addEventListener('hashchange', reveal);
  reveal();
})();
