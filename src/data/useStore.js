import { useState, useEffect, useCallback } from 'react';
import { defaultSettings, defaultCategories, defaultItems } from './defaultMenu';

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function useStore() {
  const [settings, setSettingsState] = useState(() => loadFromStorage('qr_settings', defaultSettings));
  const [categories, setCategoriesState] = useState(() => loadFromStorage('qr_categories', defaultCategories));
  const [items, setItemsState] = useState(() => loadFromStorage('qr_items', defaultItems));

  const setSettings = useCallback((updater) => {
    setSettingsState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveToStorage('qr_settings', next);
      return next;
    });
  }, []);

  const setCategories = useCallback((updater) => {
    setCategoriesState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveToStorage('qr_categories', next);
      return next;
    });
  }, []);

  const setItems = useCallback((updater) => {
    setItemsState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveToStorage('qr_items', next);
      return next;
    });
  }, []);

  // Categories CRUD
  const addCategory = (cat) => {
    const newCat = { ...cat, id: 'cat-' + Date.now(), order: categories.length };
    setCategories(prev => [...prev, newCat]);
    return newCat;
  };

  const updateCategory = (id, data) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
  };

  const deleteCategory = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    setItems(prev => prev.filter(i => i.categoryId !== id));
  };

  // Items CRUD
  const addItem = (item) => {
    const catItems = items.filter(i => i.categoryId === item.categoryId);
    const newItem = { ...item, id: 'item-' + Date.now(), order: catItems.length, available: true };
    setItems(prev => [...prev, newItem]);
    return newItem;
  };

  const updateItem = (id, data) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
  };

  const deleteItem = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const toggleItemAvailability = (id) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, available: !i.available } : i));
  };

  const resetToDefaults = () => {
    setSettings(defaultSettings);
    setCategories(defaultCategories);
    setItems(defaultItems);
  };

  return {
    settings, setSettings,
    categories, setCategories,
    items, setItems,
    addCategory, updateCategory, deleteCategory,
    addItem, updateItem, deleteItem, toggleItemAvailability,
    resetToDefaults,
  };
}
