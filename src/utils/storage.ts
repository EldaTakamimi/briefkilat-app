import { DEFAULT_TRAP_PATTERNS, LINEAR_SEED_DATA } from '../data/seedData';
import { BriefAgenda, BriefKilatStore } from '../types';

const STORAGE_KEY = 'briefkilat_linear_v4';

function isValidAgenda(item: unknown): item is BriefAgenda {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.code === 'string' &&
    typeof candidate.title === 'string' &&
    (candidate.status === 'SIAP TEMPUR' || candidate.status === 'DRAF') &&
    Array.isArray(candidate.keyFacts) &&
    candidate.keyFacts.length === 3 &&
    typeof candidate.redLine === 'string'
  );
}

export function loadBriefStore(): BriefKilatStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveBriefStore(LINEAR_SEED_DATA);
      return LINEAR_SEED_DATA;
    }

    const parsed = JSON.parse(raw) as Partial<BriefKilatStore>;
    if (!parsed || !Array.isArray(parsed.agendas) || parsed.agendas.length === 0) {
      saveBriefStore(LINEAR_SEED_DATA);
      return LINEAR_SEED_DATA;
    }

    const validAgendas: BriefAgenda[] = parsed.agendas
      .filter(isValidAgenda)
      .map((a) => ({
        ...a,
        context: typeof a.context === 'string' ? a.context : '',
        trapPatterns:
          Array.isArray(a.trapPatterns) && a.trapPatterns.length > 0
            ? a.trapPatterns
            : DEFAULT_TRAP_PATTERNS.map((t) => ({ ...t })),
        drillQuestions: Array.isArray(a.drillQuestions) ? a.drillQuestions : [],
      }));

    if (validAgendas.length === 0) {
      saveBriefStore(LINEAR_SEED_DATA);
      return LINEAR_SEED_DATA;
    }

    const activeExists = validAgendas.some((a) => a.id === parsed.activeAgendaId);
    return {
      agendas: validAgendas,
      activeAgendaId: activeExists ? (parsed.activeAgendaId as string) : validAgendas[0].id,
      preferences: {
        pocketTheme: parsed.preferences?.pocketTheme === 'daylight' ? 'daylight' : 'obsidian',
        pocketFontScale:
          parsed.preferences?.pocketFontScale === 'extra-large' ? 'extra-large' : 'normal',
        drillSoundEnabled: parsed.preferences?.drillSoundEnabled ?? true,
      },
    };
  } catch {
    saveBriefStore(LINEAR_SEED_DATA);
    return LINEAR_SEED_DATA;
  }
}

export function saveBriefStore(store: BriefKilatStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetBriefStoreToSeed(): BriefKilatStore {
  const fresh = structuredClone(LINEAR_SEED_DATA);
  saveBriefStore(fresh);
  return fresh;
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function getNextBriefCode(agendas: BriefAgenda[]): string {
  let maxNum = 0;
  agendas.forEach((a) => {
    const match = a.code.match(/BRF-(\d+)/i);
    if (match) {
      const n = parseInt(match[1], 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  });
  return `BRF-${String(maxNum + 1).padStart(2, '0')}`;
}

export function formatWhatsAppExecutiveBrief(agenda: BriefAgenda): string {
  const lines: string[] = [];
  lines.push(`*BRIEFKILAT [${agenda.code}] — ${agenda.title}*`);
  lines.push(`Status: ${agenda.status}`);
  lines.push('');
  lines.push('*3 FAKTA KUNCI:*');
  agenda.keyFacts.forEach((fact, idx) => {
    lines.push(`0${idx + 1}. ${fact.trim() || '- Belum diisi -'}`);
  });
  lines.push('');
  lines.push('*JANGAN SEBUT (RED LINE):*');
  lines.push(`⚠️ ${agenda.redLine.trim() || '- Tidak ada catatan -'}`);
  return lines.join('\n');
}

export function playSoftCompletionChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14); // A5

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.46);
  } catch {
    // Ignore audio context restrictions if blocked by browser policy
  }
}
