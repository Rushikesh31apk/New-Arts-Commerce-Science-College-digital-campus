/**
 * Central cached data loader for all JSON content files in /data/.
 */
const cache = new Map();

export async function loadJson(name) {
  if (cache.has(name)) {
    return cache.get(name);
  }
  const res = await fetch(`data/${name}.json`);
  if (!res.ok) {
    throw new Error(`Failed to load data/${name}.json (HTTP ${res.status})`);
  }
  const data = await res.json();
  cache.set(name, data);
  return data;
}

export async function loadAllDatasets() {
  const names = [
    'college',
    'leadership',
    'staff',
    'departments',
    'courses',
    'fees',
    'notices',
    'events',
    'academic-calendar',
    'documents',
    'faq',
    'contact',
  ];
  const entries = await Promise.all(names.map(async (n) => [n, await loadJson(n)]));
  return Object.fromEntries(entries);
}
