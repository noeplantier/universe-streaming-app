// Activé au build par EXPO_PUBLIC_DEMO_MODE=true (voir netlify.toml).
export const DEMO_MODE = process.env.EXPO_PUBLIC_DEMO_MODE === 'true';

// Identité fixe du visiteur : UUID v4 valide, relié aux données fictives.
export const DEMO_USER_ID = '00000000-0000-4000-8000-000000000001';
export const DEMO_USER_EMAIL = 'demo@universe.invalid';
