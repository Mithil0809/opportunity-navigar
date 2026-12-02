import React, { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { UI_TEXT, t } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/disha';

interface PWAInstallButtonProps {
  lang: Language;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t(UI_TEXT.installApp, lang)}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="min-h-[40px] px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t(UI_TEXT.installIOS, lang)}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'en'
                  ? 'Save Disha to Home Screen'
                  : 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ದಿಶಾ ಉಳಿಸಿ'}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {lang === 'en'
                  ? '1. Tap the Share icon in Safari.\n2. Scroll down and tap "Add to Home Screen" for offline use.'
                  : '1. ಸಫಾರಿಯಲ್ಲಿ Share ಐಕಾನ್ ಒತ್ತಿರಿ.\n2. ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ ಆಫ್‌ಲೈನ್ ಬಳಕೆಗಾಗಿ "Add to Home Screen" ಒತ್ತಿರಿ.'}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-[#0F766E] text-white font-semibold text-sm"
              >
                {lang === 'en' ? 'Got it' : 'ಸರಿ'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
