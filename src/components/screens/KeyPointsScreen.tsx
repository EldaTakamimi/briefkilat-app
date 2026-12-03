import React, { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Lock,
  Plus,
  ShieldAlert,
  Unlock,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppTranslation } from '../../i18n/appTranslations';
import { Brief } from '../../types/brief';
import { SpotlightCard } from '../ui/SpotlightCard';

interface KeyPointsScreenProps {
  brief: Brief;
  t: AppTranslation;
  onUpdateBrief: (updater: (brief: Brief) => Brief) => void;
  onOpenNewBrief: () => void;
  onCopyWhatsApp: () => void;
}

const OPTIMAL_CHARS = 85;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const KeyPointsScreen: React.FC<KeyPointsScreenProps> = ({
  brief,
  t,
  onUpdateBrief,
  onOpenNewBrief,
  onCopyWhatsApp,
}) => {
  const [savedJustNow, setSavedJustNow] = useState(false);
  const timerRef = useRef<number | null>(null);

  const triggerAutoSave = () => {
    setSavedJustNow(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setSavedJustNow(false);
    }, 1800);
  };

  const handleFactChange = (index: 0 | 1 | 2, text: string) => {
    onUpdateBrief((prev) => {
      const nextFacts = [...prev.facts] as Brief['facts'];
      nextFacts[index] = { ...nextFacts[index], text };
      return {
        ...prev,
        facts: nextFacts,
        updatedAt: new Date().toISOString(),
      };
    });
    triggerAutoSave();
  };

  const handleToggleLock = () => {
    onUpdateBrief((prev) => ({
      ...prev,
      redLine: { ...prev.redLine, isLocked: !prev.redLine.isLocked },
    }));
  };

  const handleRedLineChange = (text: string) => {
    if (brief.redLine.isLocked) return;
    onUpdateBrief((prev) => ({
      ...prev,
      redLine: { ...prev.redLine, text },
      updatedAt: new Date().toISOString(),
    }));
    triggerAutoSave();
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Header + Auto-Save Indicator */}
      <motion.div
        variants={itemVariants}
        className="flex items-start justify-between gap-2"
      >
        <div>
          <h1 className="text-[24px] font-bold bg-gradient-to-b from-[#F7F8F8] to-[#9CA3AF] bg-clip-text text-transparent">
            {t.keyPoints.title}
          </h1>
          <p className="text-xs text-[#9CA3AF] mt-1">{t.keyPoints.subtitle}</p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border transition-colors shrink-0 ${
            savedJustNow
              ? 'bg-[#10B981]/12 border-[#10B981]/32 text-[#10B981]'
              : 'bg-[#0F1012] border-white/[0.08] text-[#9CA3AF]'
          }`}
        >
          <Check className="w-3 h-3" strokeWidth={1.5} />
          <span>{savedJustNow ? t.keyPoints.savedNow : t.keyPoints.saved}</span>
        </span>
      </motion.div>

      {/* Section A: 3 Jangkar Fakta Utama */}
      <motion.section variants={itemVariants} className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
            {t.keyPoints.factsSection}
          </h2>
          <span className="font-mono text-xs text-[#10B981] tabular-nums">
            {t.keyPoints.optimalHint}
          </span>
        </div>

        <div className="space-y-3">
          {([0, 1, 2] as const).map((idx) => {
            const fact = brief.facts[idx];
            const len = fact.text.length;
            const isOptimal = len <= OPTIMAL_CHARS;
            const ratio = Math.min(100, (len / OPTIMAL_CHARS) * 100);

            return (
              <SpotlightCard
                key={fact.id}
                spotlightColor="rgba(16, 185, 129, 0.16)"
                accentBarColor="#10B981"
              >
                <div className="p-4 pl-5 space-y-2.5">
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#10B981] bg-[#10B981]/12 border border-[#10B981]/32 rounded-[8px] px-2 py-0.5 tabular-nums shrink-0 mt-0.5">
                      0{fact.order}
                    </span>

                    <div className="flex-1 min-w-0">
                      <label htmlFor={fact.id} className="sr-only">
                        Fact {fact.order}
                      </label>
                      <textarea
                        id={fact.id}
                        rows={2}
                        value={fact.text}
                        onChange={(e) => handleFactChange(idx, e.target.value)}
                        placeholder={t.keyPoints.factPlaceholder}
                        className="w-full resize-none border-0 bg-transparent p-0 text-[15px] font-medium text-[#F7F8F8] leading-snug placeholder:text-[#6B7280] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Conciseness Meter */}
                  <div className="flex items-center gap-3 pl-10">
                    <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          len === 0
                            ? 'bg-white/20'
                            : isOptimal
                              ? 'bg-[#10B981]'
                              : 'bg-[#F59E0B]'
                        }`}
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        len === 0
                          ? 'text-[#6B7280]'
                          : isOptimal
                            ? 'text-[#10B981]'
                            : 'text-[#F59E0B]'
                      }`}
                    >
                      {len}/{OPTIMAL_CHARS}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </motion.section>

      {/* Section B: 1 Pantangan Keras — JANGAN SEBUT */}
      <motion.section variants={itemVariants} className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-[#EF4444]" strokeWidth={1.5} />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#EF4444]">
              {t.keyPoints.redLineSection}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleLock}
            className={`min-h-[32px] inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors ${
              brief.redLine.isLocked
                ? 'bg-[#15171A] border-white/[0.1] text-[#9CA3AF] hover:text-[#F7F8F8]'
                : 'bg-[#EF4444]/15 border-[#EF4444]/38 text-[#EF4444]'
            }`}
            aria-pressed={!brief.redLine.isLocked}
          >
            {brief.redLine.isLocked ? (
              <>
                <Lock className="w-3 h-3" strokeWidth={1.5} />
                <span>{t.keyPoints.locked}</span>
              </>
            ) : (
              <>
                <Unlock className="w-3 h-3" strokeWidth={1.5} />
                <span>{t.keyPoints.unlocked}</span>
              </>
            )}
          </button>
        </div>

        <div
          className="relative overflow-hidden rounded-[22px] p-4 space-y-2 transition-colors"
          style={{
            backgroundColor: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.38)',
            boxShadow:
              'inset 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 16px 36px -12px rgba(239, 68, 68, 0.22)',
          }}
        >
          <div
            className="pointer-events-none absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#EF4444]"
            aria-hidden="true"
          />

          <div className="pl-2 space-y-1.5">
            <textarea
              id="brief-red-line"
              rows={2}
              readOnly={brief.redLine.isLocked}
              value={brief.redLine.text}
              onChange={(e) => handleRedLineChange(e.target.value)}
              placeholder={t.keyPoints.redLinePlaceholder}
              aria-label={t.keyPoints.redLineSection}
              className={`w-full resize-none rounded-[10px] border text-[15px] font-medium leading-snug focus:outline-none transition-colors ${
                brief.redLine.isLocked
                  ? 'border-transparent bg-transparent p-0 text-[#F7F8F8] cursor-default'
                  : 'border-[#EF4444]/45 bg-[#08090A]/80 px-3 py-2 text-[#F7F8F8] placeholder:text-[#6B7280]'
              }`}
            />

            {brief.redLine.isLocked && (
              <p className="text-xs text-[#EF4444]/85">{t.keyPoints.lockHint}</p>
            )}
          </div>
        </div>
      </motion.section>

      {/* Bottom Quick-Action Strip */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={onOpenNewBrief}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[10px] specular-surface-1 px-3 py-2.5 text-xs font-semibold text-[#F7F8F8] hover:border-white/[0.16] active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-[#5E6AD2]" strokeWidth={1.5} />
          <span>{t.keyPoints.newAgenda}</span>
        </button>

        <button
          type="button"
          onClick={onCopyWhatsApp}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#5E6AD2] hover:bg-[#6B77DF] px-3 py-2.5 text-xs font-semibold text-white active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{t.keyPoints.copySummaryWa}</span>
        </button>
      </motion.div>
    </motion.div>
  );
};
