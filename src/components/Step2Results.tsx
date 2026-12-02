import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Route,
  ShieldAlert,
} from 'lucide-react';
import { DISTRICT_MAP } from '../data/districts';
import {
  AGE_LABELS,
  EDUCATION_LABELS,
  GOAL_LABELS,
  INTEREST_LABELS,
  LOCATION_LABELS,
  UI_TEXT,
  t,
} from '../data/translations';
import {
  EligibilityBucket,
  EvaluatedScheme,
  IntakeState,
  Language,
  SchemeOpportunity,
} from '../types/disha';
import { isNeedsVerification } from '../utils/eligibility';

interface Step2ResultsProps {
  lang: Language;
  intake: IntakeState;
  eligible: EvaluatedScheme[];
  almost: EvaluatedScheme[];
  bridge: EvaluatedScheme[];
  showBelow10JobRealityBanner: boolean;
  allSchemes: SchemeOpportunity[];
  selectedSchemeId: string | null;
  onEditIntake: () => void;
  onChooseStep: (evaluated: EvaluatedScheme) => void;
}

export const Step2Results: React.FC<Step2ResultsProps> = ({
  lang,
  intake,
  eligible,
  almost,
  bridge,
  showBelow10JobRealityBanner,
  allSchemes,
  selectedSchemeId,
  onEditIntake,
  onChooseStep,
}) => {
  const niosScheme = allSchemes.find((s) => s.id === 'nios-open-school-bridge');
  const pmkvyScheme = allSchemes.find((s) => s.id === 'pmkvy-4-skill-india');

  const evaluateSingleBridge = (scheme: SchemeOpportunity): EvaluatedScheme => ({
    scheme,
    bucket: 'eligible',
    honestReason: {
      en: 'Recommended bridge step you can start right away.',
      kn: 'ನೀವು ತಕ್ಷಣವೇ ಪ್ರಾರಂಭಿಸಬಹುದಾದ ಶಿಫಾರಸು ಮಾಡಿದ ಸೇತುವೆ ಹಂತ.',
    },
    missingDocs: [],
    isAgeBlocker: false,
    isEducationBlocker: false,
    isLocationBlocker: false,
    recommendedBridgeIds: [],
  });

  const renderCard = (item: EvaluatedScheme) => {
    const { scheme, bucket, honestReason } = item;
    const isSelected = selectedSchemeId === scheme.id;
    const needsCheck = isNeedsVerification(scheme.lastVerifiedDate);

    const statusLabel =
      bucket === 'eligible'
        ? t(UI_TEXT.step2.bucketEligibleTitle, lang)
        : bucket === 'almost'
        ? t(UI_TEXT.step2.bucketAlmostTitle, lang)
        : t(UI_TEXT.step2.bucketBridgeTitle, lang);

    const statusColor =
      bucket === 'eligible'
        ? 'text-[#0F766E]'
        : bucket === 'almost'
        ? 'text-amber-700'
        : 'text-rose-800';

    const StatusIcon =
      bucket === 'eligible'
        ? CheckCircle2
        : bucket === 'almost'
        ? Clock
        : Route;

    const ctaLabel =
      bucket === 'bridge'
        ? t(UI_TEXT.step2.chooseBridgeCta, lang)
        : t(UI_TEXT.step2.chooseStepCta, lang);

    return (
      <article
        key={scheme.id}
        className={`bg-white rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors ${
          isSelected
            ? 'border-[#0F766E] ring-1 ring-[#0F766E]'
            : 'border-stone-200'
        }`}
      >
        <div className="space-y-3">
          {/* Unboxed status + category metadata line (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
            <span className={`inline-flex items-center gap-1.5 ${statusColor}`}>
              <StatusIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{statusLabel}</span>
            </span>
            <span className="text-stone-400" aria-hidden="true">·</span>
            <span className="text-slate-600">{t(scheme.categoryLabel, lang)}</span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {t(scheme.title, lang)}
          </h3>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {t(scheme.shortSummary, lang)}
          </p>

          {/* Honest eligibility reason */}
          <div
            className={`rounded-xl p-3.5 text-sm leading-relaxed border ${
              bucket === 'eligible'
                ? 'bg-teal-50/60 border-teal-200/80 text-teal-950'
                : bucket === 'almost'
                ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                : 'bg-stone-100 border-stone-200 text-slate-900'
            }`}
          >
            <span className="font-semibold">{t(honestReason, lang)}</span>
          </div>

          {/* Key facts with hairline dividers */}
          <div className="pt-2 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-xs font-semibold text-slate-500">
                {t(UI_TEXT.step2.supportLabel, lang)}
              </div>
              <div className="text-slate-900 font-medium mt-0.5 leading-snug">
                {t(scheme.stipendOrSupport, lang)}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">
                {t(UI_TEXT.step2.durationLabel, lang)}
              </div>
              <div className="text-slate-900 font-medium mt-0.5 leading-snug">
                {t(scheme.duration, lang)}
              </div>
            </div>
          </div>

          {/* Strict Sourcing Metadata (Zero-Pill inline text) */}
          <div className="pt-3 border-t border-stone-100 text-xs text-slate-600 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-slate-800">{scheme.portalName}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {t(UI_TEXT.step2.lastVerifiedLabel, lang)}: {scheme.lastVerifiedDate}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  scheme.sourceStatus === 'verified'
                    ? 'font-semibold text-[#0F766E]'
                    : 'font-semibold text-amber-700'
                }
              >
                {scheme.sourceStatus === 'verified'
                  ? t(UI_TEXT.step2.verifiedRule, lang)
                  : t(UI_TEXT.step2.unconfirmedDeadline, lang)}
              </span>
              {needsCheck && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-amber-700">
                    {t(UI_TEXT.dataCheck.flaggedBadge, lang)}
                  </span>
                </>
              )}
            </div>
            <p className="text-slate-600 leading-snug">{t(scheme.deadlineNote, lang)}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChooseStep(item)}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <a
            href={scheme.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0F766E] inline-flex items-center justify-center gap-1.5 underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>{t(UI_TEXT.step2.officialPortalLabel, lang)}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  };

  return (
    <section aria-labelledby="step2-heading" className="space-y-8">
      {/* Header + Current Selection Summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1
            id="step2-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            {t(UI_TEXT.step2.heading, lang)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-700">
            {lang === 'en' ? GOAL_LABELS[intake.goal].en : GOAL_LABELS[intake.goal].kn}
            {' · '}
            {t(INTEREST_LABELS[intake.interest], lang)}
            {' · '}
            {t(EDUCATION_LABELS[intake.education], lang)}
            {' · '}
            {t(AGE_LABELS[intake.ageGroup], lang)}
            {' · '}
            {DISTRICT_MAP[intake.district]?.[lang] || DISTRICT_MAP.bengaluru_urban[lang]}
            {' · '}
            {t(LOCATION_LABELS[intake.location], lang)}
          </p>
        </div>

        <button
          type="button"
          onClick={onEditIntake}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t(UI_TEXT.step2.editAnswers, lang)}</span>
        </button>
      </div>

      {/* Crucial Honest Reality Banner when Below 10th + Immediate Job OR zero directly eligible */}
      {(showBelow10JobRealityBanner || eligible.length === 0) && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold text-slate-900">
                {showBelow10JobRealityBanner
                  ? t(UI_TEXT.step2.honestBridgeHeroTitle, lang)
                  : t(UI_TEXT.step2.honestNoEligibleTitle, lang)}
              </h2>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                {showBelow10JobRealityBanner
                  ? t(UI_TEXT.step2.honestBridgeHeroBody, lang)
                  : t(UI_TEXT.step2.honestNoEligibleBody, lang)}
              </p>
            </div>
          </div>

          {showBelow10JobRealityBanner && (niosScheme || pmkvyScheme) && (
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              {niosScheme && (
                <button
                  type="button"
                  onClick={() => onChooseStep(evaluateSingleBridge(niosScheme))}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <span>
                    {lang === 'en'
                      ? 'Start Bridge: NIOS 10th Open School'
                      : 'ಸೇತುವೆ ಮಾರ್ಗ: NIOS 10ನೇ ತರಗತಿ ಪ್ರಾರಂಭಿಸಿ'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
              {pmkvyScheme && (
                <button
                  type="button"
                  onClick={() => onChooseStep(evaluateSingleBridge(pmkvyScheme))}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-white border border-amber-400 hover:bg-amber-100/60 text-slate-900 font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <span>
                    {lang === 'en'
                      ? 'Start 3-Month Free Course: PMKVY 4.0'
                      : '3 ತಿಂಗಳ ಉಚಿತ ಕೋರ್ಸ್: PMKVY 4.0 ಪ್ರಾರಂಭಿಸಿ'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Bucket 1: Eligible Now */}
      <div className="space-y-4">
        <div className="border-b border-stone-200 pb-3">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.step2.bucketEligibleTitle, lang)}</span>
            <span className="text-base font-semibold text-slate-500 tabular-nums">
              ({eligible.length})
            </span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {t(UI_TEXT.step2.bucketEligibleDesc, lang)}
          </p>
        </div>

        {eligible.length === 0 ? (
          <p className="text-sm text-slate-600 bg-white border border-stone-200 rounded-xl p-4">
            {t(UI_TEXT.step2.emptyBucket, lang)}
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {eligible.map(renderCard)}
          </div>
        )}
      </div>

      {/* Bucket 2: Almost Eligible */}
      <div className="space-y-4">
        <div className="border-b border-stone-200 pb-3">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.step2.bucketAlmostTitle, lang)}</span>
            <span className="text-base font-semibold text-slate-500 tabular-nums">
              ({almost.length})
            </span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {t(UI_TEXT.step2.bucketAlmostDesc, lang)}
          </p>
        </div>

        {almost.length === 0 ? (
          <p className="text-sm text-slate-600 bg-white border border-stone-200 rounded-xl p-4">
            {t(UI_TEXT.step2.emptyBucket, lang)}
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {almost.map(renderCard)}
          </div>
        )}
      </div>

      {/* Bucket 3: Not Eligible Right Now — Honest Bridge Path */}
      <div className="space-y-4">
        <div className="border-b border-stone-200 pb-3">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.step2.bucketBridgeTitle, lang)}</span>
            <span className="text-base font-semibold text-slate-500 tabular-nums">
              ({bridge.length})
            </span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {t(UI_TEXT.step2.bucketBridgeDesc, lang)}
          </p>
        </div>

        {bridge.length === 0 ? (
          <p className="text-sm text-slate-600 bg-white border border-stone-200 rounded-xl p-4">
            {t(UI_TEXT.step2.emptyBucket, lang)}
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {bridge.map(renderCard)}
          </div>
        )}
      </div>
    </section>
  );
};
