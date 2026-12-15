// Données 100 % fictives. Les vidéos sont des extraits libres (Blender Foundation
// CC BY, MDN CC0, test-videos.co.uk), crédités à leurs auteurs.
import { DEMO_USER_ID } from './config';

export type Row = Record<string, any>;
export type Db = Record<string, Row[]>;

const SINTEL      = 'https://media.w3.org/2010/05/sintel/trailer.mp4';
const BUNNY       = 'https://media.w3.org/2010/05/bunny/trailer.mp4';
const FLOWER      = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const JELLYFISH   = 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/360/Jellyfish_360_10s_1MB.mp4';
const SINTEL_HD   = 'https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4';
const SINTEL_POSTER = 'https://media.w3.org/2010/05/sintel/poster.png';
const BUNNY_POSTER  = 'https://media.w3.org/2010/05/bunny/poster.png';

const HOUR = 3_600_000;
const ago = (hours: number) => new Date(Date.now() - hours * HOUR).toISOString();
const poster = (seed: string, w = 600, h = 900) => `https://picsum.photos/seed/universe-${seed}/${w}/${h}`;
const face = (n: number) => `https://i.pravatar.cc/300?img=${n}`;
const uid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;

const CAMILLE = uid(2), INES = uid(3), YANIS = uid(4), MARGAUX = uid(5), THEO = uid(6);

function profile(id: string, username: string, name: string, avatar: number, extra: Row = {}): Row {
  return {
    id, username, display_name: name, avatar_url: face(avatar), bio: '', role: 'creator',
    location: '', website: '', is_verified: false, is_pro: false, is_industry_contact: false,
    followers_count: 0, following_count: 0, films_seen_count: 0, reviews_count: 0,
    specialties: [], festivals: [], open_to: [], notable_works: [], equipment: '',
    social_instagram: '', social_vimeo: '', social_youtube: '', social_imdb: '', contact_email: '',
    ...extra,
  };
}

function work(
  id: number, title: string, category: string, genre: string, year: number,
  duration: number, likes: number, director: string, adjective: string, description: string,
): Row {
  return {
    id, title, category, genre, year, duration, likes, director, adjective, description,
    comments: Math.round(likes / 14), image: poster(`work-${id}`),
    is_original: category === 'ORIGINAL', cast_list: ['Lina Caradec', 'Malo Prigent', 'Awa Diallo'],
    created_at: ago(id * 30),
  };
}

function reel(
  id: number, user_id: string, video_url: string, title: string, genre: string,
  director: string, year: string, synopsis: string, likes: number, views: number,
  status = 'approved', thumb?: string,
): Row {
  return {
    id: uid(100 + id), user_id, video_url, thumbnail_url: thumb ?? poster(`reel-${id}`, 720, 1280),
    title, genre, director, year, synopsis, duration: 52, likes_count: likes,
    views_count: views, status, created_at: ago(id * 7),
    rejection_category: null, rejection_reason: null, moderated_at: null, moderated_by: null,
  };
}

// File de modération du back-office : mêmes colonnes que la table `reels`.
// Chaque vidéo est associée à sa propre affiche (jamais une image au hasard).
const THUMB_OF: Record<string, string> = {
  [SINTEL]: SINTEL_POSTER, [SINTEL_HD]: SINTEL_POSTER, [BUNNY]: BUNNY_POSTER,
  [FLOWER]: poster('reel-3', 720, 1280), [JELLYFISH]: poster('reel-4', 720, 1280),
};

type Moderation = { status: 'pending' | 'approved' | 'rejected'; category?: string; reason?: string; hoursAgo?: number };

function queued(
  id: number, user_id: string, video_url: string, title: string | null, genre: string | null,
  director: string | null, year: string | null, synopsis: string | null, duration: number,
  hours: number, moderation: Moderation, likes = 0, views = 0,
): Row {
  const decided = moderation.status !== 'pending';
  return {
    id: uid(100 + id), user_id, video_url, thumbnail_url: THUMB_OF[video_url],
    title, genre, director, year, synopsis, duration, likes_count: likes, views_count: views,
    status: moderation.status, created_at: ago(hours),
    rejection_category: moderation.category ?? null, rejection_reason: moderation.reason ?? null,
    moderated_at: decided ? ago(moderation.hoursAgo ?? Math.max(1, hours - 4)) : null,
    moderated_by: null,
  };
}

