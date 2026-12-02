import { DISTRICT_MAP } from '../data/districts';
import { DOCUMENT_LABELS, GOAL_LABELS, UI_TEXT } from '../data/translations';
import {
  AgeGroup,
  BilingualText,
  DocumentId,
  EducationLevel,
  EvaluatedScheme,
  IntakeState,
  Language,
  SchemeOpportunity,
} from '../types/disha';

const EDUCATION_RANK: Record<EducationLevel, number> = {
  below_10: 0,
  pass_10: 1,
  pass_12: 2,
  iti_diploma: 3,
  degree: 4,
};

export const REFERENCE_TODAY = '2026-12-02';

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function daysSinceVerified(lastVerifiedDate: string): number {
  const verified = new Date(`${lastVerifiedDate}T00:00:00`);
  const today = new Date(`${getTodayISO()}T00:00:00`);
  if (Number.isNaN(verified.getTime())) return 999;
  const diffMs = today.getTime() - verified.getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

export function isNeedsVerification(lastVerifiedDate: string): boolean {
  return daysSinceVerified(lastVerifiedDate) > 60;
}

function matchesAgeGroup(ageGroup: AgeGroup, minAge: number, maxAge: number): { ok: boolean; near18: boolean } {
  if (ageGroup === '16-18') {
    if (minAge <= 16 && maxAge >= 16) return { ok: true, near18: false };
    if (minAge <= 18 && maxAge >= 18) return { ok: false, near18: true };
    return { ok: false, near18: false };
  }
  // 19-24
  return { ok: minAge <= 24 && maxAge >= 19, near18: false };
}

function joinDocNames(docs: DocumentId[], lang: Language): string {
  return docs.map((d) => DOCUMENT_LABELS[d][lang]).join(', ');
}

export function evaluateSchemes(
  schemes: SchemeOpportunity[],
  intake: IntakeState
): {
  eligible: EvaluatedScheme[];
  almost: EvaluatedScheme[];
  bridge: EvaluatedScheme[];
  showBelow10JobRealityBanner: boolean;
} {
  const userEduRank = EDUCATION_RANK[intake.education];
  const userDocs = new Set(intake.noDocuments ? [] : intake.documents);

  const eligible: EvaluatedScheme[] = [];
  const almost: EvaluatedScheme[] = [];
  const bridge: EvaluatedScheme[] = [];

  for (const scheme of schemes) {
    const minEduRank = EDUCATION_RANK[scheme.minEducation];
    const eduOk = userEduRank >= minEduRank;
    const { ok: ageOk, near18 } = matchesAgeGroup(intake.ageGroup, scheme.minAge, scheme.maxAge);
    const locationOk = scheme.allowedLocations.includes(intake.location);
    const goalMatch = scheme.goals.includes(intake.goal);
    const interestMatch =
      intake.interest === 'unsure' || scheme.interests.includes(intake.interest);

    const missingDocs = scheme.requiredDocs.filter((doc) => !userDocs.has(doc));

    // Special check for Below 10th + Immediate Job:
    // Skill courses (PMKVY, DDU-GKY) are bridge training steps, NOT immediate direct formal jobs.
    // If user wants Immediate Job + Below 10th, keep formal jobs out of Eligible Now and surface Bridge Steps clearly.
    const isDirectJobMatch = scheme.id === 'naps-apprenticeship-india' || scheme.id === 'karnataka-yuva-nidhi';
    const isTrainingOrBridgeForBelow10Job =
      intake.education === 'below_10' &&
      intake.goal === 'job' &&
      !isDirectJobMatch;

    if (!eduOk || !locationOk || (!ageOk && !near18)) {
      // Honest Bridge / Not Eligible Right Now
      const reasonsEn: string[] = [];
      const reasonsKn: string[] = [];

      if (!eduOk) {
        if (scheme.minEducation === 'pass_10') {
          reasonsEn.push('Requires at least 10th Pass');
          reasonsKn.push('ಕನಿಷ್ಠ 10ನೇ ತರಗತಿ ಪಾಸ್ ಅಗತ್ಯವಿದೆ');
        } else if (scheme.minEducation === 'iti_diploma') {
          reasonsEn.push('Strictly for Degree or Diploma graduates');
          reasonsKn.push('ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿದವರಿಗೆ ಮಾತ್ರ');
        }
      }

      if (!locationOk) {
        reasonsEn.push('Open only for Rural Karnataka residents');
        reasonsKn.push('ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕ ನಿವಾಸಿಗಳಿಗೆ ಮಾತ್ರ ಲಭ್ಯ');
      }

      if (!ageOk && !near18) {
        reasonsEn.push(`Age requirement is ${scheme.minAge}–${scheme.maxAge} years`);
        reasonsKn.push(`ವಯಸ್ಸಿನ ಮಿತಿ ${scheme.minAge}–${scheme.maxAge} ವರ್ಷಗಳು`);
      }

      const bridgeIds: string[] = [];
      if (!eduOk) {
        bridgeIds.push('nios-open-school-bridge', 'pmkvy-4-skill-india');
      }
      if (!locationOk) {
        bridgeIds.push('pmkvy-4-skill-india', 'kaushalya-karnataka-cmkky');
      }

      bridge.push({
        scheme,
        bucket: 'bridge',
        honestReason: {
          en: reasonsEn.join(' · ') || 'Does not match current profile criteria.',
          kn: reasonsKn.join(' · ') || 'ಪ್ರಸ್ತುತ ಮಾಹಿತಿಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.',
        },
        missingDocs,
        isAgeBlocker: !ageOk,
        isEducationBlocker: !eduOk,
        isLocationBlocker: !locationOk,
        recommendedBridgeIds: Array.from(new Set(bridgeIds)),
      });
      continue;
    }

    // If Below 10th + Immediate Job and this is a Bridge program (NIOS / PMKVY / DDU-GKY),
    // treat PMKVY / DDU-GKY / NIOS as actionable Bridge / Eligible Steps depending on missing docs
    if (near18 || missingDocs.length > 0) {
      const partsEn: string[] = [];
      const partsKn: string[] = [];

      if (near18) {
        partsEn.push('You meet education rules, and batch entry starts at age 18 (prepare documents now or start PMKVY at 15+)');
        partsKn.push('ನೀವು ಶಿಕ್ಷಣ ನಿಯಮಕ್ಕೆ ಅರ್ಹರು; 18 ವರ್ಷ ತುಂಬಿದ ತಕ್ಷಣ ಪ್ರವೇಶ ಪಡೆಯಲು ಈಗಲೇ ದಾಖಲೆ ಸಿದ್ಧಪಡಿಸಿ (ಅಥವಾ 15+ PMKVY ಪ್ರಾರಂಭಿಸಿ)');
      } else {
        partsEn.push('You qualify by age and education');
        partsKn.push('ವಯಸ್ಸು ಮತ್ತು ಶಿಕ್ಷಣದ ಆಧಾರದ ಮೇಲೆ ನೀವು ಅರ್ಹರಾಗಿದ್ದೀರಿ');
      }

      if (missingDocs.length > 0) {
        partsEn.push(`missing ${missingDocs.length === 1 ? '1 document' : `${missingDocs.length} documents`}: ${joinDocNames(missingDocs, 'en')}`);
        partsKn.push(`${missingDocs.length} ದಾಖಲೆ ಬಾಕಿ ಇದೆ: ${joinDocNames(missingDocs, 'kn')}`);
      }

      almost.push({
        scheme,
        bucket: 'almost',
        honestReason: {
          en: partsEn.join(' — ') + '.',
          kn: partsKn.join(' — ') + '.',
        },
        missingDocs,
        isAgeBlocker: near18,
        isEducationBlocker: false,
        isLocationBlocker: false,
        recommendedBridgeIds: [],
      });
      continue;
    }

    // Eligible Now! Check relevance ordering
    const reasonEnParts: string[] = [
      'Matches your age, education, location, and all required documents in hand.',
    ];
    const reasonKnParts: string[] = [
      'ನಿಮ್ಮ ವಯಸ್ಸು, ಶಿಕ್ಷಣ, ಪ್ರದೇಶ ಮತ್ತು ಕೈಯಲ್ಲಿರುವ ಎಲ್ಲಾ ದಾಖಲೆಗಳಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.',
    ];

    if (isTrainingOrBridgeForBelow10Job && scheme.isBridgeProgram) {
      reasonEnParts.push('Great bridge step to build skills and income within 3 months.');
      reasonKnParts.push('3 ತಿಂಗಳಲ್ಲಿ ಕೌಶಲ್ಯ ಮತ್ತು ಆದಾಯ ಪಡೆಯಲು ಇದು ಉತ್ತಮ ಸೇತುವೆ ಹಂತವಾಗಿದೆ.');
    } else if (!goalMatch) {
      reasonEnParts.push(`Also open to you as a ${GOAL_LABELS[scheme.goals[0]].en.toLowerCase()} option.`);
      reasonKnParts.push(`ಇದು ನಿಮಗೆ ಪರ್ಯಾಯ ಆಯ್ಕೆಯಾಗಿಯೂ ತೆರೆದಿದೆ.`);
    } else if (!interestMatch) {
      reasonEnParts.push('Includes trades outside your first pick—worth checking.');
      reasonKnParts.push('ನಿಮ್ಮ ಮೊದಲ ಆಯ್ಕೆಯ ಹೊರತಾದ ವಿಭಾಗಗಳೂ ಇದರಲ್ಲಿವೆ.');
    }

    eligible.push({
      scheme,
      bucket: 'eligible',
      honestReason: {
        en: reasonEnParts.join(' '),
        kn: reasonKnParts.join(' '),
      },
      missingDocs: [],
      isAgeBlocker: false,
      isEducationBlocker: false,
      isLocationBlocker: false,
      recommendedBridgeIds: [],
    });
  }

  // Sort eligible so exact goal + interest matches appear first
  const scoreItem = (item: EvaluatedScheme) => {
    let score = 0;
    if (item.scheme.goals.includes(intake.goal)) score += 4;
    if (intake.interest === 'unsure' || item.scheme.interests.includes(intake.interest)) score += 2;
    if (item.scheme.sourceStatus === 'verified') score += 1;
    return score;
  };

  eligible.sort((a, b) => scoreItem(b) - scoreItem(a));
  almost.sort((a, b) => {
    const docDiff = a.missingDocs.length - b.missingDocs.length;
    if (docDiff !== 0) return docDiff;
    return scoreItem(b) - scoreItem(a);
  });
  bridge.sort((a, b) => scoreItem(b) - scoreItem(a));

  const showBelow10JobRealityBanner =
    intake.education === 'below_10' && intake.goal === 'job';

  return {
    eligible,
    almost,
    bridge,
    showBelow10JobRealityBanner,
  };
}

export function getWeeklyGoalText(
  evaluated: EvaluatedScheme,
  intake: IntakeState
): BilingualText {
  const loc = intake.location;
  const raw =
    evaluated.bucket === 'eligible'
      ? evaluated.scheme.weeklyGoalAction.eligible[loc]
      : evaluated.scheme.weeklyGoalAction.bridgeOrPrep[loc];

  const districtInfo =
    DISTRICT_MAP[intake.district] || DISTRICT_MAP.bengaluru_urban;

  if (intake.district === 'bengaluru_urban') {
    return raw;
  }

  const enCentre = loc === 'rural' ? 'Grama One' : districtInfo.sevaCentreEn;
  const knCentre = loc === 'rural' ? 'ಗ್ರಾಮ ಒನ್' : districtInfo.sevaCentreKn;

  let en = raw.en
    .replace(/Bangalore One/g, enCentre)
    .replace(/Bengaluru Skill Development Centre/g, `${districtInfo.en} District Skill Development Centre`)
    .replace(/Peenya, Bommasandra, or Whitefield/g, `${districtInfo.en} or nearby industrial hubs`)
    .replace(/e\.g\., Hosur Road \/ Peenya \/ Rajajinagar/g, `in ${districtInfo.en}`)
    .replace(/Bengaluru Rural \/ Nelamangala \/ Doddaballapura RSETI or DAY-NULM Urban Livelihood cell/g, `${districtInfo.en} District RSETI or DAY-NULM Urban Livelihood cell`)
    .replace(/in Bengaluru/g, `in ${districtInfo.en}`)
    .replace(/for Bengaluru Urban/g, `for ${districtInfo.en}`);

  if (!en.includes(districtInfo.en)) {
    en = `[${districtInfo.en}] ${en}`;
  }

  let kn = raw.kn
    .replace(/ಬೆಂಗಳೂರು ಒನ್/g, knCentre)
    .replace(/ಬೆಂಗಳೂರು ಕೌಶಲ್ಯ ಕೇಂದ್ರ/g, `${districtInfo.kn} ಜಿಲ್ಲಾ ಕೌಶಲ್ಯ ಕೇಂದ್ರ`)
    .replace(/ಪೀಣ್ಯ, ಬೊಮ್ಮಸಂದ್ರ ಅಥವಾ ವೈಟ್‌ಫೀಲ್ಡ್‌ನ/g, `${districtInfo.kn} ಅಥವಾ ಹತ್ತಿರದ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶದ`)
    .replace(/ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ\/ನೆಲಮಂಗಲ RSETI ಅಥವಾ DAY-NULM ಕಚೇರಿಯನ್ನು/g, `${districtInfo.kn} ಜಿಲ್ಲಾ RSETI ಅಥವಾ DAY-NULM ಕಚೇರಿಯನ್ನು`)
    .replace(/ಬೆಂಗಳೂರಿನ/g, `${districtInfo.kn} ಜಿಲ್ಲೆಯ`)
    .replace(/ಬೆಂಗಳೂರಿನಲ್ಲಿ/g, `${districtInfo.kn} ಜಿಲ್ಲೆಯಲ್ಲಿ`)
    .replace(/ಬೆಂಗಳೂರು ನಗರದ/g, `${districtInfo.kn} ನಗರದ`);

  if (!kn.includes(districtInfo.kn)) {
    kn = `[${districtInfo.kn}] ${kn}`;
  }

  return { en, kn };
}

export function formatShareableActionSummary(
  evaluated: EvaluatedScheme,
  intake: IntakeState,
  checkedDocs: DocumentId[],
  lang: Language
): string {
  const { scheme } = evaluated;
  const weeklyGoal = getWeeklyGoalText(evaluated, intake)[lang];
  const userDocs = new Set(intake.noDocuments ? [] : intake.documents);

  const docLines = scheme.requiredDocs.map((doc) => {
    const label = DOCUMENT_LABELS[doc][lang];
    const hasIt = userDocs.has(doc) || checkedDocs.includes(doc);
    const status = hasIt
      ? (lang === 'en' ? 'Ready' : 'ಸಿದ್ಧವಾಗಿದೆ')
      : (lang === 'en' ? 'Need to arrange' : 'ಸಿದ್ಧಪಡಿಸಬೇಕು');
    return `- [${hasIt ? 'x' : ' '}] ${label} (${status})`;
  });

  if (lang === 'kn') {
    return [
      `ದಿಶಾ — ಈ ವಾರದ ಕ್ರಿಯಾ ಯೋಜನೆ`,
      `ಯೋಜನೆ: ${scheme.title.kn}`,
      `ಸ್ಥಿತಿ: ${evaluated.bucket === 'eligible' ? UI_TEXT.step2.bucketEligibleTitle.kn : evaluated.bucket === 'almost' ? UI_TEXT.step2.bucketAlmostTitle.kn : UI_TEXT.step2.bucketBridgeTitle.kn}`,
      ``,
      `ಈ ವಾರದ ಗುರಿ:`,
      weeklyGoal,
      ``,
      `ದಾಖಲೆಗಳ ಪಟ್ಟಿ:`,
      ...(docLines.length > 0 ? docLines : ['- ಯಾವುದೇ ಕಡ್ಡಾಯ ದಾಖಲೆ ಇಲ್ಲ']),
      ``,
      `ಅಧಿಕೃತ ಪೋರ್ಟಲ್: ${scheme.portalUrl}`,
      `ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ: ${scheme.lastVerifiedDate}`,
      ``,
      `ಗಮನಿಸಿ: ಯಾವುದೇ ಖಾಸಗಿ ವ್ಯಕ್ತಿಗೆ ಹಣ ನೀಡಬೇಡಿ. ಅಧಿಕೃತ ಕೇಂದ್ರಗಳನ್ನು (ಗ್ರಾಮ ಒನ್ / ಬೆಂಗಳೂರು ಒನ್) ಮಾತ್ರ ಬಳಸಿ.`,
    ].join('\n');
  }

  return [
    `Disha — My Action Plan for This Week`,
    `Opportunity: ${scheme.title.en}`,
    `Status: ${evaluated.bucket === 'eligible' ? UI_TEXT.step2.bucketEligibleTitle.en : evaluated.bucket === 'almost' ? UI_TEXT.step2.bucketAlmostTitle.en : UI_TEXT.step2.bucketBridgeTitle.en}`,
    ``,
    `1 Specific Goal for This Week:`,
    weeklyGoal,
    ``,
    `Document Checklist:`,
    ...(docLines.length > 0 ? docLines : ['- No mandatory documents required to inquire']),
    ``,
    `Official Portal: ${scheme.portalUrl}`,
    `Last Verified: ${scheme.lastVerifiedDate} (${scheme.sourceStatus === 'verified' ? 'Verified Official Rule' : 'Deadline Unconfirmed — Check Portal'})`,
    ``,
    `Reminder: Never pay middlemen. Only use official centres (Grama One / Bangalore One).`,
  ].join('\n');
}
