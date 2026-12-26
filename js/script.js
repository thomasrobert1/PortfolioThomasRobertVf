/* ==========================================================================
   script.js : navigation, cartes de projets et fichiers à venir.
   Commun à index.html et project.html. Aucune dépendance externe.
   ========================================================================== */
(() => {
  'use strict';

  const { t, pick } = window.I18N;
  const PROJECTS = window.PROJECTS || [];

  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const projectUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

  /* Visuel d'un projet : le schéma d'abord, remplacé par la photo si elle existe. */
  function visualHtml(project) {
    const drawing = (window.DRAWINGS || {})[project.drawing] || '';
    const cover = project.cover || {};
    if (!drawing && !cover.src) return '';
    return `<div class="visual${drawing ? '' : ' is-empty'}${cover.fit === 'contain' ? ' is-contain' : ''}"${cover.background ? ` style="background:${esc(cover.background)}"` : ''}>${drawing}
      ${cover.src ? `<img src="${esc(pick(cover.src))}" alt="${esc(pick(cover.alt))}" data-cover hidden>` : ''}</div>`;
  }

  function wireCovers(root) {
    root.querySelectorAll('img[data-cover]').forEach((img) => {
      const show = () => { img.hidden = false; img.parentElement.classList.remove('is-empty'); img.parentElement.classList.add('has-photo'); };
      if (img.complete && img.naturalWidth) show();
      else img.addEventListener('load', show, { once: true });
    });
  }

  /* Lien vers un fichier local : masqué en ligne tant que le fichier n'existe pas. */
  function wireFiles(root) {
    if (location.protocol === 'file:') return;
    root.querySelectorAll('a[data-file]').forEach((a) => {
      fetch(a.dataset.file, { method: 'HEAD' })
        .then((r) => { if (!r.ok) throw new Error(String(r.status)); })
        .catch(() => { a.hidden = true; });
    });
  }

  window.Portfolio = { esc, projectUrl, visualHtml, wireCovers };

  /* ---------- Cartes de l'accueil ---------- */
  const featured = document.getElementById('projects-featured');
  const more = document.getElementById('projects-more');

  function renderProjects() {
    if (!featured || !more) return;
    featured.innerHTML = PROJECTS.filter((p) => p.featured).map((p) => `
      <article class="card">
        ${visualHtml(p)}
        <h3><a href="${projectUrl(p)}">${esc(pick(p.title))}</a></h3>
        <p>${esc(pick(p.summary))}</p>
        <p class="muted">${p.kind ? `<strong>${esc(pick(p.kind))}.</strong> ` : ''}${esc(pick(p.role))}. ${esc(pick(p.dates))}.</p>
      </article>`).join('');
    more.innerHTML = PROJECTS.filter((p) => !p.featured).map((p) => `
      <article class="project-row">
        <h3><a href="${projectUrl(p)}">${esc(pick(p.title))}</a></h3>
        <p>${esc(pick(p.summary))}</p>
      </article>`).join('');
    wireCovers(featured);
  }

  /* ---------- Menu mobile ---------- */
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  function setMenu(open) {
    links.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', t(open ? 'ui.menuClose' : 'ui.menuOpen'));
  }
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  setMenu(false);
  renderProjects();
  wireFiles(document);
  window.I18N.onChange(() => { setMenu(false); renderProjects(); });

  /* Les cartes sont créées en JS : on se recale sur l'ancre demandée (#contact…). */
  if (location.hash.length > 1) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
  }
})();
