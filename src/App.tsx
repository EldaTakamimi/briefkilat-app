import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  CalendarCheck2,
  Check,
  Columns3,
  Smartphone,
} from 'lucide-react';
import { AgendaSheet } from './components/AgendaSheet';
import { AgendaTab } from './components/AgendaTab';
import { BridgingTab } from './components/BridgingTab';
import { InterviewLogSheet } from './components/InterviewLogSheet';
import { MessageHouseTab } from './components/MessageHouseTab';
import { ModeSakuTab } from './components/ModeSakuTab';
import { QASheet } from './components/QASheet';
import {
  ActiveTab,
  BriefKilatStore,
  BridgingQA,
  DoorstopSession,
  PocketFontSize,
  PocketTheme,
  SessionStatus,
} from './types';
import { generateId, loadStore, saveStore } from './utils/storage';
import { formatSessionForWhatsApp } from './utils/whatsappFormat';

export default function App() {
  const [store, setStore] = useState<BriefKilatStore>(() => loadStore());
  const [activeTab, setActiveTab] = useState<ActiveTab>('agenda');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal / Bottom Sheet States
  const [isAgendaSheetOpen, setIsAgendaSheetOpen] = useState(false);
  const [editingSession, setEditingSession] = useState<DoorstopSession | null>(null);

  const [isQASheetOpen, setIsQASheetOpen] = useState(false);
  const [editingQA, setEditingQA] = useState<BridgingQA | null>(null);

  const [isLogSheetOpen, setIsLogSheetOpen] = useState(false);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2400);
  };

  const activeSession = useMemo(() => {
    return (
      store.sessions.find((s) => s.id === store.activeSessionId) ??
      store.sessions[0]
    );
  }, [store.sessions, store.activeSessionId]);

  const isModeSakuDark =
    activeTab === 'mode-saku' &&
    store.preferences.pocketTheme === 'high-contrast-dark';

  const updateActiveSession = (
    updater: (session: DoorstopSession) => DoorstopSession,
  ) => {
    if (!activeSession) return;
    setStore((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) =>
        s.id === activeSession.id ? updater(s) : s,
      ),
    }));
  };

  const handleSelectSession = (sessionId: string) => {
    setStore((prev) => ({
      ...prev,
      activeSessionId: sessionId,
    }));
    const selected = store.sessions.find((s) => s.id === sessionId);
    if (selected) {
      showToast(`Sesi aktif: ${selected.title}`);
    }
  };

  const handleSaveAgenda = (payload: {
    title: string;
    context: string;
    status: SessionStatus;
  }) => {
    const now = new Date().toISOString();

    if (editingSession) {
      setStore((prev) => ({
        ...prev,
        sessions: prev.sessions.map((s) =>
          s.id === editingSession.id
            ? {
                ...s,
                title: payload.title,
                context: payload.context,
                status: payload.status,
                updatedAt: now,
              }
            : s,
        ),
      }));
      showToast('Agenda diperbarui');
    } else {
      const newSession: DoorstopSession = {
        id: generateId('session'),
        title: payload.title,
        context: payload.context,
        status: payload.status,
        updatedAt: now,
        umbrellaMessage: '',
        pillars: ['', '', ''],
        redLines: [],
        qaCards: [],
        interviewLogs: [],
      };
      setStore((prev) => ({
        ...prev,
        sessions: [newSession, ...prev.sessions],
        activeSessionId: newSession.id,
      }));
      showToast('Agenda baru dibuat & diaktifkan');
    }

    setIsAgendaSheetOpen(false);
    setEditingSession(null);
  };

  const handleDeleteSession = (sessionId: string) => {
    setStore((prev) => {
      if (prev.sessions.length <= 1) return prev;
      const remaining = prev.sessions.filter((s) => s.id !== sessionId);
      const nextActiveId =
        prev.activeSessionId === sessionId ? remaining[0].id : prev.activeSessionId;
      return {
        ...prev,
        sessions: remaining,
        activeSessionId: nextActiveId,
      };
    });
    showToast('Agenda dihapus');
  };

  const handleToggleStatus = (sessionId: string) => {
    setStore((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              status: s.status === 'Siap Tayang' ? 'Draf' : 'Siap Tayang',
              updatedAt: new Date().toISOString(),
            }
          : s,
      ),
    }));
  };

  const handleSaveQA = (payload: {
    trapQuestion: string;
    bridgePhrase: string;
    safeAnswer: string;
  }) => {
    if (editingQA) {
      updateActiveSession((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        qaCards: prev.qaCards.map((qa) =>
          qa.id === editingQA.id ? { ...qa, ...payload } : qa,
        ),
      }));
      showToast('Kartu Q&A diperbarui');
    } else {
      const newQA: BridgingQA = {
        id: generateId('qa'),
        ...payload,
      };
      updateActiveSession((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        qaCards: [...prev.qaCards, newQA],
      }));
      showToast('Kartu Q&A ditambahkan');
    }

    setIsQASheetOpen(false);
    setEditingQA(null);
  };

  const handleUpdateQAInline = (qaId: string, patch: Partial<BridgingQA>) => {
    updateActiveSession((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      qaCards: prev.qaCards.map((qa) =>
        qa.id === qaId ? { ...qa, ...patch } : qa,
      ),
    }));
  };

  const handleDeleteQA = (qaId: string) => {
    updateActiveSession((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      qaCards: prev.qaCards.filter((qa) => qa.id !== qaId),
    }));
    showToast('Kartu Q&A dihapus');
  };

  const handleSaveInterviewLog = (payload: {
    mediaOutlets: string;
    quotedPoints: string;
  }) => {
    const newLog = {
      id: generateId('log'),
      timestamp: new Date().toISOString(),
      mediaOutlets: payload.mediaOutlets,
      quotedPoints: payload.quotedPoints,
    };

    updateActiveSession((prev) => ({
      ...prev,
      interviewLogs: [newLog, ...prev.interviewLogs],
    }));

    setIsLogSheetOpen(false);
    showToast('Log wawancara tersimpan');
  };

  const handleDeleteLog = (sessionId: string, logId: string) => {
    setStore((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              interviewLogs: s.interviewLogs.filter((l) => l.id !== logId),
            }
          : s,
      ),
    }));
    showToast('Log wawancara dihapus');
  };

  const handleCopyWhatsApp = async (session: DoorstopSession) => {
    const formatted = formatSessionForWhatsApp(session);
    try {
      await navigator.clipboard.writeText(formatted);
      showToast('Ringkasan siap kirim ke WhatsApp disalin');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('Ringkasan siap kirim ke WhatsApp disalin');
      } catch {
        showToast('Gagal menyalin teks ke clipboard');
      }
      document.body.removeChild(textarea);
    }
  };

  const handleChangePocketTheme = (pocketTheme: PocketTheme) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, pocketTheme },
    }));
  };

  const handleChangePocketFontSize = (pocketFontSize: PocketFontSize) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, pocketFontSize },
    }));
  };

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'agenda',
      label: 'Agenda',
      icon: <CalendarCheck2 className="w-5 h-5" />,
    },
    {
      id: 'message-house',
      label: 'Message House',
      icon: <Columns3 className="w-5 h-5" />,
    },
    {
      id: 'bridging',
      label: 'Bridging',
      icon: <ArrowRightLeft className="w-5 h-5" />,
    },
    {
      id: 'mode-saku',
      label: 'Mode Saku',
      icon: <Smartphone className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-dvh bg-slate-200/75 flex justify-center">
      {/* Mobile-First Centered Frame (Max 430px) */}
      <div
        className={`w-full max-w-[430px] min-h-dvh flex flex-col relative shadow-[0_0_40px_rgba(15,23,42,0.08)] ${
          isModeSakuDark ? 'bg-[#090D16]' : 'bg-slate-50'
        }`}
      >
        {/* Compact Sticky Header + Active Session Banner */}
        <header
          className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
            isModeSakuDark
              ? 'bg-[#090D16]/95 border-slate-800 text-white'
              : 'bg-white/95 border-slate-200 text-slate-900'
          }`}
        >
          <div className="h-12 px-4 flex items-center justify-between gap-3">
            <span className="font-display text-base font-extrabold tracking-tight whitespace-nowrap shrink-0">
              Brief<span className="text-amber-500">Kilat</span>
            </span>
            {activeSession && (
              <span
                className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                  activeSession.status === 'Siap Tayang'
                    ? isModeSakuDark
                      ? 'text-emerald-300'
                      : 'text-emerald-700'
                    : isModeSakuDark
                      ? 'text-amber-300'
                      : 'text-amber-700'
                }`}
              >
                {activeSession.status}
              </span>
            )}
          </div>

          {activeSession && (
            <div
              className={`px-4 py-1.5 flex items-center justify-between gap-2 text-xs border-t ${
                isModeSakuDark
                  ? 'bg-slate-900 border-slate-800 text-slate-200'
                  : 'bg-slate-900 border-slate-800 text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-amber-400 font-semibold shrink-0">Sesi Aktif:</span>
                <span className="font-medium truncate">{activeSession.title}</span>
              </div>
              {activeTab !== 'agenda' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('agenda')}
                  className="text-[11px] font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2 whitespace-nowrap shrink-0"
                >
                  Ganti
                </button>
              )}
            </div>
          )}
        </header>

        {/* Scrollable Content Viewport */}
        <main className="flex-1 px-4 pt-4 pb-24">
          {activeTab === 'agenda' && (
            <div className="mb-4 rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs font-semibold text-slate-900 leading-relaxed">
                Kuasai Pertanyaan Jebakan, Amankan Pesan Kunci dalam 60 Detik.
              </p>
            </div>
          )}

          {activeTab === 'agenda' && (
            <AgendaTab
              sessions={store.sessions}
              activeSessionId={activeSession?.id ?? ''}
              onSelectSession={handleSelectSession}
              onOpenCreate={() => {
                setEditingSession(null);
                setIsAgendaSheetOpen(true);
              }}
              onOpenEdit={(session) => {
                setEditingSession(session);
                setIsAgendaSheetOpen(true);
              }}
              onDeleteSession={handleDeleteSession}
              onToggleStatus={handleToggleStatus}
              onCopyWhatsApp={handleCopyWhatsApp}
              onDeleteLog={handleDeleteLog}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'message-house' && activeSession && (
            <MessageHouseTab
              session={activeSession}
              onUpdateSession={updateActiveSession}
            />
          )}

          {activeTab === 'bridging' && activeSession && (
            <BridgingTab
              session={activeSession}
              onOpenCreateQA={() => {
                setEditingQA(null);
                setIsQASheetOpen(true);
              }}
              onOpenEditQA={(qa) => {
                setEditingQA(qa);
                setIsQASheetOpen(true);
              }}
              onUpdateQAInline={handleUpdateQAInline}
              onDeleteQA={handleDeleteQA}
            />
          )}

          {activeTab === 'mode-saku' && activeSession && (
            <ModeSakuTab
              session={activeSession}
              theme={store.preferences.pocketTheme}
              fontSize={store.preferences.pocketFontSize}
              onChangeTheme={handleChangePocketTheme}
              onChangeFontSize={handleChangePocketFontSize}
              onOpenLogSheet={() => setIsLogSheetOpen(true)}
              onDeleteLog={(logId) => handleDeleteLog(activeSession.id, logId)}
              onCopyWhatsApp={handleCopyWhatsApp}
            />
          )}
        </main>

        {/* Non-blocking Toast Feedback */}
        {toastMessage && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[398px] pointer-events-none flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-3.5 py-2.5 text-xs font-semibold shadow-lg border border-slate-700">
              <Check className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="truncate">{toastMessage}</span>
            </div>
          </div>
        )}

        {/* Fixed Bottom Navigation Bar (4 Tabs) */}
        <nav
          aria-label="Navigasi Utama"
          className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 border-t backdrop-blur-md pb-safe transition-colors ${
            isModeSakuDark
              ? 'bg-[#090D16]/95 border-slate-800'
              : 'bg-white/95 border-slate-200'
          }`}
        >
          <div className="grid grid-cols-4 h-16 items-center">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative h-full min-h-[44px] flex flex-col items-center justify-center gap-1 px-1 transition-colors ${
                    isActive
                      ? isModeSakuDark
                        ? 'text-amber-400'
                        : 'text-slate-900'
                      : isModeSakuDark
                        ? 'text-slate-400 hover:text-slate-200'
                        : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {isActive && (
                    <span
                      className={`absolute top-0 h-0.5 w-8 rounded-full ${
                        isModeSakuDark ? 'bg-amber-400' : 'bg-slate-900'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  {item.icon}
                  <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom Sheets */}
        <AgendaSheet
          isOpen={isAgendaSheetOpen}
          editingSession={editingSession}
          onClose={() => {
            setIsAgendaSheetOpen(false);
            setEditingSession(null);
          }}
          onSave={handleSaveAgenda}
        />

        <QASheet
          isOpen={isQASheetOpen}
          editingQA={editingQA}
          onClose={() => {
            setIsQASheetOpen(false);
            setEditingQA(null);
          }}
          onSave={handleSaveQA}
        />

        {activeSession && (
          <InterviewLogSheet
            isOpen={isLogSheetOpen}
            sessionTitle={activeSession.title}
            isDark={isModeSakuDark}
            onClose={() => setIsLogSheetOpen(false)}
            onSave={handleSaveInterviewLog}
          />
        )}
      </div>
    </div>
  );
}
