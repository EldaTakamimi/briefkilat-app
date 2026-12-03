import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppAtmosphere, AtmosphereTone } from './components/layout/AppAtmosphere';
import { DynamicIslandHeader } from './components/layout/DynamicIslandHeader';
import { FloatingDock } from './components/layout/FloatingDock';
import { AgendaSheet } from './components/modals/AgendaSheet';
import { CommandMenu } from './components/modals/CommandMenu';
import { TrapModal } from './components/modals/TrapModal';
import { KeyPointsScreen } from './components/screens/KeyPointsScreen';
import { TrapRouterScreen } from './components/screens/TrapRouterScreen';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { DEFAULT_TRAPS } from './data/seedBriefs';
import { APP_TRANSLATIONS } from './i18n/appTranslations';
import {
  Brief,
  BriefKilatAppState,
  BriefStatus,
  LanguageCode,
  MainTab,
  PocketFontScale,
  PocketSubMode,
  PocketTheme,
  TrapCategory,
  TrapPattern,
} from './types/brief';
import {
  formatWhatsAppBrief,
  generateId,
  getNextBriefCode,
  loadAppState,
  resetAppStateToSeed,
  saveAppState,
} from './utils/storage';

const PocketModeScreen = React.lazy(
  () => import('./components/screens/PocketModeScreen'),
);

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

const BriefSkeleton: React.FC = () => (
  <div className="space-y-4 py-1" aria-busy="true" aria-label="Loading brief">
    <div className="h-7 w-40 rounded-[10px] linear-skeleton" />
    <div className="h-24 w-full rounded-[16px] linear-skeleton" />
    <div className="h-24 w-full rounded-[16px] linear-skeleton" />
    <div className="h-24 w-full rounded-[16px] linear-skeleton" />
    <div className="h-28 w-full rounded-[22px] linear-skeleton" />
  </div>
);

