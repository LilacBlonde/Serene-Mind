import { DEFAULT_SETTINGS } from '../defaults';
import type { Draft, PathTextSettings, Point } from '../types';

const STORAGE_KEY = 'pathtext.draft.v1';

export function saveDraft(settings: PathTextSettings, points: Point[]): boolean {
  const draft: Draft = {
    version: 1,
    savedAt: new Date().toISOString(),
    settings,
    points,
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    return true;
  } catch {
    // Private-mode or quota failures shouldn't take the app down.
    return false;
  }
}

export function hasDraft(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

/** Reads and validates a stored draft. Unknown or malformed data yields null. */
export function loadDraft(): Draft | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<Draft>;
    if (!parsed || typeof parsed !== 'object') return null;

    const points = Array.isArray(parsed.points)
      ? parsed.points.filter(
          (p): p is Point =>
            !!p && typeof p === 'object' && Number.isFinite((p as Point).x) && Number.isFinite((p as Point).y),
        )
      : [];

    // Merge over defaults so drafts written by an older build still load.
    const settings: PathTextSettings = { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) };

    return {
      version: 1,
      savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : new Date().toISOString(),
      settings,
      points,
    };
  } catch {
    return null;
  }
}
