import { DoorstopSession } from '../types';
import { analyzeSoundbite } from './soundbite';

export function formatSessionForWhatsApp(session: DoorstopSession): string {
  const lines: string[] = [];

  lines.push(`*BRIEFKILAT — MATERI DOORSTOP INTERVIEW*`);
  lines.push(`*Agenda:* ${session.title}`);
  if (session.context.trim()) {
    lines.push(`*Konteks:* ${session.context}`);
  }
  lines.push(`*Status:* ${session.status}`);
  lines.push('');

  lines.push(`*1. PESAN PAYUNG UTAMA (WAJIB DIULANG)*`);
  lines.push(session.umbrellaMessage.trim() || '- Belum diisi -');
  lines.push('');

  lines.push(`*2. 3 PILAR BUKTI & DATA PENDUKUNG*`);
  session.pillars.forEach((pillar, idx) => {
    lines.push(`${idx + 1}. ${pillar.trim() || '- Belum diisi -'}`);
  });
  lines.push('');

  lines.push(`*3. ZONA MERAH / RED LINES (DILARANG DIUCAPKAN)*`);
  if (session.redLines.length === 0) {
    lines.push('- Tidak ada catatan red line -');
  } else {
    session.redLines.forEach((item) => {
      lines.push(`• [HINDARI] ${item}`);
    });
  }
  lines.push('');

  lines.push(`*4. TAKTIK BRIDGING & JAWABAN AMAN*`);
  if (session.qaCards.length === 0) {
    lines.push('- Belum ada kartu Q&A -');
  } else {
    session.qaCards.forEach((qa, idx) => {
      const analysis = analyzeSoundbite(qa.safeAnswer);
      lines.push(`${idx + 1}) *Tanya:* "${qa.trapQuestion}"`);
      if (qa.bridgePhrase.trim()) {
        lines.push(`   *Jembatan:* ${qa.bridgePhrase}`);
      }
      lines.push(`   *Jawab (${analysis.formattedSeconds} dtk):* ${qa.safeAnswer}`);
      lines.push('');
    });
  }

  return lines.join('\n').trim();
}
