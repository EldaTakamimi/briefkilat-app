import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  Edit3,
  Hash,
  HelpCircle,
  Plus,
  Scale,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BriefAgenda, TrapPattern } from '../types';
import { SpotlightCard } from './SpotlightCard';

interface AntiJebakanTabProps {
  agenda: BriefAgenda;
  onOpenAddTrap: () => void;
  onOpenEditTrap: (trap: TrapPattern) => void;
  onCopyCue: (text: string) => void;
}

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

export const AntiJebakanTab: React.FC<AntiJebakanTabProps> = ({
  agenda,
  onOpenAddTrap,
  onOpenEditTrap,
  onCopyCue,
}) => {
  const [selectedTrapId, setSelectedTrapId] = useState<string | null>(null);
  const [selectedFacts, setSelectedFacts] = useState<number[]>([0]);

  useEffect(() => {
    setSelectedTrapId(null);
    setSelectedFacts([0]);
  }, [agenda.id]);

  const activeTrap = selectedTrapId
    ? agenda.trapPatterns.find((t) => t.id === selectedTrapId) ?? null
    : null;

  const toggleFactSelection = (idx: number) => {
    setSelectedFacts((prev) => {
      if (prev.includes(idx)) {
        if (prev.length === 1) return prev; // Keep at least 1 fact selected
        return prev.filter((i) => i !== idx);
      }
      return [...prev, idx].sort((a, b) => a - b);
    });
  };

  const composedCue = activeTrap
    ? [
        activeTrap.pivotFormula.trim(),
        ...selectedFacts.map((idx) => agenda.keyFacts[idx]?.trim()).filter(Boolean),
      ].join(' ')
    : '';

  const getTrapIcon = (category: TrapPattern['category']) => {
    switch (category) {
      case 'Spekulasi':
        return <HelpCircle className="w-4 h-4" strokeWidth={1.5} />;
      case 'Menyalahkan':
        return <Scale className="w-4 h-4" strokeWidth={1.5} />;
      case 'Angka Belum Pasti':
        return <Hash className="w-4 h-4" strokeWidth={1.5} />;
      default:
        return <Compass className="w-4 h-4" strokeWidth={1.5} />;
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      <motion.div
        variants={itemVariants}
        className="flex items-start justify-between gap-2"
      >
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent leading-tight">
            Anti-Jebakan
          </h1>
          <p className="text-xs text-[#8A8F98] mt-0.5">
            Ketuk pola jebakan untuk membuka Pivot Builder dinamis.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAddTrap}
          className="min-h-[36px] inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white hover:bg-white/[0.08] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} />
          <span>Tambah Jurus</span>
        </button>
      </motion.div>

      {/* 2x2 Linear Bento Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-2.5">
        {agenda.trapPatterns.map((trap) => {
          const isGlowing = activeTrap?.id === trap.id;
          return (
            <SpotlightCard
              key={trap.id}
              asButton
              onClick={() => {
                setSelectedTrapId(trap.id);
                setSelectedFacts([0]);
              }}
              spotlightColor="rgba(245, 158, 11, 0.22)"
              className={`min-h-[132px] p-4 flex flex-col justify-between transition-all ${
                isGlowing
                  ? '!border-[#F59E0B]/70 shadow-[0_0_26px_-6px_rgba(245,158,11,0.45)]'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span
                  className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-colors ${
                    isGlowing
                      ? 'bg-[#F59E0B]/20 border-[#F59E0B]/50 text-[#F59E0B]'
                      : 'bg-[#F59E0B]/10 border-[#F59E0B]/25 text-[#F59E0B]'
                  }`}
                >
                  {getTrapIcon(trap.category)}
                </span>
                <ArrowUpRight
                  className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isGlowing ? 'text-[#F59E0B]' : 'text-[#8A8F98]'
                  }`}
                  strokeWidth={1.5}
                />
              </div>

              <div className="mt-3 space-y-1">
                <p className="text-sm font-semibold text-white tracking-tight leading-snug">
                  {trap.title}
                </p>
                <p className="text-[11px] text-[#8A8F98] italic leading-snug line-clamp-2">
                  &ldquo;{trap.sampleTrap}&rdquo;
                </p>
              </div>
            </SpotlightCard>
          );
        })}
      </motion.div>

      {/* Subtle Guidance Card */}
      <motion.div variants={itemVariants}>
        <SpotlightCard className="p-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F59E0B]">
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Pivot Builder Multi-Fakta</span>
              </div>
              <p className="text-xs text-[#8A8F98] leading-snug">
                Pilih satu atau beberapa fakta dari <span className="text-white font-medium">{agenda.code}</span> untuk merangkai kalimat siap ucap.
              </p>
            </div>
            {agenda.trapPatterns[0] && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTrapId(agenda.trapPatterns[0].id);
                  setSelectedFacts([0]);
                }}
                className="min-h-[36px] rounded-xl bg-white/[0.06] border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-white hover:bg-white/[0.12] transition-colors whitespace-nowrap shrink-0"
              >
                Buka
              </button>
            )}
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Interactive Pivot Builder Drawer */}
      <AnimatePresence>
        {activeTrap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#050506]/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Pivot Builder ${activeTrap.title}`}
            onClick={() => setSelectedTrapId(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0.96 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[430px] rounded-t-3xl bg-[#0F1012] border-t border-white/[0.18] border-x border-white/[0.08] max-h-[88vh] flex flex-col overflow-hidden"
            >
              <div className="pt-2.5 pb-1 flex justify-center">
                <div className="w-9 h-1 rounded-full bg-white/[0.14]" aria-hidden="true" />
              </div>

              <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 px-2.5 py-0.5 text-[10px] font-semibold text-[#F59E0B] shrink-0">
                    Pivot Builder
                  </span>
                  <h2 className="text-sm font-bold text-white truncate">
                    {activeTrap.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTrapId(null)}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-[#8A8F98] hover:bg-white/[0.06] hover:text-white transition-colors"
                  aria-label="Tutup Pivot Builder"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-5 space-y-4 overflow-y-auto">
                {/* Trap Prompt */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#08090A] p-3.5 space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8A8F98]">
                    Pancingan Wartawan
                  </p>
                  <p className="text-sm text-white/90 italic leading-snug">
                    &ldquo;{activeTrap.sampleTrap}&rdquo;
                  </p>
                </div>

                {/* Pivot Formula */}
                <div className="rounded-2xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 p-3.5 space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                    Kalimat Pembelok (Pivot)
                  </p>
                  <p className="text-xs font-medium text-amber-50 leading-relaxed">
                    {activeTrap.pivotFormula}
                  </p>
                </div>

                {/* Multi-select Fact Pills */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A8F98]">
                      Pilih Fakta Rujukan (Bisa &gt;1)
                    </span>
                    <span className="font-mono text-[10px] text-[#10B981] tabular-nums">
                      {selectedFacts.length} dipilih
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((idx) => {
                      const isSelected = selectedFacts.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => toggleFactSelection(idx)}
                          className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl border font-mono text-xs font-semibold transition-all ${
                            isSelected
                              ? 'bg-[#10B981]/18 border-[#10B981]/50 text-[#10B981]'
                              : 'bg-white/[0.03] border-white/[0.08] text-[#8A8F98] hover:text-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" strokeWidth={2} />}
                          <span>Fakta 0{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dynamic Composed Ready-to-Speak Cue */}
                <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/[0.07] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#10B981]">
                      Kalimat Siap Ucap ({agenda.code})
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyCue(composedCue)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-white/80 hover:text-white transition-colors"
                    >
                      <Copy className="w-3 h-3" strokeWidth={1.5} />
                      <span>Salin</span>
                    </button>
                  </div>
                  <p className="text-sm font-medium text-white leading-relaxed">
                    &ldquo;{composedCue}&rdquo;
                  </p>
                </div>

                {/* Red Line Guardrail */}
                {agenda.redLine.trim() && (
                  <div className="rounded-2xl bg-[#EF4444]/10 border border-[#EF4444]/35 p-3 flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#EF4444] mt-0.5 shrink-0" strokeWidth={1.5} />
                    <p className="text-xs text-red-100 leading-snug">
                      <span className="font-semibold text-[#EF4444]">JANGAN SEBUT:</span>{' '}
                      {agenda.redLine}
                    </p>
                  </div>
                )}

                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = activeTrap;
                      setSelectedTrapId(null);
                      onOpenEditTrap(target);
                    }}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white hover:bg-white/[0.08] transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} />
                    <span>Edit Jurus</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTrapId(null)}
                    className="flex-1 min-h-[44px] rounded-2xl bg-[#5E6AD2] hover:bg-[#6B77DF] px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
