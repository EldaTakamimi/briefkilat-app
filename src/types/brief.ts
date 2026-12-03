export type LanguageCode = 'id' | 'en' | 'ru' | 'ja' | 'zh';
export type BriefStatus = 'SIAP TEMPUR' | 'DRAF';
export type TrapCategory = 'spekulasi' | 'menyalahkan' | 'angka' | 'luar_topik';

export type MainTab = 'key-points' | 'trap-router' | 'pocket-mode';
export type PocketSubMode = 'cue-5s' | 'drill-15s';
export type PocketTheme = 'obsidian' | 'daylight';
export type PocketFontScale = 'normal' | 'extra-large';

export interface KeyFact {
  id: string;
  order: 1 | 2 | 3;
  text: string;
}

export interface RedLine {
  text: string;
  isLocked: boolean;
}

export interface Brief {
  id: string;
  code: string; // e.g., "BRF-01"
  title: string;
  contextTag: string;
  status: BriefStatus;
  updatedAt: string;
  facts: [KeyFact, KeyFact, KeyFact];
  redLine: RedLine;
}

export interface TrapPattern {
  id: string;
  category: TrapCategory;
  label: string;
  sampleQuestion: string;
  pivotPhrase: string;
  recommendedFactOrder: 1 | 2 | 3;
  isCustom?: boolean;
}

export interface AppPreferences {
  language: LanguageCode;
  pocketTheme: PocketTheme;
  pocketFontScale: PocketFontScale;
  drillSoundEnabled: boolean;
}

export interface BriefKilatAppState {
  briefs: Brief[];
  activeBriefId: string;
  trapsByBriefId: Record<string, TrapPattern[]>;
  preferences: AppPreferences;
}
