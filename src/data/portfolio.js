// ---------------------------------------------------------------------------
// Contenu du portfolio — SOURCE : CV (cv2 (10).pdf)
// Modifiez ce fichier pour mettre à jour le site, sans toucher aux composants.
// Les chemins d'images sont relatifs au dossier public/ (ex. "images/x.webp").
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Yassine Belabed',
  title: 'Étudiant en Génie Logiciel · Recherche stage PFE 2027',
  location: 'Mahdia, Tunisie',
  photo: 'images/yassine-belabed.webp',
  photoAlt: 'Portrait de Yassine Belabed, en costume gris, chemise blanche et cravate noire',
  // Phrase d'accroche tirée du profil du CV
  tagline:
    'Expérience en environnement industriel avec Microsoft Power Platform et réalisation de projets en développement Full-Stack et Blockchain.',
  cv: 'CV_Yassine_Belabed.pdf',
};

export const links = {
  email: 'belabedyassine6@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yassine-belabed-6353b3364/',
  github: 'https://github.com/yassine-belabed-eng',
  whatsapp: '+216 55 216 310',
  whatsappUrl: 'https://wa.me/21655216310',
};

export const navItems = [
  { id: 'a-propos', label: 'À propos' },
  { id: 'experience', label: 'Expérience' },
  { id: 'projets', label: 'Projets' },
  { id: 'activites', label: 'Activités' },
  { id: 'competences', label: 'Compétences' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  paragraphs: [
    "Étudiant en 3ème année de Licence en Informatique, spécialité Génie Logiciel et Systèmes d'Information à l'ESSTHS, à la recherche d'un stage PFE en développement logiciel.",
    'Expérience en environnement industriel avec Microsoft Power Platform et réalisation de projets en développement Full-Stack et Blockchain. Maîtrise des technologies JavaScript, React.js, Node.js et des API REST.',
  ],
  education: [
    {
      degree: "Licence en Informatique – Génie Logiciel et Systèmes d'Information",
      school: 'ESSTHS – Université de Sousse, Tunisie',
      period: '2024 – 2027 (prévue)',
    },
  ],
  languages: [
    { name: 'Arabe', level: 'langue maternelle' },
    { name: 'Français', level: 'courant' },
    { name: 'Anglais', level: 'courant' },
  ],
};

export const experiences = [
  {
    role: "Stagiaire en développement d'applications",
    company: 'DRÄXLMAIER',
    location: 'El Jem, Tunisie',
    period: 'juin 2026 – août 2026',
    points: [
      "Développement d'une application de suivi de production (Shop Floor Dashboard) sous Power Apps et SharePoint / Dataverse, remplaçant les relevés papier des lignes d'assemblage.",
      "Mise en place de flux Power Automate pour alerter les superviseurs en temps réel en cas d'arrêt de ligne, offrant une visibilité instantanée sur les KPI / OEE.",
    ],
  },
];

// Fabrique la liste d'images d'un projet : images/<slug>/<slug>-1.webp … -n.webp
const gallery = (slug, alts) =>
  alts.map((alt, i) => ({ src: `images/${slug}/${slug}-${i + 1}.webp`, alt }));

export const projects = [
  {
    slug: 'agripilot',
    title: 'AgriPilot',
    subtitle: 'Plateforme Web de Gestion Agricole',
    // TODO: date / période de réalisation du projet (absente du CV)
    // TODO: lien de démo en ligne, s'il existe (absent du CV)
    github: 'https://github.com/yassine-belabed-eng/AgriPilot',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'JWT', 'REST API', 'Git'],
    points: [
      'Application web MERN et API REST de gestion des exploitations, parcelles, cultures et tâches agricoles.',
      'Mise en place d’une authentification sécurisée par JWT avec gestion des rôles (Administrateur / Agriculteur).',
      'Tableau de bord statistique interactif et interface d’administration des utilisateurs.',
    ],
    images: gallery('agripilot', [
      'AgriPilot : écran de connexion à l’exploitation (e-mail et mot de passe)',
      'AgriPilot : formulaire de création de compte',
      'AgriPilot : écran de connexion réservé aux administrateurs',
      'AgriPilot : dashboard administrateur avec compteurs d’agriculteurs, exploitations, parcelles, cultures et tâches',
      'AgriPilot : statistiques des tâches et cultures par statut, inscriptions par mois et meilleurs agriculteurs',
      'AgriPilot : gestion des exploitations, formulaire d’ajout et liste',
      'AgriPilot : gestion des parcelles, formulaire d’ajout, filtres et liste',
      'AgriPilot : gestion des cultures avec dates de plantation et de récolte',
      'AgriPilot : gestion des tâches agricoles par culture, priorité et statut',
      'AgriPilot : interface d’administration des utilisateurs',
      'AgriPilot : page de profil et changement de mot de passe',
      'AgriPilot : dashboard administrateur en mode sombre',
    ]),
  },
  {
    slug: 'saffraflix',
    title: 'SaffraFlix',
    subtitle: 'Plateforme de recommandation de films et séries',
    badge: 'Projet individuel',
    // TODO: date / période de réalisation du projet (absente du CV)
    // TODO: lien de démo en ligne, s'il existe (absent du CV)
    github: 'https://github.com/yassine-belabed-eng/SaffraFlix_Plateforme-de-recommandation-de-films-et-s-ries',
    tech: ['PHP', 'MySQL', 'Composer', 'PHPUnit', 'HTML', 'CSS', 'JavaScript'],
    points: [
      'Application web en PHP natif basée sur une architecture modulaire Page Controller.',
      'Génération de recommandations par parcours en largeur (BFS) du graphe des relations entre les œuvres.',
      'Conception d’une base de données relationnelle MySQL avec authentification, watchlists et tests unitaires PHPUnit.',
    ],
    images: gallery('saffraflix', [
      'SaffraFlix : page de connexion',
      'SaffraFlix : page d’accueil avec film mis en avant et liste personnelle',
      'SaffraFlix : section des tendances du moment',
      'SaffraFlix : fiche détaillée d’une série avec note, année, réalisateur et acteurs',
      'SaffraFlix : suggestions « Vous aimerez aussi » et commentaires sous une fiche',
      'SaffraFlix : lecteur vidéo d’une œuvre',
      'SaffraFlix : panel admin listant films et séries avec filtres et actions',
      'SaffraFlix : formulaire d’édition d’une œuvre et sélection des genres',
      'SaffraFlix : suite du formulaire d’édition, informations et fichier vidéo',
      'SaffraFlix : tableau de bord Analytics avec indicateurs et engagement sur 14 jours',
      'SaffraFlix : graphiques Analytics, top 10 des œuvres et répartition par genre',
      'SaffraFlix : graphiques Analytics, likes, films vs séries et classement des utilisateurs',
      'SaffraFlix : page de gestion des utilisateurs',
      'SaffraFlix : panneau « Mon activité » de l’utilisateur',
      'SaffraFlix : classement et sélection de l’humeur pour les recommandations',
      'SaffraFlix : menu du compte utilisateur',
    ]),
  },
  {
    slug: 'certifchain',
    title: 'CertifChain',
    subtitle: 'Certification et vérification de diplômes sur blockchain',
    // TODO: date / période de réalisation du projet (absente du CV)
    // TODO: lien de démo en ligne, s'il existe (absent du CV)
    github: 'https://github.com/yassine-belabed-eng/blockchain-diploma-verification-platform',
    tech: ['Solidity', 'Ethereum (Sepolia)', 'ethers.js', 'IPFS (Pinata)', 'MetaMask', 'JavaScript', 'Tailwind CSS', 'Remix IDE'],
    points: [
      'Développement d’une dApp permettant à une université d’émettre, de vérifier et de révoquer des diplômes, avec smart contract déployé sur le testnet Sepolia.',
      'Enregistrement on-chain de l’empreinte SHA-256 du PDF et de son CID IPFS ; émission et révocation réservées à l’administrateur, vérification publique sans frais de gaz par recalcul du hash dans le navigateur.',
      'Tests unitaires du smart contract sous Remix : diplôme falsifié, doublons, révocation.',
    ],
    images: gallery('certifchain', [
      'CertifChain : onglet de vérification d’un diplôme par dépôt du PDF',
      'CertifChain : onglet d’émission d’un diplôme vers la blockchain',
      'CertifChain : onglet de révocation d’un diplôme',
    ]),
  },
];

