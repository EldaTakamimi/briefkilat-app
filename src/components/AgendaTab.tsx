import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Edit3,
  FileText,
  Plus,
  Trash2,
} from 'lucide-react';
import { ActiveTab, DoorstopSession, SessionStatus } from '../types';
import { formatShortDateTime } from '../utils/storage';

interface AgendaTabProps {
  sessions: DoorstopSession[];
  activeSessionId: string;
  onSelectSession: (sessionId: string) => void;
  onOpenCreate: () => void;
  onOpenEdit: (session: DoorstopSession) => void;
  onDeleteSession: (sessionId: string) => void;
  onToggleStatus: (sessionId: string) => void;
  onCopyWhatsApp: (session: DoorstopSession) => void;
  onDeleteLog: (sessionId: string, logId: string) => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const AgendaTab: React.FC<AgendaTabProps> = ({
  sessions,
  activeSessionId,
  onSelectSession,
  onOpenCreate,
  onOpenEdit,
  onDeleteSession,
  onToggleStatus,
  onCopyWhatsApp,
  onDeleteLog,
  onNavigateTab,
}) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [expandedLogsMap, setExpandedLogsMap] = useState<Record<string, boolean>>({});

  const toggleLogs = (sessionId: string) => {
    setExpandedLogsMap((prev) => ({ ...prev, [sessionId]: !prev[sessionId] }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 leading-tight">Agenda Doorstop</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Ketuk agenda untuk mengaktifkan materi di seluruh tab.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCreate}
          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Agenda</span>
        </button>
      </div>

      {sessions.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-3">
          <FileText className="w-8 h-8 text-slate-400 mx-auto" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">Belum ada agenda wawancara</p>
            <p className="text-xs text-slate-500">
              Buat agenda pertama untuk menyusun Message House dan taktik Bridging.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCreate}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Agenda</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map((session) => {
            const isActive = session.id === activeSessionId;
            const isReady = session.status === 'Siap Tayang';
            const isConfirmingDelete = confirmDeleteId === session.id;
            const logsCount = session.interviewLogs.length;
            const isLogsExpanded = !!expandedLogsMap[session.id];

            return (
              <article
                key={session.id}
                className={`rounded-2xl bg-white transition-all ${
                  isActive
                    ? 'border-2 border-slate-900 shadow-sm'
                    : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectSession(session.id)}
                      className="flex-1 text-left focus:outline-none group"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                        <span className={isActive ? 'font-bold text-slate-900' : 'text-slate-500'}>
                          {isActive ? 'Sesi Aktif' : 'Ketuk untuk pilih'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatShortDateTime(session.updatedAt)}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-slate-700">
                        {session.title}
                      </h3>
                      {session.context && (
                        <p className="text-xs text-slate-600 mt-1">{session.context}</p>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleStatus(session.id)}
                      className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                        isReady
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                      }`}
                      title="Ketuk untuk ubah status kesiapan"
                    >
                      {isReady ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-amber-700" />
                      )}
                      <span>{session.status}</span>
                    </button>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="tabular-nums">{session.qaCards.length} Q&amp;A</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{session.redLines.length} Red Lines</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{logsCount} Log</span>
                    </div>

                    {isActive && (
                      <button
                        type="button"
                        onClick={() => onNavigateTab('mode-saku')}
                        className="text-xs font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-2 whitespace-nowrap shrink-0"
                      >
                        Buka Mode Saku
                      </button>
                    )}
                  </div>

                  {isConfirmingDelete ? (
                    <div className="mt-3 pt-3 border-t border-red-100 bg-red-50/70 -mx-4 -mb-4 px-4 py-3 rounded-b-2xl flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-red-700">
                        Hapus agenda ini permanen?
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteSession(session.id);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[36px] rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          Ya, Hapus
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onCopyWhatsApp(session)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Ringkasan WA</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onOpenEdit(session)}
                          className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                          aria-label={`Edit agenda ${session.title}`}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(session.id)}
                          disabled={sessions.length <= 1}
                          className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-35 disabled:pointer-events-none transition-colors"
                          aria-label={`Hapus agenda ${session.title}`}
                          title={
                            sessions.length <= 1
                              ? 'Minimal satu agenda harus tersedia'
                              : 'Hapus agenda'
                          }
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {logsCount > 0 && !isConfirmingDelete && (
                    <div className="mt-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => toggleLogs(session.id)}
                        className="w-full min-h-[38px] flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-slate-900 py-1"
                      >
                        <span>Riwayat Log Wawancara ({logsCount})</span>
                        {isLogsExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        )}
                      </button>

                      {isLogsExpanded && (
                        <div className="mt-2 space-y-2">
                          {session.interviewLogs.map((log) => (
                            <div
                              key={log.id}
                              className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs space-y-1"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="font-semibold text-slate-900">
                                  {log.mediaOutlets}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onDeleteLog(session.id, log.id)}
                                  className="text-slate-400 hover:text-red-600 p-0.5 shrink-0"
                                  aria-label="Hapus log wawancara"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="text-slate-600 leading-relaxed">{log.quotedPoints}</p>
                              <p className="text-[11px] text-slate-400 tabular-nums">
                                {formatShortDateTime(log.timestamp)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
