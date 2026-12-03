import { DEFAULT_TRAPS, SEED_BRIEFS_STATE } from '../data/seedBriefs';
import { Brief, BriefKilatAppState, LanguageCode, TrapPattern } from '../types/brief';

const STORAGE_KEY = 'briefkilat_principal_v5';

const VALID_LANGUAGES: LanguageCode[] = ['id', 'en', 'ru', 'ja', 'zh'];

function isValidBrief(item: unknown): item is Brief {
  if (!item || typeof item !== 'object') return false;
  const c = item as Record<string, unknown>;
  return (
    typeof c.id === 'string' &&
    typeof c.code === 'string' &&
    typeof c.title === 'string' &&
    (c.status === 'SIAP TEMPUR' || c.status === 'DRAF') &&
    Array.isArray(c.facts) &&
    c.facts.length === 3 &&
    Boolean(c.redLine && typeof (c.redLine as { text?: unknown }).text === 'string')
  );
}

export function loadAppState(): BriefKilatAppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveAppState(SEED_BRIEFS_STATE);
      return SEED_BRIEFS_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<BriefKilatAppState>;
    if (!parsed || !Array.isArray(parsed.briefs) || parsed.briefs.length === 0) {
      saveAppState(SEED_BRIEFS_STATE);
      return SEED_BRIEFS_STATE;
    }

    const validBriefs: Brief[] = parsed.briefs.filter(isValidBrief).map((b) => ({
      ...b,
      contextTag: typeof b.contextTag === 'string' ? b.contextTag : '',
      redLine: {
        text: b.redLine.text,
        isLocked: typeof b.redLine.isLocked === 'boolean' ? b.redLine.isLocked : true,
      },
    }));

    if (validBriefs.length === 0) {
      saveAppState(SEED_BRIEFS_STATE);
      return SEED_BRIEFS_STATE;
    }

    const trapsByBriefId: Record<string, TrapPattern[]> = {};
    validBriefs.forEach((b) => {
      const existing = parsed.trapsByBriefId?.[b.id];
      trapsByBriefId[b.id] =
        Array.isArray(existing) && existing.length > 0
          ? existing
          : DEFAULT_TRAPS.map((t) => ({ ...t }));
    });

    const activeExists = validBriefs.some((b) => b.id === parsed.activeBriefId);
    const lang = parsed.preferences?.language;

    return {
      briefs: validBriefs,
      activeBriefId: activeExists ? (parsed.activeBriefId as string) : validBriefs[0].id,
      trapsByBriefId,
      preferences: {
        language: VALID_LANGUAGES.includes(lang as LanguageCode)
          ? (lang as LanguageCode)
          : 'id',
        pocketTheme:
          parsed.preferences?.pocketTheme === 'daylight' ? 'daylight' : 'obsidian',
        pocketFontScale:
          parsed.preferences?.pocketFontScale === 'extra-large' ? 'extra-large' : 'normal',
        drillSoundEnabled: parsed.preferences?.drillSoundEnabled ?? true,
      },
    };
  } catch {
    saveAppState(SEED_BRIEFS_STATE);
    return SEED_BRIEFS_STATE;
  }
}

export function saveAppState(state: BriefKilatAppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetAppStateToSeed(): BriefKilatAppState {
  const cloned = structuredClone(SEED_BRIEFS_STATE);
  saveAppState(cloned);
  return cloned;
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function getNextBriefCode(briefs: Brief[]): string {
  let maxNum = 0;
  briefs.forEach((b) => {
    const match = b.code.match(/BRF-(\d+)/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  });
  return `BRF-${String(maxNum + 1).padStart(2, '0')}`;
}

export function formatWhatsAppBrief(brief: Brief): string {
  const lines: string[] = [];
  lines.push(`*BRIEFKILAT [${brief.code}] — ${brief.title}*`);
  lines.push(`Status: ${brief.status}`);
  lines.push('');
  lines.push('*3 FAKTA KUNCI:*');
  brief.facts.forEach((fact) => {
    lines.push(`0${fact.order}. ${fact.text.trim() || '- Belum diisi -'}`);
  });
  lines.push('');
  lines.push('*JANGAN SEBUT (RED LINE):*');
  lines.push(`⚠️ ${brief.redLine.text.trim() || '- Tidak ada catatan -'}`);
  return lines.join('\n');
}

export function playSoftCompletionChime(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.44);
  } catch {
    // Ignore audio context restrictions
  }
}
