// Catalogue réel d'Universe : œuvres, vidéos validées, critiques et genres, copiés depuis la
// sauvegarde de la base du 05/12/2026. Seul du contenu public est repris : aucun compte, e-mail,
// avatar, identifiant de production ni donnée interne (modération, PIN, notifications).
//
// Les chemins de fichiers sont ceux de la production (`works/…`). La couche storage simulée
// (lib/demo/media.ts) les redirige vers /demo : les écrans n'ont pas de code spécifique à la démo.
import { DEMO_USER_ID } from './config';
import { demoAsset } from './media';

type Row = Record<string, any>;

export const uid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;

// Auteurs du catalogue. Les identifiants sont neutres : ceux de la production ne sont pas repris.
// DEMO = le compte connecté en démo, propriétaire des vidéos publiées depuis le compte administrateur.
export const AUTHOR = {
  DEMO: DEMO_USER_ID,
  HUUGOCH: uid(7), SHARL: uid(8), ENZO: uid(9), PLANTIERS: uid(10), MEMBRE: uid(11),
  EXTERNE: uid(12), // auteur sans profil en base : la fiche reste vide, comme en production
} as const;

export const WORKS: Row[] = [
  {
    "id": 1,
    "title": "J'en Rêve Encore",
    "category": "Interdit",
    "genre": "Thriller",
    "year": 2023,
    "likes": 345,
    "comments": null,
    "image": "works/courtmetrage1.jpeg",
    "is_original": false,
    "adjective": "Provocateur",
    "duration": 95,
    "description": "Un thriller psychologique aux frontières du permis, où chaque vérité révélée en cache une autre plus sombre.",
    "director": "Mathieu Caron",
    "cast_list": [
      "Léa Seydoux",
      "Vincent Cassel",
      "Adèle Exarchopoulos"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/TheAdventurer/TheAdventurer_512kb.mp4"
  },
  {
    "id": 2,
    "title": "Photo Stop",
    "category": "ORIGINAL",
    "genre": "Drame",
    "year": 2024,
    "likes": 212,
    "comments": 45,
    "image": "works/courtmetrage2.jpeg",
    "is_original": true,
    "adjective": "Captivant",
    "duration": 110,
    "description": "Une jeune mariée découvre la nuit de ses noces que son époux dissimule un secret qui pourrait tout détruire.",
    "director": "Sofia Anello",
    "cast_list": [
      "Marion Cotillard",
      "Romain Duris",
      "Isabelle Huppert"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/TheRink_201602/TheRink_512kb.mp4"
  },
  {
    "id": 3,
    "title": "Switch",
    "category": "Mini-série",
    "genre": "Sci-Fi",
    "year": 2023,
    "likes": 372,
    "comments": null,
    "image": "works/longmetrage1.jpeg",
    "is_original": false,
    "adjective": "Visuel",
    "duration": 45,
    "description": "Dans une mégalopole noyée de néons, une enquêtrice hybride traque une IA renégat qui rêve de devenir humaine.",
    "director": "Yuki Tanaka",
    "cast_list": [
      "Noémie Merlant",
      "Omar Sy",
      "Ana de Armas"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/EasyStreet1917/EasyStreet_512kb.mp4"
  },
  {
    "id": 4,
    "title": "Guilty",
    "category": "Film",
    "genre": "Action",
    "year": 2022,
    "likes": 128,
    "comments": null,
    "image": "works/longmetrage2.jpeg",
    "is_original": true,
    "adjective": "Brut",
    "duration": 120,
    "description": "Après l'effondrement des États, un convoi de survivants traverse un continent dévasté sous la menace d'un clan impitoyable.",
    "director": "Drake Holloway",
    "cast_list": [
      "Tahar Rahim",
      "Lucie Zhang",
      "Roschdy Zem"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/CharlieChaplainsThePawnshop/ThePawnshop_512kb.mp4"
  },
  {
    "id": 5,
    "title": "Puffers - 100% Galères",
    "category": "Film",
    "genre": "Drame",
    "year": 2024,
    "likes": 492,
    "comments": null,
    "image": "works/courtmetrage7.png",
    "is_original": false,
    "adjective": "Sombre",
    "duration": 98,
    "description": "Un pianiste de jazz en deuil replonge dans ses nuits parisiennes, entre fantômes du passé et renaissance impossible.",
    "director": "Céline Aubert",
    "cast_list": [
      "Vincent Lacoste",
      "Vicky Krieps",
      "Timothée Chalamet"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/charlieChaplinsTheImmigrant/TheImmigrant_512kb.mp4"
  },
  {
    "id": 6,
    "title": "Le Choeur Sombre",
    "category": "Mini-série",
    "genre": "Thriller",
    "year": 2023,
    "likes": 672,
    "comments": null,
    "image": "works/longmetrage5.png",
    "is_original": true,
    "adjective": "Haletant",
    "duration": 52,
    "description": "À chaque solstice, une ville oublie. Une journaliste obsédée cherche le fil entre les disparitions cycliques et un culte ancien.",
    "director": "Éric Névant",
    "cast_list": [
      "Camille Cottin",
      "Jonathan Cohen",
      "Charlotte Gainsbourg"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/OneWeek/OneWeek_512kb.mp4"
  },
  {
    "id": 7,
    "title": "Puffers - Échauffement Mécanique",
    "category": "ORIGINAL",
    "genre": "Sci-Fi",
    "year": 2022,
    "likes": 234,
    "comments": null,
    "image": "works/longmetrage8.png",
    "is_original": true,
    "adjective": "Épique",
    "duration": 130,
    "description": "Dernier vaisseau générationnel en route vers Kepler-452b : à bord, des factions se déchirent pour le contrôle de l'humanité restante.",
    "director": "James Okafor",
    "cast_list": [
      "Lupita Nyong'o",
      "Oscar Isaac",
      "Zendaya"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/convict13/convict13_512kb.mp4"
  },
  {
    "id": 8,
    "title": "Puffers - Zone de Chasse",
    "category": "Film",
    "genre": "Action",
    "year": 2024,
    "likes": 818,
    "comments": null,
    "image": "works/longmetrage9.png",
    "is_original": false,
    "adjective": "Intense",
    "duration": 105,
    "description": "Une mercenaire reconvertie est rappelée en mission sur la Côte d'Azur quand son frère est pris en otage par un cartel.",
    "director": "Nadia Ferrer",
    "cast_list": [
      "Alicia Vikander",
      "Reda Kateb",
      "Jean Reno"
    ],
    "created_at": "2026-04-06T05:30:32.676Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/NeighborsBusterKeaton/NeighborsBusterKeaton_512kb.mp4"
  },
  {
    "id": 12,
    "title": "Cult Mechanics",
    "category": "Film",
    "genre": "Thriller",
    "year": 2019,
    "likes": 6,
    "comments": 210,
    "image": "works/moyenmetrage3.png",
    "is_original": false,
    "adjective": "Acéré",
    "duration": 132,
    "description": "Une satire sociale glaçante où deux familles s’entremêlent dans une spirale de manipulation et de survie.",
    "director": "Bong Joon-ho",
    "cast_list": [
      "Song Kang-ho",
      "Cho Yeo-jeong",
      "Park So-dam"
    ],
    "created_at": "2026-04-12T20:13:40.331Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/ATrip_to_the_Moon_1902/Trip_to_the_Moon_512kb.mp4"
  },
  {
    "id": 13,
    "title": "Watched",
    "category": "Film",
    "genre": "Drame",
    "year": 1995,
    "likes": 7,
    "comments": 180,
    "image": "works/courtmetrage3.jpeg",
    "is_original": false,
    "adjective": "Brûlant",
    "duration": 98,
    "description": "Trois jeunes errent dans une banlieue sous tension après une nuit d’émeutes, entre rage et fatalité.",
    "director": "M. Kassovitz",
    "cast_list": [
      "Vincent Cassel",
      "Hubert Koundé",
      "Saïd Taghmaoui"
    ],
    "created_at": "2026-04-12T20:13:40.331Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/TheNavigatorKeaton/TheNavigatorKeaton_512kb.mp4"
  },
  {
    "id": 14,
    "title": "Cellule Sans Fin",
    "category": "Mini-série",
    "genre": "Drame",
    "year": 2022,
    "likes": 7,
    "comments": 95,
    "image": "works/moyenmetrage5.png",
    "is_original": false,
    "adjective": "Nerveux",
    "duration": 35,
    "description": "Un chef tente de sauver le restaurant familial, entre chaos en cuisine et blessures personnelles.",
    "director": "Christopher Storer",
    "cast_list": [
      "Jeremy Allen White",
      "Ayo Edebiri"
    ],
    "created_at": "2026-04-12T20:13:40.331Z",
    "likes_count": 0,
    "video_url": "https://archive.org/download/ShoulderArms1918/ShoulderArms_512kb.mp4"
  }
];

export const GENRES: Row[] = [
  {
    "id": 1,
    "value": "Drame intimiste",
    "label": "Drame intimiste",
    "description": "Films centrés sur les relations humaines, les émotions intérieures et les drames de proximité. Mise en scène discrète, dialogues naturalistes, souvent produits avec de petites équipes.",
    "sort_order": 10,
    "active": true
  },
  {
    "id": 2,
    "value": "Documentaire social",
    "label": "Documentaire social",
    "description": "Documentaires engagés qui explorent des réalités sociales, politiques ou économiques contemporaines. Voix des marges, immersion terrain, point de vue affirmé.",
    "sort_order": 20,
    "active": true
  },
  {
    "id": 3,
    "value": "Court-métrage expérimental",
    "label": "Court-métrage expérimental",
    "description": "Formes brèves explorant la grammaire cinématographique elle-même : montage non-linéaire, images abstraites, boucles, glitch esthétique. Le médium comme sujet.",
    "sort_order": 30,
    "active": true
  },
  {
    "id": 5,
    "value": "Comédie indépendante",
    "label": "Comédie indépendante",
    "description": "Comédies à petits budgets avec un ton décalé, ironie sociale ou humour absurde. Souvent auto-produits, tournés en équipes légères, avec des acteurs peu connus.",
    "sort_order": 50,
    "active": true
  },
  {
    "id": 6,
    "value": "Thriller psychologique",
    "label": "Thriller psychologique",
    "description": "Suspense construit sur la psychologie des personnages plutôt que sur action. Ambiguïté morale, espaces clos, manipulation, perception altérée de la réalité.",
    "sort_order": 60,
    "active": true
  },
  {
    "id": 8,
    "value": "Cinéma du réel",
    "label": "Cinéma du réel",
    "description": "Filmages au plus près du réel, souvent en caméra portée, avec des personnes non-professionnelles. Frontière poreuse entre fiction et documentaire, récit construit à partir du vivant.",
    "sort_order": 80,
    "active": true
  },
  {
    "id": 11,
    "value": "Romance naturaliste",
    "label": "Romance naturaliste",
    "description": "Films damour qui refusent les conventions du genre romantique commercial. Relations complexes, ambivalentes, filmées dans des décors naturels avec une photographie proche du documentaire.",
    "sort_order": 110,
    "active": true
  },
  {
    "id": 13,
    "value": "Animation indépendante",
    "label": "Animation indépendante",
    "description": "Courts et longs métrages danimation produits hors des grands studios. Techniques variées (dessin, stop-motion, rotoscopie, 2D numérique), récits adultes ou expérimentaux.",
    "sort_order": 130,
    "active": true
  }
];

const REELS = [
  {
    "n": 1,
    "owner": "DEMO",
    "slug": "island-lifestyle",
    "title": "Island Lifestyle - Amandine & Hugo",
    "genre": "Romance naturaliste",
    "director": null,
    "year": "2025",
    "synopsis": null,
    "duration": 15,
    "likes_count": 16,
    "views_count": 285,
    "created_at": "2026-05-06T08:05:56.957Z",
    "moderated_at": "2026-05-18T03:44:00.020Z",
    "moderated": true,
    "participants": null
  },
  {
    "n": 2,
    "owner": "DEMO",
    "slug": "la-bibliotheque",
    "title": "La Bibliothèque - Nikon Festival",
    "genre": "Cinéma du réel",
    "director": "Charles Corbeau",
    "year": "2025",
    "synopsis": null,
    "duration": 15,
    "likes_count": 25,
    "views_count": 395,
    "created_at": "2026-05-10T03:23:58.500Z",
    "moderated_at": "2026-05-18T03:44:00.020Z",
    "moderated": true,
    "participants": null
  },
  {
    "n": 3,
    "owner": "DEMO",
    "slug": "ralph-lauren",
    "title": "Ralph Lauren - Sharl",
    "genre": "Court-métrage expérimental",
    "director": null,
    "year": "2024",
    "synopsis": null,
    "duration": 15,
    "likes_count": 50,
    "views_count": 250,
    "created_at": "2026-05-10T10:52:29.756Z",
    "moderated_at": "2026-05-18T03:44:00.020Z",
    "moderated": true,
    "participants": null
  },
  {
    "n": 4,
    "owner": "EXTERNE",
    "slug": "parker",
    "title": "Parker Première année ?🇺🇸",
    "genre": "Comédie indépendante",
    "director": "Sharl",
    "year": "2024",
    "synopsis": "Parker est un jeune couillon qui cherche à ce faire accepter dans la fraternité de son Université  mais il tombe sur les intellochard du bassin",
    "duration": null,
    "likes_count": 15,
    "views_count": 211,
    "created_at": "2026-07-08T16:27:06.907Z",
    "moderated_at": "2026-07-09T08:14:06.862Z",
    "moderated": false,
    "participants": null
  },
  {
    "n": 5,
    "owner": "HUUGOCH",
    "slug": "la-dolce-vita",
    "title": "La dolce vita",
    "genre": "drame_intimiste",
    "director": "Hugi chassinhos",
    "year": "2026-07-23",
    "synopsis": "La dolce vita de la vita",
    "duration": null,
    "likes_count": 2,
    "views_count": 10,
    "created_at": "2026-07-23T10:40:31.399Z",
    "moderated_at": "2026-07-23T10:40:46.817Z",
    "moderated": false,
    "participants": "Hugo le Bg"
  }
] as const;

// Vidéos validées. Les fichiers sont des copies web (H.264, 576 px) servies depuis /demo/reels ;
// la vignette est une image extraite de la vidéo (la base n'en conserve pas pour ces fichiers).
export const catalogueReels = (): Row[] =>
  REELS.map(r => ({
    id: uid(100 + r.n), user_id: AUTHOR[r.owner],
    video_url: demoAsset(`reels/${r.slug}.mp4`), thumbnail_url: demoAsset(`reels/${r.slug}.jpg`),
    title: r.title, genre: r.genre, director: r.director, year: r.year, synopsis: r.synopsis,
    duration: r.duration, likes_count: r.likes_count, views_count: r.views_count, status: 'approved',
    created_at: r.created_at, moderated_at: r.moderated_at, moderated_by: r.moderated ? DEMO_USER_ID : null,
    rejection_category: null, rejection_reason: null, participants: r.participants, participant_ids: [], work_id: null,
  }));

const CRITIQUE_DATA = [
  {
    "n": 1,
    "owner": "ENZO",
    "work_id": 3,
    "film_title": "Switch",
    "title": "Une IA en quête d’humanité",
    "content": "Démo — L’univers néon de cette enquête sert une réflexion accessible sur l’identité et la conscience artificielle. La traque avance avec rythme, et le contraste entre technologie froide et désir d’émancipation donne au récit son véritable cœur. Une œuvre de science-fiction visuellement évocatrice, qui gagne à laisser ses questions résonner.",
    "rating": 4.6,
    "tags": [
      "science-fiction",
      "identité",
      "simulation"
    ],
    "likes_count": 0,
    "author": "Enzo Mauclair",
    "created_at": "2026-11-03T05:50:11.571Z",
    "work_title": "Switch",
    "work_image": "works/longmetrage1.jpeg",
    "work_year": 2023
  },
  {
    "n": 2,
    "owner": "ENZO",
    "work_id": 4,
    "film_title": "Guilty",
    "title": "La survie au prix de l’espoir",
    "content": "Démo — Le voyage du convoi offre une action lisible et une succession de choix moraux qui évitent le simple enchaînement de poursuites. Le monde dévasté est posé en quelques traits efficaces, tandis que la menace du clan rappelle constamment la fragilité du groupe. Un récit tendu, parfois classique, mais généreux dans son énergie.",
    "rating": 4.0,
    "tags": [
      "action",
      "survie",
      "simulation"
    ],
    "likes_count": 0,
    "author": "Enzo Mauclair",
    "created_at": "2026-11-03T05:50:11.571Z",
    "work_title": "Guilty",
    "work_image": "works/longmetrage2.jpeg",
    "work_year": 2022
  },
  {
    "n": 3,
    "owner": "HUUGOCH",
    "work_id": 5,
    "film_title": "Puffers - 100% Galères",
    "title": "Le jazz comme chambre d’écho",
    "content": "Démo — Le deuil traverse le film sans réduire son personnage à sa douleur. Les nuits parisiennes, la musique et les retours du passé composent un portrait nuancé d’un homme qui cherche moins à oublier qu’à retrouver une place dans le présent. La tonalité mélancolique est tenue avec délicatesse, malgré quelques détours narratifs.",
    "rating": 4.7,
    "tags": [
      "drame",
      "musique",
      "simulation"
    ],
    "likes_count": 0,
    "author": "Huugoch",
    "created_at": "2026-11-03T05:50:11.571Z",
    "work_title": "Puffers - 100% Galères",
    "work_image": "works/courtmetrage7.png",
    "work_year": 2024
  },
  {
    "n": 4,
    "owner": "PLANTIERS",
    "work_id": 8,
    "film_title": "Puffers - Zone de Chasse",
    "title": "Retour en mission sur la Côte d’Azur",
    "content": "Démo — Le décor lumineux contraste efficacement avec la menace du cartel et l’urgence du sauvetage. Le passé familial donne à la mission un enjeu émotionnel qui dépasse le pur suspense, tandis que le rythme conserve une bonne nervosité. Une aventure directe et solide, qui aurait pu approfondir encore le dilemme de son héroïne.",
    "rating": 4.1,
    "tags": [
      "action",
      "famille",
      "simulation"
    ],
    "likes_count": 0,
    "author": "plantiers",
    "created_at": "2026-11-03T05:50:11.571Z",
    "work_title": "Puffers - Zone de Chasse",
    "work_image": "works/longmetrage9.png",
    "work_year": 2024
  },
  {
    "n": 5,
    "owner": "SHARL",
    "work_id": 12,
    "film_title": "Cult Mechanics",
    "title": "Une satire sociale acérée",
    "content": "Démo — La rencontre de deux familles devient le moteur d’une satire mordante sur les apparences, l’ambition et les rapports de classe. La mise en scène fait cohabiter humour noir et menace avec une précision remarquable, sans perdre de vue les personnages pris dans l’engrenage. Une œuvre dense, dont les détails prennent une portée nouvelle à mesure que la situation se dérègle.",
    "rating": 4.8,
    "tags": [
      "thriller",
      "satire sociale",
      "simulation"
    ],
    "likes_count": 0,
    "author": "Sharl",
    "created_at": "2026-11-03T05:50:11.571Z",
    "work_title": "Cult Mechanics",
    "work_image": "works/moyenmetrage3.png",
    "work_year": 2019
  },
  {
    "n": 6,
    "owner": "MEMBRE",
    "work_id": 13,
    "film_title": "Watched",
    "title": "Trois trajectoires, une nuit décisive",
    "content": "Démo — Le film capte la fatigue et la colère d’une jeunesse enfermée dans une nuit qui semble ne jamais finir. Son regard reste proche des personnages, et cette proximité donne du poids aux errances comme aux silences. Une proposition âpre, volontairement inconfortable, dont la sobriété rend le propos plus fort.",
    "rating": 4.5,
    "tags": [
      "drame",
      "société",
      "simulation"
    ],
    "likes_count": 0,
    "author": "Membre Universe",
    "created_at": "2026-11-03T05:50:11.571Z",
    "work_title": "Watched",
    "work_image": "works/courtmetrage3.jpeg",
    "work_year": 1995
  }
] as const;

export const catalogueCritiques = (): Row[] =>
  CRITIQUE_DATA.map(c => ({
    id: uid(200 + c.n), user_id: AUTHOR[c.owner], work_id: c.work_id, reel_id: null,
    film_title: c.film_title, title: c.title, content: c.content, rating: c.rating, tags: [...c.tags],
    likes_count: c.likes_count, author: c.author, created_at: c.created_at, updated_at: c.created_at,
    work_title: c.work_title, work_image: c.work_image, work_year: c.work_year,
  }));
