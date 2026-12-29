/* ==========================================================================
   i18n.js : site bilingue EN / FR, sans dépendance.

   • L'ANGLAIS est écrit directement dans le HTML (version par défaut).
   • Le FRANÇAIS vit dans le dictionnaire `FR` ci-dessous, indexé par la clé
     `data-i18n="..."` posée sur l'élément HTML correspondant.
   → Texte anglais : édite index.html.   → Traduction : édite la clé dans `FR`.
   → Textes des projets : js/projects-data.js (les deux langues côte à côte).

   Marqueurs disponibles dans le HTML :
     data-i18n="cle"                          → remplace le contenu de l'élément
     data-i18n-attrs="aria-label:cle,title:x" → remplace des attributs
   ========================================================================== */
(() => {
  'use strict';

  const STORAGE_KEY = 'portfolio-lang';
  const DEFAULT_LANG = 'en';
  const LANGS = ['en', 'fr'];

  /* ---------------------------------------------------------------------
     1. Dictionnaire français
     --------------------------------------------------------------------- */
  const FR = {
    'meta.title': 'Thomas Robert | Génie mécanique, propulsion plasma',
    'meta.description': "Étudiant ingénieur aux Arts et Métiers (ENSAM), Paris. Propulseurs plasma pour CubeSats, conception mécanique et pilotage d'équipes étudiantes.",

    'nav.skip': 'Aller au contenu',
    'nav.label': 'Navigation principale',
    'nav.projects': 'Projets',
    'nav.experience': 'Expérience',
    'nav.education': 'Formation',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',

    'hero.sub': 'Étudiant en génie mécanique aux Arts et Métiers, Paris. Je candidate actuellement à des masters aux États-Unis pour la rentrée 2027, et je cherche un stage pour l’été 2027.',
    'hero.projects': 'Voir mes projets',
    'hero.resume': 'CV (PDF)',
    'hero.portfolio': 'Portfolio (PDF)',
    'cv.file': 'assets/cv/CV-FR.pdf',
    'cv.name': 'Thomas-Robert-CV.pdf',
    'portfolio.file': 'assets/portfolio/Thomas-Robert-Portfolio-FR.pdf',

    'projects.title': 'Projets',

    'exp.title': 'Expérience',
    'exp.lam.role': 'Stagiaire de recherche',
    'exp.lam.org': 'Laboratoire d’Astrophysique de Marseille (LAM)',
    'exp.lam.date': 'Juillet 2026, Marseille',
    'exp.lam.list': '<li>Inventorié et caractérisé <strong>plus de 1 200 composants répartis en 300 références</strong>, dont du matériel sensible et de grande valeur.</li><li>Développé un système d’inventaire web avec base de données intégrée.</li><li>Réorganisé, étiqueté et sécurisé le stockage des composants.</li>',
    'exp.space.role': 'Vice-président',
    'exp.space.org': 'AM Space, association aérospatiale des Arts et Métiers',
    'exp.space.date': 'Depuis août 2026, Paris',
    'exp.space.list': '<li>Lancé l’étude de faisabilité d’un propulseur de CubeSat associant une source hélicon et un chauffage ECR, et pilote son <strong>équipe de 7</strong> (septembre 2026 à janvier 2027).</li><li>Reprend le prototype hélicon lancé par l’équipe de l’an dernier, avec un assemblage à partir de janvier 2027.</li><li>Restructuré l’association : nouveaux processus, nouveaux outils, communication interne et externe repensée.</li><li>Pilote la préparation d’EPS 2027 à Lausanne.</li><li>Fondé un groupe d’astronomie amateur.</li>',
    'exp.amje.role': 'Responsable Qualité, Performance &amp; Audit',
    'exp.amje.org': 'AMJE, la junior de conseil en ingénierie des Arts et Métiers (350 k€ de chiffre d’affaires, plus de 70 membres en France et au Maroc). Membre du conseil d’administration.',
    'exp.amje.date': 'Depuis juin 2026, Paris',
    'exp.amje.list': '<li>Pilote la qualité et la performance de la structure, et co-encadre 50 chargés d’affaires avec le directeur commercial.</li><li>Vérifie la cohérence de tous les documents contractuels envoyés aux clients et signés par eux, pendant et après chaque mission, et a audité 10 missions.</li><li>A refondu tous les processus internes et créé des outils de formation pour les membres.</li><li>Utilise l’IA pour analyser la performance de la structure, et a mis en place un outil de détection d’erreurs pour des documents anonymisés et un chatbot Slack sur les règles juridiques et internes.</li><li>Co-piloté une équipe de 4 pour deux prix nationaux 2026, avec AMJE <strong>finaliste des deux</strong> : le Prix Alten de la meilleure étude en ingénierie et le Prix BNP Paribas de la meilleure stratégie IA &amp; performance.</li><li>En formation d’auditeur-conseil à la CNJE : une étape sur trois validée.</li>',
    'exp.tutor.role': 'Professeur particulier indépendant',
    'exp.tutor.org': 'Ma propre activité, déclarée en micro-entreprise',
    'exp.tutor.date': 'Depuis décembre 2026, Paris',
    'exp.tutor.list': '<li>Créé ma micro-entreprise pour accompagner des collégiens et des lycéens en <strong>maths, physique et sciences de l’ingénieur</strong>.</li><li>Propose du soutien scolaire, de l’aide aux devoirs et un accompagnement par matière. Premiers clients déjà identifiés.</li>',

    'edu.title': 'Formation',
    'edu.am.text': '<p>L’une des 10 premières écoles d’ingénieurs françaises.</p><p class="muted">Mécanique des fluides, des solides et des milieux continus, éléments finis, matériaux, thermodynamique, mathématiques, informatique, simulation industrielle, conception et fabrication, organisation industrielle, entrepreneuriat.</p>',
    'edu.cpge.text': '<p>L’une des <strong>5 meilleures</strong> classes préparatoires aux écoles d’ingénieurs en France. Classé dans les <strong>25 % premiers sur 3 684 candidats</strong> au concours CentraleSupélec (PSI).</p><p class="muted">Algèbre, analyse, topologie, mécanique, thermodynamique, électromagnétisme, sciences de l’ingénieur.</p>',

    'skills.title': 'Compétences',
    'skills.designT': 'Conception',
    'skills.design': '3DEXPERIENCE, CATIA V5, éléments finis (Abaqus)',
    'skills.makeT': 'Fabrication',
    'skills.make': 'Fonderie, usinage CNC, soudage, impression 3D',
    'skills.controlT': 'Asservissement',
    'skills.control': 'Arduino, régulation PID, capteurs',
    'skills.toolsT': 'Outils numériques',
    'skills.tools': 'Airtable, applications Slack, Microsoft 365, Adobe Creative Suite, Canva',

    'about.title': 'À propos',
    'about.text': '<p class="about-lead">Un bon matériel ne représente que la moitié du travail. Un projet spatial demande aussi un planning, un budget et une équipe menés avec la même rigueur. Je veux un métier qui couvre ces deux moitiés.</p><p>J’ai grandi entre le sud de la France et Berlin, où j’ai vécu cinq ans. Mon anglais et mon allemand viennent de là, tout comme l’habitude de prendre le temps de comprendre à fond avant d’agir.</p><p>En dehors de l’ingénierie : badminton, tennis, échecs, pêche, cuisine, et les planètes par nuit claire.</p>',

    'contact.title': 'Contact',
    'contact.resume': 'CV (PDF)',
    'contact.portfolio': 'Portfolio (PDF)',
    'footer.top': 'Haut de page',

    'places.label': 'Là où j’étudie, travaille et m’engage',
    'places.am': '<b>Génie mécanique, Programme Grande École</b>GPA 3,50/4,0 (1ʳᵉ année)',
    'places.laz': '<b>Classes préparatoires</b>GPA 3,96/4,0',
    'places.lam': '<b>Stagiaire de recherche</b>Juillet 2026',
    'places.space': '<b>Vice-président</b>Depuis août 2026',
    'places.amje': '<b>Responsable Qualité, Performance &amp; Audit</b>Depuis juin 2026',
    'edu.am.title': 'Programme Grande École, génie mécanique et industriel',
    'edu.am.date': 'Depuis 2025. GPA 3,50/4,0 (1ʳᵉ année)',
    'edu.cpge.title': 'Classes préparatoires MPSI/PSI',
    'edu.cpge.date': '2023 à 2025. GPA 3,96/4,0',
    'skills.photo': 'Pièce métallique tout juste coulée, tenue à la pince dans l’atelier de l’école',
    'shop.lathe': 'Tournage d’une pièce en aluminium moulé',
    'shop.latheAlt': 'Pièce en aluminium moulé montée sur un tour, copeaux sur le chariot',
    'shop.caliper': 'Contrôle d’un alésage au pied à coulisse',
    'shop.caliperAlt': 'Mains mesurant l’alésage d’une pièce en aluminium usinée au pied à coulisse',
    'shop.cmm': 'Contrôle sur machine à mesurer tridimensionnelle',
    'shop.cmmAlt': 'Palpeur d’une machine à mesurer tridimensionnelle au contact d’une pièce en aluminium moulé',
    'shop.injection': 'Presse à injecter',
    'shop.injectionAlt': 'Presse à injecter dans l’atelier',
    'about.photo': 'Les élèves des Arts et Métiers devant la tombe du Soldat inconnu, à l’Arc de Triomphe.',
    'about.photoAlt': 'Élèves des Arts et Métiers en uniforme autour de la flamme, de nuit',
    'skills.langT': 'Langues',
    'skills.lang': 'Français (langue maternelle), anglais (C1, TOEFL iBT 5/6, 22 avril 2026), allemand (C1)',
    'contact.gradT': 'Candidatures en master, rentrée 2027',
    'contact.grad': 'Mes candidatures à des masters américains sont en cours. Si vous étudiez mon dossier, je répondrai volontiers à vos questions, et je serais ravi d’échanger sur la propulsion, les systèmes spatiaux ou la conception mécanique dans votre groupe.',
    'contact.gradCta': 'M’écrire au sujet de ma candidature',
    'contact.internT': 'Stages, été 2027',
    'contact.intern': 'Je cherche un travail concret en conception mécanique, en essais ou sur du matériel spatial, en entreprise ou en laboratoire universitaire. Disponible de début juin à mi-août 2027.',
    'contact.internCta': 'M’écrire au sujet d’un stage',
    /* --- Textes créés en JavaScript --- */
    'ui.menuOpen': 'Ouvrir le menu',
    'ui.menuClose': 'Fermer le menu',
    'ui.langLabel': 'Langue',
    'ui.langEn': 'Passer en anglais',
    'ui.langFr': 'Passer en français',
    'ui.readProject': 'Lire le projet',
    'ui.back': 'Tous les projets',
    'ui.next': 'Projet suivant',
    'ui.drawingNote': 'Schéma de principe',
    'ui.fullSize': 'Ouvrir le schéma en grand',
    'ui.notFound': 'Projet introuvable',
    'ui.notFoundText': 'Cette page n’existe pas ou a été déplacée.',
  };

  const DICT = { fr: FR };

  /* ---------------------------------------------------------------------
     2. Textes anglais créés en JavaScript
     --------------------------------------------------------------------- */
  const EN_UI = {
    'ui.menuOpen': 'Open the menu',
    'ui.menuClose': 'Close the menu',
    'ui.langLabel': 'Language',
    'ui.langEn': 'Switch to English',
    'ui.langFr': 'Switch to French',
    'ui.readProject': 'Read the project',
    'ui.back': 'All projects',
    'ui.next': 'Next project',
    'ui.drawingNote': 'Schematic, not to scale',
    'ui.fullSize': 'Open the diagram full size',
    'ui.notFound': 'Project not found',
    'ui.notFoundText': 'This page does not exist or has moved.',
  };

  /* ---------------------------------------------------------------------
     3. Moteur
     --------------------------------------------------------------------- */
  let current = DEFAULT_LANG;
  const listeners = new Set();
  const originals = new WeakMap(); // élément → texte anglais d'origine

  /**
   * Langue au chargement, par ordre de priorité :
   *   1. le paramètre d'URL ?lang=fr  (lien partageable : index.html?lang=fr)
   *   2. le choix mémorisé lors d'une visite précédente
   *   3. l'anglais
   */
  function readInitial() {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('lang');
      if (LANGS.includes(fromUrl)) return fromUrl;
    } catch (e) { /* URL exotique : on continue */ }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(stored)) return stored;
    } catch (e) { /* localStorage indisponible */ }
    return DEFAULT_LANG;
  }

  function store(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* mode privé */ }
    // Si l'URL portait ?lang=…, on la garde cohérente avec le choix courant.
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('lang') && url.searchParams.get('lang') !== lang) {
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url);
      }
    } catch (e) { /* history indisponible (file://) */ }
  }

  /** Traduit une clé `ui.*` (textes créés en JavaScript). */
  function t(key) {
    if (current !== 'en' && DICT[current] && DICT[current][key] != null) return DICT[current][key];
    return EN_UI[key] != null ? EN_UI[key] : key;
  }

  /** Choisit la bonne variante d'un champ `{ en, fr }` venant des données. */
  function pick(field) {
    if (field == null) return '';
    if (typeof field === 'string') return field;
    return field[current] != null ? field[current] : (field.en != null ? field.en : '');
  }

  function snapshot(root) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      if (!originals.has(el)) originals.set(el, { html: el.innerHTML });
    });
    root.querySelectorAll('[data-i18n-attrs]').forEach((el) => {
      let entry = originals.get(el);
      if (!entry) { entry = { html: null }; originals.set(el, entry); }
      if (entry.attrs) return;
      entry.attrs = {};
      parseAttrSpec(el).forEach(({ attr }) => { entry.attrs[attr] = el.getAttribute(attr); });
    });
  }

  function parseAttrSpec(el) {
    return (el.getAttribute('data-i18n-attrs') || '')
      .split(',')
      .map((pair) => pair.trim())
      .filter(Boolean)
      .map((pair) => {
        const idx = pair.indexOf(':');
        return { attr: pair.slice(0, idx).trim(), key: pair.slice(idx + 1).trim() };
      })
      .filter(({ attr, key }) => attr && key);
  }

  /** Applique la langue courante à un sous-arbre du DOM. */
  function apply(root = document) {
    snapshot(root);
    const dict = DICT[current] || null;

    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const original = originals.get(el);
      const translated = dict ? dict[key] : null;
      const value = translated != null ? translated : (original ? original.html : el.innerHTML);
      if (el.innerHTML !== value) el.innerHTML = value;
    });

    root.querySelectorAll('[data-i18n-attrs]').forEach((el) => {
      const entry = originals.get(el);
      parseAttrSpec(el).forEach(({ attr, key }) => {
        const translated = dict ? dict[key] : null;
        const value = translated != null ? translated : (entry && entry.attrs ? entry.attrs[attr] : null);
        if (value != null) el.setAttribute(attr, value);
      });
    });
  }

  function setLang(lang, { silent = false } = {}) {
    if (!LANGS.includes(lang)) return;
    current = lang;
    document.documentElement.setAttribute('lang', lang);
    store(lang);
    apply(document);
    syncSwitchers();
    if (!silent) listeners.forEach((fn) => { try { fn(lang); } catch (e) { console.error(e); } });
  }

  /* ---------------------------------------------------------------------
     4. Sélecteur de langue — injecté dans [data-lang-switch]
     --------------------------------------------------------------------- */
  function buildSwitchers() {
    document.querySelectorAll('[data-lang-switch]').forEach((host) => {
      if (host.dataset.built === 'true') return;
      host.classList.add('lang-switch');
      host.setAttribute('role', 'group');
      host.innerHTML = LANGS.map((lang) => `
        <button type="button" class="lang-btn" data-lang="${lang}" aria-pressed="false">
          ${lang.toUpperCase()}
        </button>`).join('');
      host.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => setLang(btn.dataset.lang));
      });
      host.dataset.built = 'true';
    });
    syncSwitchers();
  }

  function syncSwitchers() {
    document.querySelectorAll('[data-lang-switch]').forEach((host) => {
      host.setAttribute('aria-label', t('ui.langLabel'));
      host.querySelectorAll('.lang-btn').forEach((btn) => {
        const isActive = btn.dataset.lang === current;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
        btn.setAttribute('title', btn.dataset.lang === 'fr' ? t('ui.langFr') : t('ui.langEn'));
        btn.setAttribute('aria-label', btn.dataset.lang === 'fr' ? t('ui.langFr') : t('ui.langEn'));
      });
    });
  }

  /* ---------------------------------------------------------------------
     5. API publique + démarrage
     --------------------------------------------------------------------- */
  window.I18N = {
    LANGS,
    get lang() { return current; },
    setLang,
    t,
    pick,
    apply,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };

  snapshot(document);
  buildSwitchers();
  setLang(readInitial(), { silent: true });
  // Le HTML est masqué le temps d'appliquer la langue (cf. inline script du <head>)
  document.documentElement.removeAttribute('data-lang-loading');
})();
