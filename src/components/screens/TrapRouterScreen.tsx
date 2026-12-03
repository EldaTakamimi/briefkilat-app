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
import { AppTranslation } from '../../i18n/appTranslations';
import { Brief, TrapPattern } from '../../types/brief';
import { SpotlightCard } from '../ui/SpotlightCard';

interface TrapRouterScreenProps {
  brief: Brief;
  traps: TrapPattern[];
  t: AppTranslation;
  onOpenAddTrap: () => void;
  onOpenEditTrap: (trap: TrapPattern) => void;
  onCopyCue: (text: string) => void;
  onTrapActiveChange: (isRouting: boolean) => void;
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

export const TrapRouterScreen: React.FC<TrapRouterScreenProps> = ({
  brief,
  traps,
  t,
  onOpenAddTrap,
  onOpenEditTrap,
  onCopyCue,
  onTrapActiveChange,
}) => {
  const [selectedTrapId, setSelectedTrapId] = useState<string | null>(null);
  const [selectedOrders, setSelectedOrders] = useState<number[]>([1]);

  useEffect(() => {
    setSelectedTrapId(null);
    setSelectedOrders([1]);
    onTrapActiveChange(false);
  }, [brief.id, onTrapActiveChange]);

  const activeTrap = selectedTrapId
    ? traps.find((item) => item.id === selectedTrapId) ?? null
    : null;

  useEffect(() => {
    onTrapActiveChange(Boolean(activeTrap));
  }, [activeTrap, onTrapActiveChange]);

  const openTrapDrawer = (trap: TrapPattern) => {
    setSelectedTrapId(trap.id);
    setSelectedOrders([trap.recommendedFactOrder]);
  };

  const toggleFactOrder = (order: number) => {
    setSelectedOrders((prev) => {
      if (prev.includes(order)) {
        if (prev.length === 1) return prev;
        return prev.filter((o) => o !== order);
      }
      return [...prev, order].sort((a, b) => a - b);
    });
  };

  const composedCue = activeTrap
    ? [
        activeTrap.pivotPhrase.trim(),
        ...selectedOrders
          .map((ord) => brief.facts[ord - 1]?.text.trim())
          .filter(Boolean),
      ].join(' ')
    : '';

  const getTrapIcon = (category: TrapPattern['category']) => {
    switch (category) {
      case 'spekulasi':
        return <HelpCircle className="w-4 h-4" strokeWidth={1.5} />;
      case 'menyalahkan':
        return <Scale className="w-4 h-4" strokeWidth={1.5} />;
      case 'angka':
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
          <h1 className="text-[24px] font-bold bg-gradient-to-b from-[#F7F8F8] to-[#9CA3AF] bg-clip-text text-transparent">
            {t.trapRouter.title}
          </h1>
          <p className="text-xs text-[#9CA3AF] mt-1">{t.trapRouter.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onOpenAddTrap}
          className="min-h-[36px] inline-flex items-center gap-1 rounded-full specular-surface-1 px-3 py-1.5 text-xs font-medium text-[#F7F8F8] hover:border-white/[0.16] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} />
          <span>{t.trapRouter.addTrap}</span>
        </button>
      </motion.div>

      {/* 2x2 Linear Bento Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
        {traps.map((trap) => {
          const isGlowing = activeTrap?.id === trap.id;
          return (
            <SpotlightCard
              key={trap.id}
              asButton
              onClick={() => openTrapDrawer(trap)}
              spotlightColor="rgba(245, 158, 11, 0.22)"
              accentBarColor={isGlowing ? '#F59E0B' : undefined}
              className={`min-h-[136px] p-4 flex flex-col justify-between transition-all ${
                isGlowing
                  ? '!border-[#F59E0B]/55 shadow-[0_0_28px_-6px_rgba(245,158,11,0.38)]'
                  : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span
                  className="w-8 h-8 rounded-[10px] flex items-center justify-center"
                  style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.32)',
                    color: '#F59E0B',
                  }}
                >
                  {getTrapIcon(trap.category)}
                </span>
                <ArrowUpRight
                  className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    isGlowing ? 'text-[#F59E0B]' : 'text-[#6B7280]'
                  }`}
                  strokeWidth={1.5}
                />
              </div>

              <div className="mt-3 space-y-1">
                <p className="text-sm font-semibold text-[#F7F8F8] tracking-tight leading-snug">
                  {trap.label}
                </p>
                <p className="text-xs text-[#9CA3AF] italic leading-snug line-clamp-2">
                  &ldquo;{trap.sampleQuestion}&rdquo;
                </p>
              </div>
            </SpotlightCard>
          );
        })}
      </motion.div>

      {/* Guidance Card */}
      <motion.div variants={itemVariants}>
        <SpotlightCard
          spotlightColor="rgba(245, 158, 11, 0.14)"
          accentBarColor="#F59E0B"
          className="p-4 pl-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B]">
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{t.trapRouter.builderHintTitle}</span>
              </div>
              <p className="text-xs text-[#9CA3AF] leading-snug">
                {t.trapRouter.builderHintDesc}{' '}
                <span className="font-mono font-semibold text-[#F7F8F8]">{brief.code}</span>.
              </p>
            </div>
            {traps[0] && (
              <button
                type="button"
                onClick={() => openTrapDrawer(traps[0])}
                className="min-h-[36px] rounded-[10px] bg-[#15171A] border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-[#F7F8F8] hover:border-white/[0.2] transition-colors whitespace-nowrap shrink-0"
              >
                {t.trapRouter.openBtn}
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
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#050506]/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${t.trapRouter.pivotBuilder} ${activeTrap.label}`}
            onClick={() => setSelectedTrapId(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0.96 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[430px] rounded-t-[22px] specular-surface-3 max-h-[88vh] flex flex-col overflow-hidden"
            >
              <div className="pt-2.5 pb-1 flex justify-center">
                <div className="w-9 h-1 rounded-full bg-white/[0.16]" aria-hidden="true" />
              </div>

              <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-semibold shrink-0"
                    style={{
                      backgroundColor: 'rgba(245, 158, 11, 0.12)',
                      border: '1px solid rgba(245, 158, 11, 0.32)',
                      color: '#F59E0B',
                    }}
                  >
                    {t.trapRouter.pivotBuilder}
                  </span>
                  <h2 className="text-sm font-bold text-[#F7F8F8] truncate">
                    {activeTrap.label}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTrapId(null)}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-[10px] text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8] transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="p-5 space-y-4 overflow-y-auto">
                <div className="rounded-[16px] border border-white/[0.08] bg-[#15171A] p-3.5 space-y-1">
                  <p className="text-xs font-semibold text-[#6B7280]">
                    {t.trapRouter.trapQuestionLabel}
                  </p>
                  <p className="text-sm text-[#F7F8F8] italic leading-snug">
                    &ldquo;{activeTrap.sampleQuestion}&rdquo;
                  </p>
                </div>

                <div
                  className="rounded-[16px] p-3.5 space-y-1"
                  style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.32)',
                  }}
                >
                  <p className="text-xs font-semibold text-[#F59E0B]">
                    {t.trapRouter.pivotPhraseLabel}
                  </p>
                  <p className="text-xs font-medium text-[#F7F8F8] leading-relaxed">
                    {activeTrap.pivotPhrase}
                  </p>
                </div>

                {/* Multi-select Fact Pills */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#9CA3AF]">
                      {t.trapRouter.selectFactsLabel}
                    </span>
                    <span className="font-mono text-xs text-[#10B981] tabular-nums">
                      {selectedOrders.length} {t.trapRouter.selectedCount}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {([1, 2, 3] as const).map((ord) => {
                      const isSelected = selectedOrders.includes(ord);
                      return (
                        <button
                          key={ord}
                          type="button"
                          onClick={() => toggleFactOrder(ord)}
                          className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-[10px] border font-mono text-xs font-semibold transition-all ${
                            isSelected
                              ? 'bg-[#10B981]/14 border-[#10B981]/38 text-[#10B981]'
                              : 'bg-[#15171A] border-white/[0.08] text-[#9CA3AF] hover:text-[#F7F8F8]'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" strokeWidth={2} />}
                          <span>0{ord}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Composed Ready-to-Speak Cue */}
                <div
                  className="rounded-[16px] p-4 space-y-2"
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                    border: '1px solid rgba(16, 185, 129, 0.32)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#10B981]">
                      {t.trapRouter.readyCueLabel} ({brief.code})
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyCue(composedCue)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#F7F8F8] hover:text-[#10B981] transition-colors"
                    >
                      <Copy className="w-3 h-3" strokeWidth={1.5} />
                      <span>{t.trapRouter.copyCue}</span>
                    </button>
                  </div>
                  <p className="text-sm font-medium text-[#F7F8F8] leading-relaxed">
                    &ldquo;{composedCue}&rdquo;
                  </p>
                </div>

                {/* Red Line Guardrail */}
                {brief.redLine.text.trim() && (
                  <div
                    className="rounded-[16px] p-3 flex items-start gap-2"
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.12)',
                      border: '1px solid rgba(239, 68, 68, 0.38)',
                    }}
                  >
                    <ShieldAlert
                      className="w-4 h-4 text-[#EF4444] mt-0.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <p className="text-xs text-[#F7F8F8] leading-snug">
                      <span className="font-semibold text-[#EF4444]">
                        {t.trapRouter.redLineGuard}:
                      </span>{' '}
                      {brief.redLine.text}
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
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-white/[0.1] bg-[#15171A] px-4 py-2 text-xs font-medium text-[#F7F8F8] hover:bg-white/[0.08] transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" strokeWidth={1.5} />
                    <span>{t.trapRouter.editTrap}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTrapId(null)}
                    className="flex-1 min-h-[44px] rounded-[10px] bg-[#5E6AD2] hover:bg-[#6B77DF] px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    {t.trapRouter.doneBtn}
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
