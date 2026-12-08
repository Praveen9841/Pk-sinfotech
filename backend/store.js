import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'analytics.json');

function hasSupabaseConfig() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

async function supabaseRequest(table, options = {}) {
  const baseUrl = process.env.SUPABASE_URL.replace(/\/+$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const query = options.query ? `?${options.query}` : '';

  const response = await fetch(`${baseUrl}/rest/v1/${table}${query}`, {
    method: options.method || 'GET',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
      ...(options.prefer ? { Prefer: options.prefer } : {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Supabase ${table} error (${response.status}): ${text}`);
  }

  if (options.method === 'POST') return null;
  return response.json();
}

async function readLocalStore() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      page_visits: Array.isArray(parsed.page_visits) ? parsed.page_visits : [],
      cart_events: Array.isArray(parsed.cart_events) ? parsed.cart_events : [],
    };
  } catch {
    return { page_visits: [], cart_events: [] };
  }
}

async function writeLocalStore(store) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
}

export async function recordVisit(visit) {
  if (hasSupabaseConfig()) {
    await supabaseRequest('page_visits', {
      method: 'POST',
      prefer: 'return=minimal',
      body: visit,
    });
    return;
  }

  const store = await readLocalStore();
  store.page_visits.unshift({
    id: Date.now(),
    ...visit,
    created_at: new Date().toISOString(),
  });
  store.page_visits = store.page_visits.slice(0, 2000);
  await writeLocalStore(store);
}

export async function recordCartEvent(event) {
  if (hasSupabaseConfig()) {
    await supabaseRequest('cart_events', {
      method: 'POST',
      prefer: 'return=minimal',
      body: event,
    });
    return;
  }

  const store = await readLocalStore();
  store.cart_events.unshift({
    id: Date.now(),
    ...event,
    created_at: new Date().toISOString(),
  });
  store.cart_events = store.cart_events.slice(0, 2000);
  await writeLocalStore(store);
}

export async function getAnalyticsData() {
  if (hasSupabaseConfig()) {
    const [visits, cartEvents] = await Promise.all([
      supabaseRequest('page_visits', {
        query: 'select=id,path,session_id,referrer,created_at&order=created_at.desc&limit=1000',
      }),
      supabaseRequest('cart_events', {
        query: 'select=id,session_id,item_id,item_name,price_label,action,created_at&order=created_at.desc&limit=1000',
      }),
    ]);

    return { visits, cartEvents, storage: 'supabase' };
  }

  const store = await readLocalStore();
  return {
    visits: store.page_visits,
    cartEvents: store.cart_events,
    storage: 'local-json',
  };
}
