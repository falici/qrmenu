import { useState, useEffect, useCallback } from 'react';
import { defaultSettings, defaultCategories, defaultItems } from './defaultMenu';
import * as sb from './supabase';

// Convert DB row (snake_case) to app format (camelCase)
function rowToItem(row) {
  return {
    id: row.id,
    categoryId: row.category_id,
    name: row.name,
    description: row.description,
    price: row.price,
    image: row.image,
    available: row.available,
    order: row.order,
  };
}

export function useStore() {
  const [settings, setSettingsState] = useState(defaultSettings);
  const [categories, setCategoriesState] = useState([]);
  const [items, setItemsState] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load all data from Supabase on mount
  useEffect(() => {
    async function load() {
      try {
        const [dbSettings, dbCats, dbItems] = await Promise.all([
          sb.getSettings(),
          sb.getCategories(),
          sb.getItems(),
        ]);
        if (dbSettings) setSettingsState(dbSettings);
        if (dbCats) setCategoriesState(dbCats);
        if (dbItems) setItemsState(dbItems.map(rowToItem));
      } catch (e) {
        setError('Veritabanına bağlanılamadı: ' + e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Settings
  const setSettings = useCallback(async (updater) => {
    setSettingsState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      sb.saveSettings(next).catch(console.error);
      return next;
    });
  }, []);

  // Categories CRUD
  const addCategory = async (cat) => {
    const newCat = { ...cat, id: 'cat-' + Date.now(), order: categories.length };
    await sb.insertCategory(newCat);
    setCategoriesState(prev => [...prev, newCat]);
    return newCat;
  };

  const updateCategory = async (id, data) => {
    await sb.updateCategory(id, data);
    setCategoriesState(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
  };

  const deleteCategory = async (id) => {
    await sb.deleteCategory(id);
    setCategoriesState(prev => prev.filter(c => c.id !== id));
    setItemsState(prev => prev.filter(i => i.categoryId !== id));
  };

  // Items CRUD
  const addItem = async (item) => {
    const catItems = items.filter(i => i.categoryId === item.categoryId);
    const newItem = { ...item, id: 'item-' + Date.now(), order: catItems.length, available: true };
    await sb.insertItem(newItem);
    setItemsState(prev => [...prev, newItem]);
    return newItem;
  };

  const updateItem = async (id, data) => {
    await sb.updateItem(id, data);
    setItemsState(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
  };

  const deleteItem = async (id) => {
    await sb.deleteItem(id);
    setItemsState(prev => prev.filter(i => i.id !== id));
  };

  const toggleItemAvailability = async (id) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    await updateItem(id, { available: !item.available });
  };

  const resetToDefaults = async () => {
    await sb.saveSettings(defaultSettings);
    setSettingsState(defaultSettings);
  };

  return {
    settings, setSettings,
    categories,
    items,
    loading, error,
    addCategory, updateCategory, deleteCategory,
    addItem, updateItem, deleteItem, toggleItemAvailability,
    resetToDefaults,
  };
}
