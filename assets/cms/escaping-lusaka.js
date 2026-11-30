(() => {
  'use strict';
  const source = document.currentScript;
  const bg = document.querySelector('[data-cms-cover]');
  const story = document.querySelector('[data-cms-synopsis]');
  const status = document.querySelector('[data-cms-status]');
  const reader = document.querySelector('[data-cms-reader]');
  const statusText = status && [...status.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
  const originalText = statusText?.textContent;
  const originalNodes = story ? [...story.childNodes] : [];
  const originalStory = story && [...story.children].map(p => p.textContent).join('\n\n');
  const originalBackground = bg?.style.backgroundImage;
  let version = 0;
  const clean = value => typeof value === 'string' ? value.trim().replace(/\r\n?/g, '\n') : '';
  function readerLink(raw) {
    if (!/^https:\/\//i.test(raw)) return null;
    try {
      const url = new URL(raw);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
    } catch { return null; }
  }
  function count(raw, minimum) {
    if (typeof raw !== 'number' && (typeof raw !== 'string' || !/^\d+$/.test(raw.trim()))) return null;
    const n = Number(raw);
    return Number.isSafeInteger(n) && n >= minimum ? n : null;
  }
  function paintProgress(model) {
    const drawn = count(model.pagesDrawn, 0);
    const total = count(model.totalPages, 1);
    const validTotal = total !== null && (drawn === null || drawn <= total);
    const percent = drawn !== null && validTotal ? Number(BigInt(drawn) * 100n / BigInt(total)) : null;
    const show = (key, text) => {
      const row = document.querySelector('[data-cms-' + key + '-row]');
      const value = document.querySelector('[data-cms-' + key + ']');
      if (row) row.hidden = text === null;
      if (value) value.textContent = text ?? '';
    };
    show('total', validTotal ? String(total) : null);
    show('drawn', drawn === null ? null : validTotal ? drawn + ' of ' + total : String(drawn));
    const row = document.querySelector('[data-cms-progress-row]');
    const label = document.querySelector('[data-cms-progress-label]');
    const bar = document.querySelector('[data-cms-progress-bar]');
    const fill = document.querySelector('[data-cms-progress-fill]');
    if (row) row.hidden = percent === null;
    if (label) label.textContent = percent === null ? '' : percent + '% of pages drawn';
    if (fill) fill.style.width = percent === null ? '0%' : percent + '%';
    if (bar) {
      if (percent === null) bar.removeAttribute('aria-valuenow');
      else bar.setAttribute('aria-valuenow', String(percent));
    }
  }
  function paint(model, localImage) {
    if (!model || typeof model !== 'object' || Array.isArray(model)) return;
    paintProgress(model);
    const synopsis = clean(model.synopsis);
    if (story && synopsis && synopsis !== originalStory) {
      story.replaceChildren(...synopsis.split(/\n\s*\n/).map(text => {
        const p = document.createElement('p');
        p.className = 'body-text';
        p.textContent = text.trim();
        return p;
      }));
    } else if (story) story.replaceChildren(...originalNodes);
    if (statusText) statusText.textContent = clean(model.status) ? ' ' + clean(model.status) : originalText;
    if (reader) {
      const link = readerLink(clean(model.readerUrl));
      if (link) reader.href = link;
      else reader.removeAttribute('href');
      reader.hidden = !link;
      reader.style.display = link ? '' : 'none';
    }
    if (bg) {
      const current = ++version;
      if (bg.style.backgroundImage !== originalBackground) bg.style.backgroundImage = originalBackground;
      const path = clean(model.cover);
      const url = localImage || (/^\/assets\/cms\/escaping-lusaka\/[a-z\d][a-z\d._-]*\.(?:png|jpe?g|webp|avif)$/i.test(path) &&
        new URL(path.slice(1), new URL('../../', source.src)).href);
      if (url) {
        const image = new Image();
        image.onload = () => {
          if (version === current) bg.style.backgroundImage = 'url(' + JSON.stringify(url) + ')';
        };
        image.src = url;
      }
    }
  }
  const config = source?.dataset.cmsSource;
  if (config) {
    fetch(config, { credentials: 'same-origin' })
      .then(res => {
        if (!res.ok) throw new Error('No CMS content');
        return res.json();
      }).then(model => paint(model)).catch(() => { /* Keep built-in page content. */ });
  } else if (source?.hasAttribute('data-local-preview')) window.paintEmberlineLocalPreview = paint;
})();
