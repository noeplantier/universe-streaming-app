// Filet de sécurité du mode démo : même si un appel contourne le client fictif,
// rien ne doit atteindre Supabase, le backend, ni écrire sur un hôte externe.
import { DEMO_MODE } from './config';

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL ?? 'http://localhost:8000';
const SUPABASE_HOST = /(^|\.)supabase\.(co|in|net)$/i;
const READ_METHODS = ['GET', 'HEAD', 'OPTIONS'];

// Parsing par regex : l'objet URL de React Native n'implémente pas `hostname`.
function hostOf(url: string): string | null {
  const match = /^(?:(?:https?|wss?):)?\/\/(?:[^/?#@]*@)?([^/?#:]+)/i.exec(url);
  return match ? match[1].toLowerCase() : null;
}

export function isBlockedRequest(method: string, url: string): boolean {
  const host = hostOf(url);
  if (!host) return false; // URL relative, data:, blob:
  if (SUPABASE_HOST.test(host) || url.startsWith(BACKEND_URL)) return true;
  if (READ_METHODS.includes(method.toUpperCase())) return false;
  const ownHost = (globalThis as any).location?.hostname;
  return host !== ownHost && host !== 'localhost' && host !== '127.0.0.1';
}

function blockedError(method: string, url: string) {
  return new Error(`[demo] requête bloquée : ${method} ${hostOf(url)}`);
}

// La CSP de Netlify refuse fetch() sur une URI data: (photo ou vidéo choisie
// par le visiteur) : en démo, on la décode sur place, sans requête.
function readDataUri(url: string): Response {
  const comma = url.indexOf(',');
  const meta = url.slice(5, comma);
  const body = url.slice(comma + 1);
  const bytes = meta.endsWith(';base64')
    ? Uint8Array.from(atob(body), c => c.charCodeAt(0))
    : new TextEncoder().encode(decodeURIComponent(body));
  return new Response(new Blob([bytes], { type: meta.split(';')[0] }));
}

function install() {
  const g = globalThis as any;
  if (g.__universeDemoGuard) return;
  g.__universeDemoGuard = true;

  const realFetch = g.fetch;
  if (realFetch) {
    g.fetch = (input: any, init?: any) => {
      const url = String(input?.url ?? input);
      const method = init?.method ?? input?.method ?? 'GET';
      if (url.startsWith('data:') && typeof document !== 'undefined') return Promise.resolve(readDataUri(url));
      if (isBlockedRequest(method, url)) return Promise.reject(blockedError(method, url));
      return realFetch.call(g, input, init);
    };
  }

  const xhr = g.XMLHttpRequest?.prototype;
  if (xhr) {
    const realOpen = xhr.open;
    xhr.open = function (this: any, method: string, url: any, ...rest: any[]) {
      if (isBlockedRequest(method, String(url))) throw blockedError(method, String(url));
      return realOpen.call(this, method, url, ...rest);
    };
  }

  if (g.navigator?.sendBeacon) {
    const realBeacon = g.navigator.sendBeacon.bind(g.navigator);
    g.navigator.sendBeacon = (url: any, data?: any) =>
      isBlockedRequest('POST', String(url)) ? false : realBeacon(url, data);
  }

  const RealSocket = g.WebSocket;
  if (RealSocket) {
    g.WebSocket = class extends RealSocket {
      constructor(url: any, ...rest: any[]) {
        if (isBlockedRequest('GET', String(url))) throw blockedError('WS', String(url));
        super(url, ...rest);
      }
    };
  }
}

if (DEMO_MODE) install();
