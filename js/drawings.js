/* ==========================================================================
   drawings.js : schémas de principe (SVG) des projets.
   Ils servent de visuel tant que la photo de couverture n'est pas déposée.
   Dès que le fichier `cover.src` d'un projet existe, la photo prend le relais.

   Classes : .d-ink trait principal, .d-thin trait fin, .d-cu cuivre,
             .d-pl plasma / lumière, .d-fill aplat clair.
   ========================================================================== */
(() => {
  'use strict';

  const svg = (body) => `<svg viewBox="0 0 480 300" aria-hidden="true" focusable="false">${body}</svg>`;
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const f = (n) => n.toFixed(1);

  const coil = (x, y, w, h) =>
    `<rect class="d-cu d-fill" x="${x}" y="${y}" width="${w}" height="${h}"/><path class="d-cu" d="M${x} ${y}l${w} ${h}M${x + w} ${y}l${-w} ${h}"/>`;

  /* Étude ECR + hélicon : tube et bobines en haut, champ sur l'axe en dessous.
     Profil [position en mm, champ en mT] tiré du profil proposé dans l'étude. */
  const FIELD = [[-48, 6], [-36, 11], [-22, 14], [-8, 11.5], [4, 7.5], [13.5, 5], [24, 4.5], [34, 5], [50, 8.5], [66, 19], [82, 38], [97, 53], [113, 59], [128, 53], [141, 38], [154, 20], [167, 10], [181, 5], [210, 2]];
  const thruster = svg((() => {
    const X = (z) => 96 + z * 1.62, Y = (b) => 276 - b * 1.75;
    const p = FIELD.map(([z, b]) => [X(z), Y(b)]);
    const curve = p.slice(0, -1).map((q, i) => {
      const o = p[i - 1] || q, r = p[i + 1], s = p[i + 2] || r;
      return `C${f(q[0] + (r[0] - o[0]) / 6)} ${f(q[1] + (r[1] - o[1]) / 6)} ${f(r[0] - (s[0] - q[0]) / 6)} ${f(r[1] - (s[1] - q[1]) / 6)} ${f(r[0])} ${f(r[1])}`;
    }).join('');
    const coils = [[-35, 25], [80, 45], [125, 15]].map(([z, w]) => coil(X(z), 14, w * 1.62, 28) + coil(X(z), 108, w * 1.62, 28)).join('');
    return `
      ${coils}
      <rect class="d-ink d-fill" x="${X(0)}" y="56" width="${f(150 * 1.62)}" height="38"/>
      <path class="d-ink" d="M26 75H82m-9-6l9 6-9 6M356 75H450m-9-6l9 6-9 6"/>
      ${[13.5, 34].map((z) => `<path class="d-cu" d="M${f(X(z))} 56V94"/><path class="d-thin" d="M${f(X(z))} 94V${Y(5)}" stroke-dasharray="4 5"/>`).join('')}
      <path class="d-ink" d="M${f(X(90))} 51h${f(30 * 1.62)}M${f(X(90))} 99h${f(30 * 1.62)}"/>
      <path class="d-thin" d="M18 276H440M18 ${Y(5)}H440"/>
      <path class="d-cu" d="M${f(p[0][0])} ${f(p[0][1])}${curve}"/>
      ${[13.5, 34].map((z) => `<circle class="d-ink d-fill" cx="${f(X(z))}" cy="${Y(5)}" r="4.5"/>`).join('')}`;
  })());

  const prosthesis = svg(`
    <path class="d-ink" d="M196 238C150 262 118 272 60 286M118 96C92 150 66 200 22 244"/>
    <circle class="d-ink d-fill" cx="176" cy="150" r="84"/>
    <circle class="d-thin" cx="176" cy="150" r="3"/>
    <path class="d-cu d-fill" d="M${f(176 + 88 * Math.cos(-0.8))} ${f(150 + 88 * Math.sin(-0.8))}A88 88 0 0 1 ${f(176 + 88 * Math.cos(0.8))} ${f(150 + 88 * Math.sin(0.8))}L286 ${f(150 + 88 * Math.sin(0.8))}V${f(150 + 88 * Math.sin(-0.8))}Z"/>
    ${[108, 143, 178].map((y) => `<path class="d-cu d-fill" d="M286 ${y}h46l8 7-8 7h-46z"/>`).join('')}
    <path class="d-ink" d="M286 78C330 58 396 40 440 24M286 222c40 14 92 34 136 62M286 78V222"/>
    ${range(8).map((i) => `<path class="d-thin" d="M${356 + i * 13} ${84 + i * 2}l-${20} ${20}M${356 + i * 13} ${196 + i * 4}l-20 20"/>`).join('')}
    ${[-0.5, -0.25, 0, 0.25, 0.5].map((a) => {
      const L = 54 - 60 * Math.abs(a);
      return `<path class="d-pl" d="M${f(176 + (82 - L) * Math.cos(a))} ${f(150 + (82 - L) * Math.sin(a))}L${f(176 + 82 * Math.cos(a))} ${f(150 + 82 * Math.sin(a))}"/>`;
    }).join('')}`);

  /* Lunette : doublet f, Barlow ×2, renvoi coudé à 90° */
  const telescope = svg((() => {
    const y = 176, lens = 84, focus = 386, barlow = 322, mirror = 386;
    const rays = [-44, -22, 0, 22, 44].map((h) => {
      const hb = h * (focus - barlow) / (focus - lens);
      const hm = hb * 0.5;
      return `<polyline class="d-pl" points="12,${y + h} ${lens},${y + h} ${barlow},${f(y + hb)} ${f(mirror - hm)},${f(y + hm)} ${mirror},${y - 64} ${f(mirror + hm * 1.3)},58"/>`;
    }).join('');
    return `
      ${rays}
      <path class="d-ink" d="M70 ${y - 54}H262L276 ${y - 26}H360M70 ${y + 54}H262L276 ${y + 26}H360M70 ${y - 54}V${y + 54}"/>
      <path class="d-cu d-fill" d="M${lens} ${y - 50}q14 50 0 100q-14-50 0-100z"/>
      <path class="d-cu d-fill" d="M${lens + 8} ${y - 50}h9q-8 50 0 100h-9q14-50 0-100z"/>
      <path class="d-cu d-fill" d="M${barlow - 6} ${y - 22}h12q-7 22 0 44h-12q7-22 0-44z"/>
      <path class="d-ink" d="M360 ${y - 26}V${y - 76}H412V${y - 14}L372 ${y + 26}H360"/>
      <path class="d-cu" d="M362 ${y + 24}L410 ${y - 24}"/>
      <path class="d-ink" d="M368 ${y - 76}V74H404V${y - 76}"/>
      <path class="d-cu d-fill" d="M370 78q16-12 32 0q-16 12-32 0z"/>
      <path class="d-thin" d="M12 ${y}H${mirror}V40" stroke-dasharray="14 5 3 5"/>
      <path class="d-ink" d="M190 ${y + 54}l-34 66M190 ${y + 54}l34 66M190 ${y + 54}v66"/>`;
  })());

  const nacelle = (cls, angle) => `<g transform="rotate(${angle} 236 150)" class="${cls}">
      <path d="M196 132h92q26 0 40 18q-14 18-40 18h-92z"/><path d="M196 44v212"/><path d="M190 138h-10q-12 12 0 24h10z"/></g>`;
  const turbine = svg(`
    ${range(4).map((i) => `<path class="d-pl" transform="rotate(24 236 150)" d="M4 ${98 + i * 36}h112m-10-6l10 6-10 6"/>`).join('')}
    ${nacelle('d-ghost', 0)}${nacelle('d-ink d-fill', 24)}
    <circle class="d-ink" cx="236" cy="150" r="11"/><circle class="d-ink" cx="236" cy="150" r="3"/>
    <path class="d-cu" d="M${f(236 + 126)} 150A126 126 0 0 1 ${f(236 + 126 * Math.cos(0.419))} ${f(150 + 126 * Math.sin(0.419))}m2-12l-2 12-11-5"/>
    <path class="d-thin" d="M236 150H420"/>`);

  /* Éclaté : anneaux enfilés sur l'axe */
  const ring = (cls, x, ry, t) =>
    `<path class="${cls} d-fill" d="M${x} ${150 - ry}h${t}a${f(ry * 0.3)} ${ry} 0 0 1 0 ${2 * ry}h${-t}"/><ellipse class="${cls} d-fill" cx="${x}" cy="150" rx="${f(ry * 0.3)}" ry="${ry}"/>`;
  const assembly = svg(`
    <path class="d-thin" d="M8 150H472" stroke-dasharray="14 5 3 5"/>
    ${ring('d-ink', 396, 74, 12)}<ellipse class="d-ink" cx="396" cy="150" rx="8" ry="27"/>
    ${ring('d-cu', 322, 62, 26)}<ellipse class="d-cu" cx="322" cy="150" rx="11" ry="36"/>
    ${ring('d-cu', 246, 62, 26)}<ellipse class="d-cu" cx="246" cy="150" rx="11" ry="36"/>
    ${ring('d-ink', 116, 27, 88)}<ellipse class="d-ink" cx="116" cy="150" rx="6" ry="21"/>
    <g class="d-cu"><ellipse cx="150" cy="150" rx="10" ry="33"/><ellipse cx="186" cy="150" rx="10" ry="33"/><path d="M152 118L188 182"/></g>
    ${ring('d-ink', 46, 74, 12)}<ellipse class="d-ink" cx="46" cy="150" rx="4" ry="12"/>
    ${range(4).map((i) => { const a = 0.785 + i * 1.571; return `<ellipse class="d-ink" cx="${f(46 + 17 * Math.cos(a))}" cy="${f(150 + 57 * Math.sin(a))}" rx="2" ry="5"/>`; }).join('')}`);

  const documents = svg(`
    <g transform="rotate(-7 180 160)"><rect class="d-thin d-fill" x="92" y="46" width="160" height="212"/></g>
    <g transform="rotate(-2 200 156)"><rect class="d-thin d-fill" x="112" y="42" width="160" height="212"/></g>
    <rect class="d-ink d-fill" x="134" y="38" width="164" height="218"/>
    <path class="d-ink" d="M152 62h70"/>
    ${range(11).map((i) => (i === 4 || i === 8 ? '' : `<path class="d-thin" d="M152 ${86 + i * 14}h${[128, 120, 126, 96, 0, 128, 118, 124, 0, 122, 74][i]}"/>`)).join('')}
    <path class="d-cu" d="M152 142h84M152 198h112"/>
    <rect class="d-cu" x="146" y="133" width="100" height="18"/><rect class="d-cu" x="146" y="189" width="126" height="18"/>
    <path class="d-cu" d="M246 142H336M272 198H336"/>
    <rect class="d-cu d-fill" x="336" y="124" width="104" height="36"/><rect class="d-cu d-fill" x="336" y="180" width="104" height="36"/>
    <path class="d-thin" d="M350 137h66M350 148h42M350 193h72M350 204h34"/>
    <path class="d-pl" d="M336 86l12 12 24-28"/>`);

  const inventory = svg(`
    <path class="d-ink" d="M40 34H440V262H40zM40 262v18M440 262v18"/>
    ${range(5).map((r) => range(8).map((c) => {
      const x = 48 + c * 49, y = 42 + r * 44;
      const tagged = (r * 8 + c) % 7 === 3, open = r === 2 && c === 4;
      return `<rect class="${open ? 'd-cu d-fill' : 'd-thin'}" x="${x + (open ? -4 : 0)}" y="${y + (open ? 5 : 0)}" width="${open ? 50 : 41}" height="${open ? 42 : 36}"/>
        <path class="${tagged ? 'd-pl' : 'd-thin'}" d="M${x + 13} ${y + 26}h15"/>
        ${range(5).map((k) => `<path class="${tagged || open ? 'd-pl' : 'd-thin'}" d="M${x + 11 + k * (k % 2 ? 4.4 : 4.8)} ${y + 8}v9"/>`).join('')}`;
    }).join('')).join('')}`);

  window.DRAWINGS = { thruster, prosthesis, telescope, turbine, assembly, documents, inventory };
})();
