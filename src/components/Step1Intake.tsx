import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Laptop,
  MapPin,
  ShoppingBag,
  Sparkles,
  Store,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { KARNATAKA_DISTRICTS } from '../data/districts';
import {
  AGE_LABELS,
  DOCUMENT_LABELS,
  EDUCATION_LABELS,
  GOAL_LABELS,
  INTEREST_LABELS,
  LOCATION_LABELS,
  UI_TEXT,
  t,
} from '../data/translations';
import {
  AgeGroup,
  DocumentId,
  EducationLevel,
  GoalOption,
  IntakeState,
  InterestOption,
  KarnatakaDistrictId,
  Language,
  LocationType,
} from '../types/disha';

interface Step1IntakeProps {
  lang: Language;
  intake: IntakeState;
  onChange: (next: IntakeState) => void;
  onSubmit: () => void;
}

const GOAL_ORDER: {
  id: GoalOption;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'job', icon: Briefcase },
  { id: 'training', icon: Wrench },
  { id: 'scholarship', icon: GraduationCap },
  { id: 'business', icon: Store },
];

const INTEREST_ORDER: {
  id: InterestOption;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'digital', icon: Laptop },
  { id: 'healthcare', icon: HeartPulse },
  { id: 'retail', icon: ShoppingBag },
  { id: 'electrical', icon: Wrench },
  { id: 'beauty', icon: Sparkles },
  { id: 'unsure', icon: HelpCircle },
];

const EDUCATION_ORDER: EducationLevel[] = [
  'below_10',
  'pass_10',
  'pass_12',
  'iti_diploma',
  'degree',
];

const AGE_ORDER: AgeGroup[] = ['16-18', '19-24'];
const LOCATION_ORDER: LocationType[] = ['urban', 'rural'];
const DOCUMENT_ORDER: DocumentId[] = [
  'aadhaar',
  'marks_10',
  'income_caste',
  'bank_account',
];

