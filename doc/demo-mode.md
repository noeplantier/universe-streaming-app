# Universe Streaming : mode démo sans coût

## 1. Audit technique

- Le site en ligne répond, mais l'hôte Supabase ne se résout plus en DNS : il ne peut charger aucune donnée.
- Le bundle en ligne ne contient que la clé `anon` (publique par conception). Aucune clé `service_role` trouvée.
- Revoir la configuration de sécurité avant toute réactivation de Supabase.

Problèmes antérieurs constatés, non corrigés en production :

- La CSP de `netlify.toml` n'autorise pas `data:` dans `connect-src` : l'envoi d'une vidéo ou d'une image depuis le web échoue probablement avec « Failed to fetch ».
- `AuthProvider` n'était plus monté depuis le commit `ff27f5d8` alors que le back-office, `watchlist`, `post`, `category` et `user` appellent `useAuth()` : page blanche, en démo comme en production. Corrigé : il est de nouveau monté à la racine.
- `watchlist`, `category`, `post` et `user` importent des fonctions absentes de `services/api.ts`.
- `.catch()` est appelé sur des requêtes Postgrest dans `services/api.ts`.
- La vidéo de secours de la fiche film renvoie une erreur 403.
- Des routes référencées dans les réglages n'existent pas (`/subscription`, `/terms`, `/faq`).

## 2. Dépendances à Supabase

| Zone | Fichiers |
|---|---|
| Client | `lib/supabase.ts`, `lib/supabaseReels.ts`, `lib/storage.ts` (non importé) |
| Services | `services/api.ts`, `services/notifService.ts`, `utils/uploadReel.ts` (non importé) |
| Écrans | accueil, recherche, social, profil, édition, film, critique, notifications, réglages, back-office |
| Composants | navigation, menu, barre latérale des reels, recherche, création, social, interactions, gamification |

Fonctions utilisées : tables, vues, RPC, Storage, Realtime, Auth, Edge Function `send-connection-email`.
Un appel contourne le client : l'envoi XHR vers Storage dans `components/create/VideoTab.tsx`.

## 3. Implémentation

Activation : `EXPO_PUBLIC_DEMO_MODE=true` (lu au moment du build).

- `lib/supabase.ts` remplace le client par un faux client en mémoire ; le vrai n'est pas créé et la clé `anon` n'est pas incluse.
- `lib/demo/` : configuration, catalogue réel, données fictives du réseau social, faux client, garde réseau (bloque Supabase, le backend et toute écriture externe).
- Connexion par code PIN identique à la production : même écran, mêmes appels RPC (`get_member_salt`, `authenticate_pin`, `verify_session`, `logout_session`), simulés en mémoire. Tous les profils s'ouvrent avec le code `123456`, affiché sur l'écran de connexion. Pas de blocage après des essais ratés (contrairement à la production), pour ne pas enfermer dehors les visiteurs. Le profil affiché prend le nom du membre connecté.
- Les données du visiteur (favoris, vus, vidéos aimées ou enregistrées, abonnements) sont fictives et suivent le même modèle de tables que la production.
- Les modifications restent dans `sessionStorage` et disparaissent à la fermeture de l'onglet.
- Pas de badge permanent : la démo se signale sur l'écran de connexion (code PIN) et lors de l'envoi d'une vidéo (simulé).
- Back-office de modération : même écran qu'en production (compteurs, onglets En attente / Validé / Rejeté, filtres, analyse de sécurité, validation, rejet avec motif, validation groupée). Il lit et écrit la table `reels` du faux client, jamais Supabase.
- Rôles : l'équipe (Chassaing, Sharl, BSE, Enzo, Noé) a le rôle `admin` et ouvre le back-office ; Guest (`guest`) et Real (`real`) n'y ont pas accès et reviennent à l'accueil, comme en production.
- Catalogue réel (`lib/demo/catalogue.ts`) : les 11 œuvres de la table `works` (Puffers, Switch, Guilty, Watched, etc.), les 5 vidéos validées de la table `reels`, les 6 critiques et les 8 genres, copiés depuis la sauvegarde de la base du 05/12/2026. Les valeurs sont celles de la production, y compris les chemins de fichiers (`works/courtmetrage1.jpeg`) : le faux stockage (`lib/demo/media.ts`) les redirige vers `frontend/public/demo/` (affiches WebP, vidéos H.264 576 px, 22 Mo au total). Les écrans n'ont aucun code propre à la démo pour ces médias.
- Ce qui n'est pas repris, volontairement (le dépôt est public) : comptes et e-mails, avatars, identifiants de production (remplacés par des identifiants neutres), codes PIN, sessions, notifications, vidéos rejetées ou en attente, publications du fil social. Les vidéos de la démo montrent des personnes réelles : à retirer de `public/demo/reels` si leur diffusion publique pose problème.
- Back-office : il reflète l'état de la base à la date de la sauvegarde, soit 0 vidéo en attente, 5 validées, 0 rejetée. Une vidéo « envoyée » depuis la démo arrive en attente et peut être validée ou rejetée.
- Réseau social fictif : profils de l'équipe et du réseau, abonnements, professionnels, favoris, historique. Les professionnels ne citent que des œuvres du catalogue.
- Les vidéos des œuvres (`works.video_url`) pointent vers archive.org (films du domaine public), comme en production.
- Watchlist, catégorie, post, profil tiers et routes inconnues affichent « Indisponible en mode démo ».

