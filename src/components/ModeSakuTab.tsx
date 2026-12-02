import React, { useEffect, useState } from 'react';
import {
  ArrowRightLeft,
  ChevronDown,
  ClipboardCheck,
  Copy,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sun,
  Trash2,
  Type,
} from 'lucide-react';
import { DoorstopSession, PocketFontSize, PocketTheme } from '../types';
import { analyzeSoundbite } from '../utils/soundbite';
import { formatShortDateTime } from '../utils/storage';

interface ModeSakuTabProps {
  session: DoorstopSession;
  theme: PocketTheme;
  fontSize: PocketFontSize;
  onChangeTheme: (theme: PocketTheme) => void;
  onChangeFontSize: (size: PocketFontSize) => void;
  onOpenLogSheet: () => void;
  onDeleteLog: (logId: string) => void;
  onCopyWhatsApp: (session: DoorstopSession) => void;
}

const REHEARSAL_SECONDS = 60;

export const ModeSakuTab: React.FC<ModeSakuTabProps> = ({
  session,
  theme,
  fontSize,
  onChangeTheme,
  onChangeFontSize,
  onOpenLogSheet,
  onDeleteLog,
  onCopyWhatsApp,
}) => {
  const [openQaId, setOpenQaId] = useState<string | null>(
    session.qaCards[0]?.id ?? null,
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(REHEARSAL_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const isDark = theme === 'high-contrast-dark';
  const isLarge = fontSize === 'large';

  useEffect(() => {
    setOpenQaId(session.qaCards[0]?.id ?? null);
  }, [session.id]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const handleToggleTimer = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(REHEARSAL_SECONDS);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(REHEARSAL_SECONDS);
  };

  const progressPercent = ((REHEARSAL_SECONDS - secondsLeft) / REHEARSAL_SECONDS) * 100;

  return (
    <div
      className={`-mx-4 -mt-4 px-4 pt-4 pb-6 min-h-full space-y-4 transition-colors ${
        isDark ? 'bg-[#090D16] text-slate-50' : 'bg-transparent text-slate-900'
      }`}
    >
      {/* Kontrol Baca Cepat: Tema, Ukuran Huruf, Salin WA */}
      <div
        className={`rounded-2xl border p-2.5 flex items-center justify-between gap-2 ${
          isDark
            ? 'bg-slate-900 border-slate-700'
            : 'bg-white border-slate-200'
        }`}
      >
        <div
          className={`flex items-center gap-1 p-1 rounded-xl ${
            isDark ? 'bg-slate-950' : 'bg-slate-100'
          }`}
          role="group"
          aria-label="Tema Mode Saku"
        >
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
            className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              !isDark
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Mode Terang</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('high-contrast-dark')}
            className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isDark
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Gelap Kontras</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onChangeFontSize(isLarge ? 'normal' : 'large')}
            className={`min-h-[40px] inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isDark
                ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
            }`}
            aria-label="Ubah ukuran huruf Mode Saku"
          >
            <Type className="w-3.5 h-3.5" />
            <span>{isLarge ? 'Besar' : 'Normal'}</span>
          </button>

          <button
            type="button"
            onClick={() => onCopyWhatsApp(session)}
            className={`min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl border transition-colors ${
              isDark
                ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
            }`}
            aria-label="Salin ringkasan WhatsApp"
            title="Salin ringkasan WhatsApp"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Timer Latihan 60 Detik */}
      <section
        className={`rounded-2xl border p-3.5 space-y-2.5 ${
          isDark
            ? 'bg-slate-900 border-slate-700'
            : 'bg-slate-900 border-slate-900 text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-300">
              Timer Latihan 60 Detik
            </p>
            <p className="text-2xl font-mono font-bold tracking-tight tabular-nums text-white mt-0.5">
              00:{String(secondsLeft).padStart(2, '0')}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleTimer}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap"
            >
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Jeda</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>{secondsLeft === 0 ? 'Ulangi' : 'Mulai'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleResetTimer}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
              aria-label="Reset timer 60 detik"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              secondsLeft <= 10 ? 'bg-red-500' : 'bg-amber-400'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      {/* Pesan Payung Utama */}
      <section
        className={`rounded-2xl border p-4 space-y-2 ${
          isDark
            ? 'bg-slate-900 border-slate-700'
            : 'bg-white border-slate-200'
        }`}
      >
        <p
          className={`text-xs font-bold ${
            isDark ? 'text-amber-300' : 'text-slate-500'
          }`}
        >
          Pesan Payung Utama (Wajib Diulang)
        </p>
        <p
          className={`font-bold leading-snug ${
            isLarge ? 'text-xl' : 'text-base'
          } ${isDark ? 'text-white' : 'text-slate-900'}`}
        >
          &ldquo;{session.umbrellaMessage || 'Belum ada pesan payung yang diisi.'}&rdquo;
        </p>

        {session.pillars.some((p) => p.trim()) && (
          <div
            className={`pt-3 mt-3 border-t space-y-1.5 ${
              isDark ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <p
              className={`text-xs font-semibold ${
                isDark ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              Poin Data Pendukung
            </p>
            <ul className="space-y-1.5">
              {session.pillars.map((pillar, idx) =>
                pillar.trim() ? (
                  <li
                    key={idx}
                    className={`flex items-start gap-2 leading-snug ${
                      isLarge ? 'text-base' : 'text-sm'
                    } ${isDark ? 'text-slate-200' : 'text-slate-700'}`}
                  >
                    <span
                      className={`font-mono text-xs font-bold pt-0.5 tabular-nums shrink-0 ${
                        isDark ? 'text-amber-300' : 'text-slate-500'
                      }`}
                    >
                      0{idx + 1}.
                    </span>
                    <span>{pillar}</span>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        )}
      </section>

      {/* Kotak Peringatan Red Lines */}
      <section
        className={`rounded-2xl border p-4 space-y-2.5 ${
          isDark
            ? 'bg-red-950/60 border-red-500/70 text-red-50'
            : 'bg-red-50 border-red-300 text-red-950'
        }`}
      >
        <div className="flex items-center gap-2">
          <ShieldAlert
            className={`w-4 h-4 shrink-0 ${isDark ? 'text-red-300' : 'text-red-600'}`}
          />
          <h3
            className={`text-sm font-bold ${isDark ? 'text-red-200' : 'text-red-800'}`}
          >
            Red Lines — Dilarang Diucapkan
          </h3>
        </div>

        {session.redLines.length === 0 ? (
          <p className={`text-xs ${isDark ? 'text-red-200/80' : 'text-red-700'}`}>
            Tidak ada catatan Red Line pada sesi ini.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {session.redLines.map((line, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-2 font-medium leading-snug ${
                  isLarge ? 'text-base' : 'text-sm'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold pt-1 shrink-0 ${
                    isDark ? 'text-red-300' : 'text-red-600'
                  }`}
                >
                  ✕
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Accordion Pertanyaan Bridging Sekali Ketuk */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3
            className={`text-sm font-bold ${
              isDark ? 'text-slate-200' : 'text-slate-900'
            }`}
          >
            Kartu Bridging Cepat ({session.qaCards.length})
          </h3>
          <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Ketuk pertanyaan untuk buka jawaban
          </span>
        </div>

        {session.qaCards.length === 0 ? (
          <div
            className={`rounded-2xl border p-4 text-xs ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-slate-400'
                : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            Belum ada kartu bridging pada agenda ini.
          </div>
        ) : (
          <div className="space-y-2">
            {session.qaCards.map((qa, index) => {
              const isOpen = openQaId === qa.id;
              const analysis = analyzeSoundbite(qa.safeAnswer);

              return (
                <div
                  key={qa.id}
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isDark
                      ? isOpen
                        ? 'bg-slate-900 border-amber-400/70'
                        : 'bg-slate-900 border-slate-800'
                      : isOpen
                        ? 'bg-white border-slate-900'
                        : 'bg-white border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenQaId(isOpen ? null : qa.id)}
                    className="w-full min-h-[52px] px-4 py-3 flex items-start justify-between gap-3 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold pt-0.5 tabular-nums shrink-0 ${
                          isDark ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        Q{String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-bold leading-snug ${
                          isLarge ? 'text-base' : 'text-sm'
                        } ${isDark ? 'text-white' : 'text-slate-900'}`}
                      >
                        {qa.trapQuestion}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      } ${isDark ? 'text-slate-300' : 'text-slate-500'}`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className={`px-4 pb-4 pt-2 border-t space-y-2.5 ${
                        isDark ? 'border-slate-800' : 'border-slate-100'
                      }`}
                    >
                      {qa.bridgePhrase && (
                        <div
                          className={`rounded-xl border px-3 py-2 flex items-start gap-2 ${
                            isDark
                              ? 'bg-amber-950/50 border-amber-400/50 text-amber-200'
                              : 'bg-amber-50 border-amber-200 text-amber-950'
                          }`}
                        >
                          <ArrowRightLeft
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isDark ? 'text-amber-300' : 'text-amber-600'
                            }`}
                          />
                          <span
                            className={`font-semibold leading-snug ${
                              isLarge ? 'text-base' : 'text-xs'
                            }`}
                          >
                            {qa.bridgePhrase}
                          </span>
                        </div>
                      )}

                      <p
                        className={`leading-relaxed font-medium ${
                          isLarge ? 'text-lg' : 'text-sm'
                        } ${isDark ? 'text-slate-100' : 'text-slate-800'}`}
                      >
                        {qa.safeAnswer}
                      </p>

                      <div
                        className={`text-xs font-mono tabular-nums ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Estimasi baca: {analysis.formattedSeconds} detik · {analysis.wordCount} kata
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Aksi Catat Log Wawancara & Riwayat Log */}
      <section className="pt-2 space-y-3">
        <button
          type="button"
          onClick={onOpenLogSheet}
          className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-transform active:scale-[0.98] ${
            isDark
              ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Catat Log Wawancara</span>
        </button>

        <div
          className={`rounded-2xl border p-4 space-y-2.5 ${
            isDark
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <h3
              className={`text-sm font-bold ${
                isDark ? 'text-slate-100' : 'text-slate-900'
              }`}
            >
              Riwayat Log Wawancara ({session.interviewLogs.length})
            </h3>
          </div>

          {session.interviewLogs.length === 0 ? (
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Belum ada log wawancara tercatat untuk sesi ini.
            </p>
          ) : (
            <div className="space-y-2">
              {session.interviewLogs.map((log) => (
                <div
                  key={log.id}
                  className={`rounded-xl border p-3 space-y-1 text-xs ${
                    isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-200'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`font-bold ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {log.mediaOutlets}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteLog(log.id)}
                      className={`p-0.5 shrink-0 ${
                        isDark
                          ? 'text-slate-500 hover:text-red-400'
                          : 'text-slate-400 hover:text-red-600'
                      }`}
                      aria-label="Hapus log wawancara"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="leading-relaxed">{log.quotedPoints}</p>
                  <p
                    className={`text-[11px] tabular-nums ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {formatShortDateTime(log.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
