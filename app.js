const DOSSIERS = {
  'feed-etl': {
    id: 'DS-01',
    title: 'FEED Manager · Pipeline ETL Marketplaces',
    category: 'Data & Automatisation',
    period: '2022 – 2024',
    context: 'Entreprise · E-commerce',
    problem:
      'La consolidation hebdomadaire des performances reposait sur 160 fichiers CSV marketplaces aux schémas hétérogènes. Le traitement manuel mobilisait 3 jours complets par semaine et limitait le temps consacré à l’analyse commerciale.',
    decisions:
      'Conception d’un pipeline ETL en Python et Pandas : lecture normalisée des exports, nettoyage des colonnes, contrôle de cohérence et agrégation des indicateurs de performance autour des flux Lengow (Amazon, Cdiscount, Leroy Merlin, Google Shopping, Facebook).',
    outcome:
      'Temps de reporting réduit de 3 jours à 0,5 jour par semaine (+80 % de productivité mesurée), fiabilisation des tableaux de bord et réallocation du temps gagné vers l’optimisation des catalogues.',
    limits:
      'Outil dimensionné pour le volume de fichiers de l’équipe et les exports CSV existants ; aucune orchestration cloud distribuée n’était nécessaire.',
    stack: 'Python · Pandas · ETL · Lengow · CSV · Excel',
  },
  dealworking: {
    id: 'DS-02',
    title: 'Minuit Agency · Dealworking',
    category: 'Produit & AMOA',
    period: '2024 – 2025',
    context: 'Agence · Application Web B2B',
    problem:
      'Lancer une application web B2B avec un budget contraint et une échéance ferme d’un mois, tout en cadrant des attentes initiales incluant des fonctionnalités avancées d’IA.',
    decisions:
      'Arbitrage fonctionnel MoSCoW conduit avec le client et l’équipe technique (3 développeurs, 1 designer UX/UI). Refus assumé d’intégrer un module IA dès la V1 afin d’éviter un problème de démarrage à froid (cold start) et une dette technique incompatible avec la deadline.',
    outcome:
      'Périmètre MVP resserré et livré en 1 mois dans l’enveloppe budgétaire initiale, prêt à valider l’usage réel avant d’investir dans des briques plus complexes.',
    limits:
      'Les automatisations IA ont été volontairement placées en feuille de route V2, conditionnées à la collecte de données métier qualifiées.',
    stack: 'Cadrage MVP · MoSCoW · AMOA · Agile Kanban · minui.app',
  },
  musicland: {
    id: 'DS-03',
    title: 'Minuit Agency · Musicland',
    category: 'Produit & AMOA',
    period: '2024 – 2025',
    context: 'Agence · Application Mobile',
    problem:
      'Développement depuis zéro d’une application mobile sous React Native et Firebase face à des évolutions fréquentes de la vision client créant un fort risque de dérive de périmètre (scope creep).',
    decisions:
      'Instauration de points de recadrage structurés en posture AMOA, validation des maquettes Figma avec le designer UX/UI, rédaction de spécifications et de tickets de développement exploitables sous GitLab, suivi en flux Kanban et recette fonctionnelle QA/UAT.',
    outcome:
      'Alignement durable entre client, design et équipe technique au sein d’un portefeuille de 5 projets applicatifs web et mobile pilotés en parallèle.',
    limits:
      'Le rythme de changement client exigeait une réévaluation permanente des priorités face à la capacité de l’équipe (4 personnes).',
    stack: 'React Native · Firebase · Figma · GitLab · QA/UAT · Kanban',
  },
  'assistant-coach': {
    id: 'DS-04',
    title: 'Assistant Coach Volley',
    category: 'IA Locale & Vision',
    period: '2026',
    context: 'Produit IA souverain · Dépôt privé',
    problem:
      'Offrir aux clubs amateurs français des statistiques fiables et un match condensé à partir d’une seule caméra fixe, sans budget Hudl/Balltime et sans envoyer les vidéos des équipes sur des serveurs cloud.',
    decisions:
      'Architecture découpée entre moteur Python pur (engine/), API FastAPI + SQLite avec file de tâches GPU (backend/) et Studio React 19 / TypeScript (frontend/). Import direct de la feuille officielle FFVolley (sets 1 à 5), calibration terrain solvePnP avec suivi de caméra, découpe d’échanges combinant ballon, pose et sifflet STFT, lecture des numéros par RapidOCR filtrée par la feuille, revue clavier et exports HTML mobile, PDF, .dvw DataVolley et MP4 NVENC.',
    outcome:
      '167 / 167 points relus fidèlement sur un match test FFVolley ; suivi de caméra réduisant l’écart terrain de 25,6 px à 1,3 px ; match condensé de 112 points en 23,6 minutes ; suite de ~520 tests automatisés.',
    limits:
      'Sur caméra basse, la profondeur 3D et la détection de touches (attaques, contres) restent moins fiables que la feuille officielle. Le Studio sépare explicitement les chiffres sûrs (feuille) des estimations vidéo marquées « à vérifier ».',
    stack: 'Python · FastAPI · SQLite · OpenCV · PyTorch · RapidOCR · React 19 · TypeScript · NVENC',
  },
  lexlocal: {
    id: 'DS-05',
    title: 'LexLocal',
    category: 'IA Locale & Vision',
    period: '2026',
    context: 'Produit B2B souverain · On-premise',
    problem:
      'Permettre à des équipes soumises à une forte confidentialité d’analyser des contrats, liasses PDF scannées et comptes-rendus de rendez-vous sans transmettre aucun document client vers des API externes.',
    decisions:
      'Backend FastAPI exécuté en HTTPS local avec autorité de certification interne et deux surfaces : un complément natif Microsoft Word (Office.js distribué sur le réseau local) pour analyser et commenter au curseur, et un Cockpit navigateur plein écran pour l’ingestion batch. OCR automatique RapidOCR (ONNX), indexation SQLite FTS5 page par page garantissant des citations [Pièce n°X, p. Y] avec aperçu de la page source, et transcription audio locale faster-whisper large-v3.',
    outcome:
      'Chaîne fonctionnelle locale de bout en bout (Word, Cockpit, OCR, citations vérifiables et dictée hors-ligne) calibrée pour tourner sur GPU grand public (12 Go VRAM) ou station Apple Silicon à mémoire unifiée.',
    limits:
      'En mode complément Word LAN, la bibliothèque office.js est chargée par Microsoft Word depuis son CDN (sans transmission du contenu documentaire). Un fonctionnement strictement hors-réseau passe par le Cockpit navigateur local.',
    stack: 'Python · FastAPI · Office.js · Ollama · PyMuPDF · RapidOCR · SQLite FTS5 · faster-whisper',
  },
  clipfactory: {
    id: 'DS-06',
    title: 'ClipFactory Studio',
    category: 'Data & Automatisation',
    period: '2026',
    context: 'Outil local de production vidéo',
    problem:
      'Transformer rapidement des captures vidéo brutes en formats verticaux 9:16 prêts à publier (1080×1920, 60 fps) avec sous-titres synchronisés, voix-off et normalisation sonore, sans chaîne manuelle lourde.',
    decisions:
      'Pipeline Python pilotant FFmpeg NVENC en une seule passe GPU (BT.709, max 16 Mbps), transcription faster-whisper large-v3 sur CUDA, génération de sous-titres karaoké .ASS, sidechain ducking et normalisation EBU R128 (-14 LUFS, True Peak ≤ -1,5 dBFS). Interface Web locale FastAPI permettant l’édition des sous-titres en ~8 s sans relancer Whisper, la programmation multi-plateformes et le suivi des audiences.',
    outcome:
      'Production automatisée et reproductible de bout en bout depuis la vidéo source brute jusqu’au master exporté et planifié, avec 26 voix-off configurables en cadence et hauteur.',
    limits:
      'L’analyse créative multimodale peut faire appel à une API externe optionnelle via proxy vidéo 720p/24 fps ; le rendu GPU, la transcription et le mixage audio demeurent intégralement locaux.',
    stack: 'Python · FastAPI · FFmpeg NVENC · faster-whisper CUDA · ASS · EBU R128',
  },
};

function setupMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#mobile-nav');
  if (!toggle || !nav) return;

  const iconOpen = toggle.querySelector('.menu-icon-open');
  const iconClose = toggle.querySelector('.menu-icon-close');

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation');
    toggle.querySelector('.menu-toggle-label').textContent = open ? 'Fermer' : 'Menu';
    if (iconOpen) iconOpen.toggleAttribute('hidden', open);
    if (iconClose) iconClose.toggleAttribute('hidden', !open);
    nav.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !nav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function setupCategoryFilter() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.dossier-card'));
  const grid = document.querySelector('#dossier-grid');
  const countEl = document.querySelector('#dossier-count');
  if (!buttons.length || !cards.length) return;

  const applyFilter = (category) => {
    let visible = 0;
    cards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.hidden = !match;
      if (match) visible += 1;
    });

    if (grid) grid.dataset.visible = String(visible);

    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === category));
    });

    if (countEl) {
      const label = visible > 1 ? 'études affichées' : 'étude affichée';
      countEl.textContent = `${visible} ${label}`;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });
}

function setupDossierDialog() {
  const dialog = document.querySelector('#dossier-dialog');
  if (!dialog) return;

  const els = {
    id: dialog.querySelector('#dialog-id'),
    title: dialog.querySelector('#dialog-title'),
    meta: dialog.querySelector('#dialog-meta'),
    problem: dialog.querySelector('#dialog-problem'),
    decisions: dialog.querySelector('#dialog-decisions'),
    outcome: dialog.querySelector('#dialog-outcome'),
    limits: dialog.querySelector('#dialog-limits'),
    stack: dialog.querySelector('#dialog-stack'),
  };

  let lastTrigger = null;

  const openDossier = (key, trigger) => {
    const data = DOSSIERS[key];
    if (!data) return;

    lastTrigger = trigger;
    els.id.textContent = `${data.id} · ${data.category}`;
    els.title.textContent = data.title;
    els.meta.textContent = `${data.period} · ${data.context}`;
    els.problem.textContent = data.problem;
    els.decisions.textContent = data.decisions;
    els.outcome.textContent = data.outcome;
    els.limits.textContent = data.limits;
    els.stack.textContent = data.stack;

    dialog.showModal();
  };

  document.querySelectorAll('[data-dossier]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openDossier(trigger.dataset.dossier, trigger);
    });
  });

  dialog.querySelectorAll('[data-dialog-close]').forEach((btn) => {
    btn.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    if (lastTrigger) lastTrigger.focus();
  });
}

function setupCopyEmail() {
  const btn = document.querySelector('#copy-email-btn');
  const label = document.querySelector('#copy-email-label');
  const feedback = document.querySelector('#copy-feedback');
  if (!btn || !label || !feedback) return;

  const email = btn.dataset.email;
  let resetTimer = null;

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = 'Email copié';
      feedback.textContent = `Adresse copiée : ${email}`;
    } catch {
      feedback.textContent = `Copie indisponible. Adresse : ${email}`;
    }

    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      label.textContent = 'Copier l’email';
      feedback.textContent = '';
    }, 3500);
  });
}

setupMobileMenu();
setupCategoryFilter();
setupDossierDialog();
setupCopyEmail();