Le backend FastAPI n'est pas nécessaire. Aucune donnée de production n'a été touchée.

## 4. Validation

| Contrôle | Résultat |
|---|---|
| Build web démo (Node 20), code actuel de `main` | Réussi ; ni la clé de test ni la clé de secours codée en dur ne sont dans le bundle |
| Build web production, code actuel de `main` | Réussi ; la clé est bien utilisée en production |
| `tsc --noEmit` | 170 erreurs au total (code existant) ; aucune dans les fichiers touchés |
| Connexion | Mauvais code refusé (sans blocage), bon code accepté, session conservée au rechargement ; vérifié aussi sur le site en ligne |
| Navigation locale avec la CSP Netlify | Connexion, accueil, recherche, film, social, profil, édition, notifications, réglages, reel, création |
| Écritures | « J'aime » et envoi de vidéo enregistrés localement, aucune requête Supabase ni hors du site |
| Garde réseau | POST, PUT et `sendBeacon` externes bloqués |
| Back-office (démo) | Ouverture par URL directe ; compteurs 0 / 5 / 0 comme dans la base ; onglet Validé avec les 5 vidéos réelles ; envoi simulé puis validation testés sur le faux client ; 0 requête Supabase ; aucune erreur console |
| Catalogue réel (démo) | 11 œuvres, 3 Puffers, affiches et vidéos présentes dans `public/demo` ; accueil, recherche, fiche film, profil (3 créations) ; aucune donnée de compte ni identifiant de production dans le code ; bundle sans clé ni JWT ; 0 requête Supabase |
| Back-office, compte Guest | Redirigé vers l'accueil, sans page blanche |
| Build production avec `AuthProvider` | Réussi ; la clé est utilisée ; le back-office n'a pas été testé contre la vraie base |
| Publication d'une critique | **Non testée** |

## 5. Déploiement Netlify

`netlify.toml` définit déjà `EXPO_PUBLIC_DEMO_MODE = "true"`.

Option A : commit puis push sur la branche que Netlify construit (à vérifier dans Netlify ; le travail est sur `streamingservice`).

```bash
git add frontend/lib/demo frontend/components/demo frontend/app/+not-found.tsx frontend/lib/supabase.ts frontend/services/api.ts frontend/components/create/VideoTab.tsx frontend/app/_layout.tsx frontend/app/watchlist.tsx 'frontend/app/category/[type].tsx' 'frontend/app/post/[id].tsx' 'frontend/app/user/[id].tsx' 'frontend/app/reel/[id].tsx' frontend/app/backoffice/universe-admin.tsx netlify.toml doc/demo-mode.md
```

Option B, depuis la racine, avec un compte Netlify connecté (non testée) :

```bash
npx netlify-cli deploy --build --prod
```

Après déploiement : vérifier le message du code PIN sur l'écran de connexion, et qu'aucune requête `supabase` n'apparaît dans l'onglet Réseau.

Retour à la production (mode live) : mettre `EXPO_PUBLIC_DEMO_MODE` à `"false"` dans `netlify.toml`, puis redéployer. Le faux client n'est alors jamais créé : toutes les pages, back-office compris, lisent et écrivent dans Supabase, ce qui suppose un projet actif. Rien d'autre n'est à défaire.

Ne jamais committer les fichiers `.env`.
