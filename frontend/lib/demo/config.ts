// Activé au build par EXPO_PUBLIC_DEMO_MODE=true (voir netlify.toml).
export const DEMO_MODE = process.env.EXPO_PUBLIC_DEMO_MODE === 'true';

// Identité fixe du visiteur : UUID v4 valide, relié aux données fictives.
export const DEMO_USER_ID = '00000000-0000-4000-8000-000000000001';
export const DEMO_USER_EMAIL = 'demo@universe.invalid';

// Connexion par code PIN, comme en production : même écran, mêmes appels RPC.
// Ce code n'ouvre rien d'autre que la démo ; il est affiché sur l'écran de connexion.
export const DEMO_PIN = '123456';
export const DEMO_SALT = 'demo-salt';
export const DEMO_MEMBERS = ['Chassaing', 'Sharl', 'BSE', 'Enzo', 'Noé', 'Guest', 'Real'] as const;

// Rôle du profil connecté. L'écran de connexion range l'équipe sous « Administrateurs » ;
// Guest et Real sont des comptes distincts, sans accès au back-office.
export const demoRoleOf = (member: string): 'admin' | 'guest' | 'real' =>
  member === 'Guest' ? 'guest' : member === 'Real' ? 'real' : 'admin';
