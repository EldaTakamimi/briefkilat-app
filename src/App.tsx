import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Command,
  Copy,
  Eye,
  ListChecks,
  ShieldAlert,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AgendaDrawer } from './components/AgendaDrawer';
import { AgendaSkeleton } from './components/AgendaSkeleton';
import { AntiJebakanTab } from './components/AntiJebakanTab';
import { CommandMenu } from './components/CommandMenu';
import { ModeSakuTab } from './components/ModeSakuTab';
import { PoinKunciTab } from './components/PoinKunciTab';
import { TrapModal } from './components/TrapModal';
import { DEFAULT_TRAP_PATTERNS } from './data/seedData';
import {
  AgendaStatus,
  BriefAgenda,
  BriefKilatStore,
  MainTab,
  PocketFontScale,
  PocketSubMode,
  PocketTheme,
  TrapCategory,
  TrapPattern,
} from './types';
import {
  formatWhatsAppExecutiveBrief,
  generateId,
  getNextBriefCode,
  loadBriefStore,
  resetBriefStoreToSeed,
  saveBriefStore,
} from './utils/storage';

export default function App() {
  const [store, setStore] = useState<BriefKilatStore>(() => loadBriefStore());
  const [activeTab, setActiveTab] = useState<MainTab>('poin-kunci');
  const [pocketSubMode, setPocketSubMode] = useState<PocketSubMode>('contekan');
  const [isSwitchingAgenda, setIsSwitchingAgenda] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [waCopiedFeedback, setWaCopiedFeedback] = useState(false);

  // Overlays
  const [isAgendaDrawerOpen, setIsAgendaDrawerOpen] = useState(false);
  const [agendaDrawerInitialMode, setAgendaDrawerInitialMode] = useState<
    'list' | 'create'
  >('list');
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);
  const [isTrapModalOpen, setIsTrapModalOpen] = useState(false);
  const [editingTrap, setEditingTrap] = useState<TrapPattern | null>(null);

  const switchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveBriefStore(store);
  }, [store]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandMenuOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isCommandMenuOpen) {
        setIsCommandMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandMenuOpen]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2200);
  };

  const activeAgenda = useMemo(() => {
    return (
      store.agendas.find((a) => a.id === store.activeAgendaId) ??
      store.agendas[0]
    );
  }, [store.agendas, store.activeAgendaId]);

  const isDaylightPocket =
    activeTab === 'mode-saku' &&
    pocketSubMode === 'contekan' &&
    store.preferences.pocketTheme === 'daylight';

  const triggerAgendaSwitchSkeleton = (nextId: string) => {
    if (nextId === store.activeAgendaId) return;
    setIsSwitchingAgenda(true);
    setStore((prev) => ({ ...prev, activeAgendaId: nextId }));
    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current);
    }
    switchTimerRef.current = window.setTimeout(() => {
      setIsSwitchingAgenda(false);
    }, 220);
  };

  const updateActiveAgenda = (
    updater: (agenda: BriefAgenda) => BriefAgenda,
  ) => {
    if (!activeAgenda) return;
    setStore((prev) => ({
      ...prev,
      agendas: prev.agendas.map((a) =>
        a.id === activeAgenda.id ? updater(a) : a,
      ),
    }));
  };

  const handleToggleStatus = (id: string) => {
    setStore((prev) => ({
      ...prev,
      agendas: prev.agendas.map((a) =>
        a.id === id
          ? {
              ...a,
              status: a.status === 'SIAP TEMPUR' ? 'DRAF' : 'SIAP TEMPUR',
              updatedAt: new Date().toISOString(),
            }
          : a,
      ),
    }));
  };

  const handleCreateAgenda = (payload: {
    title: string;
    context: string;
    status: AgendaStatus;
  }) => {
    const newCode = getNextBriefCode(store.agendas);
    const newAgenda: BriefAgenda = {
      id: generateId('agenda'),
      code: newCode,
      title: payload.title,
      context: payload.context,
      status: payload.status,
      updatedAt: new Date().toISOString(),
      keyFacts: ['', '', ''],
      redLine: '',
      trapPatterns: DEFAULT_TRAP_PATTERNS.map((t) => ({ ...t })),
      drillQuestions: [],
    };
    setIsSwitchingAgenda(true);
    setStore((prev) => ({
      ...prev,
      agendas: [newAgenda, ...prev.agendas],
      activeAgendaId: newAgenda.id,
    }));
    window.setTimeout(() => setIsSwitchingAgenda(false), 220);
    showToast(`${newCode} dibuat & diaktifkan`);
  };

  const handleEditAgenda = (
    id: string,
    payload: { title: string; context: string; status: AgendaStatus },
  ) => {
    setStore((prev) => ({
      ...prev,
      agendas: prev.agendas.map((a) =>
        a.id === id
          ? {
              ...a,
              title: payload.title,
              context: payload.context,
              status: payload.status,
              updatedAt: new Date().toISOString(),
            }
          : a,
      ),
    }));
    showToast('Agenda diperbarui');
  };

  const handleDeleteAgenda = (id: string) => {
    setStore((prev) => {
      if (prev.agendas.length <= 1) return prev;
      const remaining = prev.agendas.filter((a) => a.id !== id);
      const nextActive =
        prev.activeAgendaId === id ? remaining[0].id : prev.activeAgendaId;
      return {
        ...prev,
        agendas: remaining,
        activeAgendaId: nextActive,
      };
    });
    showToast('Agenda dihapus');
  };

  const handleResetSeedData = () => {
    setIsSwitchingAgenda(true);
    const fresh = resetBriefStoreToSeed();
    setStore(fresh);
    window.setTimeout(() => setIsSwitchingAgenda(false), 220);
    showToast('Data contoh BRF-01 s.d. BRF-03 dipulihkan');
  };

  const handleSaveTrap = (payload: {
    category: TrapCategory;
    title: string;
    sampleTrap: string;
    pivotFormula: string;
  }) => {
    if (editingTrap) {
      updateActiveAgenda((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        trapPatterns: prev.trapPatterns.map((t) =>
          t.id === editingTrap.id ? { ...t, ...payload } : t,
        ),
      }));
      showToast('Jurus diperbarui');
    } else {
      const newTrap: TrapPattern = {
        id: generateId('trap'),
        ...payload,
      };
      updateActiveAgenda((prev) => ({
        ...prev,
        updatedAt: new Date().toISOString(),
        trapPatterns: [...prev.trapPatterns, newTrap],
      }));
      showToast('Jurus baru ditambahkan');
    }
    setIsTrapModalOpen(false);
    setEditingTrap(null);
  };

  const handleDeleteTrap = (trapId: string) => {
    if (!activeAgenda || activeAgenda.trapPatterns.length <= 1) return;
    updateActiveAgenda((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      trapPatterns: prev.trapPatterns.filter((t) => t.id !== trapId),
    }));
    setIsTrapModalOpen(false);
    setEditingTrap(null);
    showToast('Jurus dihapus');
  };

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
        showToast(label);
        return true;
      } catch {
        showToast('Gagal menyalin ke clipboard');
        return false;
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const handleCopyWhatsApp = async () => {
    if (!activeAgenda) return;
    const text = formatWhatsAppExecutiveBrief(activeAgenda);
    const ok = await copyToClipboard(
      text,
      `Brief ${activeAgenda.code} siap tempel di WhatsApp`,
    );
    if (ok) {
      setWaCopiedFeedback(true);
      window.setTimeout(() => setWaCopiedFeedback(false), 1600);
    }
  };

  const handleChangeTheme = (pocketTheme: PocketTheme) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, pocketTheme },
    }));
  };

  const handleChangeFontScale = (pocketFontScale: PocketFontScale) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, pocketFontScale },
    }));
  };

  const handleToggleSound = () => {
    setStore((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        drillSoundEnabled: !prev.preferences.drillSoundEnabled,
      },
    }));
  };

  const dockTabs: { id: MainTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'poin-kunci',
      label: '1. Poin Kunci',
      icon: <ListChecks className="w-3.5 h-3.5" strokeWidth={1.5} />,
    },
    {
      id: 'anti-jebakan',
      label: '2. Anti-Jebakan',
      icon: <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.5} />,
    },
    {
      id: 'mode-saku',
      label: '3. Mode Saku',
      icon: <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />,
    },
  ];

  const isReady = activeAgenda?.status === 'SIAP TEMPUR';

  return (
    <div className="min-h-dvh bg-[#050506] relative flex justify-center overflow-x-hidden">
      {/* Subtle Top Radial Indigo Spotlight */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% -10%, rgba(94, 106, 210, 0.25), transparent)',
        }}
        aria-hidden="true"
      />

      {/* Mobile-First Device Frame (Max 430px, 1px rgba(255,255,255,0.08) border) */}
      <div
        className={`relative z-10 w-full max-w-[430px] min-h-dvh flex flex-col border-x transition-colors duration-200 ${
          isDaylightPocket
            ? 'bg-white border-neutral-200'
            : 'bg-[#08090A] border-white/[0.08]'
        }`}
      >
        {/* Morphing Top Dynamic Island Header */}
        <header
          className={`sticky top-0 z-30 border-b backdrop-blur-xl transition-colors ${
            isDaylightPocket
              ? 'bg-white/85 border-neutral-200 text-[#08090A]'
              : 'bg-[#08090A]/80 border-white/[0.08] text-white'
          }`}
        >
          <div className="px-3 py-2.5 flex items-center justify-between gap-2">
            {/* Morphing Dynamic Island Agenda Pill */}
            {activeAgenda && (
              <motion.button
                layout
                type="button"
                onClick={() => {
                  setAgendaDrawerInitialMode('list');
                  setIsAgendaDrawerOpen(true);
                }}
                className={`min-h-[36px] flex-1 min-w-0 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-left transition-colors active:scale-[0.99] ${
                  isDaylightPocket
                    ? 'bg-neutral-100 border-neutral-200 hover:border-neutral-300 text-[#08090A]'
                    : 'bg-[#0F1012] border-white/[0.1] border-t-white/[0.18] hover:border-white/[0.2] text-white'
                }`}
                aria-label="Pilih atau kelola agenda"
              >
                <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#5E6AD2]/20 text-[#5E6AD2] border border-[#5E6AD2]/35 shrink-0 tabular-nums">
                  {activeAgenda.code}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isReady
                      ? 'bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]'
                      : 'bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.8)]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium tracking-tight truncate flex-1">
                  {activeAgenda.title}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isDaylightPocket ? 'text-neutral-500' : 'text-[#8A8F98]'
                  }`}
                  strokeWidth={1.5}
                />
              </motion.button>
            )}

            {/* Quick Actions: Salin Brief WA + ⌘K Command Menu */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyWhatsApp}
                className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all active:scale-[0.97] whitespace-nowrap ${
                  waCopiedFeedback
                    ? 'bg-[#10B981]/15 border-[#10B981]/40 text-[#10B981]'
                    : isDaylightPocket
                      ? 'bg-neutral-100 border-neutral-200 text-[#08090A] hover:bg-neutral-200/70'
                      : 'bg-[#0F1012] border-white/[0.1] border-t-white/[0.16] text-white hover:border-white/[0.2]'
                }`}
                aria-label="Salin Brief WA"
              >
                {waCopiedFeedback ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={1.5} />
                )}
                <span>Salin Brief WA</span>
              </button>

              <button
                type="button"
                onClick={() => setIsCommandMenuOpen(true)}
                className={`min-h-[36px] min-w-[38px] inline-flex items-center justify-center gap-0.5 rounded-full border px-2 font-mono text-[11px] font-semibold transition-colors active:scale-[0.97] ${
                  isDaylightPocket
                    ? 'bg-neutral-100 border-neutral-200 text-[#08090A] hover:bg-neutral-200/70'
                    : 'bg-[#0F1012] border-white/[0.1] border-t-white/[0.16] text-[#8A8F98] hover:text-white hover:border-white/[0.2]'
                }`}
                aria-label="Buka Command Menu (Cmd+K)"
                title="Command Menu (⌘K)"
              >
                <Command className="w-3 h-3" strokeWidth={1.5} />
                <span>K</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Viewport (with 220ms Skeleton Shimmer on Agenda Switch) */}
        <main className="flex-1 px-4 pt-4 pb-28">
          {isSwitchingAgenda ? (
            <AgendaSkeleton activeTab={activeTab} />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${activeAgenda?.id ?? ''}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeTab === 'poin-kunci' && activeAgenda && (
                  <PoinKunciTab
                    agenda={activeAgenda}
                    onUpdateAgenda={updateActiveAgenda}
                    onOpenNewAgenda={() => {
                      setAgendaDrawerInitialMode('create');
                      setIsAgendaDrawerOpen(true);
                    }}
                    onCopyWhatsApp={handleCopyWhatsApp}
                  />
                )}

                {activeTab === 'anti-jebakan' && activeAgenda && (
                  <AntiJebakanTab
                    agenda={activeAgenda}
                    onOpenAddTrap={() => {
                      setEditingTrap(null);
                      setIsTrapModalOpen(true);
                    }}
                    onOpenEditTrap={(trap) => {
                      setEditingTrap(trap);
                      setIsTrapModalOpen(true);
                    }}
                    onCopyCue={(text) =>
                      copyToClipboard(text, 'Kalimat pembelok disalin')
                    }
                  />
                )}

                {activeTab === 'mode-saku' && activeAgenda && (
                  <ModeSakuTab
                    agenda={activeAgenda}
                    subMode={pocketSubMode}
                    onChangeSubMode={setPocketSubMode}
                    theme={store.preferences.pocketTheme}
                    fontScale={store.preferences.pocketFontScale}
                    soundEnabled={store.preferences.drillSoundEnabled}
                    onChangeTheme={handleChangeTheme}
                    onChangeFontScale={handleChangeFontScale}
                    onToggleSound={handleToggleSound}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </main>

        {/* Animated Checkmark Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[398px] pointer-events-none flex justify-center"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0F1012]/95 backdrop-blur-xl text-white px-3.5 py-2 text-xs font-medium border border-white/[0.12] border-t-white/[0.2] shadow-2xl">
                <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" strokeWidth={2} />
                <span className="truncate">{toast}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shared-Layout Floating Glass Bottom Dock (layoutId="appBottomDockPill") */}
        <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-[406px] pb-safe">
          <nav
            aria-label="Navigasi Utama BriefKilat"
            className={`grid grid-cols-3 p-1.5 rounded-full border backdrop-blur-xl transition-colors ${
              isDaylightPocket
                ? 'bg-white/90 border-neutral-200 shadow-lg'
                : 'bg-[#0F1012]/90 border-white/[0.08] border-t-white/[0.15] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.85)]'
            }`}
          >
            {dockTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 min-h-[44px] flex items-center justify-center gap-1.5 rounded-full px-2 py-2 transition-colors ${
                    isActive
                      ? 'text-white'
                      : isDaylightPocket
                        ? 'text-neutral-600 hover:text-[#08090A]'
                        : 'text-[#8A8F98] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="appBottomDockPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isDaylightPocket
                          ? 'bg-[#08090A]'
                          : 'bg-white/[0.12] border border-white/[0.14] shadow-[0_0_20px_-4px_rgba(94,106,210,0.55)]'
                      }`}
                    />
                  )}
                  {tab.icon}
                  <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Modals & Drawers */}
        <AgendaDrawer
          isOpen={isAgendaDrawerOpen}
          initialMode={agendaDrawerInitialMode}
          agendas={store.agendas}
          activeAgendaId={activeAgenda?.id ?? ''}
          onClose={() => setIsAgendaDrawerOpen(false)}
          onSelectAgenda={(id) => {
            triggerAgendaSwitchSkeleton(id);
            const found = store.agendas.find((a) => a.id === id);
            if (found) showToast(`${found.code} aktif`);
          }}
          onToggleStatus={handleToggleStatus}
          onCreateAgenda={handleCreateAgenda}
          onEditAgenda={handleEditAgenda}
          onDeleteAgenda={handleDeleteAgenda}
          onResetSeedData={handleResetSeedData}
        />

        <CommandMenu
          isOpen={isCommandMenuOpen}
          agendas={store.agendas}
          activeAgendaId={activeAgenda?.id ?? ''}
          onClose={() => setIsCommandMenuOpen(false)}
          onSelectAgenda={(id) => {
            triggerAgendaSwitchSkeleton(id);
            const found = store.agendas.find((a) => a.id === id);
            if (found) showToast(`${found.code} aktif`);
          }}
          onCreateNewAgenda={() => {
            setAgendaDrawerInitialMode('create');
            setIsAgendaDrawerOpen(true);
          }}
          onJumpContekan={() => {
            setPocketSubMode('contekan');
            setActiveTab('mode-saku');
          }}
          onLaunchLatihan={() => {
            setPocketSubMode('latihan');
            setActiveTab('mode-saku');
          }}
          onJumpAntiJebakan={() => {
            setActiveTab('anti-jebakan');
          }}
          onCopyWhatsApp={handleCopyWhatsApp}
        />

        <TrapModal
          isOpen={isTrapModalOpen}
          editingTrap={editingTrap}
          canDelete={(activeAgenda?.trapPatterns.length ?? 0) > 1}
          onClose={() => {
            setIsTrapModalOpen(false);
            setEditingTrap(null);
          }}
          onSave={handleSaveTrap}
          onDelete={handleDeleteTrap}
        />
      </div>
    </div>
  );
}
