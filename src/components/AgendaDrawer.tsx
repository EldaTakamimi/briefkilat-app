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
import { AgendaStatus, BriefAgenda } from '../types';

interface AgendaDrawerProps {
  isOpen: boolean;
  initialMode?: 'list' | 'create';
  agendas: BriefAgenda[];
  activeAgendaId: string;
  onClose: () => void;
  onSelectAgenda: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onCreateAgenda: (payload: {
    title: string;
    context: string;
    status: AgendaStatus;
  }) => void;
  onEditAgenda: (
    id: string,
    payload: { title: string; context: string; status: AgendaStatus },
  ) => void;
  onDeleteAgenda: (id: string) => void;
  onResetSeedData: () => void;
}

export const AgendaDrawer: React.FC<AgendaDrawerProps> = ({
  isOpen,
  initialMode = 'list',
  agendas,
  activeAgendaId,
  onClose,
  onSelectAgenda,
  onToggleStatus,
  onCreateAgenda,
  onEditAgenda,
  onDeleteAgenda,
  onResetSeedData,
}) => {
  const [mode, setMode] = useState<'list' | 'form'>('list');
  const [editingAgenda, setEditingAgenda] = useState<BriefAgenda | null>(null);
  const [title, setTitle] = useState('');
  const [context, setContext] = useState('');
  const [status, setStatus] = useState<AgendaStatus>('DRAF');
  const [error, setError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialMode === 'create') {
        setMode('form');
        setEditingAgenda(null);
        setTitle('');
        setContext('');
        setStatus('DRAF');
      } else {
        setMode('list');
        setEditingAgenda(null);
      }
      setConfirmDeleteId(null);
      setConfirmReset(false);
      setError('');
    }
  }, [isOpen, initialMode]);

  const openCreateForm = () => {
    setEditingAgenda(null);
    setTitle('');
    setContext('');
    setStatus('DRAF');
    setError('');
    setMode('form');
  };

  const openEditForm = (agenda: BriefAgenda) => {
    setEditingAgenda(agenda);
    setTitle(agenda.title);
    setContext(agenda.context);
    setStatus(agenda.status);
    setError('');
    setMode('form');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Judul agenda wajib diisi.');
      return;
    }

    if (editingAgenda) {
      onEditAgenda(editingAgenda.id, {
        title: title.trim(),
        context: context.trim(),
        status,
      });
    } else {
      onCreateAgenda({
        title: title.trim(),
        context: context.trim(),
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
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#050506]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Pengelola Agenda BriefKilat"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0.96 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 36, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] rounded-t-3xl bg-[#0F1012] border-t border-white/[0.16] border-x border-white/[0.08] max-h-[88vh] flex flex-col overflow-hidden"
          >
            <div className="pt-2.5 pb-1 flex justify-center">
              <div className="w-9 h-1 rounded-full bg-white/[0.14]" aria-hidden="true" />
            </div>

            <div className="px-5 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {mode === 'form' && (
                  <button
                    type="button"
                    onClick={() => setMode('list')}
                    className="min-h-[38px] min-w-[38px] -ml-2 flex items-center justify-center rounded-xl text-[#8A8F98] hover:bg-white/[0.06] hover:text-white transition-colors"
                    aria-label="Kembali ke daftar agenda"
                  >
                    <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                )}
                <h2 className="text-sm font-bold text-white truncate">
                  {mode === 'list'
                    ? 'Agenda Doorstop'
                    : editingAgenda
                      ? `Edit ${editingAgenda.code}`
                      : 'Buat Agenda Baru'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-[#8A8F98] hover:bg-white/[0.06] hover:text-white transition-colors"
                aria-label="Tutup drawer agenda"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {mode === 'list' ? (
              <div className="p-4 space-y-3 overflow-y-auto">
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#5E6AD2] hover:bg-[#6B77DF] px-4 py-2.5 text-sm font-semibold text-white transition-colors active:scale-[0.99]"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  <span>+ Agenda Baru</span>
                </button>

                <div className="space-y-2.5">
                  {agendas.map((agenda) => {
                    const isActive = agenda.id === activeAgendaId;
                    const isReady = agenda.status === 'SIAP TEMPUR';
                    const isConfirming = confirmDeleteId === agenda.id;

                    return (
                      <div
                        key={agenda.id}
                        className={`rounded-2xl border transition-all overflow-hidden ${
                          isActive
                            ? 'bg-white/[0.05] border-[#5E6AD2]/60 shadow-[0_0_24px_-8px_rgba(94,106,210,0.45)]'
                            : 'linear-card border-white/[0.08] border-t-white/[0.14] hover:border-white/[0.16]'
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="flex items-start justify-between gap-2.5">
                            <button
                              type="button"
                              onClick={() => {
                                onSelectAgenda(agenda.id);
                                onClose();
                              }}
                              className="flex-1 text-left min-w-0"
                            >
                              <div className="flex items-center gap-2 text-[11px] text-[#8A8F98] mb-1">
                                <span className="font-mono font-semibold text-white/80 tabular-nums">
                                  {agenda.code}
                                </span>
                                {isActive && (
                                  <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
                                    <Check className="w-3 h-3" strokeWidth={2} />
                                    Aktif
                                  </span>
                                )}
                                {agenda.context && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="truncate">{agenda.context}</span>
                                  </>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-white leading-snug tracking-tight">
                                {agenda.title}
                              </p>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleStatus(agenda.id)}
                              className={`min-h-[28px] px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                                isReady
                                  ? 'bg-[#10B981]/12 text-[#10B981] border-[#10B981]/30'
                                  : 'bg-[#F59E0B]/12 text-[#F59E0B] border-[#F59E0B]/30'
                              }`}
                              title="Ketuk untuk ubah status"
                            >
                              {agenda.status}
                            </button>
                          </div>

                          {isConfirming ? (
                            <div className="mt-3 pt-2.5 border-t border-[#EF4444]/30 flex items-center justify-between gap-2">
                              <span className="text-xs font-medium text-[#EF4444]">
                                Hapus {agenda.code}?
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="min-h-[34px] rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 text-xs font-medium text-white hover:bg-white/[0.08]"
                                >
                                  Batal
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteAgenda(agenda.id);
                                    setConfirmDeleteId(null);
                                  }}
                                  className="min-h-[34px] rounded-xl bg-[#EF4444] px-3 text-xs font-semibold text-white hover:bg-red-600"
                                >
                                  Hapus
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="mt-2.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                              <span className="text-[11px] font-mono text-[#8A8F98] tabular-nums">
                                3 Fakta · {agenda.trapPatterns.length} Jurus
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openEditForm(agenda)}
                                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl text-[#8A8F98] hover:bg-white/[0.06] hover:text-white transition-colors"
                                  aria-label={`Edit ${agenda.title}`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(agenda.id)}
                                  disabled={agendas.length <= 1}
                                  className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-xl text-[#8A8F98] hover:bg-[#EF4444]/15 hover:text-[#EF4444] disabled:opacity-25 disabled:pointer-events-none transition-colors"
                                  aria-label={`Hapus ${agenda.title}`}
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
                    <div className="rounded-2xl border border-white/[0.1] bg-white/[0.03] p-3 flex items-center justify-between gap-2">
                      <span className="text-xs text-[#8A8F98]">
                        Pulihkan BRF-01 s.d. BRF-03?
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="min-h-[32px] rounded-lg border border-white/[0.1] px-2.5 text-xs text-white hover:bg-white/[0.06]"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onResetSeedData();
                            setConfirmReset(false);
                            onClose();
                          }}
                          className="min-h-[32px] rounded-lg bg-white text-[#08090A] px-2.5 text-xs font-semibold hover:bg-white/90"
                        >
                          Ya, Reset
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-[#8A8F98] hover:text-white hover:bg-white/[0.04] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Reset Data Contoh</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
                <div>
                  <label htmlFor="linear-agenda-title" className="block text-xs font-medium text-[#8A8F98] mb-1.5">
                    Judul Agenda Doorstop
                  </label>
                  <input
                    id="linear-agenda-title"
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Contoh: Penyesuaian Layanan Cabang"
                    className="w-full min-h-[44px] rounded-2xl border border-white/[0.1] bg-[#08090A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#8A8F98]/50 focus:border-[#5E6AD2] focus:outline-none"
                    autoFocus
                  />
                  {error && <p className="mt-1.5 text-xs text-[#EF4444]">{error}</p>}
                </div>

                <div>
                  <label htmlFor="linear-agenda-context" className="block text-xs font-medium text-[#8A8F98] mb-1.5">
                    Lokasi / Konteks
                  </label>
                  <input
                    id="linear-agenda-context"
                    type="text"
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="Contoh: Lobi Utama · Usai Rapat"
                    className="w-full min-h-[44px] rounded-2xl border border-white/[0.1] bg-[#08090A] px-3.5 py-2.5 text-sm text-white placeholder:text-[#8A8F98]/50 focus:border-[#5E6AD2] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#8A8F98] mb-1.5">
                    Status Kesiapan
                  </span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#08090A] border border-white/[0.08]">
                    {(['DRAF', 'SIAP TEMPUR'] as AgendaStatus[]).map((option) => {
                      const selected = status === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setStatus(option)}
                          className={`min-h-[40px] rounded-xl font-mono text-xs font-semibold transition-all ${
                            selected
                              ? option === 'SIAP TEMPUR'
                                ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40'
                                : 'bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/40'
                              : 'text-[#8A8F98] hover:text-white border border-transparent'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-1 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMode('list')}
                    className="flex-1 min-h-[44px] rounded-2xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white hover:bg-white/[0.08] transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[44px] rounded-2xl bg-[#5E6AD2] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6B77DF] transition-colors"
                  >
                    {editingAgenda ? 'Simpan' : 'Buat Agenda'}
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
