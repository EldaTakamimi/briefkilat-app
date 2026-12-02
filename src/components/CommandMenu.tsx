import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Eye,
  Plus,
  Search,
  ShieldAlert,
  Timer,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BriefAgenda } from '../types';

interface CommandMenuProps {
  isOpen: boolean;
  agendas: BriefAgenda[];
  activeAgendaId: string;
  onClose: () => void;
  onSelectAgenda: (id: string) => void;
  onCreateNewAgenda: () => void;
  onJumpContekan: () => void;
  onLaunchLatihan: () => void;
  onJumpAntiJebakan: () => void;
  onCopyWhatsApp: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  isOpen,
  agendas,
  activeAgendaId,
  onClose,
  onSelectAgenda,
  onCreateNewAgenda,
  onJumpContekan,
  onLaunchLatihan,
  onJumpAntiJebakan,
  onCopyWhatsApp,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const quickActions = useMemo(
    () => [
      {
        id: 'act-contekan',
        label: 'Buka Contekan 5 Detik',
        shortcut: '5s',
        icon: <Eye className="w-4 h-4 text-[#10B981]" strokeWidth={1.5} />,
        run: () => {
          onJumpContekan();
          onClose();
        },
      },
      {
        id: 'act-latihan',
        label: 'Mulai Latihan 15 Detik',
        shortcut: '15s',
        icon: <Timer className="w-4 h-4 text-[#5E6AD2]" strokeWidth={1.5} />,
        run: () => {
          onLaunchLatihan();
          onClose();
        },
      },
      {
        id: 'act-jebakan',
        label: 'Lihat Jurus Anti-Jebakan',
        shortcut: 'Pivot',
        icon: <ShieldAlert className="w-4 h-4 text-[#F59E0B]" strokeWidth={1.5} />,
        run: () => {
          onJumpAntiJebakan();
          onClose();
        },
      },
      {
        id: 'act-wa',
        label: 'Salin Brief WA (Eksekutif)',
        shortcut: 'WA',
        icon: <Copy className="w-4 h-4 text-white/80" strokeWidth={1.5} />,
        run: () => {
          onCopyWhatsApp();
          onClose();
        },
      },
      {
        id: 'act-new',
        label: '+ Agenda Baru',
        shortcut: 'Baru',
        icon: <Plus className="w-4 h-4 text-[#5E6AD2]" strokeWidth={1.5} />,
        run: () => {
          onClose();
          onCreateNewAgenda();
        },
      },
    ],
    [
      onClose,
      onCopyWhatsApp,
      onCreateNewAgenda,
      onJumpAntiJebakan,
      onJumpContekan,
      onLaunchLatihan,
    ],
  );

  const normalized = query.trim().toLowerCase();

  const filteredActions = quickActions.filter((a) =>
    a.label.toLowerCase().includes(normalized),
  );

  const filteredAgendas = agendas.filter(
    (a) =>
      a.title.toLowerCase().includes(normalized) ||
      a.code.toLowerCase().includes(normalized) ||
      a.context.toLowerCase().includes(normalized),
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#050506]/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu BriefKilat"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[400px] rounded-3xl bg-[#0F1012]/95 border border-white/[0.12] border-t-white/[0.22] shadow-[0_24px_70px_-12px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-[#8A8F98] shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari agenda BRF atau aksi cepat..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-[#8A8F98]/70 focus:outline-none"
                autoFocus
              />
              <button
                type="button"
                onClick={onClose}
                className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[#8A8F98] hover:bg-white/[0.06] hover:text-white transition-colors"
                aria-label="Tutup Command Menu"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-[64vh] overflow-y-auto p-2 space-y-3">
              {/* Quick Actions */}
              {filteredActions.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#8A8F98]">
                    Aksi Cepat
                  </p>
                  <div className="space-y-0.5">
                    {filteredActions.map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        onClick={action.run}
                        className="w-full min-h-[42px] px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left text-xs font-medium text-white/90 hover:bg-white/[0.07] transition-colors"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {action.icon}
                          <span className="truncate">{action.label}</span>
                        </span>
                        <span className="font-mono text-[10px] text-[#8A8F98] bg-white/[0.05] border border-white/[0.08] rounded-md px-1.5 py-0.5 shrink-0">
                          {action.shortcut}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Agendas */}
              {filteredAgendas.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#8A8F98]">
                    Pindah Agenda Briefing
                  </p>
                  <div className="space-y-0.5">
                    {filteredAgendas.map((agenda) => {
                      const isActive = agenda.id === activeAgendaId;
                      return (
                        <button
                          key={agenda.id}
                          type="button"
                          onClick={() => {
                            onSelectAgenda(agenda.id);
                            onClose();
                          }}
                          className={`w-full min-h-[46px] px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors ${
                            isActive
                              ? 'bg-[#5E6AD2]/20 border border-[#5E6AD2]/40 text-white'
                              : 'text-white/85 hover:bg-white/[0.06] border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-[11px] font-semibold text-[#8A8F98] tabular-nums shrink-0">
                              {agenda.code}
                            </span>
                            <span className="text-xs font-medium truncate">
                              {agenda.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                agenda.status === 'SIAP TEMPUR'
                                  ? 'bg-[#10B981]'
                                  : 'bg-[#F59E0B]'
                              }`}
                            />
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[#8A8F98]"
                              strokeWidth={1.5}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredActions.length === 0 && filteredAgendas.length === 0 && (
                <div className="py-8 text-center text-xs text-[#8A8F98]">
                  Tidak ada perintah atau agenda yang cocok.
                </div>
              )}
            </div>

            <div className="px-4 py-2 border-t border-white/[0.06] bg-white/[0.02] flex items-center justify-between text-[10px] text-[#8A8F98]">
              <span>Raycast / Linear Command</span>
              <span className="font-mono">ESC tutup · ⌘K buka</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
