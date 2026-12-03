import React from 'react';
import { Eye, ListChecks, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { AppTranslation } from '../../i18n/appTranslations';
import { MainTab } from '../../types/brief';

interface FloatingDockProps {
  activeTab: MainTab;
  t: AppTranslation;
  isDaylight: boolean;
  onSelectTab: (tab: MainTab) => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activeTab,
  t,
  isDaylight,
  onSelectTab,
}) => {
  const dockTabs: { id: MainTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'key-points',
      label: t.nav.keyPoints,
      icon: <ListChecks className="w-3.5 h-3.5" strokeWidth={1.5} />,
    },
    {
      id: 'trap-router',
      label: t.nav.trapRouter,
      icon: <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.5} />,
    },
    {
      id: 'pocket-mode',
      label: t.nav.pocketMode,
      icon: <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />,
    },
  ];

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-[406px] pb-safe">
      <nav
        aria-label="Navigasi Utama BriefKilat"
        className={`grid grid-cols-3 p-1.5 rounded-full backdrop-blur-xl transition-colors ${
          isDaylight
            ? 'bg-white/90 border border-neutral-200 shadow-lg'
            : 'specular-surface-3 !rounded-full bg-[#1C1E22]/90'
        }`}
      >
        {dockTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative z-10 min-h-[44px] flex items-center justify-center gap-1.5 rounded-full px-2 py-2 transition-colors ${
                isActive
                  ? 'text-white'
                  : isDaylight
                    ? 'text-neutral-600 hover:text-[#08090A]'
                    : 'text-[#9CA3AF] hover:text-[#F7F8F8]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="appBottomDockPill"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className={`absolute inset-0 rounded-full -z-10 ${
                    isDaylight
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
  );
};
