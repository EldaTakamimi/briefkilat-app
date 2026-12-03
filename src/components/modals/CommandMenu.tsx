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
import { AppTranslation } from '../../i18n/appTranslations';
import { Brief } from '../../types/brief';

interface CommandMenuProps {
  isOpen: boolean;
  briefs: Brief[];
  activeBriefId: string;
  t: AppTranslation;
  onClose: () => void;
  onSelectBrief: (id: string) => void;
  onCreateNewBrief: () => void;
  onJumpCue5s: () => void;
  onLaunchDrill15s: () => void;
  onJumpTrapRouter: () => void;
  onCopyWhatsApp: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  isOpen,
  briefs,
  activeBriefId,
  t,
  onClose,
  onSelectBrief,
  onCreateNewBrief,
  onJumpCue5s,
  onLaunchDrill15s,
  onJumpTrapRouter,
  onCopyWhatsApp,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);

  const quickActions = useMemo(
    () => [
      {
        id: 'cmd-cue5',
        label: t.commandMenu.openCue5s,
        badge: '5.0s',
        icon: <Eye className="w-4 h-4 text-[#10B981]" strokeWidth={1.5} />,
        run: () => {
          onJumpCue5s();
          onClose();
        },
      },
      {
        id: 'cmd-drill15',
        label: t.commandMenu.startDrill15s,
        badge: '15.0s',
        icon: <Timer className="w-4 h-4 text-[#5E6AD2]" strokeWidth={1.5} />,
        run: () => {
          onLaunchDrill15s();
          onClose();
        },
      },
      {
        id: 'cmd-trap',
        label: t.commandMenu.openTrapRouter,
        badge: 'Pivot',
        icon: <ShieldAlert className="w-4 h-4 text-[#F59E0B]" strokeWidth={1.5} />,
        run: () => {
          onJumpTrapRouter();
          onClose();
        },
      },
      {
        id: 'cmd-wa',
        label: t.commandMenu.copyWa,
        badge: 'WA',
        icon: <Copy className="w-4 h-4 text-[#F7F8F8]" strokeWidth={1.5} />,
        run: () => {
          onCopyWhatsApp();
          onClose();
        },
      },
      {
        id: 'cmd-new',
        label: t.commandMenu.newAgenda,
        badge: 'New',
        icon: <Plus className="w-4 h-4 text-[#5E6AD2]" strokeWidth={1.5} />,
        run: () => {
          onClose();
          onCreateNewBrief();
        },
      },
    ],
    [
      onClose,
      onCopyWhatsApp,
      onCreateNewBrief,
      onJumpCue5s,
      onJumpTrapRouter,
      onLaunchDrill15s,
      t,
    ],
  );

  const normalized = query.trim().toLowerCase();
  const filteredActions = quickActions.filter((a) =>
    a.label.toLowerCase().includes(normalized),
  );
  const filteredBriefs = briefs.filter(
    (b) =>
      b.title.toLowerCase().includes(normalized) ||
      b.code.toLowerCase().includes(normalized) ||
      b.contextTag.toLowerCase().includes(normalized),
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#050506]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[400px] rounded-[22px] specular-surface-3 overflow-hidden"
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-[#9CA3AF] shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.commandMenu.searchPlaceholder}
                className="flex-1 bg-transparent text-sm text-[#F7F8F8] placeholder:text-[#6B7280] focus:outline-none"
                autoFocus
              />
              <button
                type="button"
                onClick={onClose}
                className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded-[10px] text-[#9CA3AF] hover:bg-white/[0.06] hover:text-[#F7F8F8] transition-colors"
                aria-label="Close Command Menu"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-[64vh] overflow-y-auto p-2 space-y-3">
              {filteredActions.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-xs font-semibold text-[#6B7280]">
                    {t.commandMenu.quickActions}
                  </p>
                  <div className="space-y-0.5">
                    {filteredActions.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={act.run}
                        className="w-full min-h-[42px] px-2.5 py-2 rounded-[10px] flex items-center justify-between gap-2 text-left text-xs font-medium text-[#F7F8F8] hover:bg-[#15171A] transition-colors"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          {act.icon}
                          <span className="truncate">{act.label}</span>
                        </span>
                        <span className="font-mono text-[11px] text-[#9CA3AF] bg-[#15171A] border border-white/[0.08] rounded-[6px] px-1.5 py-0.5 shrink-0">
                          {act.badge}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredBriefs.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-xs font-semibold text-[#6B7280]">
                    {t.commandMenu.switchBrief}
                  </p>
                  <div className="space-y-0.5">
                    {filteredBriefs.map((brief) => {
                      const isActive = brief.id === activeBriefId;
                      return (
                        <button
                          key={brief.id}
                          type="button"
                          onClick={() => {
                            onSelectBrief(brief.id);
                            onClose();
                          }}
                          className={`w-full min-h-[44px] px-2.5 py-2 rounded-[10px] flex items-center justify-between gap-2 text-left transition-colors ${
                            isActive
                              ? 'bg-[#5E6AD2]/18 border border-[#5E6AD2]/35 text-[#F7F8F8]'
                              : 'text-[#F7F8F8] hover:bg-[#15171A] border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-xs font-semibold text-[#9CA3AF] tabular-nums shrink-0">
                              {brief.code}
                            </span>
                            <span className="text-xs font-medium truncate">
                              {brief.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                brief.status === 'SIAP TEMPUR'
                                  ? 'bg-[#10B981]'
                                  : 'bg-[#F59E0B]'
                              }`}
                            />
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[#9CA3AF]"
                              strokeWidth={1.5}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredActions.length === 0 && filteredBriefs.length === 0 && (
                <div className="py-8 text-center text-xs text-[#9CA3AF]">
                  {t.commandMenu.noResults}
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-white/[0.06] bg-white/[0.02] flex items-center justify-between text-xs text-[#6B7280]">
              <span>Raycast / Linear ⌘K</span>
              <span className="font-mono">{t.commandMenu.footerHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
