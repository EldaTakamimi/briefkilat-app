import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Edit3,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppTranslation } from '../../i18n/appTranslations';
import { Brief, BriefStatus } from '../../types/brief';

interface AgendaSheetProps {
  isOpen: boolean;
  initialMode?: 'list' | 'create';
  briefs: Brief[];
  activeBriefId: string;
  t: AppTranslation;
  onClose: () => void;
  onSelectBrief: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onCreateBrief: (payload: {
    title: string;
    contextTag: string;
    status: BriefStatus;
  }) => void;
  onEditBrief: (
    id: string,
    payload: { title: string; contextTag: string; status: BriefStatus },
  ) => void;
  onDeleteBrief: (id: string) => void;
  onResetSeed: () => void;
}

export const AgendaSheet: React.FC<AgendaSheetProps> = ({
  isOpen,
  initialMode = 'list',
  briefs,
  activeBriefId,
  t,
  onClose,
  onSelectBrief,
  onToggleStatus,
  onCreateBrief,
  onEditBrief,
  onDeleteBrief,
  onResetSeed,
}) => {
  const [mode, setMode] = useState<'list' | 'form'>('list');
  const [editingBrief, setEditingBrief] = useState<Brief | null>(null);
  const [title, setTitle] = useState('');
  const [contextTag, setContextTag] = useState('');
  const [status, setStatus] = useState<BriefStatus>('DRAF');
  const [error, setError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialMode === 'create') {
        setMode('form');
        setEditingBrief(null);
        setTitle('');
        setContextTag('');
        setStatus('DRAF');
      } else {
        setMode('list');
        setEditingBrief(null);
      }
      setConfirmDeleteId(null);
      setConfirmReset(false);
      setError('');
    }
  }, [isOpen, initialMode]);

  const openCreateForm = () => {
    setEditingBrief(null);
    setTitle('');
    setContextTag('');
    setStatus('DRAF');
    setError('');
    setMode('form');
  };

  const openEditForm = (brief: Brief) => {
    setEditingBrief(brief);
    setTitle(brief.title);
    setContextTag(brief.contextTag);
    setStatus(brief.status);
    setError('');
    setMode('form');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(t.agendaSheet.fieldTitleError);
      return;
    }

    if (editingBrief) {
      onEditBrief(editingBrief.id, {
        title: title.trim(),
        contextTag: contextTag.trim(),
        status,
      });
    } else {
      onCreateBrief({
        title: title.trim(),
        contextTag: contextTag.trim(),
        status,
      });
    }
    setMode('list');
    if (initialMode === 'create') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#050506]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t.agendaSheet.titleList}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0.96 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] rounded-t-[22px] specular-surface-3 max-h-[88vh] flex flex-col overflow-hidden"
          >
            <div className="pt-2.5 pb-1 flex justify-center">
              <div className="w-9 h-1 rounded-full bg-white/[0.16]" aria-hidden="true" />
            </div>

            <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {mode === 'form' && (
                  <button
                    type="button"
                    onClick={() => setMode('list')}
                    className="min-h-[38px] min-w-[38px] -ml-2 flex items-center justify-center rounded-[10px] text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8] transition-colors"
                    aria-label="Back"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
                <h2 className="text-base font-bold text-[#F7F8F8] truncate">
                  {mode === 'list'
                    ? t.agendaSheet.titleList
                    : editingBrief
                      ? `${t.agendaSheet.titleEdit} ${editingBrief.code}`
                      : t.agendaSheet.titleNew}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-[10px] text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8] transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {mode === 'list' ? (
              <div className="p-4 space-y-3 overflow-y-auto">
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#5E6AD2] hover:bg-[#6B77DF] px-4 py-2.5 text-sm font-semibold text-white transition-colors active:scale-[0.99]"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  <span>{t.agendaSheet.newAgendaBtn}</span>
                </button>

                <div className="space-y-2.5">
                  {briefs.map((brief) => {
                    const isActive = brief.id === activeBriefId;
                    const isReady = brief.status === 'SIAP TEMPUR';
                    const isConfirming = confirmDeleteId === brief.id;

                    return (
                      <div
                        key={brief.id}
                        className={`rounded-[16px] border transition-all overflow-hidden ${
                          isActive
                            ? 'bg-[#15171A] border-[#5E6AD2]/60 shadow-[0_0_24px_-8px_rgba(94,106,210,0.45)]'
                            : 'specular-surface-1 hover:border-white/[0.16]'
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="flex items-start justify-between gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                onSelectBrief(brief.id);
                                onClose();
                              }}
                              className="flex-1 text-left min-w-0"
                            >
                              <div className="flex items-center gap-2 text-xs text-[#9CA3AF] mb-1">
                                <span className="font-mono font-semibold text-[#F7F8F8] tabular-nums">
                                  {brief.code}
                                </span>
                                {isActive && (
                                  <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
                                    <Check className="w-3 h-3" strokeWidth={2} />
                                    {t.agendaSheet.activeLabel}
                                  </span>
                                )}
                                {brief.contextTag && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="truncate">{brief.contextTag}</span>
                                  </>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-[#F7F8F8] leading-snug tracking-tight">
                                {brief.title}
                              </p>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleStatus(brief.id)}
                              className={`min-h-[28px] px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                                isReady
                                  ? 'bg-[#10B981]/12 text-[#10B981] border-[#10B981]/32'
                                  : 'bg-[#F59E0B]/12 text-[#F59E0B] border-[#F59E0B]/32'
                              }`}
                            >
                              {t.statusLabels[brief.status]}
                            </button>
                          </div>

                          {isConfirming ? (
                            <div className="mt-3 pt-2.5 border-t border-[#EF4444]/30 flex items-center justify-between gap-2">
                              <span className="text-xs font-medium text-[#EF4444]">
                                {t.agendaSheet.deleteConfirm} {brief.code}?
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="min-h-[34px] rounded-[10px] border border-white/[0.1] bg-[#15171A] px-3 text-xs font-medium text-[#F7F8F8] hover:bg-white/[0.08]"
                                >
                                  {t.agendaSheet.cancel}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteBrief(brief.id);
                                    setConfirmDeleteId(null);
                                  }}
                                  className="min-h-[34px] rounded-[10px] bg-[#EF4444] px-3 text-xs font-semibold text-white hover:bg-red-600"
                                >
                                  {t.agendaSheet.delete}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="mt-2.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                              <span className="text-xs font-mono text-[#6B7280] tabular-nums">
                                3 Facts · Red Line
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditForm(brief)}
                                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8] transition-colors"
                                  aria-label={`Edit ${brief.title}`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(brief.id)}
                                  disabled={briefs.length <= 1}
                                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] text-[#9CA3AF] hover:bg-[#EF4444]/15 hover:text-[#EF4444] disabled:opacity-25 disabled:pointer-events-none transition-colors"
                                  aria-label={`Delete ${brief.title}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Reset Data Contoh */}
                <div className="pt-2 border-t border-white/[0.08]">
                  {confirmReset ? (
                    <div className="rounded-[16px] border border-white/[0.1] bg-[#15171A] p-3 flex items-center justify-between gap-2">
                      <span className="text-xs text-[#9CA3AF]">
                        {t.agendaSheet.resetConfirm}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="min-h-[32px] rounded-[10px] border border-white/[0.1] px-2.5 text-xs text-[#F7F8F8] hover:bg-white/[0.06]"
                        >
                          {t.agendaSheet.cancel}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onResetSeed();
                            setConfirmReset(false);
                            onClose();
                          }}
                          className="min-h-[32px] rounded-[10px] bg-[#F7F8F8] text-[#08090A] px-2.5 text-xs font-semibold hover:bg-white"
                        >
                          {t.agendaSheet.resetYes}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-[10px] text-xs font-medium text-[#9CA3AF] hover:text-[#F7F8F8] hover:bg-white/[0.04] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{t.agendaSheet.resetSeed}</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
                <div>
                  <label htmlFor="brief-title-input" className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
                    {t.agendaSheet.fieldTitle}
                  </label>
                  <input
                    id="brief-title-input"
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder={t.agendaSheet.fieldTitlePlaceholder}
                    className="w-full min-h-[44px] rounded-[10px] border border-white/[0.1] bg-[#15171A] px-3.5 py-2.5 text-sm text-[#F7F8F8] placeholder:text-[#6B7280] focus:border-[#5E6AD2] focus:outline-none"
                    autoFocus
                  />
                  {error && <p className="mt-1.5 text-xs text-[#EF4444]">{error}</p>}
                </div>

                <div>
                  <label htmlFor="brief-context-input" className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
                    {t.agendaSheet.fieldContext}
                  </label>
                  <input
                    id="brief-context-input"
                    type="text"
                    value={contextTag}
                    onChange={(e) => setContextTag(e.target.value)}
                    placeholder={t.agendaSheet.fieldContextPlaceholder}
                    className="w-full min-h-[44px] rounded-[10px] border border-white/[0.1] bg-[#15171A] px-3.5 py-2.5 text-sm text-[#F7F8F8] placeholder:text-[#6B7280] focus:border-[#5E6AD2] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#9CA3AF] mb-1.5">
                    {t.agendaSheet.fieldStatus}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-[12px] bg-[#15171A] border border-white/[0.08]">
                    {(['DRAF', 'SIAP TEMPUR'] as BriefStatus[]).map((option) => {
                      const selected = status === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setStatus(option)}
                          className={`min-h-[40px] rounded-[10px] font-mono text-xs font-semibold transition-all ${
                            selected
                              ? option === 'SIAP TEMPUR'
                                ? 'bg-[#10B981]/18 text-[#10B981] border border-[#10B981]/35'
                                : 'bg-[#F59E0B]/18 text-[#F59E0B] border border-[#F59E0B]/35'
                              : 'text-[#9CA3AF] hover:text-[#F7F8F8] border border-transparent'
                          }`}
                        >
                          {t.statusLabels[option]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-1 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMode('list')}
                    className="flex-1 min-h-[44px] rounded-[10px] border border-white/[0.1] bg-[#15171A] px-4 py-2.5 text-sm font-medium text-[#F7F8F8] hover:bg-white/[0.08] transition-colors"
                  >
                    {t.agendaSheet.cancel}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[44px] rounded-[10px] bg-[#5E6AD2] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6B77DF] transition-colors"
                  >
                    {editingBrief ? t.agendaSheet.save : t.agendaSheet.create}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
