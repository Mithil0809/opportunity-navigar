import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageSquareHeart,
  Printer,
  Target,
} from 'lucide-react';
import { DOCUMENT_LABELS, UI_TEXT, t } from '../data/translations';
import {
  DocumentId,
  EvaluatedScheme,
  IntakeState,
  Language,
  SelectedActionPlan,
} from '../types/disha';
import { formatShareableActionSummary, getWeeklyGoalText } from '../utils/eligibility';

interface Step3ActionPlanProps {
  lang: Language;
  intake: IntakeState;
  plan: SelectedActionPlan | null;
  evaluated: EvaluatedScheme | null;
  onTogglePlanDoc: (docId: DocumentId) => void;
  onToggleOfflineReading: (enabled: boolean) => void;
  onGoToResults: () => void;
}

export const Step3ActionPlan: React.FC<Step3ActionPlanProps> = ({
  lang,
  intake,
  plan,
  evaluated,
  onTogglePlanDoc,
  onToggleOfflineReading,
  onGoToResults,
}) => {
  const [copied, setCopied] = useState(false);

  if (!plan || !evaluated) {
    return (
      <section className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-10 text-center max-w-xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">
          {t(UI_TEXT.step3.noPlanTitle, lang)}
        </h1>
        <p className="text-base text-slate-700 leading-relaxed">
          {t(UI_TEXT.step3.noPlanBody, lang)}
        </p>
        <button
          type="button"
          onClick={onGoToResults}
          className="min-h-[48px] px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t(UI_TEXT.step3.goToResults, lang)}</span>
        </button>
      </section>
    );
  }

  const { scheme } = evaluated;
  const weeklyGoal = getWeeklyGoalText(evaluated, intake);
  const userDocsInHand = new Set(intake.noDocuments ? [] : intake.documents);
  const allRelevantDocs: DocumentId[] = Array.from(
    new Set([...scheme.requiredDocs, ...scheme.optionalDocs])
  );

  const handleCopy = async () => {
    const text = formatShareableActionSummary(
      evaluated,
      intake,
      plan.checkedDocs,
      lang
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleDownloadTxt = () => {
    const text = formatShareableActionSummary(
      evaluated,
      intake,
      plan.checkedDocs,
      lang
    );
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `disha-action-plan-${scheme.id}-${lang}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const isOfflineView = plan.savedOfflineReading;

  return (
    <section
      aria-labelledby="step3-heading"
      className={
        isOfflineView
          ? 'bg-white border-2 border-slate-900 rounded-2xl p-5 sm:p-8 max-w-3xl mx-auto space-y-6'
          : 'space-y-6 max-w-4xl mx-auto'
      }
    >
      {/* Top Bar Controls */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1
            id="step3-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            {t(UI_TEXT.step3.heading, lang)}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {t(UI_TEXT.step3.offlineModeNote, lang)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleOfflineReading(!isOfflineView)}
            className={`min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
              isOfflineView
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-stone-300 hover:bg-stone-100'
            }`}
          >
            <BookOpenCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isOfflineView
                ? t(UI_TEXT.step3.exitOfflineMode, lang)
                : t(UI_TEXT.step3.offlineModeToggle, lang)}
            </span>
          </button>

          {!isOfflineView && (
            <button
              type="button"
              onClick={onGoToResults}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-700 font-semibold text-sm inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t(UI_TEXT.step3.changePlan, lang)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Single-Page Action Card */}
      <div className="print-card bg-white border border-stone-200 rounded-2xl p-5 sm:p-8 space-y-7">
        {/* Selected Opportunity Header */}
        <div className="border-b border-stone-200 pb-5 space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-600">
            <span className="text-[#0F766E]">{t(scheme.categoryLabel, lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{scheme.portalName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t(UI_TEXT.step2.lastVerifiedLabel, lang)}: {scheme.lastVerifiedDate}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {t(scheme.title, lang)}
          </h2>
          <p className="text-sm sm:text-base text-slate-700">
            {t(scheme.stipendOrSupport, lang)}
          </p>
        </div>

        {/* 1. Specific Goal for This Week */}
        <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0F766E]">
            <Target className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.step3.goalHeader, lang)}</span>
          </div>
          <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
            {t(weeklyGoal, lang)}
          </p>
          <div className="pt-1">
            <a
              href={scheme.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] underline underline-offset-4"
            >
              <span>{scheme.portalUrl}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 2. Exact Document Checklist */}
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {t(UI_TEXT.step3.checklistHeader, lang)}
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              {t(UI_TEXT.step3.checklistSub, lang)}
            </p>
          </div>

          <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl overflow-hidden">
            {allRelevantDocs.map((docId) => {
              const alreadyHad = userDocsInHand.has(docId);
              const packed = plan.checkedDocs.includes(docId) || alreadyHad;
              const isRequired = scheme.requiredDocs.includes(docId);
              const docInfo = DOCUMENT_LABELS[docId];

              return (
                <button
                  key={docId}
                  type="button"
                  role="checkbox"
                  aria-checked={packed}
                  onClick={() => onTogglePlanDoc(docId)}
                  className="w-full min-h-[56px] p-4 bg-white hover:bg-stone-50 flex items-start gap-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F766E]"
                >
                  <span
                    className={`w-6 h-6 mt-0.5 rounded-md border flex items-center justify-center shrink-0 ${
                      packed
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-white border-stone-400'
                    }`}
                  >
                    {packed && <Check className="w-4 h-4" aria-hidden="true" />}
                  </span>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-bold text-sm sm:text-base text-slate-900">
                        {t(docInfo, lang)}
                      </span>
                      <span aria-hidden="true" className="text-stone-400">·</span>
                      <span
                        className={`text-xs font-bold ${
                          alreadyHad ? 'text-[#0F766E]' : 'text-amber-700'
                        }`}
                      >
                        {alreadyHad
                          ? t(UI_TEXT.step3.inHandTag, lang)
                          : t(UI_TEXT.step3.needToGetTag, lang)}
                      </span>
                      {!isRequired && (
                        <>
                          <span aria-hidden="true" className="text-stone-400">·</span>
                          <span className="text-xs text-slate-500">
                            {lang === 'en' ? 'Helpful' : 'ಸಹಾಯಕ'}
                          </span>
                        </>
                      )}
                    </div>
                    {!alreadyHad && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                        {lang === 'en' ? docInfo.howToGetEn : docInfo.howToGetKn}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Facilitator Check-in Prompt */}
        <div className="border-t border-stone-200 pt-5 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <MessageSquareHeart className="w-5 h-5 text-[#0F766E] shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.step3.facilitatorHeader, lang)}</span>
          </div>
          <p className="text-sm text-slate-600">
            {t(UI_TEXT.step3.facilitatorSub, lang)}
          </p>
          <ol className="space-y-2.5 list-decimal list-inside text-sm sm:text-base text-slate-800 font-medium leading-relaxed bg-[#FAFAF9] border border-stone-200 rounded-xl p-4">
            <li>{t(scheme.facilitatorPrompts[0], lang)}</li>
            <li>{t(scheme.facilitatorPrompts[1], lang)}</li>
          </ol>
        </div>

        {/* 4. Action Buttons: Copy for WhatsApp, Download, Print */}
        <div className="no-print pt-3 border-t border-stone-200 flex flex-col sm:flex-row flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {copied
                ? t(UI_TEXT.step3.copied, lang)
                : t(UI_TEXT.step3.copyWhatsApp, lang)}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="min-h-[48px] px-5 py-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.step3.downloadTxt, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[48px] px-5 py-3 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.step3.printCard, lang)}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
