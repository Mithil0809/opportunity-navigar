import React from 'react';
import { ClipboardCheck, Compass, ListChecks, ShieldCheck } from 'lucide-react';
import { UI_TEXT, t } from '../data/translations';
import { AppTab, Language } from '../types/disha';

interface BottomNavProps {
  lang: Language;
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  hasPlan: boolean;
  flaggedCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  lang,
  activeTab,
  onSelectTab,
  hasPlan,
  flaggedCount,
}) => {
  const tabs: {
    id: AppTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    indicator?: string;
  }[] = [
    {
      id: 'intake',
      label: lang === 'en' ? '1. Check' : '1. ಮಾಹಿತಿ',
      icon: Compass,
    },
    {
      id: 'results',
      label: lang === 'en' ? '2. Results' : '2. ಅವಕಾಶ',
      icon: ListChecks,
    },
    {
      id: 'action',
      label: lang === 'en' ? '3. Action' : '3. ಕ್ರಿಯೆ',
      icon: ClipboardCheck,
      indicator: hasPlan ? '✓' : undefined,
    },
    {
      id: 'datacheck',
      label: t(UI_TEXT.tabs.datacheck, lang),
      icon: ShieldCheck,
      indicator: flaggedCount > 0 ? String(flaggedCount) : undefined,
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 pb-safe"
    >
      <div className="grid grid-cols-4 h-14 items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center min-h-[48px] px-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#0F766E] ${
                isActive ? 'text-[#0F766E]' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" aria-hidden="true" />
                {tab.indicator && (
                  <span
                    className={`absolute -top-1.5 -right-2.5 text-[10px] font-bold tabular-nums leading-none px-1 py-0.5 rounded-full ${
                      tab.id === 'datacheck'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-teal-100 text-[#0F766E]'
                    }`}
                  >
                    {tab.indicator}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-semibold leading-tight mt-0.5 whitespace-nowrap truncate max-w-full">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
