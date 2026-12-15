// Médias du mode démo : fichiers statiques servis par Netlify depuis /demo (frontend/public/demo).
// Aucun appel au stockage Supabase. Démo web uniquement : l'adresse est relative au site.
const origin = (): string => (typeof window !== 'undefined' && window.location?.origin) || '';

export const demoAsset = (path: string): string => `${origin()}/demo/${path}`;

// Affiches du catalogue : chemin du stockage de production → copie WebP locale.
const POSTERS: Record<string, string> = {
  'works/courtmetrage1.jpeg': 'courtmetrage1',
  'works/courtmetrage2.jpeg': 'courtmetrage2',
  'works/courtmetrage3.jpeg': 'courtmetrage3',
  'works/courtmetrage7.png': 'courtmetrage7',
  'works/longmetrage1.jpeg': 'longmetrage1',
  'works/longmetrage2.jpeg': 'longmetrage2',
  'works/longmetrage5.png': 'longmetrage5',
  'works/longmetrage8.png': 'longmetrage8',
  'works/longmetrage9.png': 'longmetrage9',
  'works/moyenmetrage3.png': 'moyenmetrage3',
  'works/moyenmetrage5.png': 'moyenmetrage5',
};

/** URL locale d'un fichier de stockage connu, sinon null. */
export function demoStorageUrl(path: string): string | null {
  const key = POSTERS[path];
  return key ? demoAsset(`works/${key}.webp`) : null;
}
