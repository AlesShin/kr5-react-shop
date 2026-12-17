import { useEffect, useState } from 'react';

const key = 'dualstack.kr5.preferences';
const defaults = { cart: [], favorites: [], theme: 'dark', promo: false };

function savedIds(value) {
  return Array.isArray(value) ? [...new Set(value.filter(id => Number.isInteger(id) && id > 0))] : [];
}

function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && typeof saved === 'object') {
      return {
        cart: savedIds(saved.cart),
        favorites: savedIds(saved.favorites),
        theme: saved.theme === 'light' ? 'light' : 'dark',
        promo: saved.promo === true
      };
    }
  } catch {
    return defaults;
  }
  return defaults;
}

export function usePreferences() {
  const [preferences, setPreferences] = useState(readPreferences);
  useEffect(() => {
    document.documentElement.dataset.theme = preferences.theme;
    document.querySelector('meta[name="theme-color"]').content = preferences.theme === 'light' ? '#eeece7' : '#14141a';
    try {
      localStorage.setItem(key, JSON.stringify(preferences));
    } catch {
      // The current tab can still use the preferences when storage is unavailable.
    }
  }, [preferences]);
  return [preferences, setPreferences];
}
