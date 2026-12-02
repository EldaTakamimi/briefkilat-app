export type SessionStatus = 'Draf' | 'Siap Tayang';

export type ActiveTab = 'agenda' | 'message-house' | 'bridging' | 'mode-saku';

export type PocketTheme = 'light' | 'high-contrast-dark';

export type PocketFontSize = 'normal' | 'large';

export interface BridgingQA {
  id: string;
  trapQuestion: string;
  bridgePhrase: string;
  safeAnswer: string;
}

export interface InterviewLog {
  id: string;
  timestamp: string;
  mediaOutlets: string;
  quotedPoints: string;
}

export interface DoorstopSession {
  id: string;
  title: string;
  context: string;
  status: SessionStatus;
  updatedAt: string;
  umbrellaMessage: string;
  pillars: [string, string, string];
  redLines: string[];
  qaCards: BridgingQA[];
  interviewLogs: InterviewLog[];
}

export interface BriefKilatPreferences {
  pocketTheme: PocketTheme;
  pocketFontSize: PocketFontSize;
}

export interface BriefKilatStore {
  sessions: DoorstopSession[];
  activeSessionId: string;
  preferences: BriefKilatPreferences;
}

export const BRIDGE_PRESETS: string[] = [
  'Yang paling penting untuk dipahami publik adalah...',
  'Fokus utama kami saat ini adalah...',
  'Data resmi menunjukkan bahwa...',
  'Komitmen kami sejak awal adalah memastikan bahwa...',
  'Izinkan saya meluruskan konteksnya terlebih dahulu bahwa...',
];
