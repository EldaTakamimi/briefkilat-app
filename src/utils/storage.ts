import { SEED_DATA } from '../data/seedData';
import { BriefKilatStore, DoorstopSession } from '../types';

const STORAGE_KEY = 'briefkilat_store_v1';

function isValidSession(item: unknown): item is DoorstopSession {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    (candidate.status === 'Draf' || candidate.status === 'Siap Tayang') &&
    typeof candidate.umbrellaMessage === 'string' &&
    Array.isArray(candidate.pillars) &&
    candidate.pillars.length === 3 &&
    Array.isArray(candidate.redLines) &&
    Array.isArray(candidate.qaCards)
  );
}

export function loadStore(): BriefKilatStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveStore(SEED_DATA);
      return SEED_DATA;
    }

    const parsed = JSON.parse(raw) as Partial<BriefKilatStore>;
    if (!parsed || !Array.isArray(parsed.sessions) || parsed.sessions.length === 0) {
      saveStore(SEED_DATA);
      return SEED_DATA;
    }

    const validSessions: DoorstopSession[] = parsed.sessions
      .filter(isValidSession)
      .map((s) => ({
        ...s,
        context: typeof s.context === 'string' ? s.context : '',
        interviewLogs: Array.isArray(s.interviewLogs) ? s.interviewLogs : [],
      }));

    if (validSessions.length === 0) {
      saveStore(SEED_DATA);
      return SEED_DATA;
    }

    const activeExists = validSessions.some((s) => s.id === parsed.activeSessionId);
    const store: BriefKilatStore = {
      sessions: validSessions,
      activeSessionId: activeExists ? (parsed.activeSessionId as string) : validSessions[0].id,
      preferences: {
        pocketTheme:
          parsed.preferences?.pocketTheme === 'high-contrast-dark' ? 'high-contrast-dark' : 'light',
        pocketFontSize: parsed.preferences?.pocketFontSize === 'large' ? 'large' : 'normal',
      },
    };

    return store;
  } catch {
    saveStore(SEED_DATA);
    return SEED_DATA;
  }
}

export function saveStore(store: BriefKilatStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Abaikan error kuota penyimpanan penuh tanpa menghentikan UI
  }
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function formatShortDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return isoString;
  }
}
