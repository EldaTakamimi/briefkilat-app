export type AgendaStatus = 'SIAP TEMPUR' | 'DRAF';

export type MainTab = 'poin-kunci' | 'anti-jebakan' | 'mode-saku';

export type PocketSubMode = 'contekan' | 'latihan';

export type PocketTheme = 'obsidian' | 'daylight';

export type PocketFontScale = 'normal' | 'extra-large';

export type TrapCategory =
  | 'Spekulasi'
  | 'Menyalahkan'
  | 'Angka Belum Pasti'
  | 'Luar Topik';

export interface TrapPattern {
  id: string;
  category: TrapCategory;
  title: string;
  sampleTrap: string;
  pivotFormula: string;
}

export interface DrillQuestion {
  id: string;
  trapCategory: TrapCategory;
  question: string;
  recommendedPivot: string;
}

export interface BriefAgenda {
  id: string;
  code: string;
  title: string;
  context: string;
  status: AgendaStatus;
  updatedAt: string;
  keyFacts: [string, string, string];
  redLine: string;
  trapPatterns: TrapPattern[];
  drillQuestions: DrillQuestion[];
}

export interface BriefPreferences {
  pocketTheme: PocketTheme;
  pocketFontScale: PocketFontScale;
  drillSoundEnabled: boolean;
}

export interface BriefKilatStore {
  agendas: BriefAgenda[];
  activeAgendaId: string;
  preferences: BriefPreferences;
}
