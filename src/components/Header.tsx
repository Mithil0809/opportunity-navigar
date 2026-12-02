import React, { useEffect, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { UI_TEXT, t } from '../data/translations';
import { AppTab, Language } from '../types/disha';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onClearSession: () => void;
  hasPlan: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  activeTab,
  onSelectTab,
  onClearSession,
  hasPlan,
}) => {
  const [confirmingClear, setConfirmingClear] = useState(false);

  useEffect(() => {
    if (!confirmingClear) return;
    const timer = window.setTimeout(() => setConfirmingClear(false), 3500);
    return () => window.clearTimeout(timer);
  }, [confirmingClear]);

  const handleClearClick = () => {
    if (!confirmingClear) {
      setConfirmingClear(true);
      return;
    }
    setConfirmingClear(false);
    onClearSession();
  };

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'intake', label: t(UI_TEXT.tabs.intake, lang) },
    { id: 'results', label: t(UI_TEXT.tabs.results, lang) },
    { id: 'action', label: t(UI_TEXT.tabs.action, lang) },
    { id: 'datacheck', label: t(UI_TEXT.tabs.datacheck, lang) },
  ];

  return (
    <header className="no-print sticky top-0 z-30 h-14 bg-[#FAFAF9]/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark (single line) */}
        <button
          type="button"
          onClick={() => onSelectTab('intake')}
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] rounded-lg"
        >
          <Compass className="w-5 h-5 text-[#0F766E] shrink-0" aria-hidden="true" />
          <span>{t(UI_TEXT.brandName, lang)}</span>
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[44px] flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isActive
                    ? 'text-[#0F766E]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'action' && hasPlan && (
                  <span className="text-xs font-bold text-[#0F766E]" aria-hidden="true">
                    ✓
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0F766E]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Prominent Bilingual Toggle + Clear Session */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center bg-stone-200/80 p-0.5 rounded-lg border border-stone-300/80"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 min-h-[38px] transition-colors focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                lang === 'en'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('kn')}
              className={`px-2.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 min-h-[38px] transition-colors focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                lang === 'kn'
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          <button
            type="button"
            onClick={handleClearClick}
            title={t(UI_TEXT.clearSession, lang)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 min-h-[40px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
              confirmingClear
                ? 'bg-amber-600 text-white border-amber-700'
                : 'bg-white text-slate-700 border-stone-300 hover:bg-stone-100'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {confirmingClear ? t(UI_TEXT.confirmClear, lang) : t(UI_TEXT.clearSession, lang)}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
