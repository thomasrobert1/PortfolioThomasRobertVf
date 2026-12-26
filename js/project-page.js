/* ==========================================================================
   project-page.js : construit la page d'un projet (project.html?id=...)
   à partir de js/projects-data.js. Rien à modifier ici pour ajouter un projet.
   ========================================================================== */
(() => {
  'use strict';

  const { t, pick } = window.I18N;
  const { esc, projectUrl, visualHtml, wireCovers } = window.Portfolio;
  const main = document.getElementById('main');
  const projects = window.PROJECTS || [];
  const index = projects.findIndex((p) => p.id === new URLSearchParams(location.search).get('id'));
  const project = projects[index];

  const caption = (c) => (c ? `<figcaption>${pick(c)}</figcaption>` : '');
  /* src peut être { en, fr } quand l'image contient du texte. narrow : petite image. */
  const narrow = (item) => (item.narrow ? ' class="is-narrow"' : '');
  /* Légende des courbes : une couleur et un nom. */
  const legend = (l) => (l ? `<ul class="legend">${l.map((i) => `<li><i style="background:${esc(i.color)}"></i>${pick(i.text)}</li>`).join('')}</ul>` : '');
  const image = (item) => `<figure${narrow(item)} data-media="${esc(pick(item.src))}">
      <img src="${esc(pick(item.src))}" alt="${esc(pick(item.alt))}">${legend(item.legend)}${caption(item.caption)}
    </figure>`;

  const BLOCKS = {
    heading: (b) => `<h2>${pick(b.text)}</h2>`,
    text: (b) => `<p>${pick(b.text)}</p>`,
    list: (b) => `<ul>${b.items.map((i) => `<li>${pick(i)}</li>`).join('')}</ul>`,
    stats: (b) => `<dl class="stats">${b.items.map((i) => `<div><dt>${pick(i.label)}</dt><dd>${pick(i.value)}</dd></div>`).join('')}</dl>`,
    table: (b) => `<div class="table-scroll"><table${b.plain ? ' class="plain"' : ''}><thead><tr>${b.head.map((c) => `<th scope="col">${pick(c)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((row) => `<tr>${row.map((c, i) => (i ? `<td>${pick(c)}</td>` : `<th scope="row">${pick(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`,
    bars: (b) => {
      const max = Math.max(...b.items.map((i) => i.value));
      return `<figure class="bars"><p>${pick(b.title)}</p><dl>${b.items.map((i) => `<div><dt>${pick(i.label)}</dt><dd><i style="width:${(100 * i.value / max).toFixed(1)}%"></i><span>${pick(i.text)}</span></dd></div>`).join('')}</dl>${caption(b.caption)}</figure>`;
    },
    image,
    gallery: (b) => `<div class="gallery${b.whole ? ' is-whole' : ''}">${b.items.map((i) => image({ legend: b.legend, ...i })).join('')}</div>`,
    video: (b) => `<figure${narrow(b)} data-media="${esc(b.src)}">
        <video controls playsinline preload="metadata" src="${esc(b.src)}"${b.poster ? ` poster="${esc(b.poster)}"` : ''}></video>${caption(b.caption)}
      </figure>`,
    embed: (b) => `<figure><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.id)}"
        title="${esc(pick(b.caption) || 'Video')}" loading="lazy" allowfullscreen></iframe>${caption(b.caption)}</figure>`,
  };

  /* Photo : affichée une fois chargée. Média absent : retiré, avec sa galerie si elle est vide. */
  function wireMedia() {
    main.querySelectorAll('figure[data-media]').forEach((fig) => {
      const el = fig.querySelector('img, video');
      const missing = () => {
        const gallery = fig.closest('.gallery');
        fig.remove();
        if (gallery && !gallery.children.length) gallery.remove();
      };
      if (el.tagName === 'IMG') {
        if (el.complete) { if (!el.naturalWidth) missing(); return; }
        fig.hidden = true;
        el.addEventListener('load', () => { fig.hidden = false; }, { once: true });
      }
      el.addEventListener('error', missing, { once: true });
    });
  }

  function render() {
    if (!project) {
      document.title = `${t('ui.notFound')} | Thomas Robert`;
      main.innerHTML = `<div class="project-head"><div class="wrap"><h1>${t('ui.notFound')}</h1>
        <p class="project-summary">${t('ui.notFoundText')}</p>
        <a class="btn btn-solid" href="index.html#projects">${t('ui.back')}</a></div></div>`;
      return;
    }

    const next = projects[(index + 1) % projects.length];
    const facts = [
      ...(project.kind ? [{ label: { en: 'Type', fr: 'Type' }, value: project.kind }] : []),
      { label: { en: 'Role', fr: 'Rôle' }, value: project.role },
      { label: { en: 'Dates', fr: 'Dates' }, value: project.dates },
      ...(project.facts || []),
    ];

    document.title = `${pick(project.title)} | Thomas Robert`;
    document.querySelector('meta[name="description"]').setAttribute('content', pick(project.summary));

    main.innerHTML = `
      <header class="project-head"><div class="wrap">
        <a class="back" href="index.html#projects">${t('ui.back')}</a>
        <h1>${esc(pick(project.title))}</h1>
        <p class="project-summary">${esc(pick(project.summary))}</p>
        <dl class="facts">${facts.map((f) => `<div><dt>${esc(pick(f.label))}</dt><dd>${esc(pick(f.value))}</dd></div>`).join('')}</dl>
      </div></header>
      <div class="wrap project-visual${project.cover && project.cover.whole ? ' is-whole' : ''}">${visualHtml(project)}
        ${project.cover && project.cover.whole ? `<p class="full-link"><a href="${esc(pick(project.cover.src))}" target="_blank" rel="noopener">${t('ui.fullSize')}</a></p>` : ''}
        ${project.drawing ? `<p class="drawing-note">${t('ui.drawingNote')}</p>` : ''}</div>
      <article class="wrap project-body">
        ${(project.blocks || []).map((b) => (BLOCKS[b.type] ? BLOCKS[b.type](b) : '')).join('')}
      </article>
      <a class="next" href="${projectUrl(next)}"><span class="wrap"><span>${t('ui.next')}</span><strong>${esc(pick(next.title))}</strong></span></a>`;

    wireCovers(main);
    wireMedia();
  }

  render();
  window.I18N.onChange(render);
})();
