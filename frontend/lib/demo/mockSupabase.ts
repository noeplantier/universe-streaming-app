// Imite le sous-ensemble de supabase-js utilisé par l'app, entièrement en mémoire.
// Aucune requête réseau ; les modifications vivent dans sessionStorage.
import { DEMO_USER_EMAIL, DEMO_USER_ID } from './config';
import { createSeed, type Db, type Row } from './mockData';

const STORAGE_KEY = 'universe_demo_db_v1';

const same = (a: any, b: any) => a === b || (a != null && b != null && String(a) === String(b));
const copy = <T>(value: T): T => JSON.parse(JSON.stringify(value));
const newId = () =>
  'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => ((Math.random() * 16) | 0).toString(16));

function likeRegex(pattern: string, insensitive: boolean): RegExp {
  const source = String(pattern)
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/%/g, '.*')
    .replace(/_/g, '.');
  return new RegExp(`^${source}$`, insensitive ? 'i' : '');
}

function parseList(value: any): any[] {
  if (Array.isArray(value)) return value;
  return String(value).replace(/^\(|\)$/g, '').split(',').map(v => v.trim()).filter(Boolean);
}

function test(row: Row, column: string, op: string, value: any): boolean {
  const current = row[column];
  switch (op) {
    case 'eq':       return same(current, value);
    case 'neq':      return !same(current, value);
    case 'gt':       return current > value;
    case 'gte':      return current >= value;
    case 'lt':       return current < value;
    case 'lte':      return current <= value;
    case 'in':       return parseList(value).some(v => same(current, v));
    case 'like':     return current != null && likeRegex(value, false).test(String(current));
    case 'ilike':    return current != null && likeRegex(value, true).test(String(current));
    case 'is':       return String(current ?? null) === String(value);
    case 'contains': return Array.isArray(current) && parseList(value).every(v => current.includes(v));
    case 'overlaps': return Array.isArray(current) && parseList(value).some(v => current.includes(v));
    default:         return true;
  }
}

type Result = { data: any; error: any; count: number | null; status: number; statusText: string };
const ok = (data: any, count: number | null = null): Result => ({ data, error: null, count, status: 200, statusText: 'OK' });
const fail = (code: string, message: string): Result =>
  ({ data: null, error: { code, message, details: '', hint: '' }, count: null, status: 400, statusText: 'Error' });