export const Step1Intake: React.FC<Step1IntakeProps> = ({
  lang,
  intake,
  onChange,
  onSubmit,
}) => {
  const [showAllDistricts, setShowAllDistricts] = useState(false);

  const handleDistrictChange = (districtId: KarnatakaDistrictId) => {
    const info = KARNATAKA_DISTRICTS.find((d) => d.id === districtId);
    onChange({
      ...intake,
      district: districtId,
      location: info ? info.defaultArea : intake.location,
    });
  };

  const toggleDoc = (docId: DocumentId) => {
    const exists = intake.documents.includes(docId);
    const nextDocs = exists
      ? intake.documents.filter((d) => d !== docId)
      : [...intake.documents, docId];

    onChange({
      ...intake,
      documents: nextDocs,
      noDocuments: nextDocs.length === 0 ? intake.noDocuments : false,
    });
  };

  const toggleNoneDocs = () => {
    onChange({
      ...intake,
      documents: [],
      noDocuments: !intake.noDocuments,
    });
  };

  return (
    <section aria-labelledby="step1-heading" className="space-y-8">
      <div className="max-w-2xl">
        <h1
          id="step1-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance"
        >
          {t(UI_TEXT.step1.heading, lang)}
        </h1>
        <p className="mt-2 text-base text-slate-700 leading-relaxed">
          {t(UI_TEXT.step1.subheading, lang)}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
        {/* Question 1: Goal */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {t(UI_TEXT.step1.q1Title, lang)}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GOAL_ORDER.map(({ id, icon: Icon }) => {
              const selected = intake.goal === id;
              const info = GOAL_LABELS[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChange({ ...intake, goal: id })}
                  aria-pressed={selected}
                  className={`w-full min-h-[64px] p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    selected
                      ? 'bg-teal-50/80 border-[#0F766E] text-slate-900 ring-1 ring-[#0F766E]'
                      : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      selected ? 'bg-[#0F766E] text-white' : 'bg-stone-200/70 text-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm sm:text-base leading-snug">
                      {lang === 'en' ? info.en : info.kn}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-snug">
                      {lang === 'en' ? info.subEn : info.subKn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Question 2: Area of Interest */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {t(UI_TEXT.step1.q2Title, lang)}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {INTEREST_ORDER.map(({ id, icon: Icon }) => {
              const selected = intake.interest === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChange({ ...intake, interest: id })}
                  aria-pressed={selected}
                  className={`min-h-[54px] px-3.5 py-3 rounded-xl border text-left flex items-center gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    selected
                      ? 'bg-teal-50/80 border-[#0F766E] text-slate-900 ring-1 ring-[#0F766E]'
                      : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      selected ? 'text-[#0F766E]' : 'text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold leading-snug">
                    {t(INTEREST_LABELS[id], lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Question 3: Education */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {t(UI_TEXT.step1.q3Title, lang)}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {EDUCATION_ORDER.map((edu) => {
              const selected = intake.education === edu;
              return (
                <button
                  key={edu}
                  type="button"
                  onClick={() => onChange({ ...intake, education: edu })}
                  aria-pressed={selected}
                  className={`min-h-[48px] px-4 py-3 rounded-xl border flex items-center justify-between gap-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    selected
                      ? 'bg-teal-50/80 border-[#0F766E] text-slate-900 ring-1 ring-[#0F766E]'
                      : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
                  }`}
                >
                  <span className="flex items-center gap-2.5 text-sm sm:text-base font-semibold">
                    <BookOpen
                      className={`w-4 h-4 shrink-0 ${
                        selected ? 'text-[#0F766E]' : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    {t(EDUCATION_LABELS[edu], lang)}
                  </span>
                  {selected && (
                    <Check className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question 4: Age & All 31 Karnataka Districts + Area Type */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900">
            {t(UI_TEXT.step1.q4Title, lang)}
          </h2>

          <div className="space-y-2.5">
            <div className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <span>{t(UI_TEXT.step1.ageLabel, lang)}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {AGE_ORDER.map((age) => {
                const selected = intake.ageGroup === age;
                return (
                  <button
                    key={age}
                    type="button"
                    onClick={() => onChange({ ...intake, ageGroup: age })}
                    aria-pressed={selected}
                    className={`min-h-[48px] px-4 py-2.5 rounded-xl border font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                      selected
                        ? 'bg-teal-50/80 border-[#0F766E] text-slate-900 ring-1 ring-[#0F766E]'
                        : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
                    }`}
                  >
                    <span>{t(AGE_LABELS[age], lang)}</span>
                    {selected && <Check className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-stone-100 space-y-3">
            <label
              htmlFor="karnataka-district-select"
              className="text-sm font-semibold text-slate-700 flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <span>{t(UI_TEXT.step1.locationLabel, lang)}</span>
            </label>

            <select
              id="karnataka-district-select"
              value={intake.district}
              onChange={(e) =>
                handleDistrictChange(e.target.value as KarnatakaDistrictId)
              }
              className="w-full min-h-[50px] px-4 py-2.5 rounded-xl border border-[#0F766E] bg-teal-50/40 text-slate-900 font-semibold text-sm sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              {KARNATAKA_DISTRICTS.map((dist) => (
                <option key={dist.id} value={dist.id}>
                  {lang === 'en' ? dist.en : dist.kn}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowAllDistricts((prev) => !prev)}
              className="min-h-[40px] text-xs sm:text-sm font-semibold text-[#0F766E] hover:text-[#115E59] inline-flex items-center gap-1.5"
            >
              {showAllDistricts ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {showAllDistricts
                  ? t(UI_TEXT.step1.hideDistrictsToggle, lang)
                  : t(UI_TEXT.step1.browseDistrictsToggle, lang)}
              </span>
            </button>

            {showAllDistricts && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-72 overflow-y-auto pr-1 pt-1">
                {KARNATAKA_DISTRICTS.map((dist) => {
                  const selected = intake.district === dist.id;
                  return (
                    <button
                      key={dist.id}
                      type="button"
                      onClick={() => {
                        handleDistrictChange(dist.id);
                        setShowAllDistricts(false);
                      }}
                      className={`min-h-[44px] px-3 py-2 rounded-lg border text-left text-xs sm:text-sm font-semibold transition-colors ${
                        selected
                          ? 'bg-[#0F766E] text-white border-[#0F766E]'
                          : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
                      }`}
                    >
                      {lang === 'en' ? dist.en : dist.kn}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="pt-2 space-y-2">
              <div className="text-xs font-semibold text-slate-600">
                {t(UI_TEXT.step1.areaTypeLabel, lang)}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {LOCATION_ORDER.map((loc) => {
                  const selected = intake.location === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => onChange({ ...intake, location: loc })}
                      aria-pressed={selected}
                      className={`min-h-[48px] px-3 py-2.5 rounded-xl border font-semibold text-xs sm:text-sm flex items-center justify-between gap-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                        selected
                          ? 'bg-teal-50/80 border-[#0F766E] text-slate-900 ring-1 ring-[#0F766E]'
                          : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
                      }`}
                    >
                      <span>{t(LOCATION_LABELS[loc], lang)}</span>
                      {selected && (
                        <Check className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Question 5: Documents in Hand (Full width) */}
      <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {t(UI_TEXT.step1.q5Title, lang)}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {t(UI_TEXT.step1.q5Helper, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DOCUMENT_ORDER.map((docId) => {
            const checked = intake.documents.includes(docId);
            return (
              <button
                key={docId}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleDoc(docId)}
                className={`min-h-[52px] px-4 py-3 rounded-xl border flex items-center gap-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  checked
                    ? 'bg-teal-50/80 border-[#0F766E] text-slate-900 ring-1 ring-[#0F766E]'
                    : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${
                    checked
                      ? 'bg-[#0F766E] border-[#0F766E] text-white'
                      : 'bg-white border-stone-400'
                  }`}
                >
                  {checked && <Check className="w-4 h-4" aria-hidden="true" />}
                </span>
                <span className="text-sm sm:text-base font-semibold leading-snug">
                  {t(DOCUMENT_LABELS[docId], lang)}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            role="checkbox"
            aria-checked={intake.noDocuments}
            onClick={toggleNoneDocs}
            className={`min-h-[52px] px-4 py-3 rounded-xl border flex items-center gap-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
              intake.noDocuments
                ? 'bg-amber-50 border-amber-600 text-slate-900 ring-1 ring-amber-600'
                : 'bg-[#FAFAF9] border-stone-200 text-slate-800 hover:border-stone-300'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${
                intake.noDocuments
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : 'bg-white border-stone-400'
              }`}
            >
              {intake.noDocuments && <Check className="w-4 h-4" aria-hidden="true" />}
            </span>
            <span className="text-sm sm:text-base font-semibold leading-snug">
              {t(UI_TEXT.step1.noDocsOption, lang)}
            </span>
          </button>
        </div>
      </div>

      {/* Primary Action CTA */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onSubmit}
          className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.99] text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <span>{t(UI_TEXT.step1.submitCta, lang)}</span>
          <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
