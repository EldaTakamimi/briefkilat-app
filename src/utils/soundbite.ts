export type SoundbiteTier = 'empty' | 'short' | 'ideal' | 'long';

export interface SoundbiteAnalysis {
  wordCount: number;
  seconds: number;
  formattedSeconds: string;
  tier: SoundbiteTier;
  label: string;
}

export function analyzeSoundbite(text: string): SoundbiteAnalysis {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      wordCount: 0,
      seconds: 0,
      formattedSeconds: '0.0',
      tier: 'empty',
      label: 'Belum diisi',
    };
  }

  const words = trimmed.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const seconds = wordCount / 2.2;
  const formattedSeconds = seconds.toFixed(1);

  if (seconds < 10) {
    return {
      wordCount,
      seconds,
      formattedSeconds,
      tier: 'short',
      label: 'Terlalu Singkat',
    };
  }

  if (seconds <= 22) {
    return {
      wordCount,
      seconds,
      formattedSeconds,
      tier: 'ideal',
      label: 'Durasi Ideal TV/Medsos',
    };
  }

  return {
    wordCount,
    seconds,
    formattedSeconds,
    tier: 'long',
    label: 'Terlalu Panjang, Risiko Terpotong',
  };
}
