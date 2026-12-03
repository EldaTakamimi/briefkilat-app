import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Lock,
  Moon,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Shuffle,
  Sun,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppTranslation } from '../../i18n/appTranslations';
import {
  Brief,
  PocketFontScale,
  PocketSubMode,
  PocketTheme,
  TrapPattern,
} from '../../types/brief';
import { playSoftCompletionChime } from '../../utils/storage';
import { SpotlightCard } from '../ui/SpotlightCard';

interface PocketModeScreenProps {
  brief: Brief;
  traps: TrapPattern[];
  subMode: PocketSubMode;
  theme: PocketTheme;
  fontScale: PocketFontScale;
  soundEnabled: boolean;
  t: AppTranslation;
  onChangeSubMode: (mode: PocketSubMode) => void;
  onChangeTheme: (theme: PocketTheme) => void;
  onChangeFontScale: (scale: PocketFontScale) => void;
  onToggleSound: () => void;
  onUrgencyChange: (isUrgentFinal3s: boolean) => void;
}

const DRILL_DURATION_MS = 15000;
const SVG_RADIUS = 50;
const SVG_CIRCUMFERENCE = 2 * Math.PI * SVG_RADIUS;

const PocketModeScreen: React.FC<PocketModeScreenProps> = ({
  brief,
  traps,
  subMode,
  theme,
  fontScale,
  soundEnabled,
  t,
  onChangeSubMode,
  onChangeTheme,
  onChangeFontScale,
  onToggleSound,
  onUrgencyChange,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingMs, setRemainingMs] = useState(DRILL_DURATION_MS);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isHoldingFacts, setIsHoldingFacts] = useState(false);

  const endTimestampRef = useRef<number>(0);
  const chimePlayedRef = useRef<boolean>(false);

  const isDaylight = subMode === 'cue-5s' && theme === 'daylight';
  const isExtraLarge = fontScale === 'extra-large';

  const drillPool = useMemo(() => {
    if (traps.length > 0) return traps;
    return [
      {
        id: 'fallback-trap',
        category: 'spekulasi' as const,
        label: t.trapRouter.categories.spekulasi,
        sampleQuestion: 'Bagaimana kalau masalah ini terulang minggu depan?',
        pivotPhrase: 'Yang sudah terverifikasi berjalan saat ini adalah:',
        recommendedFactOrder: 1 as const,
      },
    ];
  }, [traps, t]);

  useEffect(() => {
    setCurrentIdx(0);
    setRemainingMs(DRILL_DURATION_MS);
    setIsRunning(false);
    setIsFinished(false);
    setIsHoldingFacts(false);
    chimePlayedRef.current = false;
  }, [brief.id]);

  useEffect(() => {
    if (!isRunning) return;

    endTimestampRef.current = performance.now() + remainingMs;
    const interval = window.setInterval(() => {
      const nextRemaining = Math.max(0, endTimestampRef.current - performance.now());
      setRemainingMs(nextRemaining);
      if (nextRemaining <= 0) {
        setIsRunning(false);
        setIsFinished(true);
        if (soundEnabled && !chimePlayedRef.current) {
          chimePlayedRef.current = true;
          playSoftCompletionChime();
        }
      }
    }, 50);

    return () => window.clearInterval(interval);
  }, [isRunning, soundEnabled]);

  const secondsFloat = remainingMs / 1000;
  const isUrgentFinal3s =
    subMode === 'drill-15s' && secondsFloat <= 3.0 && (isRunning || isFinished);

  useEffect(() => {
    onUrgencyChange(isUrgentFinal3s);
    return () => onUrgencyChange(false);
  }, [isUrgentFinal3s, onUrgencyChange]);

  const activeTrap = drillPool[currentIdx % drillPool.length];
  const formattedTime = `${secondsFloat.toFixed(1)}s`;
  const strokeDashoffset = SVG_CIRCUMFERENCE * (1 - remainingMs / DRILL_DURATION_MS);

  const getRingColor = () => {
    if (secondsFloat > 6) return '#5E6AD2';
    if (secondsFloat > 3.0) return '#F59E0B';
    return '#EF4444';
  };

  const handleStartPause = () => {
    if (remainingMs <= 0) {
      chimePlayedRef.current = false;
      setRemainingMs(DRILL_DURATION_MS);
      setIsFinished(false);
      setIsRunning(true);
      return;
    }
    setIsFinished(false);
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsFinished(false);
    chimePlayedRef.current = false;
    setRemainingMs(DRILL_DURATION_MS);
  };

  const handleNextQuestion = () => {
    setIsRunning(false);
    setIsFinished(false);
    chimePlayedRef.current = false;
    setRemainingMs(DRILL_DURATION_MS);
    setIsHoldingFacts(false);

    if (drillPool.length <= 1) return;
    let next = Math.floor(Math.random() * drillPool.length);
    if (next === currentIdx % drillPool.length) {
      next = (currentIdx + 1) % drillPool.length;
    }
    setCurrentIdx(next);
  };

  return (
    <div
      className={`-mx-4 -mt-4 px-4 pt-4 pb-8 min-h-[calc(100dvh-132px)] space-y-4 transition-colors duration-200 ${
        isDaylight ? 'bg-white text-[#08090A]' : 'bg-transparent text-[#F7F8F8]'
      }`}
    >
      {/* Segmented Sliding Pill (layoutId="pocketSubTab") */}
      <div
        className={`relative grid grid-cols-2 p-1 rounded-full border ${
          isDaylight
            ? 'bg-neutral-100 border-neutral-200'
            : 'bg-[#0F1012] border-white/[0.08]'
        }`}
        role="tablist"
        aria-label={t.nav.pocketMode}
      >
        {(
          [
            { id: 'cue-5s', label: t.pocketMode.cue5s },
            { id: 'drill-15s', label: t.pocketMode.drill15s },
          ] as { id: PocketSubMode; label: string }[]
        ).map((tab) => {
          const active = subMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                onChangeSubMode(tab.id);
                if (tab.id === 'cue-5s') {
                  setIsRunning(false);
                }
              }}
              className={`relative z-10 min-h-[38px] rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'text-white'
                  : isDaylight
                    ? 'text-neutral-600 hover:text-neutral-900'
                    : 'text-[#9CA3AF] hover:text-[#F7F8F8]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="pocketSubTab"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className={`absolute inset-0 rounded-full -z-10 ${
                    isDaylight
                      ? 'bg-[#08090A]'
                      : 'bg-[#10B981]/25 border border-[#10B981]/45 shadow-[0_0_20px_-4px_rgba(16,185,129,0.5)]'
                  }`}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SUB-MODE A: CONTEKAN 5 DETIK */}
      {subMode === 'cue-5s' && (
        <div className="space-y-4">
          {/* Animated 5-Second Visual Scan Progress Bar */}
          <div className="space-y-1.5 px-0.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className={isDaylight ? 'text-neutral-500' : 'text-[#9CA3AF]'}>
                {t.pocketMode.glanceTag} · {brief.code}
              </span>
              <span className="text-[#10B981]">{t.pocketMode.scanTarget}</span>
            </div>
            <div
              className={`h-1 w-full rounded-full overflow-hidden ${
                isDaylight ? 'bg-neutral-200' : 'bg-white/[0.08]'
              }`}
            >
              <motion.div
                key={`${brief.id}-${subMode}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 5, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#10B981] rounded-full"
              />
            </div>
          </div>

          {/* Theme & Font Scale Controls */}
          <div
            className={`flex items-center justify-between gap-2 rounded-[16px] border p-1.5 ${
              isDaylight
                ? 'bg-neutral-50 border-neutral-200'
                : 'specular-surface-1'
            }`}
          >
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onChangeTheme('obsidian')}
                className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  !isDaylight
                    ? 'bg-[#F7F8F8] text-[#08090A] font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{t.pocketMode.obsidianLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('daylight')}
                className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  isDaylight
                    ? 'bg-[#08090A] text-white font-semibold'
                    : 'text-[#9CA3AF] hover:text-[#F7F8F8]'
                }`}
              >
                <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{t.pocketMode.daylightLabel}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onChangeFontScale(isExtraLarge ? 'normal' : 'extra-large')
              }
              className={`min-h-[34px] inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                isDaylight
                  ? 'border-neutral-200 bg-white text-[#08090A] hover:bg-neutral-100'
                  : 'border-white/[0.1] bg-[#15171A] text-[#F7F8F8] hover:bg-white/[0.08]'
              }`}
            >
              <Type className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={1.5} />
              <span>
                {isExtraLarge ? t.pocketMode.textLarge : t.pocketMode.textNormal}
              </span>
            </button>
          </div>

          {/* 3 Key Facts — Zero Edit Buttons */}
          <section className="space-y-3">
            {brief.facts.map((fact) => (
              <div
                key={fact.id}
                className={`relative overflow-hidden rounded-[16px] border p-4 pl-5 flex items-start gap-3 transition-colors ${
                  isDaylight
                    ? 'bg-white border-neutral-200 shadow-xs'
                    : 'specular-surface-1'
                }`}
              >
                <div
                  className="pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#10B981]"
                  aria-hidden="true"
                />
                <span
                  className={`font-mono text-xs font-bold rounded-[8px] px-2 py-0.5 tabular-nums shrink-0 mt-0.5 border ${
                    isDaylight
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-[#10B981]/12 text-[#10B981] border-[#10B981]/32'
                  }`}
                >
                  0{fact.order}
                </span>
                <p
                  className={`font-bold tracking-tight leading-snug ${
                    isExtraLarge ? 'text-xl' : 'text-base'
                  } ${isDaylight ? 'text-[#08090A]' : 'text-[#F7F8F8]'}`}
                >
                  {fact.text.trim() || '—'}
                </p>
              </div>
            ))}
          </section>

          {/* High-Contrast Crimson JANGAN SEBUT Warning Box */}
          <section
            className={`relative overflow-hidden rounded-[22px] border p-4 pl-5 space-y-2 ${
              isDaylight
                ? 'bg-red-50 border-red-300 text-red-950'
                : 'text-[#F7F8F8]'
            }`}
            style={
              isDaylight
                ? undefined
                : {
                    backgroundColor: 'rgba(239, 68, 68, 0.12)',
                    borderColor: 'rgba(239, 68, 68, 0.38)',
                    boxShadow:
                      'inset 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 16px 36px -12px rgba(239, 68, 68, 0.24)',
                  }
            }
          >
            <div
              className="pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#EF4444]"
              aria-hidden="true"
            />
            <div className="flex items-center gap-2">
              <ShieldAlert
                className={`w-4 h-4 shrink-0 ${
                  isDaylight ? 'text-red-600' : 'text-[#EF4444]'
                }`}
                strokeWidth={1.5}
              />
              <span
                className={`text-xs font-bold tracking-wider uppercase ${
                  isDaylight ? 'text-red-700' : 'text-[#EF4444]'
                }`}
              >
                {t.pocketMode.redLineTitle}
              </span>
            </div>
            <p
              className={`font-bold leading-snug ${
                isExtraLarge ? 'text-lg' : 'text-[15px]'
              } ${isDaylight ? 'text-red-950' : 'text-[#F7F8F8]'}`}
            >
              {brief.redLine.text.trim() || '—'}
            </p>
          </section>
        </div>
      )}

      {/* SUB-MODE B: LATIHAN 15 DETIK */}
      {subMode === 'drill-15s' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-0.5">
            <div>
              <h2 className="text-base font-bold text-[#F7F8F8]">
                {t.pocketMode.drillTitle}
              </h2>
              <p className="text-xs text-[#9CA3AF]">{t.pocketMode.drillSubtitle}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleSound}
                className={`min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-[10px] border transition-colors ${
                  soundEnabled
                    ? 'bg-[#5E6AD2]/15 border-[#5E6AD2]/40 text-[#5E6AD2]'
                    : 'bg-[#15171A] border-white/[0.08] text-[#9CA3AF]'
                }`}
                aria-label="Toggle timer sound"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <VolumeX className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
              <span className="font-mono text-xs text-[#9CA3AF] tabular-nums">
                {(currentIdx % drillPool.length) + 1}/{drillPool.length}
              </span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrap.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard
                spotlightColor={
                  isUrgentFinal3s
                    ? 'rgba(239, 68, 68, 0.24)'
                    : 'rgba(94, 106, 210, 0.22)'
                }
                className="p-5 space-y-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{
                      backgroundColor: 'rgba(245, 158, 11, 0.12)',
                      border: '1px solid rgba(245, 158, 11, 0.32)',
                      color: '#F59E0B',
                    }}
                  >
                    {t.trapRouter.categories[activeTrap.category]}
                  </span>

                  {/* Animated Voice-Wave Equalizer Bars while Running */}
                  <div className="flex items-center gap-1 h-4" aria-hidden="true">
                    {[0.6, 1, 0.45, 0.85, 0.55].map((scale, barIdx) => (
                      <motion.span
                        key={barIdx}
                        animate={
                          isRunning
                            ? { scaleY: [0.25, scale, 0.35, 0.95, 0.3] }
                            : { scaleY: 0.25 }
                        }
                        transition={
                          isRunning
                            ? {
                                duration: 0.75,
                                repeat: Infinity,
                                delay: barIdx * 0.1,
                                ease: 'easeInOut',
                              }
                            : { duration: 0.2 }
                        }
                        className="w-0.5 h-4 origin-center rounded-full bg-[#5E6AD2]"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-base font-semibold tracking-tight text-[#F7F8F8] leading-snug">
                  &ldquo;{activeTrap.sampleQuestion}&rdquo;
                </p>

                {/* Precision Animated SVG Circular Countdown Ring (15.0s) */}
                <div className="flex flex-col items-center justify-center py-1">
                  <motion.div
                    animate={isUrgentFinal3s ? { scale: [1, 1.03, 1] } : { scale: 1 }}
                    transition={
                      isUrgentFinal3s
                        ? { duration: 0.7, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                    }
                    className="relative w-36 h-36 flex items-center justify-center"
                  >
                    <svg
                      className="w-full h-full -rotate-90"
                      viewBox="0 0 120 120"
                      aria-hidden="true"
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r={SVG_RADIUS}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r={SVG_RADIUS}
                        fill="none"
                        stroke={getRingColor()}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={SVG_CIRCUMFERENCE}
                        strokeDashoffset={strokeDashoffset}
                        style={{ transition: 'stroke 250ms ease' }}
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span
                        className={`font-mono text-2xl font-bold tracking-tight tabular-nums ${
                          secondsFloat > 6
                            ? 'text-[#F7F8F8]'
                            : secondsFloat > 3.0
                              ? 'text-[#F59E0B]'
                              : 'text-[#EF4444]'
                        }`}
                      >
                        {formattedTime}
                      </span>
                      <span className="font-mono text-[11px] text-[#9CA3AF] mt-0.5">
                        {isFinished
                          ? t.pocketMode.statusDone
                          : isRunning
                            ? t.pocketMode.statusSpeaking
                            : t.pocketMode.statusReady}
                      </span>
                    </div>
                  </motion.div>

                  {isFinished && (
                    <div
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.12)',
                        border: '1px solid rgba(16, 185, 129, 0.32)',
                        color: '#10B981',
                      }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{t.pocketMode.doneBadge}</span>
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="grid grid-cols-[auto_1fr_1.2fr] gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[10px] border border-white/[0.1] bg-[#15171A] text-[#F7F8F8] hover:bg-white/[0.08] transition-colors"
                    aria-label="Reset timer"
                  >
                    <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                  </button>

                  <button
                    type="button"
                    onClick={handleStartPause}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#5E6AD2] hover:bg-[#6B77DF] px-3 py-2.5 text-xs font-semibold text-white active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    {isRunning ? (
                      <>
                        <Pause className="w-4 h-4" strokeWidth={1.5} />
                        <span>{t.pocketMode.pause}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" strokeWidth={1.5} />
                        <span>
                          {remainingMs <= 0 ? t.pocketMode.repeat : t.pocketMode.start}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-white/[0.1] bg-[#15171A] px-3 py-2.5 text-xs font-medium text-[#F7F8F8] hover:bg-white/[0.08] active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <Shuffle className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} />
                    <span>{t.pocketMode.nextQuestion}</span>
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>

          {/* Hold-to-Reveal Blurred 3 Facts Card */}
          <div className="rounded-[16px] specular-surface-1 p-4 space-y-3">
            <button
              type="button"
              onPointerDown={() => setIsHoldingFacts(true)}
              onPointerUp={() => setIsHoldingFacts(false)}
              onPointerLeave={() => setIsHoldingFacts(false)}
              onPointerCancel={() => setIsHoldingFacts(false)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') setIsHoldingFacts(true);
              }}
              onKeyUp={() => setIsHoldingFacts(false)}
              onBlur={() => setIsHoldingFacts(false)}
              className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[10px] border px-3.5 py-2 text-xs font-semibold transition-all select-none touch-none ${
                isHoldingFacts
                  ? 'bg-[#10B981]/18 border-[#10B981]/40 text-[#10B981]'
                  : 'bg-[#15171A] border-white/[0.1] text-[#F7F8F8] hover:border-white/[0.18]'
              }`}
            >
              {isHoldingFacts ? (
                <Eye className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Lock className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.5} />
              )}
              <span>
                {isHoldingFacts
                  ? t.pocketMode.revealingFacts
                  : t.pocketMode.holdToReveal}
              </span>
            </button>

            <div
              className={`space-y-2 transition-all duration-200 select-none ${
                isHoldingFacts ? 'blur-0 opacity-100' : 'blur-[6px] opacity-55'
              }`}
              aria-hidden={!isHoldingFacts}
            >
              <p className="text-xs font-medium text-[#F59E0B]">
                {t.pocketMode.recommendedPivot}: &ldquo;{activeTrap.pivotPhrase}&rdquo;
              </p>
              {brief.facts.map((fact) => (
                <div key={fact.id} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-[#10B981] tabular-nums shrink-0">
                    0{fact.order}
                  </span>
                  <p className="text-xs text-[#F7F8F8] leading-snug">{fact.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PocketModeScreen;