export function App() {
  const [store, setStore] = useState<BriefKilatAppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<MainTab>('key-points');
  const [pocketSubMode, setPocketSubMode] = useState<PocketSubMode>('cue-5s');
  const [isRoutingTrap, setIsRoutingTrap] = useState(false);
  const [isDrillUrgent, setIsDrillUrgent] = useState(false);
  const [isSwitchingBrief, setIsSwitchingBrief] = useState(false);

  // Modals & Drawers
  const [agendaSheetOpen, setAgendaSheetOpen] = useState(false);
  const [agendaSheetMode, setAgendaSheetMode] = useState<'list' | 'create'>('list');
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [trapModalOpen, setTrapModalOpen] = useState(false);
  const [editingTrap, setEditingTrap] = useState<TrapPattern | null>(null);

  // Feedback
  const [waCopiedFeedback, setWaCopiedFeedback] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const switchTimerRef = useRef<number | null>(null);
  const waTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist to localStorage
  useEffect(() => {
    saveAppState(store);
  }, [store]);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
      if (waTimerRef.current) window.clearTimeout(waTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const t = APP_TRANSLATIONS[store.preferences.language];

  const activeBrief = useMemo(
    () =>
      store.briefs.find((b) => b.id === store.activeBriefId) ?? store.briefs[0],
    [store.briefs, store.activeBriefId],
  );

  const activeTraps = useMemo(() => {
    if (!activeBrief) return DEFAULT_TRAPS;
    return store.trapsByBriefId[activeBrief.id] ?? DEFAULT_TRAPS;
  }, [activeBrief, store.trapsByBriefId]);

  const showToast = useCallback(
    (message: string, tone: ToastState['tone'] = 'success') => {
      const id = Date.now();
      setToast({ id, message, tone });
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 2400);
    },
    [],
  );

  // Global Cmd+K / Ctrl+K & Escape shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandMenuOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        if (commandMenuOpen) setCommandMenuOpen(false);
        else if (trapModalOpen) setTrapModalOpen(false);
        else if (agendaSheetOpen) setAgendaSheetOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [agendaSheetOpen, commandMenuOpen, trapModalOpen]);

  // Context-reactive atmosphere & daylight override
  const isDaylightPocket =
    activeTab === 'pocket-mode' &&
    pocketSubMode === 'cue-5s' &&
    store.preferences.pocketTheme === 'daylight';

  const atmosphereTone: AtmosphereTone = useMemo(() => {
    if (
      activeTab === 'pocket-mode' &&
      pocketSubMode === 'drill-15s' &&
      isDrillUrgent
    ) {
      return 'crimson-pulse';
    }
    if (activeTab === 'pocket-mode' && pocketSubMode === 'cue-5s') {
      return 'emerald';
    }
    if (activeTab === 'trap-router' && isRoutingTrap) {
      return 'amber';
    }
    return 'indigo';
  }, [activeTab, pocketSubMode, isDrillUrgent, isRoutingTrap]);

  const handleSelectTab = useCallback((tab: MainTab) => {
    setActiveTab(tab);
    if (tab !== 'trap-router') setIsRoutingTrap(false);
    if (tab !== 'pocket-mode') setIsDrillUrgent(false);
  }, []);

  const handleSelectBrief = useCallback(
    (briefId: string) => {
      if (briefId === store.activeBriefId) return;
      const target = store.briefs.find((b) => b.id === briefId);
      setIsSwitchingBrief(true);
      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
      setStore((prev) => ({ ...prev, activeBriefId: briefId }));
      switchTimerRef.current = window.setTimeout(() => {
        setIsSwitchingBrief(false);
      }, 220);
      if (target) {
        showToast(`${target.code} ${t.toasts.briefActivated}`, 'info');
      }
    },
    [store.activeBriefId, store.briefs, showToast, t.toasts.briefActivated],
  );

  const handleUpdateActiveBrief = useCallback(
    (updater: (brief: Brief) => Brief) => {
      if (!activeBrief) return;
      setStore((prev) => ({
        ...prev,
        briefs: prev.briefs.map((b) =>
          b.id === activeBrief.id ? updater(b) : b,
        ),
      }));
    },
    [activeBrief],
  );

  const handleToggleStatus = useCallback((briefId: string) => {
    setStore((prev) => ({
      ...prev,
      briefs: prev.briefs.map((b) =>
        b.id === briefId
          ? {
              ...b,
              status: b.status === 'SIAP TEMPUR' ? 'DRAF' : 'SIAP TEMPUR',
              updatedAt: new Date().toISOString(),
            }
          : b,
      ),
    }));
  }, []);

  const handleCreateBrief = useCallback(
    (payload: { title: string; contextTag: string; status: BriefStatus }) => {
      const id = generateId('brf');
      setStore((prev) => {
        const code = getNextBriefCode(prev.briefs);
        const newBrief: Brief = {
          id,
          code,
          title: payload.title,
          contextTag: payload.contextTag,
          status: payload.status,
          updatedAt: new Date().toISOString(),
          facts: [
            { id: generateId('f1'), order: 1, text: '' },
            { id: generateId('f2'), order: 2, text: '' },
            { id: generateId('f3'), order: 3, text: '' },
          ],
          redLine: {
            text: '',
            isLocked: false,
          },
        };
        showToast(`${code} ${t.toasts.briefCreated}`);
        return {
          ...prev,
          briefs: [newBrief, ...prev.briefs],
          activeBriefId: id,
          trapsByBriefId: {
            ...prev.trapsByBriefId,
            [id]: DEFAULT_TRAPS.map((tr) => ({ ...tr })),
          },
        };
      });
      setActiveTab('key-points');
    },
    [showToast, t.toasts.briefCreated],
  );

  const handleEditBrief = useCallback(
    (
      briefId: string,
      payload: { title: string; contextTag: string; status: BriefStatus },
    ) => {
      setStore((prev) => ({
        ...prev,
        briefs: prev.briefs.map((b) =>
          b.id === briefId
            ? {
                ...b,
                title: payload.title,
                contextTag: payload.contextTag,
                status: payload.status,
                updatedAt: new Date().toISOString(),
              }
            : b,
        ),
      }));
      showToast(t.toasts.briefUpdated);
    },
    [showToast, t.toasts.briefUpdated],
  );

  const handleDeleteBrief = useCallback(
    (briefId: string) => {
      setStore((prev) => {
        if (prev.briefs.length <= 1) return prev;
        const remaining = prev.briefs.filter((b) => b.id !== briefId);
        const nextTraps = { ...prev.trapsByBriefId };
        delete nextTraps[briefId];
        return {
          ...prev,
          briefs: remaining,
          activeBriefId:
            prev.activeBriefId === briefId ? remaining[0].id : prev.activeBriefId,
          trapsByBriefId: nextTraps,
        };
      });
      showToast(t.toasts.briefDeleted, 'info');
    },
    [showToast, t.toasts.briefDeleted],
  );

  const handleResetSeed = useCallback(() => {
    const fresh = resetAppStateToSeed();
    setStore(fresh);
    setActiveTab('key-points');
    showToast(t.toasts.seedReset, 'info');
  }, [showToast, t.toasts.seedReset]);

  const handleCopyText = useCallback(
    async (text: string, feedbackMessage: string, isWaHeader = false) => {
      try {
        await navigator.clipboard.writeText(text);
        if (isWaHeader) {
          setWaCopiedFeedback(true);
          if (waTimerRef.current) window.clearTimeout(waTimerRef.current);
          waTimerRef.current = window.setTimeout(() => {
            setWaCopiedFeedback(false);
          }, 2000);
        }
        showToast(feedbackMessage);
      } catch {
        showToast(t.toasts.copyFailed, 'error');
      }
    },
    [showToast, t.toasts.copyFailed],
  );

  const handleCopyWhatsApp = useCallback(() => {
    if (!activeBrief) return;
    const text = formatWhatsAppBrief(activeBrief);
    void handleCopyText(
      text,
      `${activeBrief.code} · ${t.header.copiedWa}`,
      true,
    );
  }, [activeBrief, handleCopyText, t.header.copiedWa]);

  // Trap CRUD
  const handleSaveTrap = useCallback(
    (payload: {
      category: TrapCategory;
      label: string;
      sampleQuestion: string;
      pivotPhrase: string;
      recommendedFactOrder: 1 | 2 | 3;
    }) => {
      if (!activeBrief) return;
      setStore((prev) => {
        const current = prev.trapsByBriefId[activeBrief.id] ?? DEFAULT_TRAPS;
        const updated = editingTrap
          ? current.map((item) =>
              item.id === editingTrap.id ? { ...item, ...payload } : item,
            )
          : [
              ...current,
              {
                id: generateId('trap'),
                ...payload,
                isCustom: true,
              },
            ];
        return {
          ...prev,
          trapsByBriefId: {
            ...prev.trapsByBriefId,
            [activeBrief.id]: updated,
          },
        };
      });
      showToast(editingTrap ? t.toasts.trapUpdated : t.toasts.trapAdded);
      setTrapModalOpen(false);
      setEditingTrap(null);
    },
    [activeBrief, editingTrap, showToast, t.toasts.trapAdded, t.toasts.trapUpdated],
  );

  const handleDeleteTrap = useCallback(
    (trapId: string) => {
      if (!activeBrief) return;
      setStore((prev) => {
        const current = prev.trapsByBriefId[activeBrief.id] ?? DEFAULT_TRAPS;
        if (current.length <= 1) return prev;
        return {
          ...prev,
          trapsByBriefId: {
            ...prev.trapsByBriefId,
            [activeBrief.id]: current.filter((item) => item.id !== trapId),
          },
        };
      });
      showToast(t.toasts.trapDeleted, 'info');
      setTrapModalOpen(false);
      setEditingTrap(null);
    },
    [activeBrief, showToast, t.toasts.trapDeleted],
  );

  // Preferences updates
  const handleChangeLanguage = useCallback((language: LanguageCode) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, language },
    }));
  }, []);

  const handleChangePocketTheme = useCallback((pocketTheme: PocketTheme) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, pocketTheme },
    }));
  }, []);

  const handleChangeFontScale = useCallback((pocketFontScale: PocketFontScale) => {
    setStore((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, pocketFontScale },
    }));
  }, []);

  const handleToggleSound = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        drillSoundEnabled: !prev.preferences.drillSoundEnabled,
      },
    }));
  }, []);

  return (
    <div className="min-h-dvh w-full bg-[#050506] flex justify-center selection:bg-[#5E6AD2]/35 selection:text-white">
      {/* Centered 430px Mobile Executive Stage */}
      <div
        className={`relative w-full max-w-[430px] min-h-dvh flex flex-col border-x transition-colors duration-200 ${
          isDaylightPocket
            ? 'bg-white border-neutral-200 text-[#08090A]'
            : 'bg-[#08090A] border-white/[0.08] text-[#F7F8F8]'
        }`}
      >
        {/* Context-Reactive Atmosphere */}
        <AppAtmosphere tone={atmosphereTone} isDaylight={isDaylightPocket} />

        {/* Dynamic Island Header */}
        <DynamicIslandHeader
          activeBrief={activeBrief}
          language={store.preferences.language}
          t={t}
          isDaylight={isDaylightPocket}
          waCopiedFeedback={waCopiedFeedback}
          onOpenAgendaSheet={() => {
            setAgendaSheetMode('list');
            setAgendaSheetOpen(true);
          }}
          onCopyWhatsApp={handleCopyWhatsApp}
          onOpenCommandMenu={() => setCommandMenuOpen(true)}
          onChangeLanguage={handleChangeLanguage}
        />

        {/* Main Viewport */}
        <main className="relative z-10 flex-1 px-4 pt-4 pb-28">
          {isSwitchingBrief || !activeBrief ? (
            <BriefSkeleton />
          ) : (
            <AnimatePresence mode="wait">
              {activeTab === 'key-points' && (
                <motion.div
                  key={`kp-${activeBrief.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <KeyPointsScreen
                    brief={activeBrief}
                    t={t}
                    onUpdateBrief={handleUpdateActiveBrief}
                    onOpenNewBrief={() => {
                      setAgendaSheetMode('create');
                      setAgendaSheetOpen(true);
                    }}
                    onCopyWhatsApp={handleCopyWhatsApp}
                  />
                </motion.div>
              )}

              {activeTab === 'trap-router' && (
                <motion.div
                  key={`tr-${activeBrief.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <TrapRouterScreen
                    brief={activeBrief}
                    traps={activeTraps}
                    t={t}
                    onOpenAddTrap={() => {
                      setEditingTrap(null);
                      setTrapModalOpen(true);
                    }}
                    onOpenEditTrap={(trap) => {
                      setEditingTrap(trap);
                      setTrapModalOpen(true);
                    }}
                    onCopyCue={(cueText) =>
                      void handleCopyText(cueText, t.trapRouter.copiedCue)
                    }
                    onTrapActiveChange={setIsRoutingTrap}
                  />
                </motion.div>
              )}

              {activeTab === 'pocket-mode' && (
                <motion.div
                  key={`pm-${activeBrief.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <ErrorBoundary>
                    <Suspense fallback={<BriefSkeleton />}>
                      <PocketModeScreen
                        brief={activeBrief}
                        traps={activeTraps}
                        subMode={pocketSubMode}
                        theme={store.preferences.pocketTheme}
                        fontScale={store.preferences.pocketFontScale}
                        soundEnabled={store.preferences.drillSoundEnabled}
                        t={t}
                        onChangeSubMode={setPocketSubMode}
                        onChangeTheme={handleChangePocketTheme}
                        onChangeFontScale={handleChangeFontScale}
                        onToggleSound={handleToggleSound}
                        onUrgencyChange={setIsDrillUrgent}
                      />
                    </Suspense>
                  </ErrorBoundary>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </main>

        {/* Floating Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-[380px] rounded-full specular-surface-3 px-3.5 py-2 flex items-center gap-2 text-xs font-medium text-[#F7F8F8] whitespace-nowrap"
            >
              {toast.tone === 'success' ? (
                <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" strokeWidth={2} />
              ) : (
                <Info
                  className={`w-3.5 h-3.5 shrink-0 ${
                    toast.tone === 'error' ? 'text-[#EF4444]' : 'text-[#5E6AD2]'
                  }`}
                  strokeWidth={1.75}
                />
              )}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Bottom Dock */}
        <FloatingDock
          activeTab={activeTab}
          t={t}
          isDaylight={isDaylightPocket}
          onSelectTab={handleSelectTab}
        />

        {/* Agenda Sheet Drawer */}
        <AgendaSheet
          isOpen={agendaSheetOpen}
          initialMode={agendaSheetMode}
          briefs={store.briefs}
          activeBriefId={store.activeBriefId}
          t={t}
          onClose={() => setAgendaSheetOpen(false)}
          onSelectBrief={handleSelectBrief}
          onToggleStatus={handleToggleStatus}
          onCreateBrief={handleCreateBrief}
          onEditBrief={handleEditBrief}
          onDeleteBrief={handleDeleteBrief}
          onResetSeed={handleResetSeed}
        />

        {/* Raycast/Linear Command Menu (⌘K) */}
        <CommandMenu
          isOpen={commandMenuOpen}
          briefs={store.briefs}
          activeBriefId={store.activeBriefId}
          t={t}
          onClose={() => setCommandMenuOpen(false)}
          onSelectBrief={handleSelectBrief}
          onCreateNewBrief={() => {
            setAgendaSheetMode('create');
            setAgendaSheetOpen(true);
          }}
          onJumpCue5s={() => {
            setActiveTab('pocket-mode');
            setPocketSubMode('cue-5s');
          }}
          onLaunchDrill15s={() => {
            setActiveTab('pocket-mode');
            setPocketSubMode('drill-15s');
          }}
          onJumpTrapRouter={() => handleSelectTab('trap-router')}
          onCopyWhatsApp={handleCopyWhatsApp}
        />

        {/* Trap CRUD Modal */}
        <TrapModal
          isOpen={trapModalOpen}
          editingTrap={editingTrap}
          canDelete={activeTraps.length > 1}
          t={t}
          onClose={() => {
            setTrapModalOpen(false);
            setEditingTrap(null);
          }}
          onSave={handleSaveTrap}
          onDelete={handleDeleteTrap}
        />
      </div>
    </div>
  );
}

export default App;