function moderationQueue(): Row[] {
  const wait: Moderation = { status: 'pending' };
  const ok = (hoursAgo?: number): Moderation => ({ status: 'approved', hoursAgo });
  const no = (category: string, reason: string, hoursAgo: number): Moderation =>
    ({ status: 'rejected', category, reason, hoursAgo });
  return [
    // En attente
    queued(7,  INES,    FLOWER,    'Les Mains du port',        'Documentaire',  'Inès Tanguy',   '2025', 'Portrait de dockers brestois à l’aube, trois semaines de tournage.', 94,  3,  wait),
    queued(8,  CAMILLE, SINTEL,    'Nuit blanche à Quimper',   'Drame',         'Camille Morel', '2025', 'Une nuit, deux sœurs et un appel qui n’arrive pas.', 128, 5,  wait),
    queued(9,  YANIS,   JELLYFISH, 'Marée basse',              'Expérimental',  'Yanis Le Goff', '2024', 'Étude en bleu sur le retrait de la mer, sans dialogue.', 61, 9,  wait),
    queued(10, THEO,    BUNNY,     'Le Dernier Café',          'Comédie',       'Théo Kerbrat',  '2025', 'Dernier jour d’un bistrot de quartier : le patron refuse de baisser le rideau.', 143, 14, wait),
    queued(11, MARGAUX, SINTEL_HD, 'Poussière blanche',        'Thriller',      'Margaux Riou',  '2024', 'Un convoyeur transporte de la drogue sans le savoir ; une arme à feu change la donne.', 117, 20, wait),
    queued(12, YANIS,   FLOWER,    'test',                     null,            null,            null,   null, 12, 26, wait),
    queued(13, YANIS,   BUNNY,     'Promo vidéo',              'Autre',         null,            null,   'Cliquez ici ! Abonnez-vous, lien en bio, argent facile, gain rapide, buy now.', 31, 31, wait),
    queued(14, CAMILLE, FLOWER,    'Sans titre',               'Expérimental',  'Camille Morel', '2025', 'Essai de lumière sur un pré.', 48, 48, wait),
    queued(15, INES,    SINTEL,    'Échos de Sillon',          'Musical',       'Inès Tanguy',   '2025', 'Une compositrice enregistre les bruits d’un chantier naval.', 77, 52, wait),
    queued(16, THEO,    JELLYFISH, 'La Fabrique de nuages',    'Animation',     'Théo Kerbrat',  '2025', 'Un enfant fabrique des nuages dans l’atelier de son grand-père.', 88, 70, wait),
    // Validés
    queued(17, CAMILLE, SINTEL,    'Les Marées hautes (extrait)',        'Drame',           'Camille Morel', '2024', 'L’attente d’un pêcheur sur la jetée, dernier plan du film.', 112, 96,  ok(90),  318, 4100),
    queued(18, MARGAUX, BUNNY,     'Signal faible (teaser)',             'Science-Fiction', 'Margaux Riou',  '2024', 'Un technicien radio capte une voix que personne ne reconnaît.', 74, 120, ok(112), 204, 2700),
    queued(19, THEO,    FLOWER,    'Papier carbone (bande-annonce)',     'Thriller',        'Théo Kerbrat',  '2023', 'Un courrier, deux versions, une seule vérité.', 90, 150, ok(140), 176, 2300),
    queued(20, YANIS,   JELLYFISH, 'Encre et vapeur (extrait)',          'Animation',       'Yanis Le Goff', '2024', 'Une ville dessinée à l’encre, effacée par la pluie.', 58, 190, ok(180), 133, 1800),
    queued(21, INES,    SINTEL_HD, 'La Dernière Séance (ouverture)',     'Comédie',         'Inès Tanguy',   '2023', 'La cabine de projection d’un cinéma de quartier, la veille de sa fermeture.', 83, 240, ok(230), 97, 1200),
    queued(22, CAMILLE, BUNNY,     'Lanterne',                           'Documentaire',    'Camille Morel', '2025', 'Un phare, son gardien, une dernière saison.', 66, 300, ok(290), 61, 900),
    queued(23, MARGAUX, SINTEL,    'Treize minutes',                     'Drame',           'Margaux Riou',  '2022', 'Treize minutes pour décider de partir ou de rester.', 105, 360, ok(350), 45, 640),
    // Rejetés
    queued(24, YANIS,   FLOWER,    'video_12',               null,           null,           null,   null, 19, 80,
      no('quality', 'Titre et synopsis insuffisants : renseignez les métadonnées avant de republier.', 30)),
    queued(25, THEO,    BUNNY,     'Gagnez de l’argent',     'Autre',        null,           null,   'Cliquez ici, abonnez-vous et lien en bio pour un gain rapide.', 27, 100,
      no('spam', 'Contenu promotionnel sans rapport avec le cinéma.', 60)),
    queued(26, MARGAUX, SINTEL_HD, 'Extrait de film',        'Action',       null,           null,   'Séquence tirée d’un long métrage commercial.', 45, 130,
      no('copyright', 'Extrait d’une œuvre protégée : l’autorisation de l’ayant droit est requise.', 100)),
    queued(27, INES,    JELLYFISH, 'Plan-séquence 4K',       'Expérimental', 'Inès Tanguy',  '2025', 'Plan-séquence de douze minutes.', 40, 170,
      no('format', 'Fichier illisible : codec non pris en charge (H.265 10 bits). Exportez en H.264.', 150)),
    queued(28, CAMILLE, SINTEL,    'Scène de rue',           'Documentaire', 'Camille Morel','2025', 'Captation spontanée dans un marché.', 52, 210,
      no('privacy', 'Visages identifiables sans autorisation : floutez-les ou obtenez l’accord des personnes filmées.', 200)),
    queued(29, DEMO_USER_ID, FLOWER, 'Brouillon de montage', 'Expérimental', 'Visiteur démo', '2025', 'Premier jet, son non mixé.', 36, 60,
      no('quality', 'Son non mixé : republiez une version finale.', 40)),
  ];
}