export function createDemoClient() {
  const seed = createSeed();
  let db: Db = seed;
  try {
    const saved = globalThis.sessionStorage?.getItem(STORAGE_KEY);
    if (saved) db = { ...seed, ...JSON.parse(saved) };
  } catch {}

  const persist = () => {
    try {
      // Les URL blob: meurent au rechargement : inutile de les conserver.
      globalThis.sessionStorage?.setItem(
        STORAGE_KEY,
        JSON.stringify(db, (_key, v) => (typeof v === 'string' && v.startsWith('blob:') ? '' : v)),
      );
    } catch {}
  };

  const base = (name: string): Row[] => (db[name] ??= []);
  const findById = (name: string, id: any) => base(name).find(r => same(r.id, id));

  const leaderboard = () =>
    [...base('cinephile_profiles')]
      .sort((a, b) => b.xp - a.xp)
      .map((c, i) => {
        const p = findById('profiles', c.user_id);
        return {
          ...c, rank: i + 1, score: c.xp, level: 1 + Math.floor(c.xp / 300),
          title: c.xp > 900 ? 'Ambassadeur cinéma' : c.xp > 400 ? 'Curateur' : 'Explorateur indé',
          display_name: p?.display_name ?? 'Cinéphile', avatar_url: p?.avatar_url ?? null,
        };
      });

  const views: Record<string, () => Row[]> = {
    leaderboard,
    v_leaderboard: leaderboard,
    v_user_critiques: () =>
      base('critiques').map(c => {
        const w = findById('works', c.work_id);
        return { ...c, work_title: w?.title ?? c.film_title, work_genre: w?.genre ?? '—' };
      }),
    community_posts_enriched: () =>
      base('community_posts').map(p => ({ ...p, profiles: findById('profiles', p.user_id) ?? null })),
  };

  // Relations imbriquées du select : `reels:reel_id(...)` ou `friends(...)`.
  function embed(row: Row, columns: string): Row {
    const relations = columns.matchAll(/(\w+)(?::(\w+))?\(/g);
    for (const [, relation, foreignKey] of relations) {
      if (relation in row) continue;
      const key = foreignKey
        ?? (relation === 'profiles' ? ('profile_id' in row ? 'profile_id' : 'user_id') : `${relation.replace(/s$/, '')}_id`);
      row[relation] = findById(relation, row[key]) ?? null;
    }
    return row;
  }

  class Query implements PromiseLike<Result> {
    private op: 'select' | 'insert' | 'update' | 'upsert' | 'delete' = 'select';
    private payload: any = null;
    private conflict = ['id'];
    private ignoreDuplicates = false;
    private filters: ((row: Row) => boolean)[] = [];
    private orders: { column: string; ascending: boolean }[] = [];
    private start = 0;
    private end = Number.POSITIVE_INFINITY;
    private columns = '*';
    private returning = false;
    private counting = false;
    private headOnly = false;
    private cardinality: 'many' | 'single' | 'maybe' = 'many';

    constructor(private table: string) {}

    select(columns = '*', options: { count?: string; head?: boolean } = {}) {
      this.columns = columns;
      this.returning = true;
      this.counting = !!options.count;
      this.headOnly = !!options.head;
      return this;
    }
    insert(rows: any) { this.op = 'insert'; this.payload = rows; return this; }
    update(patch: any) { this.op = 'update'; this.payload = patch; return this; }
    delete() { this.op = 'delete'; return this; }
    upsert(rows: any, options: { onConflict?: string; ignoreDuplicates?: boolean } = {}) {
      this.op = 'upsert';
      this.payload = rows;
      if (options.onConflict) this.conflict = options.onConflict.split(',').map(c => c.trim());
      this.ignoreDuplicates = !!options.ignoreDuplicates;
      return this;
    }

    private where(column: string, op: string, value: any) {
      this.filters.push(row => test(row, column, op, value));
      return this;
    }
    eq(c: string, v: any)       { return this.where(c, 'eq', v); }
    neq(c: string, v: any)      { return this.where(c, 'neq', v); }
    gt(c: string, v: any)       { return this.where(c, 'gt', v); }
    gte(c: string, v: any)      { return this.where(c, 'gte', v); }
    lt(c: string, v: any)       { return this.where(c, 'lt', v); }
    lte(c: string, v: any)      { return this.where(c, 'lte', v); }
    in(c: string, v: any[])     { return this.where(c, 'in', v); }
    is(c: string, v: any)       { return this.where(c, 'is', v); }
    like(c: string, v: string)  { return this.where(c, 'like', v); }
    ilike(c: string, v: string) { return this.where(c, 'ilike', v); }
    contains(c: string, v: any) { return this.where(c, 'contains', v); }
    overlaps(c: string, v: any) { return this.where(c, 'overlaps', v); }
    filter(c: string, op: string, v: any) { return this.where(c, op, v); }
    not(c: string, op: string, v: any) {
      this.filters.push(row => !test(row, c, op, v));
      return this;
    }
    or(expression: string) {
      const clauses = expression.split(/,(?![^()]*\))/).map(clause => {
        const [column, op, ...rest] = clause.split('.');
        return { column, op, value: rest.join('.') };
      });
      this.filters.push(row => clauses.some(c => test(row, c.column, c.op, c.value)));
      return this;
    }
    // Le code de prod appelle parfois `.match(() => {})` : sans clé, sans effet.
    match(query: any) {
      for (const [column, value] of Object.entries(query ?? {})) this.where(column, 'eq', value);
      return this;
    }

    order(column: string, options: { ascending?: boolean } = {}) {
      this.orders.push({ column, ascending: options.ascending !== false });
      return this;
    }
    limit(n: number) { this.end = this.start + n - 1; return this; }
    range(from: number, to: number) { this.start = from; this.end = to; return this; }
    single() { this.cardinality = 'single'; return this; }
    maybeSingle() { this.cardinality = 'maybe'; return this; }
    returns<_T>() { return this; }
    abortSignal() { return this; }
    throwOnError() { return this; }

    private matches = (row: Row) => this.filters.every(f => f(row));

    private shape(rows: Row[], count: number | null): Result {
      if (this.headOnly) return ok(null, count);
      const output = rows.map(r => embed(copy(r), this.columns));
      if (this.cardinality === 'many') return ok(output, count);
      if (output.length === 1) return ok(output[0], count);
      if (output.length === 0 && this.cardinality === 'maybe') return ok(null, count);
      return fail('PGRST116', `${output.length} ligne(s) au lieu d'une seule`);
    }

    private execute(): Result {
      if (this.op === 'select') {
        const source = views[this.table]?.() ?? base(this.table);
        const rows = source.filter(this.matches);
        rows.sort((a, b) => {
          for (const { column, ascending } of this.orders) {
            const x = a[column], y = b[column];
            if (x === y) continue;
            if (x == null) return 1;
            if (y == null) return -1;
            return (x < y ? -1 : 1) * (ascending ? 1 : -1);
          }
          return 0;
        });
        const page = rows.slice(this.start, this.end === Number.POSITIVE_INFINITY ? undefined : this.end + 1);
        return this.shape(page, this.counting ? rows.length : null);
      }

      const table = base(this.table);
      const incoming: Row[] = [].concat(this.payload ?? []);
      const defaults = () => ({
        id: newId(), created_at: new Date().toISOString(),
        ...(this.table === 'reels' && { status: 'pending', likes_count: 0, views_count: 0 }),
        ...(this.table === 'critiques' && { likes_count: 0 }),
        ...(this.table === 'notifications' && { read: false }),
      });
      let affected: Row[] = [];

      if (this.op === 'insert') {
        affected = incoming.map(row => ({ ...defaults(), ...copy(row) }));
        table.push(...affected);
      } else if (this.op === 'upsert') {
        for (const row of incoming) {
          const existing = table.find(r => this.conflict.every(c => row[c] !== undefined && same(r[c], row[c])));
          if (!existing) {
            const created = { ...defaults(), ...copy(row) };
            table.push(created);
            affected.push(created);
          } else if (!this.ignoreDuplicates) {
            affected.push(Object.assign(existing, copy(row)));
          }
        }
      } else if (this.op === 'update') {
        affected = table.filter(this.matches);
        affected.forEach(r => Object.assign(r, copy(this.payload)));
      } else {
        affected = table.filter(this.matches);
        db[this.table] = table.filter(r => !affected.includes(r));
      }

      persist();
      return this.returning ? this.shape(affected, null) : ok(null);
    }

    then<A = Result, B = never>(
      onFulfilled?: ((value: Result) => A | PromiseLike<A>) | null,
      onRejected?: ((reason: any) => B | PromiseLike<B>) | null,
    ): Promise<A | B> {
      return Promise.resolve()
        .then(() => {
          try { return this.execute(); }
          catch (e: any) { return fail('DEMO', e?.message ?? 'Erreur du client de démonstration'); }
        })
        .then(onFulfilled, onRejected);
    }
    catch<B = never>(onRejected?: ((reason: any) => B | PromiseLike<B>) | null) { return this.then(undefined, onRejected); }
    finally(onFinally?: (() => void) | null) { return this.then().finally(onFinally); }
  }

  const bump = (table: string, key: string, id: any, column: string, delta: number) => {
    const row = base(table).find(r => same(r[key], id));
    if (row) row[column] = Math.max(0, (row[column] ?? 0) + delta);
  };

  const procedures: Record<string, (args: any) => void> = {
    add_xp:                   a => bump('cinephile_profiles', 'user_id', a.p_user_id, 'xp', a.p_xp),
    increment_critique_likes: a => bump('critiques', 'id', a.cid, 'likes_count', a.delta),
    increment_episode_likes:  a => bump('reels', 'id', a.episode_id, 'likes_count', a.delta),
    increment_likes:          a => bump('community_posts', 'id', a.pid, 'likes_count', 1),
    decrement_likes:          a => bump('community_posts', 'id', a.pid, 'likes_count', -1),
  };

  const user = {
    id: DEMO_USER_ID, email: DEMO_USER_EMAIL, aud: 'authenticated', role: 'authenticated',
    app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString(),
  };
  const session = { access_token: 'demo', refresh_token: 'demo', token_type: 'bearer', user };

  const uploads = new Map<string, string>();

  return {
    from: (table: string) => new Query(table),

    rpc(name: string, args: any = {}) {
      const query = new Query('__rpc__');
      procedures[name]?.(args);
      persist();
      return query;
    },

    auth: {
      getSession: async () => ({ data: { session }, error: null }),
      getUser: async () => ({ data: { user }, error: null }),
      signInAnonymously: async () => ({ data: { user, session }, error: null }),
      signOut: async () => ({ error: null }),
      resetPasswordForEmail: async () => ({ data: null, error: { message: 'Indisponible en mode démo.' } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
    },

    storage: {
      from: (bucket: string) => ({
        // Le fichier reste dans le navigateur, le temps de l'onglet.
        upload: async (path: string, body: any, options?: { contentType?: string }) => {
          try {
            const blob = body instanceof Blob ? body : new Blob([body], { type: options?.contentType });
            // Le `#` neutralise les suffixes `?t=…` ajoutés par les écrans.
            uploads.set(`${bucket}/${path}`, `${URL.createObjectURL(blob)}#`);
          } catch {}
          return { data: { path, fullPath: `${bucket}/${path}` }, error: null };
        },
        getPublicUrl: (path: string) => ({
          data: {
            publicUrl: uploads.get(`${bucket}/${path}`)
              ?? (path.startsWith('http') ? path : `https://picsum.photos/seed/${encodeURIComponent(path)}/600/900`),
          },
        }),
        remove: async () => ({ data: [], error: null }),
      }),
    },

    channel: (_name: string) => {
      const channel = {
        on: (..._args: any[]) => channel,
        subscribe: (_callback?: any) => channel,
        unsubscribe: async () => 'ok',
      };
      return channel;
    },
    removeChannel: async (_channel: any) => 'ok',

    functions: { invoke: async (_name: string, _options?: any) => ({ data: null, error: null }) },
  };
}
