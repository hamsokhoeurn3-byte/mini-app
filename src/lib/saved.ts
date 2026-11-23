const SAVED_KEY = 'tos-travel-saved';

export function getSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function toggleSaved(id: string): boolean {
  const saved = getSavedIds();
  if (saved.includes(id)) {
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved.filter((s) => s !== id)));
    return false;
  } else {
    localStorage.setItem(SAVED_KEY, JSON.stringify([...saved, id]));
    return true;
  }
}

export function isSaved(id: string): boolean {
  return getSavedIds().includes(id);
}

const SAVED_CALLBACKS: (() => void)[] = [];

export function subscribeSaved(cb: () => void): () => void {
  SAVED_CALLBACKS.push(cb);
  return () => {
    const i = SAVED_CALLBACKS.indexOf(cb);
    if (i >= 0) SAVED_CALLBACKS.splice(i, 1);
  };
}

export function notifySavedChange() {
  SAVED_CALLBACKS.forEach((cb) => cb());
}