function critique(
  id: number, user_id: string, work_id: number, film_title: string, title: string,
  content: string, rating: number, likes: number, hours: number, author: string,
): Row {
  return {
    id: uid(200 + id), user_id, work_id, reel_id: null, film_title, title, content, rating,
    tags: ['Indépendant'], likes_count: likes, author, created_at: ago(hours), updated_at: ago(hours),
  };
}

function pro(
  n: number, name: string, role: string, location: string, films: string[],
  bio: string, verified: boolean, avatar: number,
): Row {
  return {
    id: uid(300 + n), user_id: uid(400 + n), name, role, location, films, bio, long_bio: bio,
    verified, avatar: face(avatar), avatar_url: face(avatar),
    contact_email: `contact${n}@example.com`, website: 'https://example.com',
    open_to: ['Co-production', 'Mentorat'], specialties: ['Court-métrage', 'Festival'],
    years_experience: 4 + n, is_active: true, created_at: ago(n * 100),
  };
}

export function createSeed(): Db {
  return {
    profiles: [
      profile(DEMO_USER_ID, 'demo', 'Visiteur démo', 5, {
        role: 'admin',
        bio: 'Compte de démonstration Universe. Toutes les données sont fictives.',
        location: 'Rennes', is_pro: true, followers_count: 128, following_count: 74, films_seen_count: 9,
        specialties: ['Montage', 'Réalisation'], festivals: ['Clermont-Ferrand', 'Annecy'],
        open_to: ['Co-réalisation', 'Montage'],
      }),
      profile(CAMILLE, 'camille.m', 'Camille Morel', 9,  { role: 'director', location: 'Nantes' }),
      profile(INES,    'ines.t',    'Inès Tanguy',   22, { role: 'critic',   location: 'Brest' }),
      profile(YANIS,   'yanis.lg',  'Yanis Le Goff', 12, { role: 'producer', location: 'Lorient' }),
      profile(MARGAUX, 'margaux.r', 'Margaux Riou',  47, { role: 'writer',   location: 'Paris' }),
      profile(THEO,    'theo.k',    'Théo Kerbrat',  33, { role: 'editor',   location: 'Quimper' }),
    ],

    works: [
      work(1,  'Les Marées hautes',   'ORIGINAL',   'Drame',           2025, 94,  2840, 'Camille Morel',  'Contemplatif', 'Sur une île du Finistère, une gardienne de phare attend une relève qui ne vient pas.'),
      work(2,  'Signal faible',       'ORIGINAL',   'Science-Fiction', 2025, 88,  2310, 'Yanis Le Goff',  'Hypnotique',   'Un radioamateur capte chaque nuit une émission datée de la semaine suivante.'),
      work(3,  'Papier carbone',      'Film',       'Thriller',        2024, 107, 1980, 'Margaux Riou',   'Tendu',        'Une copiste découvre que ses transcriptions précèdent les faits qu’elles décrivent.'),
      work(4,  'La Dernière Séance',  'Film',       'Comédie',         2023, 82,  1650, 'Théo Kerbrat',   'Solaire',      'Trois amis squattent un cinéma de quartier promis à la démolition.'),
      work(5,  'Terres de sel',       'Film',       'Documentaire',    2024, 56,  1420, 'Inès Tanguy',    'Sensible',     'Un an auprès des paludiers d’un marais menacé par la montée des eaux.'),
      work(6,  'Cartographie intime', 'Mini-série', 'Romance',         2025, 42,  1310, 'Camille Morel',  'Délicat',      'Deux cartographes se retrouvent pour dessiner la ville qu’ils ont quittée.'),
      work(7,  'Vertige lent',        'Interdit',   'Horreur',         2022, 91,  1190, 'Margaux Riou',   'Oppressant',   'Dans un immeuble vide, les étages ne se suivent plus dans l’ordre.'),
      work(8,  'Encre et vapeur',     'ORIGINAL',   'Animation',       2025, 48,  2075, 'Lou Guivarch',   'Onirique',     'Une ville portuaire dessinée à l’encre s’efface quand il pleut.'),
      work(9,  'Le Septième Quai',    'Film',       'Policier',        2023, 112, 960,  'Yanis Le Goff',  'Nocturne',     'Un docker disparu laisse derrière lui sept billets pour le même départ.'),
      work(10, 'Grain de voix',       'Film',       'Biopic',          2021, 99,  870,  'Inès Tanguy',    'Vibrant',      'Portrait libre d’une chanteuse de cabaret oubliée.'),
      work(11, 'Orbite basse',        'Mini-série', 'Science-Fiction', 2024, 58,  1540, 'Théo Kerbrat',   'Vertigineux',  'Six épisodes à bord d’une station dont l’équipage a cessé de compter les jours.'),
      work(12, 'Bruit blanc',         'Film',       'Expérimental',    2022, 63,  540,  'Lou Guivarch',   'Radical',      'Un film sans dialogue monté à partir de fréquences radio.'),
      work(13, 'Les Heures claires',  'Film',       'Drame',           2020, 103, 1120, 'Camille Morel',  'Lumineux',     'Le dernier été d’une famille dans la maison qu’elle doit vendre.'),
      work(14, 'Chasse aux ombres',   'Film',       'Action',          2024, 96,  780,  'Yanis Le Goff',  'Nerveux',      'Une coursière traverse la ville pendant une panne générale.'),
      work(15, 'La Forêt d’à côté',   'Film',       'Fantastique',     2023, 87,  1390, 'Margaux Riou',   'Envoûtant',    'Des enfants découvrent un bois qui n’apparaît sur aucune carte.'),
      work(16, 'Sintel',              'Film',       'Animation',       2010, 15,  3120, 'Colin Levy',     'Épique',       'Court-métrage libre de la Blender Foundation (CC BY 3.0).'),
      work(17, 'Big Buck Bunny',      'Film',       'Animation',       2008, 10,  2980, 'Sacha Goedegebure', 'Malicieux', 'Court-métrage libre de la Blender Foundation (CC BY 3.0).'),
    ],

    reels: [
      reel(1, CAMILLE, SINTEL,    'Sintel (bande-annonce)',         'Animation',    'Colin Levy',        '2010', 'Blender Foundation, CC BY 3.0.',            842, 12400, 'approved', SINTEL_POSTER),
      reel(2, THEO,    BUNNY,     'Big Buck Bunny (bande-annonce)', 'Animation',    'Sacha Goedegebure', '2008', 'Blender Foundation, CC BY 3.0.',            611, 9800, 'approved', BUNNY_POSTER),
      reel(3, INES,    FLOWER,    'Éclosion',                       'Documentaire', 'MDN (CC0)',         '2018', 'Extrait libre utilisé à des fins de démonstration.', 274, 3100),
      reel(4, YANIS,   JELLYFISH, 'Dérive',                         'Expérimental', 'test-videos.co.uk', '2016', 'Extrait de test utilisé à des fins de démonstration.', 198, 2250),
      reel(5, DEMO_USER_ID, SINTEL_HD, 'Sintel, seconde lecture',   'Fantastique',  'Colin Levy',        '2010', 'Exemple de vidéo publiée par le compte démo (Blender Foundation, CC BY 3.0).', 87, 640, 'approved', SINTEL_POSTER),
      reel(6, DEMO_USER_ID, BUNNY,     'Projet en cours de modération', 'Animation', 'Sacha Goedegebure', '2008', 'Exemple de statut « en attente ».', 0, 3, 'pending', BUNNY_POSTER),
      ...moderationQueue(),
    ],

    critiques: [
      critique(1, INES,         1,  'Les Marées hautes', 'La patience comme mise en scène', 'Camille Morel filme l’attente sans jamais l’ennui. Le plan final sur la lanterne éteinte reste longtemps en tête.', 5, 64, 3,   'Inès Tanguy'),
      critique(2, MARGAUX,      2,  'Signal faible',     'Un récit qui écoute',             'Le son porte tout le film : chaque grésillement devient un indice. La dernière demi-heure s’essouffle un peu.', 4, 41, 20,  'Margaux Riou'),
      critique(3, THEO,         3,  'Papier carbone',    'Mécanique implacable',            'Un thriller sec, monté au cordeau. On aurait aimé un personnage secondaire moins fonctionnel.', 4, 29, 46,  'Théo Kerbrat'),
      critique(4, DEMO_USER_ID, 8,  'Encre et vapeur',   'La pluie comme gomme',            'Une idée visuelle simple, tenue jusqu’au bout avec une vraie tendresse pour la ville.', 5, 18, 70,  'Visiteur démo'),
      critique(5, DEMO_USER_ID, 4,  'La Dernière Séance', 'Comédie de fin de bobine',       'Drôle et un peu mélancolique, surtout dans la cabine de projection.', 3, 7,  200, 'Visiteur démo'),
      critique(6, CAMILLE,      16, 'Sintel',            'Quinze minutes, une saga',        'La preuve qu’un court libre peut avoir l’ampleur d’un long.', 5, 88, 30,  'Camille Morel'),
    ],
    critique_likes: [{ id: uid(250), user_id: DEMO_USER_ID, critique_id: uid(201) }],
    critique_comments: [
      { id: uid(260), critique_id: uid(201), user_id: THEO,    content: 'Le plan du phare m’a eu aussi.', created_at: ago(2) },
      { id: uid(261), critique_id: uid(201), user_id: CAMILLE, content: 'Merci, il a fallu onze prises.', created_at: ago(1) },
    ],
    critique_shares: [],

    professionals: [
      pro(1, 'Maëlle Coatanéa', 'Producteur·ice',   'Rennes',  ['Les Marées hautes', 'Sintel'],   'Productrice de courts et premiers longs en Bretagne.', true,  25),
      pro(2, 'Gaël Prigent',    'Réalisateur·ice',  'Brest',   ['Terres de sel'],                 'Documentariste, attaché aux récits du littoral.',      true,  15),
      pro(3, 'Awa Diallo',      'Scénariste',       'Paris',   ['Papier carbone'],                'Scénariste de thrillers à budget contenu.',            false, 44),
      pro(4, 'Nils Aubry',      'Compositeur·ice',  'Lyon',    ['Signal faible', 'Orbite basse'], 'Compose des musiques électroacoustiques pour l’image.', true, 52),
      pro(5, 'Sofia Marchetti', 'Monteur·euse',     'Nantes',  ['Encre et vapeur'],               'Monteuse, animation et fiction.',                      false, 32),
      pro(6, 'Hervé Le Bras',   'Dir. photo',       'Vannes',  ['Le Septième Quai'],              'Chef opérateur, lumière naturelle et nuits urbaines.', false, 60),
    ],
    pro_connections: [
      { id: uid(350), requester_id: DEMO_USER_ID, pro_id: uid(301), status: 'accepted', message: 'Ravi d’échanger sur votre prochain projet.', created_at: ago(90) },
      { id: uid(351), requester_id: DEMO_USER_ID, pro_id: uid(304), status: 'pending',  message: 'Votre musique m’intéresse.', created_at: ago(12) },
    ],

    notifications: [
      { id: uid(500), user_id: DEMO_USER_ID, type: 'system',              title: 'Bienvenue dans la démo', body: 'Les données sont fictives et restent dans ce navigateur.', data: {}, read: false, created_at: ago(0.1) },
      { id: uid(501), user_id: DEMO_USER_ID, type: 'critique_like',       title: 'Inès a aimé ta critique', body: 'La pluie comme gomme', data: { critique_id: uid(204) }, read: false, created_at: ago(4) },
      { id: uid(502), user_id: DEMO_USER_ID, type: 'reel_approved',       title: 'Vidéo validée', body: 'Sintel, seconde lecture est en ligne.', data: { reel_id: uid(105) }, read: false, created_at: ago(30) },
      { id: uid(503), user_id: DEMO_USER_ID, type: 'new_film',            title: 'Nouveau sur Universe', body: 'Les Marées hautes', data: { film_id: 1 }, read: true, created_at: ago(55) },
      { id: uid(504), user_id: DEMO_USER_ID, type: 'connection_accepted', title: 'Connexion acceptée', body: 'Maëlle Coatanéa a accepté ta demande.', data: {}, read: true, created_at: ago(80) },
    ],

    user_favorites: [1, 2, 8, 16].map((work_id, i) => ({ id: uid(600 + i), user_id: DEMO_USER_ID, work_id, created_at: ago(i * 20) })),
    user_history:   [1, 8, 4, 3, 16, 17, 5].map((work_id, i) => ({ id: uid(620 + i), user_id: DEMO_USER_ID, work_id, watched_at: ago(i * 24) })),
    user_preferences: [],

    // Même modèle de données que la production (j'aime / enregistrés / vus / abonnements).
    user_liked_reels: [1, 3].map((n, i) => ({ id: uid(640 + i), user_id: DEMO_USER_ID, reel_id: uid(100 + n), created_at: ago(5 + i * 9) })),
    user_saved_reels: [2, 4].map((n, i) => ({ id: uid(650 + i), user_id: DEMO_USER_ID, reel_id: uid(100 + n), created_at: ago(8 + i * 11) })),
    user_seen_films: [1, 8, 4, 3, 16, 17, 5].map((film_id, i) => ({ id: uid(660 + i), user_id: DEMO_USER_ID, film_id, created_at: ago(i * 24) })),
    follows: [
      [DEMO_USER_ID, CAMILLE], [DEMO_USER_ID, INES], [DEMO_USER_ID, THEO],
      [CAMILLE, DEMO_USER_ID], [YANIS, DEMO_USER_ID], [MARGAUX, CAMILLE],
    ].map(([follower_id, following_id], i) => ({ id: uid(680 + i), follower_id, following_id, created_at: ago(40 + i * 6) })),

    cinephile_profiles: [
      [DEMO_USER_ID, 340, 4], [CAMILLE, 1280, 12], [INES, 990, 9],
      [YANIS, 610, 6], [MARGAUX, 470, 3], [THEO, 260, 2],
    ].map(([user_id, xp, streak_days]) => ({
      user_id, xp, streak_days, longest_streak: streak_days, contribution_score: Math.round(Number(xp) / 8),
      gems: Math.round(Number(xp) / 20), total_days_active: Number(streak_days) * 3,
    })),

    community_posts: [],
  };
}
