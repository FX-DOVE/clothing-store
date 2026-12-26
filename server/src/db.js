import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import low from 'lowdb';
import FileSync from 'lowdb/adapters/FileSync.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');
const dbPath = path.join(dataDir, 'db.json');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const adapter = new FileSync(dbPath);
const db = low(adapter);

export const DEFAULT_SETTINGS = {
  businessName: 'Vins Fashion',
  tagline: 'Bespoke tailoring, made to measure',
  whatsapp: '',
  location: '',
  instagram: '',
  catalogVersion: '',
};

db.defaults({
  products: [],
  categories: [],
  carts: [],
  orders: [],
  payments: [],
  users: [],
  returns: [],
  expenses: [],
  wishlists: {},
  sentEmails: [],
  requests: [],
  settings: { ...DEFAULT_SETTINGS },
}).write();

export function getDb() {
  db.read();
  return db;
}

/** Public settings (never exposes internal markers). */
export function getSettings() {
  db.read();
  const s = { ...DEFAULT_SETTINGS, ...(db.get('settings').value() || {}) };
  const { catalogVersion, ...pub } = s;
  if (!pub.businessName || !String(pub.businessName).trim()) pub.businessName = DEFAULT_SETTINGS.businessName;
  return pub;
}

const isOldBabyCatalog = (list) =>
  list.length > 0 &&
  list.every((p) => p && /^b\d+$/.test(String(p.id || ''))) ;

export function ensureSeeded(products, categories, seedUsers = [], catalogVersion = 'tailor-v1') {
  db.read();
  if (!db.has('settings').value()) db.set('settings', { ...DEFAULT_SETTINGS }).write();
  const settings = db.get('settings').value() || {};
  const current = db.get('products').value() || [];

  // Replace the catalog when it is empty, still the old NG BABIES (b1..b20) catalog,
  // or was seeded by an older catalog version. Admin-added styles are kept once the
  // tailor catalog has been installed.
  const needsCatalogRefresh =
    current.length === 0 ||
    isOldBabyCatalog(current) ||
    (settings.catalogVersion !== catalogVersion && current.some((p) => /^b\d+$/.test(String(p?.id || ''))));
  if (needsCatalogRefresh) {
    db.set('products', products).write();
    db.set('categories', categories).write();
    db.set('carts', []).write();
    db.set('settings.catalogVersion', catalogVersion).write();
    console.log('Catalog refreshed to', catalogVersion);
  } else if (settings.catalogVersion !== catalogVersion) {
    // Styles were already replaced (e.g. by the admin) — just record the version.
    db.set('settings.catalogVersion', catalogVersion).write();
  }

  const users = db.get('users').value() || [];
  if (users.length === 0 && seedUsers.length) {
    db.set('users', seedUsers).write();
  }
  // Ensure newer collections exist on older db files
  if (!db.has('returns').value()) db.set('returns', []).write();
  if (!db.has('expenses').value()) db.set('expenses', []).write();
  if (!db.has('wishlists').value()) db.set('wishlists', {}).write();
  if (!db.has('sentEmails').value()) db.set('sentEmails', []).write();
  if (!db.has('payments').value()) db.set('payments', []).write();
  if (!db.has('users').value()) db.set('users', seedUsers).write();
  if (!db.has('requests').value()) db.set('requests', []).write();
  // Rebrand: replace the old placeholder business name with Vins Fashion.
  const currentSettings = db.get('settings').value() || {};
  const legacyNames = ['', 'tailor studio', 'ng babies', 'atelier'];
  if (legacyNames.includes(String(currentSettings.businessName || '').trim().toLowerCase())) {
    db.set('settings.businessName', 'Vins Fashion').write();
  }
  const legacyTaglines = ['', 'custom native wear, corporate wear and wedding outfits, sewn to your measurements'];
  if (legacyTaglines.includes(String(currentSettings.tagline || '').trim().toLowerCase())) {
    db.set('settings.tagline', 'Bespoke tailoring, made to measure').write();
  }
}

export function forceSeed(products, categories, seedUsers = []) {
  db.set('products', products).write();
  db.set('categories', categories).write();
  db.set('carts', []).write();
  db.set('orders', []).write();
  db.set('payments', []).write();
  db.set('users', seedUsers).write();
  db.set('returns', []).write();
  db.set('expenses', []).write();
  db.set('wishlists', {}).write();
  db.set('sentEmails', []).write();
  db.set('requests', []).write();
  db.set('settings', { ...DEFAULT_SETTINGS, catalogVersion: 'tailor-v1' }).write();
  console.log('Force-seeded database at', dbPath);
}
