// Données du mode démo. Le catalogue (œuvres, vidéos, critiques, genres) est la copie du contenu
// public de la base (lib/demo/catalogue.ts) ; le reste (comptes, réseau, notifications) est fictif.
import { DEMO_USER_ID } from './config';
import { AUTHOR, GENRES, WORKS, catalogueCritiques, catalogueReels, uid } from './catalogue';

export type Row = Record<string, any>;
export type Db = Record<string, Row[]>;

const HOUR = 3_600_000;
const ago = (hours: number) => new Date(Date.now() - hours * HOUR).toISOString();
const face = (n: number) => `https://i.pravatar.cc/300?img=${n}`;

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

// Auteurs du catalogue : nom affiché seulement, sans photo (initiales à la place).
function author(id: string, username: string, name: string, extra: Row = {}): Row {
  return profile(id, username, name, 0, { avatar_url: '', ...extra });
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
        bio: 'Compte de démonstration Universe. Vos actions restent dans ce navigateur.',
        location: 'Rennes', is_pro: true, followers_count: 128, following_count: 74, films_seen_count: 7,
        specialties: ['Montage', 'Réalisation'], festivals: ['Clermont-Ferrand', 'Annecy'],
        open_to: ['Co-réalisation', 'Montage'],
      }),
      profile(CAMILLE, 'camille.m', 'Camille Morel', 9,  { role: 'director', location: 'Nantes' }),
      profile(INES,    'ines.t',    'Inès Tanguy',   22, { role: 'critic',   location: 'Brest' }),
      profile(YANIS,   'yanis.lg',  'Yanis Le Goff', 12, { role: 'producer', location: 'Lorient' }),
      profile(MARGAUX, 'margaux.r', 'Margaux Riou',  47, { role: 'writer',   location: 'Paris' }),
      profile(THEO,    'theo.k',    'Théo Kerbrat',  33, { role: 'editor',   location: 'Quimper' }),
      // Auteurs des vidéos et des critiques du catalogue.
      author(AUTHOR.HUUGOCH,   'huugoch',   'Huugoch',         { role: 'actor',   location: 'Paris' }),
      author(AUTHOR.SHARL,     'sharl',     'Sharl',           { role: 'actor',   location: 'Paris', is_pro: true }),
      author(AUTHOR.ENZO,      'enzo',      'Enzo Mauclair',   { role: 'writer' }),
      author(AUTHOR.PLANTIERS, 'plantiers', 'plantiers',       { role: 'editor' }),
      author(AUTHOR.MEMBRE,    'membre',    'Membre Universe', { role: 'writer' }),
    ],

    // Catalogue réel : mêmes lignes, mêmes colonnes et mêmes chemins de fichiers que la production.
    works: WORKS.map(w => ({ ...w, cast_list: [...w.cast_list] })),
    genres: GENRES.map(g => ({ ...g })),
    reels: catalogueReels(),
    critiques: catalogueCritiques(),
    critique_likes: [],
    critique_comments: [],
    critique_shares: [],

    professionals: [
      pro(1, 'Maëlle Coatanéa', 'Producteur·ice',   'Rennes',  ['Puffers - Zone de Chasse', 'Switch'], 'Productrice de courts et premiers longs en Bretagne.', true,  25),
      pro(2, 'Gaël Prigent',    'Réalisateur·ice',  'Brest',   ['Watched'],                            'Documentariste, attaché aux récits du littoral.',      true,  15),
      pro(3, 'Awa Diallo',      'Scénariste',       'Paris',   ['Guilty'],                             'Scénariste de thrillers à budget contenu.',            false, 44),
      pro(4, 'Nils Aubry',      'Compositeur·ice',  'Lyon',    ['Switch', 'Cult Mechanics'],           'Compose des musiques électroacoustiques pour l’image.', true, 52),
      pro(5, 'Sofia Marchetti', 'Monteur·euse',     'Nantes',  ['Cellule Sans Fin'],                   'Monteuse, animation et fiction.',                      false, 32),
      pro(6, 'Hervé Le Bras',   'Dir. photo',       'Vannes',  ['Le Choeur Sombre'],                   'Chef opérateur, lumière naturelle et nuits urbaines.', false, 60),
    ],
    pro_connections: [
      { id: uid(350), requester_id: DEMO_USER_ID, pro_id: uid(301), status: 'accepted', message: 'Ravi d’échanger sur votre prochain projet.', created_at: ago(90) },
      { id: uid(351), requester_id: DEMO_USER_ID, pro_id: uid(304), status: 'pending',  message: 'Votre musique m’intéresse.', created_at: ago(12) },
    ],

    notifications: [
      { id: uid(500), user_id: DEMO_USER_ID, type: 'system',              title: 'Bienvenue dans la démo', body: 'Vos actions restent dans ce navigateur et ne sont jamais envoyées.', data: {}, read: false, created_at: ago(0.1) },
      { id: uid(502), user_id: DEMO_USER_ID, type: 'reel_approved',       title: 'Vidéo validée', body: 'Island Lifestyle - Amandine & Hugo est en ligne.', data: { reel_id: uid(101) }, read: false, created_at: ago(30) },
      { id: uid(503), user_id: DEMO_USER_ID, type: 'new_film',            title: 'Nouveau sur Universe', body: 'Puffers - Zone de Chasse', data: { film_id: 8 }, read: true, created_at: ago(55) },
      { id: uid(504), user_id: DEMO_USER_ID, type: 'connection_accepted', title: 'Connexion acceptée', body: 'Maëlle Coatanéa a accepté ta demande.', data: {}, read: true, created_at: ago(80) },
    ],

    user_favorites: [5, 7, 3, 12].map((work_id, i) => ({ id: uid(600 + i), user_id: DEMO_USER_ID, work_id, created_at: ago(i * 20) })),
    user_history:   [8, 3, 5, 13, 4, 12, 7].map((work_id, i) => ({ id: uid(620 + i), user_id: DEMO_USER_ID, work_id, watched_at: ago(i * 24) })),
    user_preferences: [],

    // Même modèle de données que la production (j'aime / enregistrés / vus / abonnements).
    user_liked_reels: [1, 3].map((n, i) => ({ id: uid(640 + i), user_id: DEMO_USER_ID, reel_id: uid(100 + n), created_at: ago(5 + i * 9) })),
    user_saved_reels: [2, 4].map((n, i) => ({ id: uid(650 + i), user_id: DEMO_USER_ID, reel_id: uid(100 + n), created_at: ago(8 + i * 11) })),
    user_seen_films: [8, 3, 5, 13, 4, 12, 7].map((film_id, i) => ({ id: uid(660 + i), user_id: DEMO_USER_ID, film_id, created_at: ago(i * 24) })),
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
