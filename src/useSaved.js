import { useSyncExternalStore } from 'react';

const key = 'blitar.savedPlaces';
const subscribe = notify => {
  window.addEventListener('storage', notify);
  window.addEventListener(key, notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener(key, notify);
  };
};
function readSaved() {
  try {
    const values = JSON.parse(localStorage.getItem(key));
    return Array.isArray(values) ? values : [];
  } catch { return []; }
}

export function useSaved() {
  const raw = useSyncExternalStore(subscribe, () => JSON.stringify(readSaved()));
  function toggle(title) {
    const current = readSaved();
    const next = current.includes(title) ? current.filter(entry => entry !== title) : [...current, title];
    localStorage.setItem(key, JSON.stringify(next));
    window.dispatchEvent(new Event(key));
  }
  return [JSON.parse(raw), toggle];
}
