import React, { useState } from 'react';
import { Check, ChevronDown, Command, Copy, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppTranslation, LANGUAGE_OPTIONS } from '../../i18n/appTranslations';
import { Brief, LanguageCode } from '../../types/brief';

interface DynamicIslandHeaderProps {
  activeBrief: Brief | undefined;
  language: LanguageCode;
  t: AppTranslation;
  isDaylight: boolean;
  waCopiedFeedback: boolean;
  onOpenAgendaSheet: () => void;
  onCopyWhatsApp: () => void;
  onOpenCommandMenu: () => void;
  onChangeLanguage: (lang: LanguageCode) => void;
}

export const DynamicIslandHeader: React.FC<DynamicIslandHeaderProps> = ({
  activeBrief,
  language,
  t,
  isDaylight,
  waCopiedFeedback,
  onOpenAgendaSheet,
  onCopyWhatsApp,
  onOpenCommandMenu,
  onChangeLanguage,
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const isReady = activeBrief?.status === 'SIAP TEMPUR';

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-xl transition-colors ${
        isDaylight
          ? 'bg-white/85 border-neutral-200 text-[#08090A]'
          : 'bg-[#08090A]/80 border-white/[0.08] text-[#F7F8F8]'
      }`}
    >
      <div className="px-3 py-2.5 flex items-center justify-between gap-1.5">
        {/* Morphing Dynamic Island Agenda Pill */}
        {activeBrief && (
          <motion.button
            layout
            type="button"
            onClick={onOpenAgendaSheet}
            className={`min-h-[36px] flex-1 min-w-0 inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-left transition-colors active:scale-[0.99] ${
              isDaylight
                ? 'bg-neutral-100 border-neutral-200 hover:border-neutral-300 text-[#08090A]'
                : 'bg-[#0F1012] border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)] hover:border-white/[0.16] text-[#F7F8F8]'
            }`}
            aria-label={t.agendaSheet.titleList}
          >
            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-[6px] bg-[#5E6AD2]/18 text-[#5E6AD2] border border-[#5E6AD2]/35 shrink-0 tabular-nums">
              {activeBrief.code}
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isReady
                  ? 'bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.85)]'
                  : 'bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.85)]'
              }`}
              aria-hidden="true"
            />
            <span className="text-xs font-medium tracking-tight truncate flex-1">
              {activeBrief.title}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 shrink-0 ${
                isDaylight ? 'text-neutral-500' : 'text-[#9CA3AF]'
              }`}
              strokeWidth={1.5}
            />
          </motion.button>
        )}

        {/* Quick Actions: Language Pill, Salin Brief WA, ⌘K */}
        <div className="flex items-center gap-1 shrink-0 relative">
          <button
            type="button"
            onClick={() => setLangMenuOpen((prev) => !prev)}
            className={`min-h-[36px] inline-flex items-center gap-1 rounded-full border px-2 font-mono text-[11px] font-semibold transition-colors ${
              isDaylight
                ? 'bg-neutral-100 border-neutral-200 text-[#08090A] hover:bg-neutral-200/70'
                : 'bg-[#0F1012] border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)] text-[#9CA3AF] hover:text-white'
            }`}
            aria-label="Language selector"
            aria-expanded={langMenuOpen}
          >
            <Globe className="w-3 h-3" strokeWidth={1.5} />
            <span>{language.toUpperCase()}</span>
          </button>

          <AnimatePresence>
            {langMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="absolute right-12 top-11 z-50 rounded-[14px] specular-surface-3 p-1 flex flex-col min-w-[76px]"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onChangeLanguage(opt.code);
                      setLangMenuOpen(false);
                    }}
                    className={`min-h-[32px] px-2.5 rounded-[8px] font-mono text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                      language === opt.code
                        ? 'bg-[#5E6AD2]/20 text-[#5E6AD2]'
                        : 'text-[#9CA3AF] hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {language === opt.code && (
                      <Check className="w-3 h-3" strokeWidth={2} />
                    )}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={onCopyWhatsApp}
            className={`min-h-[36px] inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all active:scale-[0.97] whitespace-nowrap ${
              waCopiedFeedback
                ? 'bg-[#10B981]/15 border-[#10B981]/40 text-[#10B981]'
                : isDaylight
                  ? 'bg-neutral-100 border-neutral-200 text-[#08090A] hover:bg-neutral-200/70'
                  : 'bg-[#0F1012] border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)] text-[#F7F8F8] hover:border-white/[0.16]'
            }`}
            aria-label={t.header.copyWa}
          >
            {waCopiedFeedback ? (
              <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={1.5} />
            )}
            <span className="hidden xs:inline sm:inline">
              {waCopiedFeedback ? t.header.copiedWa : t.header.copyWa}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCommandMenu}
            className={`min-h-[36px] min-w-[36px] inline-flex items-center justify-center gap-0.5 rounded-full border px-2 font-mono text-[11px] font-semibold transition-colors active:scale-[0.97] ${
              isDaylight
                ? 'bg-neutral-100 border-neutral-200 text-[#08090A] hover:bg-neutral-200/70'
                : 'bg-[#0F1012] border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)] text-[#9CA3AF] hover:text-white'
            }`}
            aria-label={t.header.cmdKTitle}
            title={t.header.cmdKTitle}
          >
            <Command className="w-3 h-3" strokeWidth={1.5} />
            <span>K</span>
          </button>
        </div>
      </div>
    </header>
  );
};
