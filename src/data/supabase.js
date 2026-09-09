const SUPABASE_URL = 'https://hwhrgrpjajwclatukwuh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_WfirsovlK1Ondmd-ABJoWA_XpOFEkke';

export async function sbFetch(path, options = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': options.prefer || '',
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export async function getSettings() {
  const rows = await sbFetch('settings?id=eq.1&select=data');
  return rows?.[0]?.data || null;
}

export async function saveSettings(data) {
  await sbFetch('settings?id=eq.1', {
    method: 'PATCH',
    prefer: 'return=minimal',
    body: JSON.stringify({ data }),
  });
}

export async function getCategories() {
  return await sbFetch('categories?select=*&order=order.asc');
}

export async function insertCategory(cat) {
  return await sbFetch('categories', {
    method: 'POST',
    prefer: 'return=representation',
    body: JSON.stringify(cat),
  });
}

export async function updateCategory(id, data) {
  await sbFetch(`categories?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    prefer: 'return=minimal',
    body: JSON.stringify(data),
  });
}

export async function deleteCategory(id) {
  await sbFetch(`categories?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
}

export async function getItems() {
  return await sbFetch('items?select=*&order=order.asc');
}

export async function insertItem(item) {
  const row = {
    id: item.id,
    category_id: item.categoryId,
    name: item.name,
    description: item.description || '',
    price: item.price,
    image: item.image || '',
    available: item.available ?? true,
    order: item.order ?? 0,
  };
  return await sbFetch('items', {
    method: 'POST',
    prefer: 'return=representation',
    body: JSON.stringify(row),
  });
}

export async function updateItem(id, data) {
  const row = {};
  if (data.name !== undefined) row.name = data.name;
  if (data.description !== undefined) row.description = data.description;
  if (data.price !== undefined) row.price = data.price;
  if (data.image !== undefined) row.image = data.image;
  if (data.available !== undefined) row.available = data.available;
  if (data.categoryId !== undefined) row.category_id = data.categoryId;
  if (data.order !== undefined) row.order = data.order;
  await sbFetch(`items?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    prefer: 'return=minimal',
    body: JSON.stringify(row),
  });
}

export async function deleteItem(id) {
  await sbFetch(`items?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
}
