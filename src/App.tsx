/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Lock, WifiOff } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { FacilitatorDataCheck } from './components/FacilitatorDataCheck';
import { Header } from './components/Header';
import { PWAInstallButton } from './components/PWAInstallButton';
import { Step1Intake } from './components/Step1Intake';
import { Step2Results } from './components/Step2Results';
import { Step3ActionPlan } from './components/Step3ActionPlan';
import { DEFAULT_SCHEMES } from './data/schemes';
import { UI_TEXT, t } from './data/translations';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import {
  AppTab,
  DocumentId,
  EvaluatedScheme,
  IntakeState,
  Language,
  SchemeOpportunity,
  SelectedActionPlan,
} from './types/disha';
import { evaluateSchemes, isNeedsVerification } from './utils/eligibility';

const STORAGE_KEYS = {
  lang: 'disha_lang_v1',
  intake: 'disha_intake_v1',
  plan: 'disha_plan_v1',
  schemes: 'disha_schemes_v1',
  tab: 'disha_tab_v1',
};

const DEFAULT_INTAKE: IntakeState = {
  goal: 'training',
  interest: 'unsure',
  education: 'pass_10',
  ageGroup: '19-24',
  district: 'bengaluru_urban',
  location: 'urban',
  documents: ['aadhaar'],
  noDocuments: false,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readIntakeStorage(): IntakeState {
  const stored = readStorage<Partial<IntakeState> & { location?: string }>(
    STORAGE_KEYS.intake,
    DEFAULT_INTAKE
  );
  const normalizedLocation =
    stored.location === 'rural' ? 'rural' : 'urban';
  return {
    ...DEFAULT_INTAKE,
    ...stored,
    district: stored.district || 'bengaluru_urban',
    location: normalizedLocation,
  };
}

function readSchemesStorage(): SchemeOpportunity[] {
  const stored = readStorage<SchemeOpportunity[]>(
    STORAGE_KEYS.schemes,
    DEFAULT_SCHEMES
  );
  return stored.map((scheme) => {
    const rawAllowed = scheme.allowedLocations as unknown as string[];
    const allowedLocations = rawAllowed.map((loc) =>
      loc === 'bengaluru' ? 'urban' : loc
    ) as ('urban' | 'rural')[];
    const weeklyEligible = scheme.weeklyGoalAction.eligible as unknown as Record<
      string,
      { en: string; kn: string }
    >;
    const weeklyPrep = scheme.weeklyGoalAction.bridgeOrPrep as unknown as Record<
      string,
      { en: string; kn: string }
    >;
    return {
      ...scheme,
      allowedLocations,
      weeklyGoalAction: {
        eligible: {
          urban: weeklyEligible.urban || weeklyEligible.bengaluru,
          rural: weeklyEligible.rural,
        },
        bridgeOrPrep: {
          urban: weeklyPrep.urban || weeklyPrep.bengaluru,
          rural: weeklyPrep.rural,
        },
      },
    };
  });
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.lang, 'en')
  );
  const [activeTab, setActiveTab] = useState<AppTab>(() =>
    readStorage<AppTab>(STORAGE_KEYS.tab, 'intake')
  );
  const [intake, setIntake] = useState<IntakeState>(() => readIntakeStorage());
  const [schemes, setSchemes] = useState<SchemeOpportunity[]>(() =>
    readSchemesStorage()
  );
  const [actionPlan, setActionPlan] = useState<SelectedActionPlan | null>(() =>
    readStorage<SelectedActionPlan | null>(STORAGE_KEYS.plan, null)
  );
  const [sessionToast, setSessionToast] = useState<string | null>(null);

  const isOnline = useOnlineStatus();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tab, JSON.stringify(activeTab));
    } catch {
      // ignore
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.intake, JSON.stringify(intake));
    } catch {
      // ignore
    }
  }, [intake]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.schemes, JSON.stringify(schemes));
    } catch {
      // ignore
    }
  }, [schemes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.plan, JSON.stringify(actionPlan));
    } catch {
      // ignore
    }
  }, [actionPlan]);

  useEffect(() => {
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
  }, [lang]);

  const evaluation = useMemo(
    () => evaluateSchemes(schemes, intake),
    [schemes, intake]
  );

  const flaggedCount = useMemo(
    () => schemes.filter((s) => isNeedsVerification(s.lastVerifiedDate)).length,
    [schemes]
  );

  const selectedEvaluatedScheme = useMemo(() => {
    if (!actionPlan) return null;
    const allEvaluated = [
      ...evaluation.eligible,
      ...evaluation.almost,
      ...evaluation.bridge,
    ];
    return (
      allEvaluated.find((item) => item.scheme.id === actionPlan.schemeId) || null
    );
  }, [actionPlan, evaluation]);

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChooseStep = (evaluated: EvaluatedScheme) => {
    const initialChecked = intake.noDocuments ? [] : [...intake.documents];
    setActionPlan({
      schemeId: evaluated.scheme.id,
      bucketAtSelection: evaluated.bucket,
      checkedDocs: initialChecked,
      savedOfflineReading: false,
      selectedAt: new Date().toISOString(),
    });
    handleSelectTab('action');
  };

  const handleTogglePlanDoc = (docId: DocumentId) => {
    if (!actionPlan) return;
    const exists = actionPlan.checkedDocs.includes(docId);
    const nextDocs = exists
      ? actionPlan.checkedDocs.filter((d) => d !== docId)
      : [...actionPlan.checkedDocs, docId];
    setActionPlan({
      ...actionPlan,
      checkedDocs: nextDocs,
    });
  };

  const handleToggleOfflineReading = (enabled: boolean) => {
    if (!actionPlan) return;
    setActionPlan({
      ...actionPlan,
      savedOfflineReading: enabled,
    });
  };

  const handleClearSession = () => {
    setIntake(DEFAULT_INTAKE);
    setActionPlan(null);
    setActiveTab('intake');
    try {
      window.localStorage.removeItem(STORAGE_KEYS.intake);
      window.localStorage.removeItem(STORAGE_KEYS.plan);
      window.localStorage.setItem(STORAGE_KEYS.tab, JSON.stringify('intake'));
    } catch {
      // ignore
    }
    setSessionToast(t(UI_TEXT.sessionCleared, lang));
    window.setTimeout(() => setSessionToast(null), 4000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateScheme = (updated: SchemeOpportunity) => {
    setSchemes((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const handleResetDefaultSchemes = () => {
    setSchemes(DEFAULT_SCHEMES);
  };

  const isOfflineReadingActive =
    activeTab === 'action' && Boolean(actionPlan?.savedOfflineReading);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-slate-900">
      {!isOfflineReadingActive && (
        <Header
          lang={lang}
          onToggleLang={setLang}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onClearSession={handleClearSession}
          hasPlan={Boolean(actionPlan)}
        />
      )}

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-24 md:pb-12 space-y-5">
        {/* Privacy-First & Offline Trust Strip (in scrollable workspace, not sticky) */}
        {!isOfflineReadingActive && (
          <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-stone-200">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-700">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E]">
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t(UI_TEXT.privacyBadge, lang)}</span>
              </span>
              {!isOnline && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700">
                  <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(UI_TEXT.offlineBadge, lang)}</span>
                </span>
              )}
            </div>

            <PWAInstallButton lang={lang} />
          </div>
        )}

        {sessionToast && (
          <div
            role="status"
            className="no-print rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-900"
          >
            {sessionToast}
          </div>
        )}

        {activeTab === 'intake' && (
          <Step1Intake
            lang={lang}
            intake={intake}
            onChange={setIntake}
            onSubmit={() => handleSelectTab('results')}
          />
        )}

        {activeTab === 'results' && (
          <Step2Results
            lang={lang}
            intake={intake}
            eligible={evaluation.eligible}
            almost={evaluation.almost}
            bridge={evaluation.bridge}
            showBelow10JobRealityBanner={evaluation.showBelow10JobRealityBanner}
            allSchemes={schemes}
            selectedSchemeId={actionPlan?.schemeId ?? null}
            onEditIntake={() => handleSelectTab('intake')}
            onChooseStep={handleChooseStep}
          />
        )}

        {activeTab === 'action' && (
          <Step3ActionPlan
            lang={lang}
            intake={intake}
            plan={actionPlan}
            evaluated={selectedEvaluatedScheme}
            onTogglePlanDoc={handleTogglePlanDoc}
            onToggleOfflineReading={handleToggleOfflineReading}
            onGoToResults={() => handleSelectTab('results')}
          />
        )}

        {activeTab === 'datacheck' && (
          <FacilitatorDataCheck
            lang={lang}
            schemes={schemes}
            onUpdateScheme={handleUpdateScheme}
            onReplaceAllSchemes={setSchemes}
            onResetDefaults={handleResetDefaultSchemes}
          />
        )}
      </main>

      {!isOfflineReadingActive && (
        <BottomNav
          lang={lang}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          hasPlan={Boolean(actionPlan)}
          flaggedCount={flaggedCount}
        />
      )}
    </div>
  );
}
