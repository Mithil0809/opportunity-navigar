import {
  AgeGroup,
  DocumentId,
  EducationLevel,
  GoalOption,
  InterestOption,
  Language,
  LocationType,
} from '../types/disha';

export const UI_TEXT = {
  brandName: {
    en: 'Disha',
    kn: 'ದಿಶಾ',
  },
  brandSubtitle: {
    en: 'Thriving Centre Opportunity & Next-Step Navigator',
    kn: 'ಥ್ರೈವಿಂಗ್ ಸೆಂಟರ್ ಅವಕಾಶ ಮತ್ತು ಮುಂದಿನ ಹೆಜ್ಜೆ ಮಾರ್ಗದರ್ಶಿ',
  },
  privacyBadge: {
    en: '100% Local Session — No personal data is saved or sent outside this device.',
    kn: '100% ಸ್ಥಳೀಯ ಸೆಷನ್ — ಯಾವುದೇ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹೊರಗೆ ಕಳುಹಿಸುವುದಿಲ್ಲ ಅಥವಾ ಉಳಿಸುವುದಿಲ್ಲ.',
  },
  clearSession: {
    en: 'Clear Session',
    kn: 'ಸೆಷನ್ ಅಳಿಸಿ',
  },
  sessionCleared: {
    en: 'Session cleared. Ready for next young person.',
    kn: 'ಸೆಷನ್ ಅಳಿಸಲಾಗಿದೆ. ಮುಂದಿನ ಯುವಜನರಿಗಾಗಿ ಸಿದ್ಧವಾಗಿದೆ.',
  },
  confirmClear: {
    en: 'Tap again to clear',
    kn: 'ಅಳಿಸಲು ಮತ್ತೊಮ್ಮೆ ಒತ್ತಿ',
  },
  offlineBadge: {
    en: 'Offline Mode — Everything works locally on this device',
    kn: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಈ ಸಾಧನದಲ್ಲಿ ಸಂಪೂರ್ಣವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',
  },
  installApp: {
    en: 'Install Offline App',
    kn: 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
  },
  installIOS: {
    en: 'Save to Home Screen',
    kn: 'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಉಳಿಸಿ',
  },
  tabs: {
    intake: { en: '1. Quick Check', kn: '1. ತ್ವರಿತ ಮಾಹಿತಿ' },
    results: { en: '2. Opportunities', kn: '2. ಅವಕಾಶಗಳು' },
    action: { en: '3. Action Plan', kn: '3. ಕ್ರಿಯಾ ಯೋಜನೆ' },
    datacheck: { en: 'Data Check', kn: 'ಡೇಟಾ ಪರಿಶೀಲನೆ' },
  },
  step1: {
    heading: {
      en: 'Quick Reality Check',
      kn: 'ತ್ವರಿತ ವಾಸ್ತವ ಪರಿಶೀಲನೆ',
    },
    subheading: {
      en: '5 simple taps together — no resume, no phone number, no typing needed.',
      kn: 'ಜೊತೆಯಾಗಿ 5 ಸರಳ ಆಯ್ಕೆಗಳು — ರೆಸ್ಯೂಮ್, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಟೈಪಿಂಗ್ ಅಗತ್ಯವಿಲ್ಲ.',
    },
    q1Title: {
      en: '1. What are you looking for right now?',
      kn: '1. ನಿಮಗೆ ಈಗ ತಕ್ಷಣ ಏನು ಬೇಕಾಗಿದೆ?',
    },
    q2Title: {
      en: '2. Which area interests you most?',
      kn: '2. ಯಾವ ಕ್ಷೇತ್ರದಲ್ಲಿ ನಿಮಗೆ ಹೆಚ್ಚು ಆಸಕ್ತಿ ಇದೆ?',
    },
    q3Title: {
      en: '3. Highest education completed',
      kn: '3. ನೀವು ಪೂರ್ಣಗೊಳಿಸಿದ ಗರಿಷ್ಠ ಶಿಕ್ಷಣ',
    },
    q4Title: {
      en: '4. Age group & where you live',
      kn: '4. ವಯಸ್ಸು ಮತ್ತು ನೀವು ವಾಸಿಸುವ ಪ್ರದೇಶ',
    },
    ageLabel: {
      en: 'Age Group',
      kn: 'ವಯಸ್ಸಿನ ಗುಂಪು',
    },
    locationLabel: {
      en: 'District (All 31 Karnataka Districts)',
      kn: 'ಜಿಲ್ಲೆ (ಕರ್ನಾಟಕದ ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳು)',
    },
    areaTypeLabel: {
      en: 'Area Type',
      kn: 'ಪ್ರದೇಶದ ವಿಧ',
    },
    browseDistrictsToggle: {
      en: 'Or tap to browse all 31 districts',
      kn: 'ಅಥವಾ ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳನ್ನು ನೋಡಲು ಒತ್ತಿ',
    },
    hideDistrictsToggle: {
      en: 'Hide district list',
      kn: 'ಜಿಲ್ಲಾ ಪಟ್ಟಿ ಮುಚ್ಚಿ',
    },
    q5Title: {
      en: '5. Documents currently in hand',
      kn: '5. ಸದ್ಯ ನಿಮ್ಮ ಕೈಯಲ್ಲಿರುವ ದಾಖಲೆಗಳು',
    },
    q5Helper: {
      en: 'Select all you already have ready today. It is completely okay if some are missing.',
      kn: 'ಇಂದು ನಿಮ್ಮ ಬಳಿ ಇರುವ ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. ಕೆಲವು ಇಲ್ಲದಿದ್ದರೂ ಪರವಾಗಿಲ್ಲ.',
    },
    noDocsOption: {
      en: 'None of these yet',
      kn: 'ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಸದ್ಯಕ್ಕೆ ಇಲ್ಲ',
    },
    submitCta: {
      en: 'Check Honest Eligibility',
      kn: 'ಪ್ರಾಮಾಣಿಕ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    },
  },
  step2: {
    heading: {
      en: 'Honest Eligibility Results',
      kn: 'ಪ್ರಾಮಾಣಿಕ ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು',
    },
    editAnswers: {
      en: 'Edit Answers',
      kn: 'ಉತ್ತರ ಬದಲಿಸಿ',
    },
    bucketEligibleTitle: {
      en: 'Eligible Now (Ready to Apply)',
      kn: 'ಈಗಲೇ ಅರ್ಹರು (ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಿದ್ಧ)',
    },
    bucketEligibleDesc: {
      en: 'Matches your age, education, location, and documents currently in hand.',
      kn: 'ನಿಮ್ಮ ವಯಸ್ಸು, ಶಿಕ್ಷಣ, ಪ್ರದೇಶ ಮತ್ತು ನಿಮ್ಮ ಕೈಯಲ್ಲಿರುವ ದಾಖಲೆಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.',
    },
    bucketAlmostTitle: {
      en: 'Almost Eligible (1–2 Missing Steps)',
      kn: 'ಬಹುತೇಕ ಅರ್ಹರು (1–2 ಹಂತಗಳು ಬಾಕಿ ಇವೆ)',
    },
    bucketAlmostDesc: {
      en: 'You meet core rules, or only need 1–2 missing documents or upcoming age milestone.',
      kn: 'ನೀವು ಮೂಲ ನಿಯಮಗಳಿಗೆ ಅರ್ಹರು, ಕೇವಲ 1–2 ದಾಖಲೆಗಳು ಅಥವಾ ವಯಸ್ಸಿನ ಹಂತ ಬಾಕಿ ಇದೆ.',
    },
    bucketBridgeTitle: {
      en: 'Not Eligible Right Now — Honest Bridge Path',
      kn: 'ಸದ್ಯಕ್ಕೆ ಅರ್ಹರಲ್ಲ — ಪ್ರಾಮಾಣಿಕ ಸೇತುವೆ ಮಾರ್ಗ',
    },
    bucketBridgeDesc: {
      en: 'Instead of false promises, here is why formal options are closed right now and the real bridge steps you can start today.',
      kn: 'ಸುಳ್ಳು ಭರವಸೆಗಳ ಬದಲು, ಔಪಚಾರಿಕ ಅವಕಾಶಗಳು ಏಕೆ ತೆರೆದಿಲ್ಲ ಮತ್ತು ಇಂದು ನೀವು ಪ್ರಾರಂಭಿಸಬಹುದಾದ ನಿಜವಾದ ಸೇತುವೆ ಮಾರ್ಗಗಳು ಇಲ್ಲಿವೆ.',
    },
    honestBridgeHeroTitle: {
      en: 'Honest Check: Direct formal jobs are limited without 10th Pass or a trade certificate',
      kn: 'ಪ್ರಾಮಾಣಿಕ ಮಾಹಿತಿ: 10ನೇ ತರಗತಿ ಅಥವಾ ಕೌಶಲ್ಯ ಪ್ರಮಾಣಪತ್ರವಿಲ್ಲದೆ ನೇರ ಔಪಚಾರಿಕ ಕೆಲಸಗಳು ಸೀಮಿತವಾಗಿವೆ',
    },
    honestBridgeHeroBody: {
      en: 'Most formal companies and apprenticeships require at least 10th Pass and basic documents. Do not waste money on middlemen. Start a free 3-month skill course today alongside NIOS 10th Open Schooling to unlock better jobs within months.',
      kn: 'ಹೆಚ್ಚಿನ ಔಪಚಾರಿಕ ಕಂಪನಿಗಳು ಮತ್ತು ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್‌ಗಳಿಗೆ ಕನಿಷ್ಠ 10ನೇ ತರಗತಿ ಪಾಸ್ ಮತ್ತು ಮೂಲ ದಾಖಲೆಗಳು ಬೇಕಾಗುತ್ತವೆ. ಮಧ್ಯವರ್ತಿಗಳಿಗೆ ಹಣ ವ್ಯರ್ಥ ಮಾಡಬೇಡಿ. ಕೆಲವೇ ತಿಂಗಳಲ್ಲಿ ಉತ್ತಮ ಕೆಲಸ ಪಡೆಯಲು NIOS 10ನೇ ತರಗತಿ ಜೊತೆಗೆ ಉಚಿತ 3-ತಿಂಗಳ ಕೌಶಲ್ಯ ತರಬೇತಿ ಪ್ರಾರಂಭಿಸಿ.',
    },
    honestNoEligibleTitle: {
      en: 'Nothing is ready for direct application today — start with 1 document or bridge step',
      kn: 'ಇಂದು ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಯಾವುದೇ ಆಯ್ಕೆ ಸಿದ್ಧವಿಲ್ಲ — ಮೊದಲು 1 ದಾಖಲೆ ಅಥವಾ ಸೇತುವೆ ಹಂತ ಪ್ರಾರಂಭಿಸಿ',
    },
    honestNoEligibleBody: {
      en: 'Pick one "Almost Eligible" document step or a Bridge Path below so you walk out with a clear action for this week.',
      kn: 'ಈ ವಾರಕ್ಕಾಗಿ ಸ್ಪಷ್ಟ ಕ್ರಮದೊಂದಿಗೆ ಹೊರಡಲು ಕೆಳಗಿನ "ಬಹುತೇಕ ಅರ್ಹರು" ದಾಖಲೆ ಹಂತ ಅಥವಾ ಸೇತುವೆ ಮಾರ್ಗವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.',
    },
    chooseStepCta: {
      en: 'Choose This Next Step',
      kn: 'ಈ ಮುಂದಿನ ಹೆಜ್ಜೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ',
    },
    chooseBridgeCta: {
      en: 'Start Bridge Step This Week',
      kn: 'ಈ ವಾರ ಸೇತುವೆ ಹಂತ ಪ್ರಾರಂಭಿಸಿ',
    },
    verifiedRule: {
      en: 'Verified Official Rule',
      kn: 'ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ನಿಯಮ',
    },
    unconfirmedDeadline: {
      en: 'Deadline Unconfirmed — Check Portal',
      kn: 'ಕೊನೆಯ ದಿನಾಂಕ ದೃಢಪಟ್ಟಿಲ್ಲ — ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ',
    },
    lastVerifiedLabel: {
      en: 'Last verified',
      kn: 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
    },
    supportLabel: {
      en: 'Support / Stipend',
      kn: 'ನೆರವು / ಸ್ಟೈಪೆಂಡ್',
    },
    durationLabel: {
      en: 'Duration',
      kn: 'ಅವಧಿ',
    },
    officialPortalLabel: {
      en: 'Official Portal',
      kn: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
    },
    emptyBucket: {
      en: 'No schemes fall in this group for your current selection.',
      kn: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಆಯ್ಕೆಗೆ ಈ ವಿಭಾಗದಲ್ಲಿ ಯಾವುದೇ ಯೋಜನೆಗಳಿಲ್ಲ.',
    },
  },
  step3: {
    heading: {
      en: 'My Action Plan for This Week',
      kn: 'ಈ ವಾರದ ನನ್ನ ಕ್ರಿಯಾ ಯೋಜನೆ',
    },
    noPlanTitle: {
      en: 'No next step chosen yet',
      kn: 'ಇನ್ನೂ ಯಾವುದೇ ಮುಂದಿನ ಹೆಜ್ಜೆ ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ',
    },
    noPlanBody: {
      en: 'First complete the Quick Check and tap "Choose This Next Step" on any opportunity card.',
      kn: 'ಮೊದಲು ತ್ವರಿತ ಮಾಹಿತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ಯಾವುದೇ ಅವಕಾಶದ ಕಾರ್ಡ್‌ನಲ್ಲಿ "ಈ ಮುಂದಿನ ಹೆಜ್ಜೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ" ಒತ್ತಿರಿ.',
    },
    goToResults: {
      en: 'View Matched Opportunities',
      kn: 'ಹೊಂದಿಕೆಯಾದ ಅವಕಾಶಗಳನ್ನು ನೋಡಿ',
    },
    goalHeader: {
      en: '1 Specific Goal for This Week',
      kn: 'ಈ ವಾರದ 1 ನಿರ್ದಿಷ್ಟ ಗುರಿ',
    },
    checklistHeader: {
      en: 'Exact Document Checklist',
      kn: 'ನಿಖರ ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
    },
    checklistSub: {
      en: 'Tap to mark items as packed or ready for your visit.',
      kn: 'ಭೇಟಿಗಾಗಿ ಸಿದ್ಧಪಡಿಸಿದ ದಾಖಲೆಗಳನ್ನು ಗುರುತು ಹಾಕಲು ಒತ್ತಿರಿ.',
    },
    inHandTag: {
      en: 'In Hand',
      kn: 'ಕೈಯಲ್ಲಿದೆ',
    },
    needToGetTag: {
      en: 'Bring / Arrange First',
      kn: 'ಮೊದಲು ಸಿದ್ಧಪಡಿಸಿ / ತನ್ನಿ',
    },
    facilitatorHeader: {
      en: 'Facilitator Check-in Prompt (Next Week)',
      kn: 'ಸಹಾಯಕರ ಪರಿಶೀಲನಾ ಪ್ರಶ್ನೆಗಳು (ಮುಂದಿನ ವಾರ)',
    },
    facilitatorSub: {
      en: 'Ask these 2 simple questions at next week’s Thriving Centre session:',
      kn: 'ಮುಂದಿನ ವಾರದ ಥ್ರೈವಿಂಗ್ ಸೆಂಟರ್ ಭೇಟಿಯಲ್ಲಿ ಈ 2 ಸರಳ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ:',
    },
    copyWhatsApp: {
      en: 'Copy Summary for WhatsApp',
      kn: 'ವಾಟ್ಸಾಪ್‌ಗಾಗಿ ಸಾರಾಂಶ ಕಾಪಿ ಮಾಡಿ',
    },
    copied: {
      en: 'Copied to Clipboard',
      kn: 'ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿ ಆಗಿದೆ',
    },
    downloadTxt: {
      en: 'Download Offline Summary',
      kn: 'ಆಫ್‌ಲೈನ್ ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್',
    },
    printCard: {
      en: 'Print Action Card',
      kn: 'ಕ್ರಿಯಾ ಕಾರ್ಡ್ ಪ್ರಿಂಟ್ ಮಾಡಿ',
    },
    offlineModeToggle: {
      en: 'Offline Reading Mode',
      kn: 'ಆಫ್‌ಲೈನ್ ಓದುವ ಮೋಡ್',
    },
    exitOfflineMode: {
      en: 'Exit Offline Reading Mode',
      kn: 'ಆಫ್‌ಲೈನ್ ಓದುವ ಮೋಡ್ ಮುಚ್ಚಿ',
    },
    offlineModeNote: {
      en: 'Saved on this phone. Works without mobile data.',
      kn: 'ಈ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಮೊಬೈಲ್ ಡೇಟಾ ಇಲ್ಲದೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    changePlan: {
      en: 'Pick a Different Opportunity',
      kn: 'ಬೇರೆ ಅವಕಾಶವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ',
    },
  },
  dataCheck: {
    heading: {
      en: 'Facilitator Data Check',
      kn: 'ಸಹಾಯಕರ ಡೇಟಾ ಪರಿಶೀಲನೆ',
    },
    subheading: {
      en: 'Keep scheme rules honest and current. Any scheme older than 60 days is automatically flagged for re-verification.',
      kn: 'ಯೋಜನೆಗಳ ನಿಯಮಗಳನ್ನು ನಿಖರವಾಗಿಡಿ. 60 ದಿನಗಳಿಗಿಂತ ಹಳೆಯದಾದ ಯಾವುದೇ ಯೋಜನೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮರುಪರಿಶೀಲನೆಗೆ ಗುರುತಿಸಲಾಗುತ್ತದೆ.',
    },
    totalSchemes: { en: 'Total Schemes', kn: 'ಒಟ್ಟು ಯೋಜನೆಗಳು' },
    needsReview: { en: 'Needs Verification (>60d)', kn: 'ಪರಿಶೀಲನೆ ಅಗತ್ಯ (>60 ದಿನ)' },
    verifiedFresh: { en: 'Verified Fresh', kn: 'ತಾಜಾ ಪರಿಶೀಲನೆ' },
    flaggedBadge: { en: 'Needs Verification', kn: 'ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ' },
    freshBadge: { en: 'Up to Date', kn: 'ನವೀಕೃತವಾಗಿದೆ' },
    markVerifiedToday: { en: 'Mark Verified Today', kn: 'ಇಂದು ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ' },
    editDetails: { en: 'Edit Status / Deadline', kn: 'ಸ್ಥಿತಿ / ದಿನಾಂಕ ತಿದ್ದುಪಡಿ' },
    saveChanges: { en: 'Save Locally', kn: 'ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಿ' },
    cancel: { en: 'Cancel', kn: 'ರದ್ದುಮಾಡಿ' },
    exportJson: { en: 'Export JSON', kn: 'JSON ರಫ್ತು' },
    exportCsv: { en: 'Export CSV', kn: 'CSV ರಫ್ತು' },
    importJson: { en: 'Import JSON', kn: 'JSON ಆಮದು' },
    resetDefaults: { en: 'Reset Default Dataset', kn: 'ಮೂಲ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ' },
    daysAgo: { en: 'days ago', kn: 'ದಿನಗಳ ಹಿಂದೆ' },
    importSuccess: { en: 'Dataset imported locally.', kn: 'ಡೇಟಾ ಸ್ಥಳೀಯವಾಗಿ ಆಮದು ಆಗಿದೆ.' },
    importError: { en: 'Invalid JSON file. Please use a valid Disha export file.', kn: 'ಅಮಾನ್ಯ JSON ಫೈಲ್. ದಯವಿಟ್ಟು ಸರಿಯಾದ ದಿಶಾ ಫೈಲ್ ಬಳಸಿ.' },
  },
} as const;

export const GOAL_LABELS: Record<GoalOption, { en: string; kn: string; subEn: string; subKn: string }> = {
  job: {
    en: 'Immediate Job',
    kn: 'ತಕ್ಷಣದ ಕೆಲಸ',
    subEn: 'Start earning monthly wages or stipend',
    subKn: 'ತಿಂಗಳ ಸಂಬಳ ಅಥವಾ ಸ್ಟೈಪೆಂಡ್ ಗಳಿಸಲು ಪ್ರಾರಂಭಿಸಿ',
  },
  training: {
    en: 'Free Skill Training',
    kn: 'ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ',
    subEn: 'Learn a trade with government certificate',
    subKn: 'ಸರ್ಕಾರಿ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಕೌಶಲ್ಯ ಕಲಿಯಿರಿ',
  },
  scholarship: {
    en: 'Money / Scholarship to Study',
    kn: 'ಓದಲು ಹಣ / ವಿದ್ಯಾರ್ಥಿವೇತನ',
    subEn: 'Fee support, hostel allowance, or open school',
    subKn: 'ಶುಲ್ಕ ನೆರವು, ಹಾಸ್ಟೆಲ್ ಭತ್ಯೆ ಅಥವಾ ಮುಕ್ತ ಶಾಲೆ',
  },
  business: {
    en: 'Start Small Work / Business',
    kn: 'ಸ್ವಂತ ಸಣ್ಣ ಕೆಲಸ / ವ್ಯಾಪಾರ',
    subEn: 'Toolkit grant, micro-loan, or self-employment',
    subKn: 'ಸಲಕರಣೆ ನೆರವು, ಸಣ್ಣ ಸಾಲ ಅಥವಾ ಸ್ವಯಂ ಉದ್ಯೋಗ',
  },
};

export const INTEREST_LABELS: Record<InterestOption, { en: string; kn: string }> = {
  digital: { en: 'Digital & Office', kn: 'ಡಿಜಿಟಲ್ ಮತ್ತು ಕಚೇರಿ' },
  healthcare: { en: 'Healthcare & Care', kn: 'ಆರೋಗ್ಯ ಸೇವೆ ಮತ್ತು ಆರೈಕೆ' },
  retail: { en: 'Retail & Hospitality', kn: 'ರಿಟೇಲ್ ಮತ್ತು ಆತಿಥ್ಯ' },
  electrical: { en: 'Electrical / Technical', kn: 'ಎಲೆಕ್ಟ್ರಿಕಲ್ / ತಾಂತ್ರಿಕ' },
  beauty: { en: 'Beauty & Wellness', kn: 'ಬ್ಯೂಟಿ ಮತ್ತು ವೆಲ್‌ನೆಸ್' },
  unsure: { en: 'Not Sure Yet', kn: 'ಇನ್ನೂ ಖಚಿತವಿಲ್ಲ' },
};

export const EDUCATION_LABELS: Record<EducationLevel, { en: string; kn: string }> = {
  below_10: { en: 'Below 10th', kn: '10ನೇ ತರಗತಿಗಿಂತ ಕಡಿಮೆ' },
  pass_10: { en: '10th Pass', kn: '10ನೇ ತರಗತಿ ಪಾಸ್' },
  pass_12: { en: '12th / PUC Pass', kn: '12ನೇ / ಪಿಯುಸಿ ಪಾಸ್' },
  iti_diploma: { en: 'ITI / Diploma', kn: 'ಐಟಿಐ / ಡಿಪ್ಲೊಮಾ' },
  degree: { en: 'Degree', kn: 'ಪದವಿ (ಡಿಗ್ರಿ)' },
};

export const AGE_LABELS: Record<AgeGroup, { en: string; kn: string }> = {
  '16-18': { en: '16–18 years', kn: '16–18 ವರ್ಷ' },
  '19-24': { en: '19–24 years', kn: '19–24 ವರ್ಷ' },
};

export const LOCATION_LABELS: Record<LocationType, { en: string; kn: string }> = {
  urban: { en: 'City / Town (Urban)', kn: 'ನಗರ / ಪಟ್ಟಣ (ನಗರ ಪ್ರದೇಶ)' },
  rural: { en: 'Village / Grama Panchayat (Rural)', kn: 'ಗ್ರಾಮ / ಗ್ರಾಮ ಪಂಚಾಯಿತಿ (ಗ್ರಾಮೀಣ)' },
};

export const DOCUMENT_LABELS: Record<DocumentId, { en: string; kn: string; howToGetEn: string; howToGetKn: string }> = {
  aadhaar: {
    en: 'Aadhaar Card',
    kn: 'ಆಧಾರ್ ಕಾರ್ಡ್',
    howToGetEn: 'Visit nearest Aadhaar Seva Kendra / Bangalore One / Grama One with ID proof.',
    howToGetKn: 'ಹತ್ತಿರದ ಆಧಾರ್ ಸೇವಾ ಕೇಂದ್ರ / ಬೆಂಗಳೂರು ಒನ್ / ಗ್ರಾಮ ಒನ್‌ಗೆ ಗುರುತಿನ ಚೀಟಿಯೊಂದಿಗೆ ಭೇಟಿ ನೀಡಿ.',
  },
  marks_10: {
    en: '10th Marks Card',
    kn: '10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿ',
    howToGetEn: 'Collect original/attested copy from last school or download from DigiLocker.',
    howToGetKn: 'ಹಿಂದಿನ ಶಾಲೆಯಿಂದ ಪ್ರತಿ ಪಡೆಯಿರಿ ಅಥವಾ DigiLocker ನಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
  },
  income_caste: {
    en: 'Income / Caste Certificate',
    kn: 'ಆದಾಯ / ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ',
    howToGetEn: 'Apply for RD Number at Grama One / Bangalore One with Aadhaar & Ration Card.',
    howToGetKn: 'ಆಧಾರ್ ಮತ್ತು ರೇಷನ್ ಕಾರ್ಡ್‌ನೊಂದಿಗೆ ಗ್ರಾಮ ಒನ್ / ಬೆಂಗಳೂರು ಒನ್‌ನಲ್ಲಿ RD ಸಂಖ್ಯೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
  },
  bank_account: {
    en: 'Bank Account (Aadhaar-linked)',
    kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ (ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ)',
    howToGetEn: 'Open a zero-balance Jan Dhan account at nearby bank or India Post Payments Bank.',
    howToGetKn: 'ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಜನ ಧನ್ ಖಾತೆ ತೆರೆಯಿರಿ.',
  },
};

export function t(text: { en: string; kn: string }, lang: Language): string {
  return text[lang];
}