export const activities = [
  {
    role: 'Team Leader – Nuit de l’Info 2026',
    team: 'Équipe Last_Bullet_ESSTHS',
    period: 'Décembre 2026',
    points: [
      'Direction de l’équipe sur le sujet national : SurfClean Tunisia, application web bilingue (français / arabe RTL) de recensement des pollutions côtières, avec statistiques et export CSV.',
      'Réalisation de 5 défis proposés par des entreprises partenaires.',
    ],
  },
];

export const skills = [
  { category: 'Langages', items: ['JavaScript', 'PHP', 'Python', 'Java', 'C++', 'C#', 'Dart', 'SQL', 'Solidity'] },
  { category: 'Web et mobile', items: ['React.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Tailwind CSS', 'Flutter'] },
  { category: 'Bases de données', items: ['MongoDB', 'MySQL', 'SQL Server'] },
  { category: 'Services Web', items: ['REST API', 'SOAP', 'JAX-WS'] },
  { category: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Git', 'GitHub'] },
  { category: 'Blockchain', items: ['Ethereum', 'ethers.js', 'IPFS', 'MetaMask'] },
  { category: 'Microsoft Power Platform', items: ['Power Apps', 'Power Automate', 'SharePoint', 'Dataverse'] },
];

export const certifications = [
  {
    name: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services',
    year: '2026',
    url: 'https://www.credly.com/go/3FMN3UHG',
  },
  {
    name: '1 Million Prompts',
    issuer: 'Dubai Centre for Artificial Intelligence',
    year: '2026',
    url: 'https://omp.dub.ai/certificate/X3MOd4XlgsY',
  },
  {
    name: 'Claude Code',
    issuer: 'DataCamp',
    year: '2026',
    url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/759de6cfd2986a6a9434589892a74eb13d1961da',
  },
];
