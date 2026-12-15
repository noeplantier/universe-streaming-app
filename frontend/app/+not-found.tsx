import { Unmatched } from 'expo-router';
import DemoUnavailable from '@/components/demo/DemoUnavailable';
import { DEMO_MODE } from '@/lib/demo/config';

// Hors démo : écran par défaut d'expo-router, comportement inchangé.
export default DEMO_MODE ? DemoUnavailable : Unmatched;
