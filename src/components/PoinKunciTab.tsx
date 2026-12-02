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
import { BriefAgenda } from '../types';
import { SpotlightCard } from './SpotlightCard';

interface PoinKunciTabProps {
  agenda: BriefAgenda;
  onUpdateAgenda: (updater: (agenda: BriefAgenda) => BriefAgenda) => void;
  onOpenNewAgenda: () => void;
  onCopyWhatsApp: () => void;
}

const OPTIMAL_MAX_CHARS = 80;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export const PoinKunciTab: React.FC<PoinKunciTabProps> = ({
  agenda,
  onUpdateAgenda,
  onOpenNewAgenda,
  onCopyWhatsApp,
}) => {
  const [savedJustNow, setSavedJustNow] = useState(false);
  const [isRedLineUnlocked, setIsRedLineUnlocked] = useState(false);
  const timerRef = useRef<number | null>(null);

  const triggerAutoSave = () => {
    setSavedJustNow(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setSavedJustNow(false);
    }, 2000);
  };

  const handleFactChange = (index: 0 | 1 | 2, value: string) => {
    onUpdateAgenda((prev) => {
      const nextFacts: [string, string, string] = [...prev.keyFacts] as [
        string,
        string,
        string,
      ];
      nextFacts[index] = value;
      return {
        ...prev,
        keyFacts: nextFacts,
        updatedAt: new Date().toISOString(),
      };
    });
    triggerAutoSave();
  };

  const handleRedLineChange = (value: string) => {
    if (!isRedLineUnlocked) return;
    onUpdateAgenda((prev) => ({
      ...prev,
      redLine: value,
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
      {/* Screen Header + Auto-Save Status */}
      <motion.div
        variants={itemVariants}
        className="flex items-start justify-between gap-2"
      >
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent leading-tight">
            Poin Kunci
          </h1>
          <p className="text-xs text-[#8A8F98] mt-0.5">
            Input cepat 30 detik · Pemicu ingatan tanpa hafalan.
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors shrink-0 ${
            savedJustNow
              ? 'bg-[#10B981]/12 border-[#10B981]/35 text-[#10B981]'
              : 'bg-white/[0.03] border-white/[0.08] text-[#8A8F98]'
          }`}
        >
          <Check className="w-3 h-3" strokeWidth={1.5} />
          <span>{savedJustNow ? 'Tersimpan · Baru saja' : 'Tersimpan'}</span>
        </span>
      </motion.div>

      {/* Section A: 3 Jangkar Fakta Utama */}
      <motion.section variants={itemVariants} className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#8A8F98]">
            3 Jangkar Fakta Utama
          </h2>
          <span className="font-mono text-[10px] text-[#10B981] tabular-nums">
            Optimal &lt; {OPTIMAL_MAX_CHARS} karakter
          </span>
        </div>

        <div className="space-y-2.5">
          {([0, 1, 2] as const).map((idx) => {
            const text = agenda.keyFacts[idx];
            const charCount = text.length;
            const isOptimal = charCount <= OPTIMAL_MAX_CHARS;
            const ratio = Math.min(100, (charCount / OPTIMAL_MAX_CHARS) * 100);

            return (
              <SpotlightCard
                key={idx}
                spotlightColor="rgba(16, 185, 129, 0.16)"
              >
                <div className="p-3.5 space-y-2.5">
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-[11px] font-bold text-[#10B981] bg-[#10B981]/12 border border-[#10B981]/30 rounded-lg px-2 py-0.5 tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>

                    <div className="flex-1 min-w-0">
                      <label htmlFor={`linear-fact-${idx}`} className="sr-only">
                        Jangkar Fakta {idx + 1}
                      </label>
                      <textarea
                        id={`linear-fact-${idx}`}
                        rows={2}
                        value={text}
                        onChange={(e) => handleFactChange(idx, e.target.value)}
                        placeholder={`Ketik jangkar fakta ${idx + 1} singkat & padat...`}
                        className="w-full resize-none border-0 bg-transparent p-0 text-sm font-medium text-white leading-snug placeholder:text-[#8A8F98]/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Subtle Visual Conciseness Meter */}
                  <div className="flex items-center gap-2.5 pl-10">
                    <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          charCount === 0
                            ? 'bg-white/20'
                            : isOptimal
                              ? 'bg-[#10B981]'
                              : 'bg-[#F59E0B]'
                        }`}
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                    <span
                      className={`font-mono text-[10px] tabular-nums shrink-0 ${
                        charCount === 0
                          ? 'text-[#8A8F98]'
                          : isOptimal
                            ? 'text-[#10B981]'
                            : 'text-[#F59E0B]'
                      }`}
                    >
                      {charCount}/{OPTIMAL_MAX_CHARS}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </motion.section>

      {/* Section B: 1 Pantangan Keras — JANGAN SEBUT (With Safety Lock/Unlock Switch) */}
      <motion.section variants={itemVariants} className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#EF4444]" strokeWidth={1.5} />
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[#EF4444]">
              1 Pantangan Keras — JANGAN SEBUT
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsRedLineUnlocked((prev) => !prev)}
            className={`min-h-[30px] inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
              isRedLineUnlocked
                ? 'bg-[#EF4444]/15 border-[#EF4444]/40 text-[#EF4444]'
                : 'bg-white/[0.04] border-white/[0.1] text-[#8A8F98] hover:text-white'
            }`}
            aria-pressed={isRedLineUnlocked}
          >
            {isRedLineUnlocked ? (
              <>
                <Unlock className="w-3 h-3" strokeWidth={1.5} />
                <span>Terbuka</span>
              </>
            ) : (
              <>
                <Lock className="w-3 h-3" strokeWidth={1.5} />
                <span>Terkunci</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-2xl bg-[#EF4444]/10 border border-[#EF4444]/35 p-4 space-y-2 transition-colors">
          <textarea
            id="linear-red-line"
            rows={2}
            readOnly={!isRedLineUnlocked}
            value={agenda.redLine}
            onChange={(e) => handleRedLineChange(e.target.value)}
            placeholder="Buka kunci di kanan atas untuk menyunting batas merah..."
            aria-label="1 Pantangan Keras JANGAN SEBUT"
            className={`w-full resize-none rounded-xl border px-3 py-2 text-sm font-medium leading-snug focus:outline-none transition-colors ${
              isRedLineUnlocked
                ? 'border-[#EF4444]/45 bg-[#08090A]/80 text-white placeholder:text-[#8A8F98]/50'
                : 'border-transparent bg-transparent px-0 py-0.5 text-red-100/95 cursor-default select-text'
            }`}
          />
          {!isRedLineUnlocked && (
            <p className="text-[11px] text-[#EF4444]/80">
              Brankas terkunci agar Red Line tidak terubah tidak sengaja. Ketuk &ldquo;Terkunci&rdquo; untuk edit.
            </p>
          )}
        </div>
      </motion.section>

      {/* Bottom Quick-Action Strip */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 gap-2.5 pt-1"
      >
        <button
          type="button"
          onClick={onOpenNewAgenda}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/[0.08] border-t-white/[0.15] linear-card px-3 py-2.5 text-xs font-semibold text-white hover:border-white/[0.2] active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-[#5E6AD2]" strokeWidth={1.5} />
          <span>+ Agenda Baru</span>
        </button>

        <button
          type="button"
          onClick={onCopyWhatsApp}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#5E6AD2] hover:bg-[#6B77DF] px-3 py-2.5 text-xs font-semibold text-white active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Salin ke WhatsApp</span>
        </button>
      </motion.div>
    </motion.div>
  );
};
