(() => {
  'use strict';
  const script = document.currentScript;
  if (!script) return;
  const base = new URL('../../', script.src);
  const inferred = location.pathname.slice(base.pathname.length).replace(/^\//, '');
  const page = script.dataset.emberlinePage || inferred;
  if (!/^(?:work\/)?[a-z0-9-]+\.html$/.test(page)) return;
  const read = async path => {
    const response = await fetch(new URL(path, base), { credentials: 'same-origin' });
    if (!response.ok) throw new Error('Website copy unavailable');
    return response.json();
  };
  const norm = s => (s || '').replace(/\s+/g, ' ').trim();
  const safeImage = value => {
    if (!/^\/assets\/cms\/site-media\/[a-z\d][a-z\d._-]*\.(?:png|jpe?g|webp|avif|gif)$/i.test(value)) return null;
    return new URL(value.slice(1), base).href;
  };
  const safeLink = value => {
    if (value.startsWith('#') && /^#[a-z0-9_-]+$/i.test(value)) return value;
    if (/^mailto:[^\s@]+@[^\s@]+$/i.test(value) || /^tel:\+?[\d()-]+$/i.test(value)) return value;
    if (/^https:\/\//i.test(value)) {
      try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
      } catch { return null; }
    }
    if (!/^(?:\.\.\/)?\/?(?:[a-z\d_-]+\/)*[a-z\d_-]+(?:\.html)?(?:#[a-z0-9_-]+)?$/i.test(value)) return null;
    try {
      const url = new URL(value.startsWith('/') ? value.slice(1) : value, value.startsWith('/') ? base : location.href);
      return url.origin === base.origin && url.pathname.startsWith(base.pathname) ? url.href : null;
    } catch { return null; }
  };
  function applyImage(el, b, value) {
    const url = safeImage(value);
    if (!url) return;
    const probe = new Image();
    probe.onload = () => {
      if (b.m === 'background') {
        el.style.backgroundImage = 'url(' + JSON.stringify(url) + ')';
      } else {
        el.removeAttribute('srcset');
        el.src = url;
        if (Number.isInteger(b.gallery)) {
          const full = el.closest('figure')?.querySelector('figcaption a');
          const thumb = document.querySelectorAll('.thumbs img')[b.gallery];
          if (full) full.href = url;
          if (thumb) thumb.src = url;
        }
      }
    };
    probe.src = url;
  }
  function paint(bindings, model) {
    if (!Array.isArray(bindings) || !model || typeof model !== 'object') return;
    for (const b of bindings) {
      const value = model[b.g]?.[b.k];
      if (typeof value !== 'string' || !value.trim() || value.trim() === b.d) continue;
      const el = document.querySelector(b.s);
      if (!el) continue;
      if (b.m === 'node') {
        const n = [...el.childNodes].filter(item => item.nodeType === Node.TEXT_NODE)[b.i];
        if (n && norm(n.nodeValue) === b.d) {
          n.nodeValue = n.nodeValue.replace(/\S(?:[\s\S]*\S)?/, () => value.trim());
        }
      } else if (b.m === 'text' && norm(el.textContent) === b.d) {
        el.textContent = value.trim();
        if (value.includes('\n')) el.style.whiteSpace = 'pre-line';
      } else if (b.m === 'href' && el.getAttribute('href') === b.d) {
        const href = safeLink(value.trim());
        if (href) el.setAttribute('href', href);
      } else if (b.m === 'alt' && (el.getAttribute('alt') || '') === b.d) {
        el.setAttribute('alt', value.trim());
      } else if (b.m === 'image' || b.m === 'background') applyImage(el,b,value.trim());
    }
  }
  const file = page.replace(/^work\//, 'work-').replace(/\.html$/, '.json');
  Promise.all([read('assets/cms/site-bindings.json'),read('cms-content/pages/' + file)])
    .then(([map,model]) => paint(map[page],model))
    .catch(() => { /* Existing markup remains the fallback. */ });
})();
