/* ==========================================================================
   projects-data.js
   ✏️ C'EST ICI QUE TU DÉCRIS TES PROJETS. Un objet = une carte sur l'accueil
   + une page de détail (project.html?id=...). L'ordre du tableau = l'ordre
   d'affichage.

   Tous les textes sont bilingues : { en: "...", fr: "..." }.

   CHAMPS
     id        minuscules et tirets, sans espace (devient l'URL)
     featured  true = grande carte avec visuel ; sinon, ligne dans la liste
     title, summary, role, dates
     cover     { src, alt } : photo de couverture. Tant que le fichier n'existe
               pas, le schéma `drawing` (js/drawings.js) est affiché à la place.
               `fit: 'contain'` montre l'image entière au lieu de la recadrer
               (`background` : couleur autour de l'image). src peut être { en, fr }.
               `whole: true` : sur la page du projet, image entière en pleine
               largeur, avec un lien pour l'ouvrir en grand (schémas détaillés).
     facts     [{ label, value }] : fiche affichée en haut de la page
     kind      nature du projet, en gras sur la carte (facultatif)
     Aucun rapport n'est proposé au téléchargement : on en tire les informations.
     blocks    corps de la page

   BLOCS
     { type: 'heading', text }        { type: 'text', text }  (HTML simple permis)
     { type: 'list', items: [...] }
     { type: 'stats', items: [{ value, label }] }
     { type: 'table', head: [...], rows: [[...], ...] }   dernière ligne en orange,
               sauf avec plain: true
     { type: 'bars', title, items: [{ label, value, text }], caption }
     { type: 'image', src, alt, caption }   src peut être { en, fr } ;
               narrow: true = petite image (aussi pour une vidéo verticale)
     { type: 'gallery', items: [{ src, alt, caption }] }   whole: true = images non recadrées
               legend: [{ color, text }] = légende des courbes sous chaque image
               (sur la galerie, ou sur une seule image)
     { type: 'video', src, poster, caption }
     { type: 'embed', id, caption }   (YouTube)

   Une photo ou vidéo absente est simplement masquée. Elle apparaît dès que le
   fichier est déposé sous le nom prévu.
   ========================================================================== */

/* Tableau commun aux deux projets de propulseur : ils sont liés mais distincts. */
const THRUSTER_COMPARISON = { type: 'table', plain: true,
  head: ['', { en: '<a href="project.html?id=helicon-ecr-thruster">Feasibility study</a>', fr: '<a href="project.html?id=helicon-ecr-thruster">Étude de faisabilité</a>' }, { en: '<a href="project.html?id=helicon-prototype">AM Space prototype</a>', fr: '<a href="project.html?id=helicon-prototype">Prototype AM Space</a>' }],
  rows: [
    [{ en: 'Goal', fr: 'Objectif' }, { en: 'Find out whether ECR and helicon can share a tube in orbit', fr: 'Savoir si ECR et hélicon peuvent partager un tube en orbite' }, { en: 'Assemble a helicon source and light a first plasma', fr: 'Assembler une source hélicon et allumer un premier plasma' }],
    [{ en: 'Work', fr: 'Travail' }, { en: 'Theory and calculations', fr: 'Théorie et calculs' }, { en: 'Mechanics, electronics, vacuum tests', fr: 'Mécanique, électronique, essais sous vide' }],
    [{ en: 'Frequency', fr: 'Fréquence' }, '140 MHz', { en: '13.56 MHz', fr: '13,56 MHz' }],
    [{ en: 'Team', fr: 'Équipe' }, { en: '7 students', fr: '7 étudiants' }, { en: '4 students, after an earlier team', fr: '4 étudiants, à la suite d’une première équipe' }],
    [{ en: 'Dates', fr: 'Dates' }, { en: 'September 2026 to January 2027', fr: 'Septembre 2026 à janvier 2027' }, { en: 'Launched in 2025–2026, continues from January 2027', fr: 'Lancé en 2025–2026, repris à partir de janvier 2027' }],
  ] };

window.PROJECTS = [

  /* ===================== INGÉNIERIE ===================== */
  {
    id: 'helicon-ecr-thruster',
    featured: true,
    drawing: 'thruster',
    kind: { en: 'Feasibility study', fr: 'Étude de faisabilité' },
    title: { en: 'Can one plasma tube combine ECR and helicon?', fr: 'Peut-on réunir ECR et hélicon dans un même tube ?' },
    summary: {
      en: 'A satellite in very low orbit is slowed by thin air, but it could also use that air as propellant. My team calculates whether a thruster combining two ways of making plasma could keep a 6U CubeSat flying between 200 and 300 km.',
      fr: 'En orbite très basse, l’air résiduel freine un satellite, mais il pourrait aussi lui servir de carburant. Mon équipe calcule si un propulseur associant deux façons de créer un plasma maintiendrait un CubeSat 6U entre 200 et 300 km.',
    },
    role: { en: 'Project Manager, team of 7', fr: 'Chef de projet, équipe de 7' },
    dates: { en: 'September 2026 to January 2027', fr: 'Septembre 2026 à janvier 2027' },
    facts: [
      { label: { en: 'Context', fr: 'Contexte' }, value: { en: 'Semester project, Arts et Métiers and AM Space', fr: 'Projet de semestre, Arts et Métiers et AM Space' } },
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'In progress, theory only so far, tests coming soon', fr: 'En cours, théorie seule pour l’instant, essais à venir' } },
    ],
    blocks: [
      { type: 'stats', items: [
        { value: '390 µN', label: { en: 'drag on a 6U CubeSat at 200 km', fr: 'de traînée sur un CubeSat 6U à 200 km' } },
        { value: { en: '4.8 km', fr: '4,8 km' }, label: { en: 'of altitude lost each day without thrust', fr: 'd’altitude perdus chaque jour sans poussée' } },
      ] },
      { type: 'heading', text: { en: 'The question', fr: 'La question' } },
      { type: 'text', text: {
        en: 'A helicon source makes a dense plasma with a radio-frequency antenna, but it struggles to start in very thin gas. Electron cyclotron resonance (ECR) starts more easily: the wave is tuned to the rate at which electrons spin around the magnetic field. Could both work in the same tube, on a single 140 MHz generator?',
        fr: 'Une source hélicon crée un plasma dense avec une antenne radiofréquence, mais elle s’amorce mal dans un gaz très raréfié. La résonance cyclotronique électronique (ECR) s’amorce plus facilement : l’onde est accordée à la fréquence de rotation des électrons autour du champ magnétique. Les deux peuvent-elles fonctionner dans le même tube, avec un seul générateur à 140 MHz ?',
      } },
      { type: 'heading', text: { en: 'How we work', fr: 'Notre méthode' } },
      { type: 'text', text: {
        en: 'Six linked calculations follow the air from the intake to the thrust. The atmosphere changes with the Sun, the hour and the season, so we ran them on 240 cases: three levels of solar activity, four times of day, four dates and five latitudes.',
        fr: 'Six calculs enchaînés suivent l’air depuis le collecteur jusqu’à la poussée. L’atmosphère varie avec le Soleil, l’heure et la saison. Nous les avons donc menés sur 240 cas : trois niveaux d’activité solaire, quatre heures de la journée, quatre dates et cinq latitudes.',
      } },
      { type: 'heading', text: { en: 'What we have found so far', fr: 'Ce que nous avons établi à ce jour' } },
      { type: 'text', text: {
        en: 'We split the question into seven criteria and gave each one a verdict. ECR ignition looks good. The helicon regime does not: above 200 km, the air the satellite can collect is not enough to reach the plasma density it needs.',
        fr: 'Nous avons découpé la question en sept critères, chacun avec son verdict. L’amorçage ECR est favorable. Le régime hélicon ne l’est pas : au-dessus de 200 km, l’air que le satellite peut collecter ne suffit pas à atteindre la densité de plasma requise.',
      } },
      { type: 'bars',
        title: { en: 'Plasma density a helicon needs, as a multiple of what the collected air allows', fr: 'Densité de plasma requise par l’hélicon, en multiple de ce que permet l’air collecté' },
        items: [
          { label: '180 km', value: 2.1, text: { en: '2.1 times', fr: '2,1 fois' } },
          { label: '200 km', value: 3.9, text: { en: '3.9 times', fr: '3,9 fois' } },
          { label: '220 km', value: 6.8, text: { en: '6.8 times', fr: '6,8 fois' } },
          { label: '250 km', value: 14, text: { en: '14 times', fr: '14 fois' } },
        ],
        caption: { en: 'Median atmosphere, best published air intake, 20 mm tube. The gap does not depend on the tube radius.', fr: 'Atmosphère médiane, meilleur collecteur publié, tube de 20 mm. L’écart ne dépend pas du rayon du tube.' } },
      { type: 'table',
        head: [{ en: 'Criterion', fr: 'Critère' }, { en: 'Verdict', fr: 'Verdict' }, { en: 'Why', fr: 'Pourquoi' }],
        rows: [
          [{ en: 'Air available', fr: 'Air disponible' }, { en: 'Conditional', fr: 'Conditionnel' }, { en: 'Needs an intake that is 74% efficient over the whole front face.', fr: 'Exige un collecteur de rendement 74 % sur toute la face avant.' }],
          [{ en: 'Plasma balance', fr: 'Bilan du plasma' }, { en: 'Conditional', fr: 'Conditionnel' }, { en: 'Stays under 50 W only if few particles are lost to the tube wall.', fr: 'Reste sous 50 W seulement si peu de particules sont perdues sur la paroi.' }],
          [{ en: 'ECR ignition', fr: 'Amorçage ECR' }, { en: 'Favorable', fr: 'Favorable' }, { en: 'The resonance needs only 5.0 mT.', fr: 'La résonance ne demande que 5,0 mT.' }],
          [{ en: 'Helicon regime', fr: 'Régime hélicon' }, { en: 'Unfavorable', fr: 'Défavorable' }, { en: 'Not enough collected air above 200 km.', fr: 'Pas assez d’air collecté au-dessus de 200 km.' }],
          [{ en: 'Both in one tube', fr: 'Les deux dans un tube' }, { en: 'Favorable, to be checked', fr: 'Favorable, à vérifier' }, { en: 'Both rely on the same type of wave, and one field profile, from 4.5 to 59 mT, can serve both. It needs a 3D simulation.', fr: 'Les deux reposent sur le même type d’onde, et un seul profil de champ, de 4,5 à 59 mT, peut servir aux deux. Une simulation 3D reste nécessaire.' }],
          [{ en: 'Thrust', fr: 'Poussée' }, { en: 'Conditional', fr: 'Conditionnel' }, { en: 'At best 1.35 times the drag at 220 km.', fr: 'Au mieux 1,35 fois la traînée à 220 km.' }],
          [{ en: 'Fit in a 6U', fr: 'Intégration au 6U' }, { en: 'Unfavorable', fr: 'Défavorable' }, { en: 'The plasma would receive 13 to 23 W at best.', fr: 'Le plasma recevrait au mieux 13 à 23 W.' }],
          [{ en: '<strong>Conclusion</strong>', fr: '<strong>Conclusion</strong>' }, { en: '<strong>Not feasible as first imagined</strong>', fr: '<strong>Pas faisable sous la forme imaginée</strong>' }, { en: 'On a 6U, between 200 and 300 km.', fr: 'Sur un 6U, entre 200 et 300 km.' }],
        ] },
      { type: 'image', src: { en: 'assets/img/projects/ecr-architecture-en.png', fr: 'assets/img/projects/ecr-architecture-fr.png' }, alt: { en: 'Diagram of the tube with its coils and antenna, above a curve of the magnetic field along the axis', fr: 'Schéma du tube avec ses bobines et son antenne, au-dessus de la courbe du champ magnétique le long de l’axe' }, caption: { en: 'The field profile that would serve both. Near the gas inlet, the field is weak and tuned for ECR. Further along, it rises to 59 mT for the helicon wave.', fr: 'Le profil de champ qui servirait aux deux. Près de l’arrivée de gaz, le champ est faible et accordé pour l’ECR. Plus loin, il monte à 59 mT pour l’onde hélicon.' } },
      { type: 'heading', text: { en: 'Losses to the wall decide everything', fr: 'Tout se joue sur les pertes à la paroi' } },
      { type: 'text', text: {
        en: 'Every charged particle that touches the tube wall is lost, along with the energy spent to create it. We calculated the power the plasma needs for its thrust to balance the drag, for several levels of loss.',
        fr: 'Chaque particule chargée qui touche la paroi du tube est perdue, avec l’énergie dépensée pour la créer. Nous avons calculé la puissance nécessaire au plasma pour que la poussée compense la traînée, selon le niveau de pertes.',
      } },
      { type: 'table', plain: true,
        head: [{ en: 'Wall loss coefficient', fr: 'Coefficient de pertes à la paroi' }, { en: 'At 200 km', fr: 'À 200 km' }, { en: 'At 220 km', fr: 'À 220 km' }],
        rows: [
          [{ en: '0.03, strong magnetic confinement', fr: '0,03, fort confinement magnétique' }, '20 W', '12 W'],
          [{ en: '0.10, the target for our tests', fr: '0,10, l’objectif de nos essais' }, '47 W', '30 W'],
          [{ en: '0.20, moderate confinement', fr: '0,20, confinement modéré' }, '95 W', '69 W'],
          [{ en: '0.35, value used in the earlier model', fr: '0,35, valeur du modèle précédent' }, '196 W', { en: 'No stable plasma', fr: 'Pas de plasma stable' }],
        ] },
      { type: 'text', text: {
        en: 'A 6U satellite would leave 13 to 23 W for the plasma. The magnets matter too: coils would use 92 W on their own, so a flight version would need permanent magnets.',
        fr: 'Un satellite 6U laisserait 13 à 23 W au plasma. Les aimants comptent aussi : des bobines consommeraient à elles seules 92 W, donc une version de vol demanderait des aimants permanents.',
      } },
      { type: 'heading', text: { en: 'Going back over the earlier model', fr: 'Reprendre le modèle précédent' } },
      { type: 'text', text: {
        en: 'We started from the model written by the 2025–2026 AM Space team and redid its calculations. Eight points changed. Among them:',
        fr: 'Nous sommes partis du modèle de l’équipe AM Space 2025–2026 et nous en avons refait les calculs. Huit points ont changé. Parmi eux :',
      } },
      { type: 'list', items: [
        { en: 'The side faces of the satellite were missing from the drag. They add about 30%.', fr: 'Les faces latérales du satellite manquaient dans la traînée. Elles ajoutent environ 30 %.' },
        { en: 'Compression curves had been calculated for a 60 mm tube, not the 20 mm one.', fr: 'Les courbes de compression avaient été calculées pour un tube de 60 mm, et non de 20 mm.' },
        { en: 'The magnetic mirror at the back holds electrons, not ions.', fr: 'Le miroir magnétique à l’arrière retient les électrons, et non les ions.' },
        { en: 'The inertia of electrons sets a minimum plasma density for the helicon, and a higher frequency does not get around it.', fr: 'L’inertie des électrons impose à l’hélicon une densité minimale de plasma, qu’une fréquence plus élevée ne contourne pas.' },
      ] },
      { type: 'text', text: {
        en: 'These corrections strengthen that team’s conclusion: in very low orbit, a helicon source alone is not enough.',
        fr: 'Ces corrections renforcent la conclusion de cette équipe : en orbite très basse, une source hélicon seule ne suffit pas.',
      } },
      { type: 'heading', text: { en: 'What stays open', fr: 'Ce qui reste ouvert' } },
      { type: 'text', text: {
        en: 'A simpler version could still work: ECR starts the plasma, and a wave sustains it at low density. It depends on how many particles are lost to the tube wall, the largest unknown in our model. Theory cannot settle it, so measuring those losses is the next step.',
        fr: 'Une version plus simple reste envisageable : l’ECR amorce le plasma, puis une onde l’entretient à basse densité. Tout dépend du nombre de particules perdues sur la paroi du tube, la plus grande inconnue de notre modèle. La théorie ne peut pas trancher : mesurer ces pertes est la prochaine étape.',
      } },
      { type: 'heading', text: { en: 'Four tests to check it', fr: 'Quatre essais pour vérifier' } },
      { type: 'table', plain: true,
        head: [{ en: 'Test in argon', fr: 'Essai en argon' }, { en: 'What we look for', fr: 'Ce que nous cherchons' }],
        rows: [
          [{ en: '1. ECR signature', fr: '1. Signature ECR' }, { en: 'Absorption peaks at 4.3, 5.0 and 5.7 mT for 120, 140 and 160 MHz. This one comes first, because it can use the existing coils.', fr: 'Des maximums d’absorption à 4,3, 5,0 et 5,7 mT pour 120, 140 et 160 MHz. Il passe en premier, car il peut utiliser les bobines existantes.' }],
          [{ en: '2. Losses to the wall', fr: '2. Pertes à la paroi' }, { en: 'A loss coefficient below 0.1, measured with a Langmuir probe.', fr: 'Un coefficient de pertes inférieur à 0,1, mesuré avec une sonde de Langmuir.' }],
          [{ en: '3. The wave', fr: '3. L’onde' }, { en: 'How its phase changes along the axis, measured with a magnetic probe.', fr: 'L’évolution de sa phase le long de l’axe, mesurée avec une sonde magnétique.' }],
          [{ en: '4. Helicon threshold', fr: '4. Seuil hélicon' }, { en: 'A change of regime near 4 × 10<sup>18</sup> electrons per cubic meter.', fr: 'Un changement de régime vers 4 × 10<sup>18</sup> électrons par mètre cube.' }],
        ] },
      { type: 'heading', text: { en: 'What I do', fr: 'Ce que je fais' } },
      { type: 'list', items: [
        { en: 'Manage the project and its team of seven students.', fr: 'Je pilote le projet et son équipe de sept étudiants.' },
        { en: 'Lead and coordinate the theoretical work on ECR and helicon heating. I also oversaw the review of the model left by the earlier AM Space team, which led to eight corrections.', fr: 'Je mène et coordonne l’étude théorique des chauffages ECR et hélicon. J’ai aussi supervisé la relecture du modèle laissé par l’équipe précédente d’AM Space, qui a abouti à huit corrections.' },
        { en: 'Oversee the design of the argon test program that will check the model. The tests are coming soon, and I will be part of the team that runs them.', fr: 'Je supervise la conception du programme d’essais en argon qui confrontera le modèle à l’expérience. Les essais auront lieu prochainement, et je ferai partie de l’équipe qui les réalisera.' },
      ] },
      { type: 'text', text: {
        en: 'The team is preparing to present this work at EPS 2027 in Lausanne, Switzerland.',
        fr: 'L’équipe se prépare à présenter ce travail à EPS 2027 à Lausanne, en Suisse.',
      } },
      { type: 'heading', text: { en: 'Not to be confused with the prototype', fr: 'À ne pas confondre avec le prototype' } },
      THRUSTER_COMPARISON,
    ],
  },

  {
    id: 'helicon-prototype',
    featured: true,
    drawing: 'assembly',
    kind: { en: 'AM Space prototype', fr: 'Prototype AM Space' },
    title: { en: 'Building the AM Space helicon thruster', fr: 'Construire le propulseur hélicon d’AM Space' },
    summary: {
      en: 'Last year, an earlier AM Space team designed this helicon thruster and built part of it. From January 2027 we take over: assemble it, power it, and aim for a first plasma in argon.',
      fr: 'L’an dernier, une équipe précédente d’AM Space a conçu ce propulseur hélicon et en a fabriqué une partie. À partir de janvier 2027, nous prenons la suite : l’assembler, l’alimenter et viser un premier plasma en argon.',
    },
    role: { en: 'Vice President of AM Space, team of 4', fr: 'Vice-président d’AM Space, équipe de 4' },
    dates: { en: 'Launched in 2025–2026, assembly from January 2027', fr: 'Lancé en 2025–2026, assemblage à partir de janvier 2027' },
    cover: { src: 'assets/img/projects/helicon-prototype-cover.jpg', alt: { en: 'Render of the helicon thruster: transparent tube, two copper coils and gas hose', fr: 'Rendu du propulseur hélicon : tube transparent, deux bobines de cuivre et arrivée de gaz' } },
    facts: [
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'Designed and partly built', fr: 'Conçu et en partie fabriqué' } },
      { label: { en: 'Design and renders', fr: 'Conception et rendus' }, value: { en: 'AM Space team, 2025–2026', fr: 'Équipe AM Space 2025–2026' } },
    ],
    blocks: [
      { type: 'stats', items: [
        { value: '50 W', label: { en: 'of radio-frequency power', fr: 'de puissance radiofréquence' } },
        { value: { en: '13.56 MHz', fr: '13,56 MHz' }, label: { en: 'antenna frequency', fr: 'fréquence de l’antenne' } },
      ] },
      { type: 'heading', text: { en: 'Why a helicon', fr: 'Pourquoi un hélicon' } },
      { type: 'text', text: {
        en: 'Many electric thrusters rely on a cathode. In very low orbit, atomic oxygen can damage it. A helicon source creates its plasma with an antenna placed outside the tube, so there is no cathode to protect.',
        fr: 'De nombreux propulseurs électriques reposent sur une cathode. En orbite très basse, l’oxygène atomique peut l’endommager. Une source hélicon crée son plasma avec une antenne placée hors du tube : il n’y a pas de cathode à protéger.',
      } },
      { type: 'heading', text: { en: 'What we inherit', fr: 'Ce dont nous héritons' } },
      { type: 'text', text: {
        en: 'The 2025–2026 team went through three CAD versions. The first had a cooling channel in its base and a fixed coil wound around the shell. The second was simpler and narrower, which brought the coils closer to the plasma.',
        fr: 'L’équipe 2025–2026 est passée par trois versions CAO. La première avait un canal de refroidissement dans sa base et une bobine fixe enroulée autour de la paroi. La deuxième, plus simple et plus étroite, a rapproché les bobines du plasma.',
      } },
      { type: 'image', src: 'assets/img/projects/helicon-prototype-versions.jpg', alt: { en: 'Sections of the first and second versions of the thruster', fr: 'Coupes de la première et de la deuxième version du propulseur' }, caption: { en: 'First version above, second version below', fr: 'La première version en haut, la deuxième en bas' } },
      { type: 'image', src: 'assets/img/projects/helicon-prototype-section.jpg', alt: { en: 'Section view of the thruster: quartz tube, outer shell, coils and threaded gas inlet', fr: 'Vue en coupe du propulseur : tube de quartz, paroi externe, bobines et arrivée de gaz filetée' }, caption: { en: 'Section of the final version. The gas enters on the left and the plasma leaves on the right.', fr: 'Coupe de la version finale. Le gaz entre à gauche, le plasma sort à droite.' } },
      { type: 'list', items: [
        { en: '<strong>Quartz tube</strong>, 150 mm long and 20 mm inside. It lets the radio wave through and withstands heat.', fr: '<strong>Tube de quartz</strong> de 150 mm de long et 20 mm de diamètre intérieur. Il laisse passer l’onde radio et résiste à la chaleur.' },
        { en: '<strong>Clamping ring with a loose washer.</strong> It presses on the seal without twisting it, which protects the quartz.', fr: '<strong>Bague de serrage avec rondelle libre.</strong> Elle comprime le joint sans le tordre, ce qui protège le quartz.' },
        { en: '<strong>Polycarbonate shell</strong> with three windows, to watch the plasma ignite.', fr: '<strong>Paroi en polycarbonate</strong> avec trois ouvertures, pour voir le plasma s’allumer.' },
        { en: '<strong>Sliding coils</strong>, to adjust the magnetic field during tests.', fr: '<strong>Bobines coulissantes</strong>, pour régler le champ magnétique pendant les essais.' },
      ] },
      { type: 'gallery', items: [
        { src: 'assets/img/projects/helicon-prototype-antenna.jpg', alt: { en: 'Copper antenna with two saddle-shaped loops', fr: 'Antenne en cuivre à deux boucles en forme de selle' }, caption: { en: 'The Nagoya III antenna, bent from copper tube', fr: 'L’antenne Nagoya III, en tube de cuivre plié' } },
        { src: 'assets/img/projects/helicon-prototype-stand.jpg', alt: { en: 'An earlier version of the thruster on its four-legged frame', fr: 'Une version précédente du propulseur sur son bâti à quatre pieds' }, caption: { en: 'The second version on its frame, shaped by topology optimization', fr: 'La deuxième version sur son bâti, dessiné par optimisation topologique' } },
        { src: 'assets/img/projects/helicon-prototype-seal.jpg', alt: { en: 'Section of the clamping ring, with a flat seal, a round seal and a thread', fr: 'Coupe de la bague de serrage, avec un joint plat, un joint torique et un filetage' }, caption: { en: 'The sealing detail: a flat seal printed in flexible TPU, and a round Viton seal', fr: 'Le détail de l’étanchéité : un joint plat imprimé en TPU souple et un joint torique en Viton' } },
      ] },
      { type: 'heading', text: { en: 'The magnetic field', fr: 'Le champ magnétique' } },
      { type: 'text', text: {
        en: 'Three coils surround the tube. The team simulated them in COMSOL to choose the number of turns and the current: 200 turns at 3 A at the back, 200 turns at 2 A in the middle, and 50 turns at 2 A at the front.',
        fr: 'Trois bobines entourent le tube. L’équipe les a simulées sous COMSOL pour choisir le nombre de spires et le courant : 200 spires à 3 A à l’arrière, 200 spires à 2 A au milieu et 50 spires à 2 A à l’avant.',
      } },
      { type: 'image', narrow: true, src: { en: 'assets/img/projects/helicon-prototype-field-en.png', fr: 'assets/img/projects/helicon-prototype-field-fr.png' }, alt: { en: 'Color map of the magnetic field with its field lines, strongest at the back of the tube', fr: 'Carte en couleurs du champ magnétique et de ses lignes, le plus intense à l’arrière du tube' }, caption: { en: 'The simulated field, in gauss (10 G = 1 mT). The tube stands upright on the left, with its back at the bottom. Simulation: AM Space team, 2025–2026.', fr: 'Le champ simulé, en gauss (10 G = 1 mT). Le tube est à la verticale à gauche, l’arrière en bas. Simulation : équipe AM Space 2025–2026.' } },
      { type: 'heading', text: { en: 'From the generator to the antenna', fr: 'Du générateur à l’antenne' } },
      { type: 'table', plain: true,
        head: [{ en: 'Stage', fr: 'Étage' }, { en: 'Planned values', fr: 'Valeurs prévues' }],
        rows: [
          [{ en: 'Signal source', fr: 'Source' }, { en: '13.56 MHz, a few milliwatts', fr: '13,56 MHz, quelques milliwatts' }],
          [{ en: 'Preamplifier', fr: 'Préamplificateur' }, { en: '2 to 3 W', fr: '2 à 3 W' }],
          [{ en: 'Power amplifier', fr: 'Amplificateur de puissance' }, { en: '50 W continuous, 100 W peak', fr: '50 W en continu, 100 W en crête' }],
          [{ en: 'Matching box', fr: 'Boîte d’accord' }, { en: 'Two adjustable capacitors and two coils. The capacitors have to withstand more than 500 V.', fr: 'Deux condensateurs réglables et deux bobines. Les condensateurs doivent supporter plus de 500 V.' }],
          [{ en: 'Antenna', fr: 'Antenne' }, { en: '1 mm copper tube, 50 mm long, 24 mm inside. A coolant can flow through it.', fr: 'Tube de cuivre de 1 mm, longueur 50 mm, diamètre intérieur 24 mm. Un fluide peut y circuler pour le refroidir.' }],
        ] },
      { type: 'heading', text: { en: 'What starts in January 2027', fr: 'Ce qui commence en janvier 2027' } },
      { type: 'list', items: [
        { en: 'Finish the mechanical assembly of the thruster.', fr: 'Terminer l’assemblage mécanique du propulseur.' },
        { en: 'Assemble the radio-frequency chain: signal source, two amplifier stages, and the matching box that keeps power from bouncing back to the generator.', fr: 'Assembler la chaîne radiofréquence : source, deux étages d’amplification, et la boîte d’accord qui évite que la puissance ne revienne vers le générateur.' },
        { en: 'Set up the vacuum bench. The thruster stays in open air and only the plasma jet enters the chamber.', fr: 'Monter le banc sous vide. Le propulseur reste à l’air libre, seul le jet de plasma entre dans l’enceinte.' },
        { en: 'Aim for a first plasma in argon, then characterize it.', fr: 'Viser un premier plasma en argon, puis le caractériser.' },
      ] },
      { type: 'image', narrow: true, src: { en: 'assets/img/projects/helicon-prototype-bench-en.png', fr: 'assets/img/projects/helicon-prototype-bench-fr.png' }, alt: { en: 'Diagram of a four-way cross linking the thruster, a pressure gauge, a window and a pump', fr: 'Schéma d’une croix à quatre voies reliant le propulseur, une jauge de pression, une vitre et une pompe' }, caption: { en: 'The planned vacuum bench: a four-way aluminum cross. The camera looks straight into the plasma through the window.', fr: 'Le banc sous vide prévu : une croix en aluminium à quatre voies. La caméra regarde le plasma de face à travers la vitre.' } },
      { type: 'text', text: {
        en: 'This is a learning prototype. The pump planned for the bench goes down to about 5 Pa, far above the pressure met in orbit. The tests will validate the mechanics, the antenna and the power chain, not the performance in flight. How to measure the thrust is still to be decided.',
        fr: 'C’est un prototype d’apprentissage. La pompe prévue pour le banc descend à environ 5 Pa, bien au-dessus de la pression rencontrée en orbite. Les essais valideront la mécanique, l’antenne et l’alimentation, pas les performances en vol. La méthode de mesure de la poussée reste à choisir.',
      } },
      { type: 'gallery', items: [
        { src: 'assets/img/projects/helicon-prototype-1.jpg', alt: { en: 'Mechanical assembly', fr: 'Assemblage mécanique' }, caption: { en: 'Mechanical assembly', fr: 'Assemblage mécanique' } },
        { src: 'assets/img/projects/helicon-prototype-2.jpg', alt: { en: 'Electrical assembly', fr: 'Assemblage électrique' }, caption: { en: 'Electrical assembly', fr: 'Assemblage électrique' } },
      ] },
      { type: 'heading', text: { en: 'Not to be confused with the study', fr: 'À ne pas confondre avec l’étude' } },
      THRUSTER_COMPARISON,
    ],
  },

  {
    id: 'lab-inventory',
    drawing: 'inventory',
    title: { en: 'Inventory system for an astrophysics laboratory', fr: 'Système d’inventaire pour un laboratoire d’astrophysique' },
    summary: {
      en: 'I counted and characterized more than 1,200 components across 300 references at the Marseille Astrophysics Laboratory, then built the web tool that keeps track of them.',
      fr: 'J’ai inventorié et caractérisé plus de 1 200 composants répartis en 300 références au Laboratoire d’Astrophysique de Marseille, puis développé l’outil web qui permet de les suivre.',
    },
    role: { en: 'Research intern', fr: 'Stagiaire de recherche' },
    dates: { en: 'July 2026', fr: 'Juillet 2026' },
    cover: { src: 'assets/img/projects/lam-cover.jpg', alt: { en: 'Optical mounts and mechanical parts spread out on a sorting table', fr: 'Montures optiques et pièces mécaniques étalées sur une table de tri' } },
    facts: [
      { label: { en: 'Context', fr: 'Contexte' }, value: { en: 'Internship, Marseille Astrophysics Laboratory (LAM)', fr: 'Stage, Laboratoire d’Astrophysique de Marseille (LAM)' } },
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'Completed', fr: 'Terminé' } },
    ],
    blocks: [
      { type: 'stats', items: [
        { value: { en: '1,200+', fr: '1 200+' }, label: { en: 'components inventoried', fr: 'composants inventoriés' } },
        { value: '300', label: { en: 'references', fr: 'références' } },
      ] },
      { type: 'heading', text: { en: 'The problem', fr: 'Le problème' } },
      { type: 'text', text: {
        en: 'The laboratory designs instruments for space missions and ground-based telescopes. One department needed a reliable record of its components, some of them sensitive and expensive, and a way to find them. Until then, parts were stored and borrowed with no shared system.',
        fr: 'Le laboratoire conçoit des instruments pour des missions spatiales et des télescopes au sol. Un service avait besoin d’un état fiable de ses composants, dont certains sensibles et coûteux, et d’un moyen de les retrouver. Jusque-là, les pièces étaient rangées et empruntées sans système commun.',
      } },
      { type: 'heading', text: { en: 'Choosing the tool', fr: 'Choisir l’outil' } },
      { type: 'text', text: {
        en: 'The team wanted something free and easy to use, with data it could export at any time. I compared a shared Excel file, Airtable and a custom website. I first built a demo in Airtable, which helped to pin down what people needed, but it is a paid service run by an outside company. I then built the website, with the help of AI coding assistants.',
        fr: 'L’équipe voulait un outil gratuit, simple, avec des données exportables à tout moment. J’ai comparé un fichier Excel partagé, Airtable et un site sur mesure. J’ai d’abord monté une démonstration sur Airtable, qui a aidé à préciser les besoins, mais c’est un service payant géré par une entreprise extérieure. J’ai donc développé le site, avec l’aide d’assistants de code IA.',
      } },
      { type: 'image', src: 'assets/img/projects/lam-tool.png', alt: { en: 'The inventory page of the web tool, with search, filters and a list of components', fr: 'La page d’inventaire de l’outil web, avec recherche, filtres et liste de composants' }, caption: { en: 'The inventory page. Each reference has its location, quantity, price and availability. The interface was later translated into English.', fr: 'La page d’inventaire. Chaque référence a son emplacement, sa quantité, son prix et sa disponibilité. L’interface a ensuite été traduite en anglais.' } },
      { type: 'list', items: [
        { en: '<strong>Inventory.</strong> Search and filters, with a link to the supplier’s page for Thorlabs parts.', fr: '<strong>Inventaire.</strong> Recherche et filtres, avec un lien vers la page du fournisseur pour les pièces Thorlabs.' },
        { en: '<strong>Loans.</strong> A calendar to borrow a part, and a history of who had what.', fr: '<strong>Emprunts.</strong> Un calendrier pour réserver une pièce, et un historique pour savoir qui l’a eue.' },
        { en: '<strong>Management.</strong> The team adds or removes categories, locations and members itself.', fr: '<strong>Gestion.</strong> L’équipe ajoute ou retire elle-même des catégories, des emplacements et des membres.' },
        { en: '<strong>Backup.</strong> One click exports the whole database to a CSV file.', fr: '<strong>Sauvegarde.</strong> Un clic exporte toute la base dans un fichier CSV.' },
      ] },
      { type: 'heading', text: { en: 'Sorting more than 1,200 components', fr: 'Trier plus de 1 200 composants' } },
      { type: 'text', text: {
        en: 'I emptied the cabinets onto two large tables and grouped the parts by type. Lenses and mirrors came first: a fingerprint can damage them for good, and many were no longer in their own box. For translation stages with no reference, I measured the travel and wrote it on a label.',
        fr: 'J’ai vidé les armoires sur deux grandes tables et regroupé les pièces par type. D’abord les lentilles et les miroirs : une trace de doigt peut les abîmer définitivement, et beaucoup n’étaient plus dans leur boîte. Pour les platines de translation sans référence, j’ai mesuré la course et je l’ai notée sur une étiquette.',
      } },
      { type: 'text', text: {
        en: 'I then redesigned the storage. All the optics now share one cabinet. Every shelf has a code that gives the room, the cabinet and the level, and QR codes in both rooms open the tool.',
        fr: 'J’ai ensuite repensé le rangement. Toutes les optiques sont maintenant dans une seule armoire. Chaque étagère porte un code qui donne la salle, l’armoire et le niveau, et des QR codes dans les deux salles ouvrent l’outil.',
      } },
      { type: 'gallery', items: [
        { src: 'assets/img/projects/lam-sorting.jpg', alt: { en: 'Lens boxes, posts and mounts sorted on a table', fr: 'Boîtes de lentilles, tiges et montures triées sur une table' }, caption: { en: 'Sorting: each optic goes back in its box', fr: 'Le tri : chaque optique retrouve sa boîte' } },
        { src: 'assets/img/projects/lam-storage.jpg', alt: { en: 'Cabinet with labeled shelves and rows of lens boxes', fr: 'Armoire aux étagères étiquetées, avec des rangées de boîtes de lentilles' }, caption: { en: 'The optics cabinet, with its shelf codes in red', fr: 'L’armoire des optiques, avec ses codes d’étagère en rouge' } },
        { src: 'assets/img/projects/lam-shelves.jpg', alt: { en: 'Cabinet of mounts and translation stages lined up on shelves', fr: 'Armoire de montures et de platines alignées sur des étagères' }, caption: { en: 'Mounts and translation stages', fr: 'Les montures et les platines' } },
      ] },
      { type: 'heading', text: { en: 'The result', fr: 'Le résultat' } },
      { type: 'text', text: {
        en: 'The work was planned for five weeks. I finished in four, and nothing was broken.',
        fr: 'Le travail était prévu sur cinq semaines. Je l’ai terminé en quatre, sans rien casser.',
      } },
      { type: 'heading', text: { en: 'What it led to', fr: 'Ce que cela a déclenché' } },
      { type: 'text', text: {
        en: 'Alongside this work I learned about the laboratory’s research on adaptive optics. Telescopes use deformable mirrors to correct the blur caused by the atmosphere: to a mechanical engineer, that is a control system. It is the reason I started building <a href="project.html?id=telescope-127mm">my own telescope</a>, and it led me to AM Space.',
        fr: 'En parallèle, j’ai découvert les recherches du laboratoire en optique adaptative. Des miroirs déformables y corrigent le flou causé par l’atmosphère : pour un mécanicien, c’est un système asservi. C’est ce qui m’a poussé à construire <a href="project.html?id=telescope-127mm">mon propre télescope</a>, et ce qui m’a mené vers AM Space.',
      } },
    ],
  },

  {
    id: 'gear-reducer',
    featured: true,
    title: { en: 'An industrial gear reducer, from specification to CAD', fr: 'Un réducteur industriel, du cahier des charges à la CAO' },
    summary: {
      en: 'A 10 kW gearbox that divides the motor speed by three and has to last 16,000 hours. Our team of four took it from the specification to the assembly drawings.',
      fr: 'Un réducteur de 10 kW qui divise par trois la vitesse du moteur et doit durer 16 000 heures. Notre équipe de quatre l’a mené du cahier des charges aux plans d’ensemble.',
    },
    role: { en: 'Project Manager, team of 4', fr: 'Chef de projet, équipe de 4' },
    dates: { en: '2025 to 2026', fr: '2025 à 2026' },
    cover: { src: 'assets/img/projects/reducer-cover.jpg', fit: 'contain', background: '#f1f1f0', alt: { en: 'Drawings of the reducer: the two gears with the cover removed, and the closed housing in perspective', fr: 'Plans du réducteur : les deux roues dentées sans le couvercle, et le carter fermé en perspective' } },
    facts: [
      { label: { en: 'Context', fr: 'Contexte' }, value: { en: 'Arts et Métiers, Châlons-en-Champagne', fr: 'Arts et Métiers, Châlons-en-Champagne' } },
      { label: { en: 'Tools', fr: 'Outils' }, value: '3DEXPERIENCE, CATIA V5' },
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'Completed', fr: 'Terminé' } },
    ],
    blocks: [
      { type: 'stats', items: [
        { value: '10 kW', label: { en: 'transmitted at 1,500 rpm', fr: 'transmis à 1 500 tr/min' } },
        { value: '3:1', label: { en: 'speed reduction', fr: 'de réduction' } },
        { value: { en: '16,000 h', fr: '16 000 h' }, label: { en: 'required life', fr: 'de durée de vie exigée' } },
      ] },
      { type: 'heading', text: { en: 'From a diagram to a drawing', fr: 'D’un schéma à un plan' } },
      { type: 'text', text: {
        en: 'The brief gave a power, a speed and a life, but not the machine to be driven. We assumed heavy shocks, so that the reducer could be coupled to almost anything. The design then moved forward in steps, each one more detailed than the last.',
        fr: 'Le cahier des charges donnait une puissance, une vitesse et une durée de vie, mais pas la machine à entraîner. Nous avons supposé des chocs importants, pour que le réducteur puisse être accouplé à presque tout. La conception a ensuite avancé par étapes, de plus en plus détaillées.',
      } },
      { type: 'gallery', whole: true, items: [
        { src: 'assets/img/projects/reducer-schematic.jpg', alt: { en: 'Kinematic diagram of the reducer, with two shafts and four bearings', fr: 'Schéma technologique du réducteur, avec deux arbres et quatre roulements' }, caption: { en: 'Step 1. The working principle: two shafts, four bearings, two seals', fr: 'Étape 1. Le principe : deux arbres, quatre roulements, deux joints' } },
        { src: { en: 'assets/img/projects/reducer-outline-en.jpg', fr: 'assets/img/projects/reducer-outline-fr.jpg' }, alt: { en: 'Simplified outline of the housing with its oil plugs and level indicator', fr: 'Contour simplifié du carter, avec ses bouchons et son indicateur de niveau' }, caption: { en: 'Step 2. The outline: gears stacked to save floor space, and access to the oil', fr: 'Étape 2. Le contour : des roues superposées pour gagner de la place au sol, et un accès à l’huile' } },
      ] },
      { type: 'heading', text: { en: 'The choices that shaped it', fr: 'Les choix qui l’ont façonné' } },
      { type: 'text', text: {
        en: 'We ranked the criteria first: life, then size, then cost. Each choice below follows from that order.',
        fr: 'Nous avons d’abord hiérarchisé les critères : durée de vie, puis encombrement, puis coût. Les choix suivants en découlent.',
      } },
      { type: 'list', items: [
        { en: '<strong>Gears.</strong> A belt would not last long enough, and a chain cannot run this fast.', fr: '<strong>Des engrenages.</strong> Une courroie ne durerait pas assez, et une chaîne ne supporte pas cette vitesse.' },
        { en: '<strong>A bearing on each side of the gears.</strong> With both bearings on the same side, the shafts would bend and pull the teeth apart.', fr: '<strong>Un roulement de chaque côté des roues.</strong> Avec les deux roulements du même côté, les arbres fléchiraient et écarteraient les dents.' },
        { en: '<strong>A cast aluminum housing closed by a cover</strong>, in two parts to make assembly easier.', fr: '<strong>Un carter en aluminium moulé fermé par un couvercle</strong>, en deux parties pour faciliter le montage.' },
        { en: '<strong>Splash lubrication.</strong> The large gear dips into the oil and carries it to the teeth, with no pump.', fr: '<strong>Une lubrification par barbotage.</strong> La grande roue trempe dans l’huile et l’amène aux dents, sans pompe.' },
      ] },
      { type: 'image', src: 'assets/img/projects/reducer-section.jpg', alt: { en: 'Color-coded section of the reducer: cover in blue, housing in red, large gear in green, four ball bearings', fr: 'Coupe colorée du réducteur : couvercle en bleu, carter en rouge, grande roue en vert, quatre roulements à billes' }, caption: { en: 'Step 3. Preliminary design. Cover in blue, housing in red, large gear in green. Input shaft at the top, output shaft below.', fr: 'Étape 3. L’avant-projet. Couvercle en bleu, carter en rouge, grande roue en vert. Arbre d’entrée en haut, arbre de sortie en dessous.' } },
      { type: 'image', src: { en: 'assets/img/projects/reducer-assembly-en.png', fr: 'assets/img/projects/reducer-assembly-fr.png' }, alt: { en: 'Assembly drawing: front view with the cover removed, and full section', fr: 'Plan d’ensemble : vue de face sans le couvercle, et coupe complète' }, caption: { en: 'Step 4. Extract from the assembly drawing, March 2026', fr: 'Étape 4. Extrait du plan d’ensemble, mars 2026' } },
      { type: 'image', src: 'assets/img/projects/reducer-3d.jpg', alt: { en: '3D model of the gear reducer', fr: 'Modèle 3D du réducteur' }, caption: { en: 'The finished 3D model', fr: 'Le modèle 3D terminé' } },
      { type: 'heading', text: { en: 'The sizing', fr: 'Le dimensionnement' } },
      { type: 'table', plain: true,
        head: [{ en: 'Part', fr: 'Élément' }, { en: 'Result', fr: 'Résultat' }],
        rows: [
          [{ en: 'Gears', fr: 'Engrenages' }, { en: '17 and 51 teeth, 3 mm module, 31 mm wide, surface-hardened 42CrMo4 steel', fr: '17 et 51 dents, module de 3 mm, largeur de 31 mm, acier 42CrMo4 durci en surface' }],
          [{ en: 'Allowable power', fr: 'Puissance admissible' }, { en: '12.5 kW, for 10 kW required', fr: '12,5 kW, pour 10 kW demandés' }],
          [{ en: 'Torque', fr: 'Couple' }, { en: '63.7 N·m at the input, 191 N·m at the output', fr: '63,7 N·m en entrée, 191 N·m en sortie' }],
          [{ en: 'Shafts', fr: 'Arbres' }, { en: 'Combined bending and torsion, Tresca criterion, safety factor of 10', fr: 'Flexion et torsion combinées, critère de Tresca, coefficient de sécurité de 10' }],
          [{ en: 'Bearings', fr: 'Roulements' }, { en: 'SKF 6007 at the input, 61907 at the output, both for 35 mm shafts', fr: 'SKF 6007 en entrée, 61907 en sortie, pour des arbres de 35 mm' }],
          [{ en: 'Housing', fr: 'Carter' }, { en: 'Aluminum-silicon alloy, 5 mm walls, closed by 9 screws and 2 locating pins', fr: 'Alliage aluminium-silicium, parois de 5 mm, fermé par 9 vis et 2 pions de centrage' }],
          [{ en: 'Lubrication', fr: 'Lubrification' }, { en: '0.64 L of oil, lip seals on both shafts', fr: '0,64 L d’huile, joints à lèvre sur les deux arbres' }],
        ] },
      { type: 'heading', text: { en: 'My part', fr: 'Ma part' } },
      { type: 'text', text: {
        en: 'I naturally stepped into the role of project manager.',
        fr: 'J’ai pris assez naturellement le rôle de chef de projet.',
      } },
      { type: 'list', items: [
        { en: '<strong>Coordination.</strong> I was the link between our supervising professor, the team and the deliverables we owed.', fr: '<strong>Coordination.</strong> Je faisais le lien entre le professeur encadrant, l’équipe et les livrables à rendre.' },
        { en: '<strong>CAD and drawings.</strong> I did most of the 3D model and the engineering drawings, the part I enjoyed most.', fr: '<strong>CAO et mise en plan.</strong> J’ai réalisé l’essentiel du modèle 3D et des plans, la partie que j’ai préférée.' },
        { en: '<strong>Final review.</strong> I proofread our deliverables for details before we sent them.', fr: '<strong>Relecture finale.</strong> Je relisais nos rendus dans le détail avant l’envoi.' },
      ] },
    ],
  },

  {
    id: 'telescope-127mm',
    featured: true,
    title: { en: '127 mm refractor telescope with a 3D-printed housing', fr: 'Télescope réfracteur de 127 mm à structure imprimée en 3D' },
    summary: {
      en: 'A 1,200 mm planetary telescope I designed around a second-hand lens set that came with no cell and no tube. Printing and assembly are planned for January 2027.',
      fr: 'Un télescope planétaire de 1 200 mm que j’ai conçu autour d’un jeu de lentilles d’occasion, livré sans barillet ni tube. Impression et assemblage prévus en janvier 2027.',
    },
    role: { en: 'Personal project', fr: 'Projet personnel' },
    dates: { en: '2026 to present', fr: 'Depuis 2026' },
    cover: { src: 'assets/img/projects/telescope-cover.png', fit: 'contain', background: '#f1f1f0', alt: { en: 'CAD model of the telescope: segmented tube, lens hood and right-angle eyepiece', fr: 'Modèle CAO du télescope : tube en tronçons, pare-buée et oculaire coudé' } },
    facts: [
      { label: { en: 'Tools', fr: 'Outils' }, value: { en: 'CATIA V5, Python (CadQuery), CalculiX, 3D printing', fr: 'CATIA V5, Python (CadQuery), CalculiX, impression 3D' } },
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'Design complete, printing planned for January 2027', fr: 'Conception terminée, impression prévue en janvier 2027' } },
    ],
    blocks: [
      { type: 'heading', text: { en: 'Why build one', fr: 'Pourquoi le construire' } },
      { type: 'text', text: {
        en: 'I could have bought a telescope. Building one means choosing every component, understanding what each does to the image, and ending up with an instrument adapted to what I want to see: the planets.',
        fr: 'J’aurais pu acheter un télescope. Le construire oblige à choisir chaque composant, à comprendre son effet sur l’image, et à obtenir un instrument adapté à ce que je veux voir : les planètes.',
      } },
      { type: 'image', src: 'assets/img/projects/telescope-lenses.jpg', alt: { en: 'The two second-hand lenses', fr: 'Les deux lentilles d’occasion' }, caption: { en: 'The starting point: two second-hand lenses, with no mount', fr: 'Le point de départ : deux lentilles d’occasion, sans monture' } },
      { type: 'heading', text: { en: 'The instrument', fr: 'L’instrument' } },
      { type: 'stats', items: [
        { value: '72×', label: { en: 'magnification', fr: 'grossissement' } },
        { value: { en: '4.3 kg', fr: '4,3 kg' }, label: { en: 'estimated mass, 1.31 m long', fr: 'de masse estimée, pour 1,31 m de long' } },
        { value: '20', label: { en: 'printed parts to check and assemble', fr: 'pièces imprimées à vérifier et assembler' } },
      ] },
      { type: 'image', src: { en: 'assets/img/projects/telescope-section-en.png', fr: 'assets/img/projects/telescope-section-fr.png' }, alt: { en: 'Lengthwise section of the telescope with the cone of light, from the lenses to the eyepiece', fr: 'Coupe du télescope dans sa longueur avec le cône de lumière, des lentilles à l’oculaire' }, caption: { en: 'Section of the telescope, in millimeters. The light enters on the left and narrows down to the mirror, in beige.', fr: 'Coupe du télescope, en millimètres. La lumière entre à gauche et se resserre jusqu’au miroir, en beige.' } },
      { type: 'list', items: [
        { en: '<strong>Two paired lenses.</strong> Their glasses are chosen to limit color fringing. A violet halo will remain on bright planets, which a yellow filter reduces.', fr: '<strong>Deux lentilles associées.</strong> Leurs verres sont choisis pour limiter les franges colorées. Un halo violet restera sur les planètes brillantes, qu’un filtre jaune atténue.' },
        { en: '<strong>Five printed sections.</strong> The tube is too long for a printer, so it is made of five pieces of 176 mm in black PETG, glued and screwed.', fr: '<strong>Cinq tronçons imprimés.</strong> Le tube est trop long pour une imprimante : il est fait de cinq pièces de 176 mm en PETG noir, collées et vissées.' },
        { en: '<strong>Four conical baffles.</strong> They stop stray light, and their 45° slope prints without supports.', fr: '<strong>Quatre diaphragmes coniques.</strong> Ils arrêtent la lumière parasite, et leur pente à 45° s’imprime sans support.' },
        { en: '<strong>A mirror at 45°.</strong> It sends the image upward, which is more comfortable for objects high in the sky.', fr: '<strong>Un miroir à 45°.</strong> Il renvoie l’image vers le haut, plus confortable pour les objets hauts dans le ciel.' },
        { en: '<strong>A homemade eyepiece.</strong> Two small lens pairs facing each other, on the Plössl layout, with a 16.7 mm focal length.', fr: '<strong>Un oculaire fait maison.</strong> Deux petits doublets face à face, sur le principe de Plössl, pour une focale de 16,7 mm.' },
      ] },
      { type: 'image', narrow: true, src: { en: 'assets/img/projects/telescope-eyepiece-en.png', fr: 'assets/img/projects/telescope-eyepiece-fr.png' }, alt: { en: 'Section of the eyepiece, from the mirror at the bottom to the eyecup at the top', fr: 'Coupe de l’oculaire, du miroir en bas à l’œilleton en haut' }, caption: { en: 'The eyepiece, from the mirror to the eye. A thread moves it to set the focus.', fr: 'L’oculaire, du miroir à l’œil. Un filetage le déplace pour faire la mise au point.' } },
      { type: 'gallery', items: [
        { src: 'assets/img/projects/telescope-build.jpg', alt: { en: 'The telescope during assembly', fr: 'Le télescope en cours d’assemblage' }, caption: { en: 'Assembly', fr: 'Assemblage' } },
        { src: 'assets/img/projects/telescope-first-light.jpg', alt: { en: 'First image taken through the telescope', fr: 'Première image prise avec le télescope' }, caption: { en: 'First image', fr: 'Première image' } },
      ] },
      { type: 'heading', text: { en: 'A tenth of a millimeter', fr: 'Un dixième de millimètre' } },
      { type: 'text', text: {
        en: 'With the two lenses perfectly aligned, the image would be almost as sharp as theory allows. Shift one of them sideways and the quality drops fast.',
        fr: 'Avec deux lentilles parfaitement alignées, l’image serait presque aussi nette que la théorie le permet. Il suffit d’en décaler une sur le côté pour que la qualité chute.',
      } },
      { type: 'bars',
        title: { en: 'Image quality (Strehl ratio, 1 = perfect) when one lens is off-center', fr: 'Qualité de l’image (rapport de Strehl, 1 = parfaite) quand une lentille est décentrée' },
        items: [
          { label: { en: 'Aligned', fr: 'Alignée' }, value: 0.95, text: { en: '0.95', fr: '0,95' } },
          { label: { en: '0.1 mm', fr: '0,1 mm' }, value: 0.87, text: { en: '0.87', fr: '0,87' } },
          { label: { en: '0.2 mm', fr: '0,2 mm' }, value: 0.66, text: { en: '0.66', fr: '0,66' } },
          { label: { en: '0.3 mm', fr: '0,3 mm' }, value: 0.41, text: { en: '0.41', fr: '0,41' } },
        ],
        caption: { en: 'Calculated in green light, at 546 nm.', fr: 'Calcul en lumière verte, à 546 nm.' } },
      { type: 'text', text: {
        en: 'My first lens holder left a 0.3 mm gap around the glass, which could put the lenses 0.6 mm out of line. I dropped it. In the new one, both lenses rest on two flat pads and a block of foam pushes them down, so they line up even if the printed part is slightly off.',
        fr: 'Mon premier barillet laissait 0,3 mm de jeu autour du verre, de quoi décaler les lentilles de 0,6 mm. Je l’ai abandonné. Dans le nouveau, les deux lentilles reposent sur deux appuis plans et une mousse les y maintient : elles restent alignées même si la pièce imprimée n’est pas parfaite.',
      } },
      { type: 'image', src: { en: 'assets/img/projects/telescope-objective-en.png', fr: 'assets/img/projects/telescope-objective-fr.png' }, alt: { en: 'Half section of the lens holder with its rings, screws and shims', fr: 'Demi-coupe du barillet avec ses bagues, ses vis et ses cales' }, caption: { en: 'Half section of the lens holder. Three pull screws and three push screws set its tilt.', fr: 'Demi-coupe du barillet. Trois vis tirantes et trois vis poussantes règlent son inclinaison.' } },
      { type: 'heading', text: { en: 'What the calculations changed', fr: 'Ce que les calculs ont changé' } },
      { type: 'list', items: [
        { en: '<strong>Temperature is the real problem.</strong> A 20&nbsp;°C change moves the focus by 1.4 mm, fourteen times the tolerance. The eyepiece corrects it in about two turns, but the focus will need checking during the night.', fr: '<strong>Le vrai problème est la température.</strong> Un écart de 20&nbsp;°C déplace le foyer de 1,4 mm, quatorze fois la tolérance. L’oculaire le corrige en deux tours environ, mais il faudra vérifier la mise au point pendant la nuit.' },
        { en: '<strong>Bending is not.</strong> A finite element model of 91,000 elements gives a tilt of 3 arcminutes at most, with no visible effect.', fr: '<strong>La flexion n’en est pas un.</strong> Un modèle éléments finis de 91 000 éléments donne une inclinaison de 3 minutes d’arc au plus, sans effet visible.' },
        { en: '<strong>The mirror is a little small.</strong> At 25.4 mm, it dims the edge of the view by about 40% in one direction.', fr: '<strong>Le miroir est un peu petit.</strong> Avec 25,4 mm, il assombrit le bord du champ d’environ 40 % dans une direction.' },
      ] },
      { type: 'text', text: {
        en: 'The parts are generated by a script from a single list of dimensions. Change one, and the whole model follows. The script then checks the assembly, down to its 45 screws.',
        fr: 'Les pièces sont générées par un script à partir d’une seule liste de cotes. Si l’une change, tout le modèle suit. Le script contrôle ensuite l’assemblage, jusqu’à ses 45 vis.',
      } },
      { type: 'heading', text: { en: 'What comes next', fr: 'La suite' } },
      { type: 'list', items: [
        { en: 'Print and assemble the parts, then align the optics. This is the hard part.', fr: 'Imprimer et assembler les pièces, puis aligner l’optique. C’est la partie difficile.' },
        { en: 'Measure what I calculated: the real focal distance, the drift with temperature, the bending, and the image of a star.', fr: 'Mesurer ce que j’ai calculé : la vraie distance focale, la dérive avec la température, la flexion et l’image d’une étoile.' },
        { en: 'Move to a standard 31.75 mm eyepiece holder and a larger mirror, then add a Barlow lens and an astronomy camera.', fr: 'Passer à un porte-oculaire standard de 31,75 mm et à un miroir plus grand, puis ajouter une lentille de Barlow et une caméra astronomique.' },
        { en: 'Add a steadier mount with tracking.', fr: 'Ajouter une monture plus stable, avec suivi.' },
      ] },
    ],
  },

  {
    id: 'shoulder-prosthesis',
    featured: true,
    title: { en: 'A shoulder implant that stays fixed', fr: 'Une prothèse d’épaule qui reste fixée' },
    summary: {
      en: 'Loosening is the leading cause of long-term shoulder prosthesis failure. My team works on the glenoid component, the part anchored in the shoulder blade: we model it, test it, then design a better one.',
      fr: 'Le descellement est la première cause d’échec à long terme des prothèses d’épaule. Mon équipe travaille sur le composant glénoïdien, la pièce ancrée dans l’omoplate : nous le modélisons, nous le testons, puis nous en concevons un meilleur.',
    },
    role: { en: 'Team of 6, individual finite element study', fr: 'Équipe de 6, étude éléments finis individuelle' },
    dates: { en: 'September 2026 to January 2027', fr: 'Septembre 2026 à janvier 2027' },
    cover: { src: { en: 'assets/img/projects/prosthesis-cover-en.jpg', fr: 'assets/img/projects/prosthesis-cover.jpg' }, fit: 'contain', background: '#fff', alt: { en: 'Anatomic shoulder prosthesis: diagram of the humeral and glenoid implants, and X-ray of an implanted shoulder', fr: 'Prothèse anatomique d’épaule : schéma des implants huméral et glénoïdien, et radiographie d’une épaule implantée' } },
    facts: [
      { label: { en: 'Context', fr: 'Contexte' }, value: { en: 'Case study, Arts et Métiers', fr: 'Cas d’étude, Arts et Métiers' } },
      { label: { en: 'Tools', fr: 'Outils' }, value: { en: 'Abaqus, 3D printing', fr: 'Abaqus, impression 3D' } },
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'In progress, final defense in January 2027', fr: 'En cours, soutenance finale en janvier 2027' } },
    ],
    blocks: [
      { type: 'heading', text: { en: 'The problem', fr: 'Le problème' } },
      { type: 'text', text: {
        en: 'In a shoulder prosthesis, a small component replaces the socket of the shoulder blade. Every arm movement loads it, and over the years its fixation to the bone can fail.',
        fr: 'Dans une prothèse d’épaule, une petite pièce remplace la cavité de l’omoplate. Chaque mouvement du bras la sollicite et, au fil des années, sa fixation à l’os peut céder.',
      } },
      { type: 'heading', text: { en: 'How the project works', fr: 'Le déroulement du projet' } },
      { type: 'list', items: [
        { en: 'Review what is known about loosening, then start from a simplified implant.', fr: 'Faire l’état des connaissances sur le descellement, puis partir d’un implant simplifié.' },
        { en: 'Produce it by 3D printing and test it alone.', fr: 'Le fabriquer par impression 3D et le tester seul.' },
        { en: 'Test it again once fixed in a foam block that stands in for bone.', fr: 'Le tester à nouveau, fixé dans un bloc de mousse qui remplace l’os.' },
        { en: 'Check the finite element models against those tests.', fr: 'Confronter les modèles éléments finis à ces essais.' },
        { en: 'Use them to design a new implant.', fr: 'S’en servir pour concevoir un nouvel implant.' },
      ] },
      { type: 'gallery', items: [
        { src: 'assets/img/projects/prosthesis-milling.jpg', alt: { en: 'Foam block held in a vise under a cutter', fr: 'Bloc de mousse serré dans un étau sous une fraise' }, caption: { en: 'Before cutting the seat of the implant in the foam block', fr: 'Avant l’usinage du logement de l’implant dans le bloc de mousse' } },
        { src: 'assets/img/projects/prosthesis-part.jpg', alt: { en: 'White glenoid implant fixed in the foam block, with a ruler', fr: 'Implant glénoïdien blanc fixé dans le bloc de mousse, avec un réglet' }, caption: { en: 'The glenoid implant fixed in the block', fr: 'L’implant glénoïdien fixé dans le bloc' } },
        { src: 'assets/img/projects/prosthesis-test.jpg', alt: { en: 'Steel ball pressing on the implant in a testing machine', fr: 'Bille d’acier appuyée sur l’implant dans une machine d’essai' }, caption: { en: 'Mechanical test: a steel ball plays the part of the humeral head', fr: 'Essai mécanique : une bille d’acier joue le rôle de la tête humérale' } },
        { src: 'assets/img/projects/prosthesis-contact.jpg', alt: { en: 'Close-up of the contact between the ball and the implant', fr: 'Gros plan du contact entre la bille et l’implant' }, caption: { en: 'The contact, close up', fr: 'Le contact en gros plan' } },
      ] },
      { type: 'heading', text: { en: 'My part: does the model match the test?', fr: 'Ma part : le modèle dit-il la même chose que l’essai ?' } },
      { type: 'text', text: {
        en: 'In a compression test on the implant alone, a camera followed a point marked on the part. At 150 N it had moved 0.228 mm. I built the Abaqus model of that test to see whether I could find the same value.',
        fr: 'Lors d’un essai de compression sur l’implant seul, une caméra a suivi un point marqué sur la pièce. À 150 N, il s’était déplacé de 0,228 mm. J’ai construit le modèle Abaqus de cet essai pour voir si je retrouvais cette valeur.',
      } },
      { type: 'text', text: {
        en: 'The supports turned out to matter most. Clamping the ends made the part far too stiff, with only about 0.03 mm of displacement. Holding it on two narrow bands was closer, but still kept its ends from pivoting. I replaced the bands with two edges, so that the ends could turn as they do in the test.',
        fr: 'Les appuis se sont révélés décisifs. Encastrer les extrémités rendait la pièce beaucoup trop raide, avec environ 0,03 mm de déplacement seulement. La poser sur deux bandes étroites était plus proche, mais empêchait encore les extrémités de pivoter. J’ai remplacé les bandes par deux arêtes, pour qu’elles tournent comme pendant l’essai.',
      } },
      { type: 'image', src: 'assets/img/projects/prosthesis-mesh.jpg', alt: { en: 'The same implant meshed three times, from coarse to fine', fr: 'Le même implant maillé trois fois, du plus grossier au plus fin' }, caption: { en: 'My three meshes: 2 mm, 1 mm and 0.5 mm, from 7,227 to 150,447 elements', fr: 'Mes trois maillages : 2 mm, 1 mm et 0,5 mm, de 7 227 à 150 447 éléments' } },
      { type: 'image', src: 'assets/img/projects/prosthesis-displacement.jpg', alt: { en: 'Abaqus displacement map of the implant bending under load', fr: 'Carte des déplacements de l’implant sous charge, dans Abaqus' }, caption: { en: 'Displacement at 150 N, in millimeters. The middle of the implant moves by about 0.23 mm, in red, while the ends pivot on their supports.', fr: 'Déplacement à 150 N, en millimètres. Le milieu de l’implant bouge d’environ 0,23 mm, en rouge, pendant que les extrémités pivotent sur leurs appuis.' } },
      { type: 'table',
        head: [{ en: 'Case', fr: 'Cas' }, { en: 'Displacement', fr: 'Déplacement' }, { en: 'Difference', fr: 'Écart' }],
        rows: [
          [{ en: 'Measured in the test', fr: 'Mesuré pendant l’essai' }, { en: '0.228 mm', fr: '0,228 mm' }, '–'],
          [{ en: 'Supported on two bands', fr: 'Appui sur deux bandes' }, { en: '0.213 mm', fr: '0,213 mm' }, { en: '−6.5%', fr: '−6,5 %' }],
          [{ en: 'Supported on two edges, 1 mm mesh', fr: 'Appui sur deux arêtes, maillage de 1 mm' }, { en: '0.230 mm', fr: '0,230 mm' }, { en: '+1.0%', fr: '+1,0 %' }],
          [{ en: 'Same model, 0.5 mm mesh', fr: 'Même modèle, maillage de 0,5 mm' }, { en: '0.248 mm', fr: '0,248 mm' }, { en: '+8.8%', fr: '+8,8 %' }],
          [{ en: '<strong>Result I reported</strong>', fr: '<strong>Résultat retenu</strong>' }, { en: '<strong>0.230 to 0.248 mm</strong>', fr: '<strong>0,230 à 0,248 mm</strong>' }, { en: '<strong>+1.0 to +8.8%</strong>', fr: '<strong>+1,0 à +8,8 %</strong>' }],
        ] },
      { type: 'text', text: {
        en: 'One mesh landed within 1% of the test. A finer one did not, so I reported the range instead of the best number. Supports reduced to a line probably explain the gap.',
        fr: 'Un maillage tombait à 1 % de l’essai. Un maillage plus fin, non : j’ai donc donné l’intervalle plutôt que le meilleur chiffre. Des appuis réduits à une ligne expliquent probablement l’écart.',
      } },
      { type: 'heading', text: { en: 'What the model cannot say yet', fr: 'Ce que le modèle ne dit pas encore' } },
      { type: 'list', items: [
        { en: '<strong>The material.</strong> The printed resin’s data sheet gives a stiffness between 1,779 and 2,385 MPa. That spread weighs more than the gap between my model and the test.', fr: '<strong>Le matériau.</strong> La fiche technique de la résine imprimée donne une rigidité entre 1 779 et 2 385 MPa. Cette dispersion pèse plus que l’écart entre mon modèle et l’essai.' },
        { en: '<strong>The contact.</strong> I modeled the supports as fixed edges, not as real contact between two parts.', fr: '<strong>Le contact.</strong> J’ai modélisé les appuis par des arêtes fixes, et non par un vrai contact entre deux pièces.' },
        { en: '<strong>The number of tests.</strong> There was only one. It takes several to separate the scatter of the part from the error of the model.', fr: '<strong>Le nombre d’essais.</strong> Il n’y en a eu qu’un. Il en faut plusieurs pour séparer la dispersion de la pièce de l’erreur du modèle.' },
      ] },
      { type: 'heading', text: { en: 'The new implant', fr: 'Le nouvel implant' } },
      { type: 'text', text: {
        en: 'The design under study combines two kinds of fixation: a finned central peg set directly in the bone, and three smaller pegs held by cement.',
        fr: 'La conception à l’étude associe deux types de fixation : un plot central à ailettes placé directement dans l’os, et trois plots plus petits maintenus par du ciment.',
      } },
      { type: 'gallery', items: [
        { src: 'assets/img/projects/prosthesis-new-pegs.jpg', alt: { en: 'New implant seen from below, with a finned central peg and three cemented pegs', fr: 'Nouvel implant vu de dessous, avec un plot central à ailettes et trois plots cimentés' }, caption: { en: 'New implant from below: central peg in blue, cement in green', fr: 'Nouvel implant vu de dessous : plot central en bleu, ciment en vert' } },
        { src: 'assets/img/projects/prosthesis-new-section.jpg', alt: { en: 'Section of the new implant in the bone substitute', fr: 'Coupe du nouvel implant dans le substitut osseux' }, caption: { en: 'Section: the fins grip the bone substitute, in yellow', fr: 'Coupe : les ailettes s’ancrent dans le substitut osseux, en jaune' } },
      ] },
    ],
  },

  {
    id: 'wind-turbine-control',
    featured: true,
    drawing: 'turbine',
    title: { en: 'A small wind turbine that turns to face the wind', fr: 'Une petite éolienne qui s’oriente face au vent' },
    summary: {
      en: 'A working prototype whose nacelle follows the wind. I compared several control strategies on Arduino and brought a pointing error of up to 48° down to zero.',
      fr: 'Un prototype fonctionnel dont la nacelle suit le vent. J’ai comparé plusieurs corrections sur Arduino et ramené à zéro une erreur d’orientation qui atteignait 48°.',
    },
    role: { en: 'Individual project', fr: 'Projet individuel' },
    dates: { en: 'November 2024 to June 2025', fr: 'Novembre 2024 à juin 2025' },
    cover: { src: { en: 'assets/img/projects/turbine-wiring-en.png', fr: 'assets/img/projects/turbine-wiring-fr.png' }, fit: 'contain', background: '#f8f9fb', whole: true, alt: { en: 'Wiring diagram: Arduino board, breadboard, servomotor with potentiometer, external supply and wind vane', fr: 'Schéma de câblage : carte Arduino, plaque d’essai, servomoteur avec potentiomètre, alimentation externe et girouette' } },
    facts: [
      { label: { en: 'Context', fr: 'Contexte' }, value: { en: 'TIPE, the supervised research project of the French engineering entrance exams', fr: 'TIPE, projet de recherche encadré des concours' } },
      { label: { en: 'Tools', fr: 'Outils' }, value: { en: 'Arduino, servomotor, wind sensor', fr: 'Arduino, servomoteur, capteur de vent' } },
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'Completed', fr: 'Terminé' } },
    ],
    blocks: [
      { type: 'heading', text: { en: 'The problem', fr: 'Le problème' } },
      { type: 'text', text: {
        en: 'A turbine loses power when its rotor is not aligned with the wind. Correct too aggressively and the nacelle oscillates. Correct too gently and it lags behind. The question was how to balance stability, precision and speed on a small machine.',
        fr: 'Une éolienne perd de la puissance quand son rotor n’est pas aligné avec le vent. Une correction trop brusque fait osciller la nacelle, une correction trop douce la laisse en retard. La question était de trouver l’équilibre entre stabilité, précision et rapidité sur une petite machine.',
      } },
      { type: 'heading', text: { en: 'What I did', fr: 'Ce que j’ai fait' } },
      { type: 'list', items: [
        { en: 'Designed and built a working prototype.', fr: 'Conçu et construit un prototype fonctionnel.' },
        { en: 'Programmed the control of a servomotor in Arduino, using real-time data from a wind vane.', fr: 'Programmé sur Arduino l’asservissement d’un servomoteur, à partir des données d’une girouette en temps réel.' },
        { en: 'Smoothed and recalibrated the vane signal, then added a dead zone so that gusts no longer shake the nacelle.', fr: 'Lissé et recalibré le signal de la girouette, puis ajouté une zone morte pour que les rafales ne fassent plus osciller la nacelle.' },
        { en: 'Presented and defended the results before a jury during the national entrance exams.', fr: 'Présenté et défendu les résultats devant un jury lors des concours nationaux.' },
      ] },
      { type: 'heading', text: { en: 'From the wind to the motor', fr: 'Du vent au moteur' } },
      { type: 'text', text: {
        en: 'The wind vane changes its electrical resistance with its angle. The Arduino reads the resulting voltage as a number from 0 to 1,023 and matches it to an angle. The first readings were noisy and sometimes wrong, so I smoothed the voltage and calibrated the vane again on a sheet with angles drawn on it.',
        fr: 'La résistance électrique de la girouette change avec son angle. L’Arduino lit la tension obtenue comme un nombre de 0 à 1 023 et l’associe à un angle. Les premières mesures étaient bruitées, parfois fausses : j’ai lissé la tension et recalibré la girouette sur une feuille où les angles étaient tracés.',
      } },
      { type: 'video', narrow: true, src: 'assets/video/turbine.mp4', poster: 'assets/img/projects/turbine-poster.jpg', caption: { en: 'I turn the vane by hand and the servomotor follows (20 s, no sound). This is an informal demonstration, not a measurement. The background and the angle dial were redrawn with AI to make it easier to read. The hand, the vane and the servomotor come from the original footage.', fr: 'Je tourne la girouette à la main et le servomoteur la suit (20 s, sans son). C’est une démonstration informelle, pas une mesure. Le décor et le cadran des angles ont été refaits par IA pour la rendre plus lisible. La main, la girouette et le servomoteur viennent de la vidéo d’origine.' } },
      { type: 'heading', text: { en: 'What I measured', fr: 'Ce que j’ai mesuré' } },
      { type: 'table',
        head: [{ en: 'Control', fr: 'Correction' }, { en: 'Static error', fr: 'Erreur statique' }, { en: 'Response time (5%)', fr: 'Temps de réponse (5 %)' }, { en: 'Behavior', fr: 'Comportement' }],
        rows: [
          [{ en: 'None', fr: 'Aucune' }, { en: '14.4° to 48°', fr: '14,4° à 48°' }, { en: '1.7 s', fr: '1,7 s' }, { en: 'Oscillates at some angles', fr: 'Oscille à certains angles' }],
          [{ en: 'Proportional, Kp = 1.2', fr: 'Proportionnelle, Kp = 1,2' }, { en: '10° to 22°', fr: '10° à 22°' }, '–', { en: 'No oscillation', fr: 'Aucune oscillation' }],
          [{ en: 'Proportional, Kp = 1.8', fr: 'Proportionnelle, Kp = 1,8' }, { en: '10° to 26°', fr: '10° à 26°' }, '–', { en: 'Strong oscillation', fr: 'Fortes oscillations' }],
          ['PID', { en: 'Zero', fr: 'Nulle' }, { en: '23.7 s', fr: '23,7 s' }, { en: 'Stable, but very slow', fr: 'Stable, mais très lent' }],
          [{ en: '<strong>Step by step (chosen)</strong>', fr: '<strong>Pas à pas (retenue)</strong>' }, { en: '<strong>Zero</strong>', fr: '<strong>Nulle</strong>' }, '<strong>6 s</strong>', { en: 'Negligible oscillation', fr: 'Oscillations négligeables' }],
        ] },
      { type: 'text', text: {
        en: 'The textbook answer, a PID, removed the error but took almost 24 seconds. Moving in 1° steps gave the same precision about four times faster.',
        fr: 'La réponse classique, un PID, annulait l’erreur mais prenait presque 24 secondes. Avancer par pas de 1° a donné la même précision environ quatre fois plus vite.',
      } },
      { type: 'gallery', whole: true, legend: [
        { color: '#0a50e6', text: { en: 'Setpoint (wind vane)', fr: 'Consigne (girouette)' } },
        { color: '#f01010', text: { en: 'Response (servomotor)', fr: 'Réponse (servomoteur)' } },
      ], items: [
        { src: 'assets/img/projects/turbine-none.png', alt: { en: 'Two curves: the servomotor stays below the angle of the vane', fr: 'Deux courbes : le servomoteur reste sous l’angle de la girouette' }, caption: { en: 'No correction: the servomotor stops short of the target', fr: 'Sans correction : le servomoteur s’arrête avant la cible' } },
        { src: 'assets/img/projects/turbine-kp18.jpg', alt: { en: 'The servomotor swings back and forth before settling', fr: 'Le servomoteur oscille avant de se stabiliser' }, caption: { en: 'Proportional, Kp = 1.8: strong oscillation, and still an error', fr: 'Proportionnelle, Kp = 1,8 : fortes oscillations, et toujours une erreur' } },
        { src: 'assets/img/projects/turbine-pid.png', alt: { en: 'The servomotor climbs slowly toward the target', fr: 'Le servomoteur rejoint lentement la cible' }, caption: { en: 'PID: it gets there, slowly', fr: 'PID : il y arrive, lentement' } },
        { src: 'assets/img/projects/turbine-step.jpg', alt: { en: 'The servomotor follows each change of the vane in a straight ramp', fr: 'Le servomoteur suit chaque changement de la girouette en ligne droite' }, caption: { en: 'Step by step: on target for the first two positions, with a gap left on the last one', fr: 'Pas à pas : la cible est atteinte sur les deux premières positions, un écart reste sur la dernière' } },
      ] },
      { type: 'text', text: {
        en: 'Each graph shows the angle over time, as plotted by the Arduino.',
        fr: 'Chaque graphe montre l’angle au cours du temps, tracé par l’Arduino.',
      } },
      { type: 'heading', text: { en: 'Holding steady in gusts', fr: 'Tenir dans les rafales' } },
      { type: 'text', text: {
        en: 'I placed a fan in front of the vane to imitate gusts. The vane shook, and the servomotor shook with it. I added an 18° dead zone: smaller changes no longer move the target.',
        fr: 'J’ai placé un ventilateur devant la girouette pour imiter des rafales. La girouette tremblait, et le servomoteur avec elle. J’ai ajouté une zone morte de 18° : les variations plus petites ne déplacent plus la cible.',
      } },
      { type: 'gallery', whole: true, items: [
        { src: 'assets/img/projects/turbine-rig.jpg', alt: { en: 'The fan blowing on the wind vane, linked to the Arduino and the servomotor', fr: 'Le ventilateur soufflant sur la girouette, reliée à l’Arduino et au servomoteur' }, caption: { en: 'The gust test, with the fan on the left', fr: 'L’essai de rafales, avec le ventilateur à gauche' } },
        { src: 'assets/img/projects/turbine-deadzone.png', alt: { en: 'The vane oscillates while the target and the servomotor stay flat', fr: 'La girouette oscille tandis que la cible et le servomoteur restent stables' }, legend: [
          { color: '#3838e0', text: { en: 'Wind vane', fr: 'Girouette' } },
          { color: '#e03030', text: { en: 'Setpoint', fr: 'Consigne' } },
          { color: '#0b8a0b', text: { en: 'Response (servomotor)', fr: 'Réponse (servomoteur)' } },
        ], caption: { en: 'With the dead zone: the vane keeps moving, while the setpoint and the servomotor hold still', fr: 'Avec la zone morte : la girouette bouge toujours, la consigne et le servomoteur restent stables' } },
      ] },
    ],
  },

  {
    id: 'consulting-tools',
    drawing: 'documents',
    title: { en: 'AI and digital tools for a student consulting firm', fr: 'IA et outils numériques pour une junior de conseil' },
    summary: {
      en: 'One flawed contract can put a client project at risk. After reviewing more than 300 documents by hand, I started building tools that catch the errors first.',
      fr: 'Un seul contrat défaillant peut mettre une mission en danger. Après avoir relu plus de 300 documents à la main, j’ai commencé à construire des outils qui repèrent les erreurs en amont.',
    },
    role: { en: 'Head of Quality, Performance & Audit', fr: 'Responsable Qualité, Performance & Audit' },
    dates: { en: 'June 2026 to present', fr: 'Depuis juin 2026' },
    cover: { src: 'assets/img/projects/amje-cover.png', alt: { en: 'The document checking tool', fr: 'L’outil de vérification de documents' } },
    facts: [
      { label: { en: 'Context', fr: 'Contexte' }, value: { en: 'AMJE, student-run engineering consulting firm', fr: 'AMJE, junior de conseil en ingénierie' } },
      { label: { en: 'Status', fr: 'Statut' }, value: { en: 'Both AI tools in use, ERP continuously improved', fr: 'Les deux outils d’IA fonctionnent, l’ERP est en amélioration continue' } },
    ],
    blocks: [
      { type: 'stats', items: [
        { value: '300+', label: { en: 'documents reviewed', fr: 'documents relus' } },
        { value: '10', label: { en: 'client projects audited', fr: 'missions auditées' } },
        { value: '50', label: { en: 'business managers supported', fr: 'chargés d’affaires accompagnés' } },
      ] },
      { type: 'heading', text: { en: 'The tools', fr: 'Les outils' } },
      { type: 'list', items: [
        { en: '<strong>Document checker.</strong> An AI tool that detects errors and non-compliance in anonymized documents.', fr: '<strong>Vérificateur de documents.</strong> Un outil d’IA qui détecte erreurs et non-conformités dans des documents anonymisés.' },
        { en: '<strong>Slack assistant.</strong> A chatbot that helps members understand legal procedures.', fr: '<strong>Assistant Slack.</strong> Un chatbot qui aide les membres à comprendre les procédures juridiques.' },
        { en: '<strong>Internal ERP.</strong> I contribute to the management software the firm develops for itself and keeps improving.', fr: '<strong>ERP interne.</strong> Je contribue au logiciel de gestion que la structure développe pour elle-même et améliore en continu.' },
        { en: '<strong>Self-training material</strong> for its 50 business managers.', fr: '<strong>Supports d’auto-formation</strong> pour ses 50 chargés d’affaires.' },
      ] },
      { type: 'image', src: 'assets/img/projects/amje-tool.png', alt: { en: 'The document checker on an anonymized file', fr: 'Le vérificateur sur un fichier anonymisé' } },
      { type: 'heading', text: { en: 'What I learned', fr: 'Ce que j’ai appris' } },
      { type: 'text', text: {
        en: 'Look at the whole system before fixing one of its parts. Many errors come from how a document is prepared, well before anyone reviews it.',
        fr: 'Regarder l’ensemble du système avant d’en corriger une partie. Beaucoup d’erreurs viennent de la façon dont un document est préparé, bien avant sa relecture.',
      } },
    ],
  },

  /* ===================== AU-DELÀ DE L'INGÉNIERIE ===================== */
  {
    id: 'loreal-brandstorm',
    title: { en: 'L’Oréal Brandstorm 2026', fr: 'L’Oréal Brandstorm 2026' },
    summary: {
      en: 'Refillable jewelry that releases fragrance through small precision mechanisms, designed and pitched by a team of three.',
      fr: 'Des bijoux rechargeables qui diffusent un parfum grâce à de petits mécanismes de précision, conçus et présentés à trois.',
    },
    role: { en: 'Project Manager, team of 3', fr: 'Chef de projet, équipe de 3' },
    dates: { en: 'February to June 2026', fr: 'Février à juin 2026' },
    cover: { src: 'assets/img/projects/brandstorm-cover.jpg', alt: { en: 'The Brandstorm team', fr: 'L’équipe Brandstorm' } },
    facts: [{ label: { en: 'Context', fr: 'Contexte' }, value: { en: 'International innovation competition', fr: 'Concours international d’innovation' } }],
    blocks: [
      { type: 'heading', text: { en: 'The concept', fr: 'Le concept' } },
      { type: 'text', text: {
        en: 'Necklaces and brooches that diffuse fragrance as they are worn, with refillable scent capsules and sustainable materials. The wearer can change the scent instead of buying another bottle.',
        fr: 'Des colliers et des broches qui diffusent un parfum lorsqu’on les porte, avec des capsules rechargeables et des matériaux durables. On change de parfum sans racheter un flacon.',
      } },
      { type: 'heading', text: { en: 'A watch movement that releases perfume', fr: 'Un mouvement de montre qui diffuse un parfum' } },
      { type: 'text', text: {
        en: 'There is no battery and no electronics. You wind it with a crown, like a watch. A spring drives a train of gears, and an escapement keeps the speed constant. It turns a disc cut with spiral channels, above a felt pad soaked in perfume. The perfume rises through the channels and leaves by six openings on the side, in small puffs.',
        fr: 'Il n’y a ni pile ni électronique. On le remonte avec une couronne, comme une montre. Un ressort entraîne des engrenages, et un échappement garde la vitesse constante. L’ensemble fait tourner un disque creusé de canaux en spirale, au-dessus d’un feutre imbibé de parfum. Le parfum monte dans les canaux et sort par six ouvertures sur le côté, par petites bouffées.',
      } },
      { type: 'image', src: 'assets/img/projects/brandstorm-mechanism.jpg', alt: { en: '3D model of the complete mechanism', fr: 'Modèle 3D du mécanisme complet' }, caption: { en: 'The complete mechanism', fr: 'Le mécanisme complet' } },
      { type: 'image', narrow: true, src: 'assets/img/projects/brandstorm-crown.jpg', alt: { en: '3D model of a ring-shaped part with a notched edge', fr: 'Modèle 3D d’une pièce en anneau au bord cranté' }, caption: { en: '3D model of the winding crown', fr: 'Modèle 3D de la couronne de remontage' } },
      { type: 'list', items: [
        { en: 'At least six hours of diffusion each time it is wound.', fr: 'Au moins six heures de diffusion à chaque remontage.' },
        { en: 'A refill in under a minute, with no tools.', fr: 'Une recharge en moins d’une minute, sans outil.' },
        { en: 'No sound beyond 30 cm.', fr: 'Aucun bruit au-delà de 30 cm.' },
        { en: 'Parts in brass and stainless steel, which can be recycled.', fr: 'Des pièces en laiton et en acier inoxydable, recyclables.' },
      ] },
      { type: 'text', text: {
        en: 'These are design goals. We have a full 3D model, but no real object to measure them on. After the competition, the team kept working on the mechanism on its own until June 2026. Tuning the escapement would take a watchmaker.',
        fr: 'Ce sont des objectifs de conception. Nous avons un modèle 3D complet, mais pas d’objet réel pour les mesurer. Après le concours, l’équipe a poursuivi seule le travail sur le mécanisme jusqu’en juin 2026. Le réglage de l’échappement demanderait un horloger.',
      } },
      { type: 'heading', text: { en: 'What I did', fr: 'Ce que j’ai fait' } },
      { type: 'list', items: [
        { en: 'Conducted market research and an analysis of consumer habits.', fr: 'Mené une étude de marché et une analyse des habitudes de consommation.' },
        { en: 'Directed the design of the diffuser and its micro-mechanisms.', fr: 'Dirigé la conception du diffuseur et de ses micro-mécanismes.' },
        { en: 'Defended the wearer’s point of view: how visible the mechanism should be, how loud its ticking, how often to wind it.', fr: 'Défendu le point de vue de l’utilisateur : la visibilité du mécanisme, le bruit du tic-tac, la fréquence de remontage.' },
        { en: 'Pitched the product to a jury at Arts et Métiers.', fr: 'Présenté le produit devant un jury aux Arts et Métiers.' },
      ] },
      { type: 'heading', text: { en: 'Concept targets', fr: 'Objectifs du concept' } },
      { type: 'stats', items: [
        { value: '60 g', label: { en: 'weight', fr: 'poids' } },
        { value: { en: '€400 – 900', fr: '400 – 900 €' }, label: { en: 'target price, by finish and material', fr: 'prix visé, selon les finitions et les matériaux' } },
      ] },
      { type: 'image', src: 'assets/img/projects/brandstorm-product.jpg', alt: { en: 'The fragrance jewelry', fr: 'Le bijou parfumé' } },
    ],
  },

  {
    id: 'great-challenge',
    title: { en: 'Murals for a psychiatric care unit', fr: 'Des fresques pour une unité psychiatrique' },
    summary: {
      en: '130 students, 24 hours: our class painted the walls of a secure psychiatric unit in Châlons-en-Champagne to make it more welcoming for patients.',
      fr: '130 étudiants, 24 heures : notre promotion a peint les murs de l’UMD de Châlons-en-Champagne pour rendre le lieu plus accueillant pour les patients.',
    },
    role: { en: 'Volunteer', fr: 'Bénévole' },
    dates: { en: 'November 2025', fr: 'Novembre 2025' },
    cover: { src: 'assets/img/projects/murals-cover.jpg', alt: { en: 'The students after painting the murals', fr: 'Les étudiants après la réalisation des fresques' } },
    facts: [{ label: { en: 'Context', fr: 'Contexte' }, value: { en: 'The “Great Challenge”, Arts et Métiers class project', fr: 'Le « Grand Défi » de la promotion' } }],
    blocks: [
      { type: 'text', text: {
        en: 'Each year group takes on a “Great Challenge”. Ours was to spend 24 hours inside the unit, designing and painting murals. Feedback from patients was very positive, and local television covered the project.',
        fr: 'Chaque promotion relève un « Grand Défi ». Le nôtre : passer 24 heures dans l’unité pour concevoir et peindre des fresques. Les retours des patients ont été très positifs, et un reportage télévisé a couvert le projet.',
      } },
      { type: 'image', src: 'assets/img/projects/murals-1.jpg', alt: { en: 'One of the murals', fr: 'L’une des fresques' } },
    ],
  },

  {
    id: 'farm-italian-cuisine',
    title: { en: 'Farm & Italian Cuisine Association', fr: 'Association Ferme & Cuisine Italienne' },
    summary: {
      en: 'A five-person nonprofit that brings local produce to students, negotiates with farmers, and runs a pizza oven.',
      fr: 'Une association de cinq personnes qui apporte des produits locaux aux étudiants, négocie avec les agriculteurs et fait tourner un four à pizza.',
    },
    role: { en: 'Project Manager, team of 5', fr: 'Chef de projet, équipe de 5' },
    dates: { en: 'December 2025 to June 2027', fr: 'Décembre 2025 à juin 2027' },
    cover: { src: 'assets/img/projects/farm-cover.jpg', alt: { en: 'The association team', fr: 'L’équipe de l’association' } },
    facts: [],
    blocks: [
      { type: 'list', items: [
        { en: 'Organize events and the distribution of local produce to students.', fr: 'Organisation d’événements et distribution de produits locaux aux étudiants.' },
        { en: 'Negotiate directly with local farmers.', fr: 'Négociation directe avec les agriculteurs locaux.' },
        { en: 'Acquired new equipment, including the pizza oven, and cook for student events.', fr: 'Acquisition de nouveaux équipements, dont le four à pizza, et cuisine pour les événements étudiants.' },
      ] },
      { type: 'image', src: 'assets/img/projects/farm-oven.jpg', alt: { en: 'The team and the oven', fr: 'L’équipe et le four' } },
    ],
  },
];
