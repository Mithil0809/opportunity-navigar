import { SchemeOpportunity } from '../types/disha';

export const DEFAULT_SCHEMES: SchemeOpportunity[] = [
  {
    id: 'kaushalya-karnataka-cmkky',
    title: {
      en: 'Kaushalya Karnataka (CMKKY Free Skill Training)',
      kn: 'ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ (CMKKY ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ)',
    },
    categoryLabel: {
      en: 'State Free Skill Training',
      kn: 'ರಾಜ್ಯ ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ',
    },
    shortSummary: {
      en: 'Karnataka government-funded short-term job training with NSDC/KSDC certification and placement assistance across IT, Retail, Healthcare, Electrical, and Beauty trades.',
      kn: 'ಐಟಿ, ರಿಟೇಲ್, ಆರೋಗ್ಯ, ಎಲೆಕ್ಟ್ರಿಕಲ್ ಮತ್ತು ಬ್ಯೂಟಿ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಉದ್ಯೋಗ ಸಹಾಯದೊಂದಿಗೆ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಉಚಿತ ಅಲ್ಪಾವಧಿ ತರಬೇತಿ.',
    },
    portalName: 'Karnataka Skill Development Corp (KSDC)',
    portalUrl: 'https://www.kaushalkar.karnataka.gov.in',
    lastVerifiedDate: '2026-11-12',
    sourceStatus: 'verified',
    deadlineNote: {
      en: 'Rolling batch enrollment through empanelled district training centres.',
      kn: 'ಜಿಲ್ಲಾ ತರಬೇತಿ ಕೇಂದ್ರಗಳ ಮೂಲಕ ನಿರಂತರ ಬ್ಯಾಚ್ ನೋಂದಣಿ.',
    },
    goals: ['training', 'job'],
    interests: ['digital', 'healthcare', 'retail', 'electrical', 'beauty', 'unsure'],
    minEducation: 'below_10',
    minAge: 18,
    maxAge: 35,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'bank_account'],
    optionalDocs: ['marks_10', 'income_caste'],
    stipendOrSupport: {
      en: '100% Free tuition, books & assessment; conveyance support as per KSDC norms',
      kn: '100% ಉಚಿತ ತರಬೇತಿ, ಪುಸ್ತಕ ಮತ್ತು ಪರೀಕ್ಷೆ; KSDC ನಿಯಮದಂತೆ ಪ್ರಯಾಣ ಭತ್ಯೆ',
    },
    duration: {
      en: '2 to 4 months (200–400 hours)',
      kn: '2 ರಿಂದ 4 ತಿಂಗಳು (200–400 ಗಂಟೆ)',
    },
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Visit kaushalkar.karnataka.gov.in or your nearest Bengaluru Skill Development Centre before Friday to pick an upcoming batch.',
          kn: 'ಮುಂಬರುವ ಬ್ಯಾಚ್ ಆಯ್ಕೆ ಮಾಡಲು ಶುಕ್ರವಾರದೊಳಗೆ kaushalkar.karnataka.gov.in ಅಥವಾ ಹತ್ತಿರದ ಬೆಂಗಳೂರು ಕೌಶಲ್ಯ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
        },
        rural: {
          en: 'Visit your District Skill Mission office or Grama One centre before Friday to check active CMKKY training centres in your taluk.',
          kn: 'ನಿಮ್ಮ ತಾಲೂಕಿನ CMKKY ತರಬೇತಿ ಕೇಂದ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ಜಿಲ್ಲಾ ಕೌಶಲ್ಯ ಕಚೇರಿ ಅಥವಾ ಗ್ರಾಮ ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Visit Bangalore One or a nearby Jan Dhan bank branch before Friday to complete your missing Aadhaar-linked Bank Account.',
          kn: 'ಬಾಕಿ ಇರುವ ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಲು ಶುಕ್ರವಾರದೊಳಗೆ ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
        rural: {
          en: 'Visit Grama One or the nearest bank/post office before Friday to open your Aadhaar-linked Bank Account first.',
          kn: 'ಮೊದಲು ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಲು ಶುಕ್ರವಾರದೊಳಗೆ ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್/ಅಂಚೆ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Which specific trade batch dates did the KSDC portal or local centre share with you?',
        kn: 'KSDC ಪೋರ್ಟಲ್ ಅಥವಾ ಸ್ಥಳೀಯ ಕೇಂದ್ರವು ನಿಮಗೆ ಯಾವ ತರಬೇತಿ ಬ್ಯಾಚ್ ದಿನಾಂಕಗಳನ್ನು ನೀಡಿತು?',
      },
      {
        en: 'Did you confirm the daily travel time and timings so it fits safely with your home schedule?',
        kn: 'ತರಬೇತಿ ಸಮಯ ಮತ್ತು ದಿನನಿತ್ಯದ ಪ್ರಯಾಣವು ನಿಮ್ಮ ಮನೆಯ ವೇಳಾಪಟ್ಟಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿದಿರಾ?',
      },
    ],
  },
  {
    id: 'pmkvy-4-skill-india',
    title: {
      en: 'PMKVY 4.0 — Free Skill Course (Skill India Digital)',
      kn: 'PMKVY 4.0 — ಉಚಿತ ಕೌಶಲ್ಯ ಕೋರ್ಸ್ (ಸ್ಕಿಲ್ ಇಂಡಿಯಾ)',
    },
    categoryLabel: {
      en: 'Central Govt. Skill Training',
      kn: 'ಕೇಂದ್ರ ಸರ್ಕಾರದ ಕೌಶಲ್ಯ ತರಬೇತಿ',
    },
    shortSummary: {
      en: 'Free short-term NSQF-certified courses open from age 15 upwards—including Domestic Data Entry, Retail Associate, General Duty Assistant, and Assistant Electrician.',
      kn: '15 ವರ್ಷದಿಂದ ಮೇಲ್ಪಟ್ಟವರಿಗೆ ಉಚಿತ NSQF ಪ್ರಮಾಣೀಕೃತ ಕೋರ್ಸ್‌ಗಳು — ಡೇಟಾ ಎಂಟ್ರಿ, ರಿಟೇಲ್, ಹೆಲ್ತ್‌ಕೇರ್ ಸಹಾಯಕ ಮತ್ತು ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ತರಬೇತಿ.',
    },
    portalName: 'Skill India Digital Hub (MSDE)',
    portalUrl: 'https://www.skillindiadigital.gov.in',
    lastVerifiedDate: '2026-11-18',
    sourceStatus: 'verified',
    deadlineNote: {
      en: 'Open year-round for Skill India Digital registration and nearest centre matching.',
      kn: 'Skill India Digital ನೋಂದಣಿಗೆ ವರ್ಷಪೂರ್ತಿ ತೆರೆದಿರುತ್ತದೆ.',
    },
    goals: ['training', 'job'],
    interests: ['digital', 'healthcare', 'retail', 'electrical', 'beauty', 'unsure'],
    minEducation: 'below_10',
    minAge: 15,
    maxAge: 45,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'bank_account'],
    optionalDocs: ['marks_10'],
    stipendOrSupport: {
      en: '100% Free training, NSDC skill certificate & accidental insurance cover',
      kn: '100% ಉಚಿತ ತರಬೇತಿ, NSDC ಕೌಶಲ್ಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಅಪಘಾತ ವಿಮೆ',
    },
    duration: {
      en: '2 to 3 months',
      kn: '2 ರಿಂದ 3 ತಿಂಗಳು',
    },
    isBridgeProgram: true,
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Create your Skill India Digital profile at the Thriving Centre before Friday and shortlist 2 accredited centres near your bus route.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಥ್ರೈವಿಂಗ್ ಸೆಂಟರ್‌ನಲ್ಲಿ Skill India Digital ಪ್ರೊಫೈಲ್ ರಚಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಬಸ್ ಮಾರ್ಗದ ಹತ್ತಿರದ 2 ಕೇಂದ್ರಗಳನ್ನು ಗುರುತಿಸಿ.',
        },
        rural: {
          en: 'Register on skillindiadigital.gov.in with your facilitator before Friday and call the nearest district PMKVY centre to confirm batch start dates.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಸಹಾಯಕರೊಂದಿಗೆ skillindiadigital.gov.in ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ ಮತ್ತು ಹತ್ತಿರದ PMKVY ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ ಬ್ಯಾಚ್ ದಿನಾಂಕ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Open a zero-balance Aadhaar-linked bank account or update Aadhaar mobile link at Bangalore One before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಿದ್ಧಪಡಿಸಿ.',
        },
        rural: {
          en: 'Visit Grama One or India Post Payments Bank before Friday to open an Aadhaar-linked bank account.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಅಂಚೆ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಿರಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Were you able to find a real PMKVY centre within 45 minutes of your home on Skill India Digital?',
        kn: 'Skill India Digital ನಲ್ಲಿ ನಿಮ್ಮ ಮನೆಯಿಂದ 45 ನಿಮಿಷಗಳ ಒಳಗಿನ ನಿಜವಾದ PMKVY ಕೇಂದ್ರ ಸಿಕ್ಕಿತೇ?',
      },
      {
        en: 'Did the centre confirm in writing that the course and exam are 100% free?',
        kn: 'ತರಬೇತಿ ಮತ್ತು ಪರೀಕ್ಷೆ 100% ಉಚಿತವಾಗಿದೆ ಎಂದು ಕೇಂದ್ರವು ಸ್ಪಷ್ಟಪಡಿಸಿದೆಯೇ?',
      },
    ],
  },
  {
    id: 'ddu-gky-karnataka',
    title: {
      en: 'DDU-GKY Karnataka — Free Residential Skill & Placement',
      kn: 'DDU-GKY ಕರ್ನಾಟಕ — ಉಚಿತ ವಸತಿ ಸಹಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ',
    },
    categoryLabel: {
      en: 'Rural Youth Residential Program',
      kn: 'ಗ್ರಾಮೀಣ ಯುವಜನರ ವಸತಿ ತರಬೇತಿ',
    },
    shortSummary: {
      en: 'Free residential training (hostel + food included) with guaranteed placement support for rural Karnataka youth from low-income families.',
      kn: 'ಕಡಿಮೆ ಆದಾಯದ ಗ್ರಾಮೀಣ ಕರ್ನಾಟಕ ಯುವಜನರಿಗೆ ಉಚಿತ ಹಾಸ್ಟೆಲ್, ಊಟ ಮತ್ತು ಉದ್ಯೋಗ ನೆರವಿನೊಂದಿಗೆ ವಸತಿ ಸಹಿತ ತರಬೇತಿ.',
    },
    portalName: 'KSDC / DDU-GKY Karnataka',
    portalUrl: 'https://kaushalkar.karnataka.gov.in',
    lastVerifiedDate: '2026-11-05',
    sourceStatus: 'verified',
    deadlineNote: {
      en: 'Ongoing district mobilization camps via Gram Panchayat & Sanjeevini NRLM.',
      kn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಸಂಜೀವಿನಿ NRLM ಮೂಲಕ ನಿರಂತರ ಜಿಲ್ಲಾ ಶಿಬಿರಗಳು.',
    },
    goals: ['training', 'job'],
    interests: ['digital', 'healthcare', 'retail', 'electrical', 'unsure'],
    minEducation: 'below_10',
    minAge: 15,
    maxAge: 35,
    allowedLocations: ['rural'],
    requiredDocs: ['aadhaar', 'income_caste', 'bank_account'],
    optionalDocs: ['marks_10'],
    stipendOrSupport: {
      en: 'Free hostel & meals during training + post-placement support allowance',
      kn: 'ತರಬೇತಿ ಅವಧಿಯಲ್ಲಿ ಉಚಿತ ವಸತಿ ಮತ್ತು ಊಟ + ಉದ್ಯೋಗ ನಂತರದ ಭತ್ಯೆ',
    },
    duration: {
      en: '3 to 6 months residential',
      kn: '3 ರಿಂದ 6 ತಿಂಗಳ ವಸತಿ ತರಬೇತಿ',
    },
    isBridgeProgram: true,
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'DDU-GKY is for rural residents; use PMKVY 4.0 or Kaushalya Karnataka in Bengaluru instead.',
          kn: 'DDU-GKY ಗ್ರಾಮೀಣ ನಿವಾಸಿಗಳಿಗೆ ಮಾತ್ರ; ಬೆಂಗಳೂರಿನಲ್ಲಿ PMKVY 4.0 ಅಥವಾ ಕೌಶಲ್ಯ ಕರ್ನಾಟಕ ಆಯ್ಕೆ ಮಾಡಿ.',
        },
        rural: {
          en: 'Visit your Gram Panchayat Sanjeevini (NRLM) office or Taluk Panchayat skill desk before Friday to get the list of active DDU-GKY residential batches.',
          kn: 'ಸಕ್ರಿಯ DDU-GKY ವಸತಿ ಬ್ಯಾಚ್‌ಗಳ ಪಟ್ಟಿಗಾಗಿ ಶುಕ್ರವಾರದೊಳಗೆ ನಿಮ್ಮ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸಂಜೀವಿನಿ (NRLM) ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Switch to PMKVY 4.0 or Kaushalya Karnataka for Bengaluru Urban training centres.',
          kn: 'ಬೆಂಗಳೂರು ನಗರದ ತರಬೇತಿಗಾಗಿ PMKVY 4.0 ಅಥವಾ ಕೌಶಲ್ಯ ಕರ್ನಾಟಕವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.',
        },
        rural: {
          en: 'Visit Grama One before Friday with your Aadhaar & Ration Card to apply for your Income/Caste Certificate (RD Number).',
          kn: 'ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ (RD ಸಂಖ್ಯೆ) ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್ ಮತ್ತು ರೇಷನ್ ಕಾರ್ಡ್‌ನೊಂದಿಗೆ ಗ್ರಾಮ ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Are you and your family comfortable with staying in a residential hostel outside your village for 3–6 months?',
        kn: '3–6 ತಿಂಗಳು ನಿಮ್ಮ ಗ್ರಾಮದಿಂದ ಹೊರಗೆ ವಸತಿ ನಿಲಯದಲ್ಲಿ ಉಳಿಯಲು ನೀವು ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬ ಒಪ್ಪುತ್ತೀರಾ?',
      },
      {
        en: 'Who at the Gram Panchayat or Sanjeevini office did you speak with about the next mobilization camp?',
        kn: 'ಮುಂದಿನ ಶಿಬಿರದ ಬಗ್ಗೆ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಅಥವಾ ಸಂಜೀವಿನಿ ಕಚೇರಿಯಲ್ಲಿ ಯಾರೊಂದಿಗೆ ಮಾತನಾಡಿದಿರಿ?',
      },
    ],
  },
  {
    id: 'karnataka-ssp-vidyasiri',
    title: {
      en: 'Karnataka SSP Post-Matric Scholarship & Vidyasiri',
      kn: 'ಕರ್ನಾಟಕ SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ವಿದ್ಯಾಸಿರಿ',
    },
    categoryLabel: {
      en: 'Education & Hostel Scholarship',
      kn: 'ಶಿಕ್ಷಣ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    },
    shortSummary: {
      en: 'Single Karnataka portal for tuition fee reimbursement and Vidyasiri food/accommodation support for students enrolled in PUC, ITI, Diploma, or Degree after 10th.',
      kn: '10ನೇ ತರಗತಿ ನಂತರ ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ ಅಥವಾ ಪದವಿ ಓದುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ವಿದ್ಯಾಸಿರಿ ಊಟ/ವಸತಿ ನೆರವು.',
    },
    portalName: 'State Scholarship Portal (SSP Karnataka)',
    portalUrl: 'https://ssp.postmatric.karnataka.gov.in',
    lastVerifiedDate: '2026-09-15',
    sourceStatus: 'unconfirmed_deadline',
    deadlineNote: {
      en: 'Department deadlines (Backward Classes, Social Welfare, Minorities) open separately each academic cycle—verify active date on SSP.',
      kn: 'ಪ್ರತಿ ಇಲಾಖೆಯ (ಹಿಂದುಳಿದ ವರ್ಗ, ಸಮಾಜ ಕಲ್ಯಾಣ, ಅಲ್ಪಸಂಖ್ಯಾತ) ಕೊನೆಯ ದಿನಾಂಕ ಪ್ರತ್ಯೇಕವಾಗಿರುತ್ತದೆ — SSP ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
    },
    goals: ['scholarship'],
    interests: ['digital', 'healthcare', 'retail', 'electrical', 'beauty', 'unsure'],
    minEducation: 'pass_10',
    minAge: 16,
    maxAge: 24,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'marks_10', 'income_caste', 'bank_account'],
    optionalDocs: [],
    stipendOrSupport: {
      en: 'Fee reimbursement + up to ₹1,500/month Vidyasiri food & hostel allowance (eligible categories)',
      kn: 'ಶುಲ್ಕ ಮರುಪಾವತಿ + ಅರ್ಹರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,500 ವರೆಗೆ ವಿದ್ಯಾಸಿರಿ ಊಟ/ವಸತಿ ನೆರವು',
    },
    duration: {
      en: 'Annual academic year renewal',
      kn: 'ವಾರ್ಷಿಕ ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ನವೀಕರಣ',
    },
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Check your department deadline on ssp.postmatric.karnataka.gov.in and visit Bangalore One with your college SATS/bonafide ID before Friday.',
          kn: 'ssp.postmatric.karnataka.gov.in ನಲ್ಲಿ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಕಾಲೇಜು SATS/ದೃಢೀಕರಣ ಪತ್ರದೊಂದಿಗೆ ಶುಕ್ರವಾರದೊಳಗೆ ಬೆಂಗಳೂರು ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
        rural: {
          en: 'Check SSP portal open dates and visit Grama One with your RD Income/Caste number and college ID before Friday.',
          kn: 'SSP ಪೋರ್ಟಲ್ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತು RD ಸಂಖ್ಯೆ ಹಾಗೂ ಕಾಲೇಜು ಗುರುತಿನ ಚೀಟಿಯೊಂದಿಗೆ ಶುಕ್ರವಾರದೊಳಗೆ ಗ್ರಾಮ ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Visit Bangalore One before Friday to apply for your Income/Caste Certificate (RD Number) and verify Aadhaar-NPCI bank seeding.',
          kn: 'ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ) ಮತ್ತು ಬ್ಯಾಂಕ್ ಆಧಾರ್ ಸೀಡಿಂಗ್ ಸರಿಪಡಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ಬೆಂಗಳೂರು ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
        rural: {
          en: 'Visit Grama One before Friday to apply for your Income/Caste Certificate (RD Number) — SSP will not accept applications without it.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ (RD ಸಂಖ್ಯೆ) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ — ಇದಿಲ್ಲದೆ SSP ಅರ್ಜಿ ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Is your bank account NPCI-seeded with Aadhaar so scholarship money does not bounce?',
        kn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಣ ತಡೆಹಿಡಿಯದಂತೆ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ NPCI ಸೀಡಿಂಗ್ ಆಗಿದೆಯೇ?',
      },
      {
        en: 'Which department window on SSP matches your category, and is the portal currently open for your course?',
        kn: 'SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ವರ್ಗಕ್ಕೆ ಯಾವ ಇಲಾಖೆಯ ಅರ್ಜಿ ಸದ್ಯ ತೆರೆದಿದೆ ಎಂಬುದನ್ನು ಪರಿಶೀಲಿಸಿದಿರಾ?',
      },
    ],
  },
  {
    id: 'naps-apprenticeship-india',
    title: {
      en: 'NAPS — Paid On-the-Job Apprenticeship',
      kn: 'NAPS — ಸಂಬಳ ಸಹಿತ ಕೆಲಸದಲ್ಲಿ ತರಬೇತಿ (ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್)',
    },
    categoryLabel: {
      en: 'Earn While You Learn',
      kn: 'ಕಲಿಯುತ್ತಾ ಸಂಪಾದಿಸಿ',
    },
    shortSummary: {
      en: 'Work directly inside factories, workshops, hospitals, or offices while receiving a government-regulated monthly stipend and National Apprenticeship Certificate.',
      kn: 'ಕಾರ್ಖಾನೆ, ಕಾರ್ಯಾಗಾರ, ಆಸ್ಪತ್ರೆ ಅಥವಾ ಕಚೇರಿಗಳಲ್ಲಿ ಕೆಲಸ ಕಲಿಯುತ್ತಾ ಮಾಸಿಕ ಸ್ಟೈಪೆಂಡ್ ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ.',
    },
    portalName: 'Apprenticeship India (MSDE)',
    portalUrl: 'https://www.apprenticeshipindia.gov.in',
    lastVerifiedDate: '2026-11-20',
    sourceStatus: 'verified',
    deadlineNote: {
      en: 'Active openings posted weekly by registered employers on Apprenticeship India.',
      kn: 'Apprenticeship India ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪ್ರತಿ ವಾರ ಹೊಸ ಉದ್ಯೋಗಾವಕಾಶಗಳು ಪ್ರಕಟವಾಗುತ್ತವೆ.',
    },
    goals: ['job', 'training'],
    interests: ['electrical', 'retail', 'digital', 'healthcare'],
    minEducation: 'pass_10',
    minAge: 18,
    maxAge: 25,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'marks_10', 'bank_account'],
    optionalDocs: [],
    stipendOrSupport: {
      en: 'Monthly stipend ₹6,000–₹9,000+ (varies by trade & employer)',
      kn: 'ತಿಂಗಳಿಗೆ ₹6,000–₹9,000+ ಸ್ಟೈಪೆಂಡ್ (ಕ್ಷೇತ್ರ ಮತ್ತು ಸಂಸ್ಥೆಗೆ ಅನುಗುಣವಾಗಿ)',
    },
    duration: {
      en: '6 to 12 months on-the-job',
      kn: '6 ರಿಂದ 12 ತಿಂಗಳ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ',
    },
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Complete 100% Aadhaar eKYC on apprenticeshipindia.gov.in before Friday and apply to 3 openings in Peenya, Bommasandra, or Whitefield.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ apprenticeshipindia.gov.in ನಲ್ಲಿ ಆಧಾರ್ eKYC ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ಪೀಣ್ಯ, ಬೊಮ್ಮಸಂದ್ರ ಅಥವಾ ವೈಟ್‌ಫೀಲ್ಡ್‌ನ 3 ಅವಕಾಶಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        },
        rural: {
          en: 'Complete 100% Aadhaar eKYC on apprenticeshipindia.gov.in before Friday and filter for district or nearby industrial area openings.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ apprenticeshipindia.gov.in ನಲ್ಲಿ ಆಧಾರ್ eKYC ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಜಿಲ್ಲೆ ಅಥವಾ ಹತ್ತಿರದ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶದ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Gather your 10th Marks Card copy from school/DigiLocker and ensure your Bank Account is Aadhaar-linked before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಶಾಲೆ/DigiLocker ನಿಂದ 10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿ ಪಡೆದು ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಿದ್ಧಪಡಿಸಿ.',
        },
        rural: {
          en: 'Collect your 10th Marks Card and ensure your Bank Account is Aadhaar-linked at Grama One/bank before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ 10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿ ಪಡೆದು ಗ್ರಾಮ ಒನ್/ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಆಧಾರ್-ಲಿಂಕ್ ಖಾತೆ ಸಿದ್ಧಪಡಿಸಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Did your Apprenticeship India profile show "100% eKYC Verified" after entering your Aadhaar & bank details?',
        kn: 'ನಿಮ್ಮ ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಹಾಕಿದ ನಂತರ ಪ್ರೊಫೈಲ್ "100% eKYC Verified" ಎಂದು ತೋರಿಸಿತೇ?',
      },
      {
        en: 'Did the stipend amount cover your monthly bus pass and lunch expenses realistically?',
        kn: 'ನೀಡುತ್ತಿರುವ ಸ್ಟೈಪೆಂಡ್ ನಿಮ್ಮ ತಿಂಗಳ ಬಸ್ ಪಾಸ್ ಮತ್ತು ಊಟದ ಖರ್ಚಿಗೆ ಸರಿಹೊಂದುತ್ತದೆಯೇ?',
      },
    ],
  },
  {
    id: 'karnataka-yuva-nidhi',
    title: {
      en: 'Karnataka Yuva Nidhi (Graduate / Diploma Support)',
      kn: 'ಕರ್ನಾಟಕ ಯುವ ನಿಧಿ (ಪದವಿ / ಡಿಪ್ಲೊಮಾ ನೆರವು)',
    },
    categoryLabel: {
      en: 'State Youth Guarantee',
      kn: 'ರಾಜ್ಯ ಯುವ ಭರವಸೆ ಯೋಜನೆ',
    },
    shortSummary: {
      en: 'Monthly unemployment allowance for Karnataka-domiciled Degree and Diploma graduates who completed their course recently and remain unemployed for 6+ months.',
      kn: 'ಇತ್ತೀಚಿನ ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿ 6 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಉದ್ಯೋಗವಿಲ್ಲದ ಕರ್ನಾಟಕ ನಿವಾಸಿ ಯುವಜನರಿಗೆ ಮಾಸಿಕ ಭತ್ಯೆ.',
    },
    portalName: 'Seva Sindhu — Govt. of Karnataka',
    portalUrl: 'https://sevasindhu.karnataka.gov.in',
    lastVerifiedDate: '2026-11-10',
    sourceStatus: 'verified',
    deadlineNote: {
      en: 'Open on Seva Sindhu for eligible pass-out cohorts; requires monthly self-declaration.',
      kn: 'ಅರ್ಹ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ತೆರೆದಿದೆ; ಪ್ರತಿ ತಿಂಗಳು ಸ್ವಯಂ ಘೋಷಣೆ ಅಗತ್ಯ.',
    },
    goals: ['job', 'scholarship', 'training'],
    interests: ['digital', 'healthcare', 'retail', 'electrical', 'beauty', 'unsure'],
    minEducation: 'iti_diploma',
    minAge: 19,
    maxAge: 28,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'marks_10', 'bank_account'],
    optionalDocs: ['income_caste'],
    stipendOrSupport: {
      en: '₹3,000/month for Degree holders · ₹1,500/month for Diploma holders (up to 2 years)',
      kn: 'ಪದವೀಧರರಿಗೆ ತಿಂಗಳಿಗೆ ₹3,000 · ಡಿಪ್ಲೊಮಾದಾರರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,500 (2 ವರ್ಷದವರೆಗೆ)',
    },
    duration: {
      en: 'Up to 24 months or until employed',
      kn: '24 ತಿಂಗಳವರೆಗೆ ಅಥವಾ ಕೆಲಸ ಸಿಗುವವರೆಗೆ',
    },
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Visit Bangalore One or Karnataka One before Friday with your Aadhaar, Diploma/Degree marks card, and Karnataka residence proof (6+ years) to apply on Seva Sindhu.',
          kn: 'ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್, ಡಿಪ್ಲೊಮಾ/ಪದವಿ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಕರ್ನಾಟಕ ನಿವಾಸ ಪ್ರಮಾಣದೊಂದಿಗೆ ಬೆಂಗಳೂರು ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
        rural: {
          en: 'Visit Grama One before Friday with your Aadhaar, Diploma/Degree marks card, and Karnataka study/residence proof to register on Seva Sindhu.',
          kn: 'ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ನೋಂದಾಯಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್, ಡಿಪ್ಲೊಮಾ/ಪದವಿ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ನಿವಾಸ ಪುರಾವೆಯೊಂದಿಗೆ ಗ್ರಾಮ ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Confirm your Aadhaar-seeded bank account and keep your 10th + final Diploma/Degree marks cards ready before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು 10ನೇ ತರಗತಿ + ಡಿಪ್ಲೊಮಾ/ಪದವಿ ಅಂಕಪಟ್ಟಿ ಸಿದ್ಧಪಡಿಸಿ.',
        },
        rural: {
          en: 'Ensure your bank account is Aadhaar-seeded and gather your 10th + Diploma/Degree marks cards before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಬ್ಯಾಂಕ್ ಖಾತೆ ಆಧಾರ್-ಸೀಡಿಂಗ್ ಖಚಿತಪಡಿಸಿ ಮತ್ತು ಅಂಕಪಟ್ಟಿಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Did Seva Sindhu verify your NAD/DigiLocker university or technical board certificate automatically?',
        kn: 'ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ ನಿಮ್ಮ ವಿಶ್ವವಿದ್ಯಾಲಯ/ಬೋರ್ಡ್ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪರಿಶೀಲಿಸಿತೇ?',
      },
      {
        en: 'Do you have a reminder set for the 25th of every month to submit the mandatory self-declaration?',
        kn: 'ಪ್ರತಿ ತಿಂಗಳು 25ರೊಳಗೆ ಕಡ್ಡಾಯ ಸ್ವಯಂ ಘೋಷಣೆ ಸಲ್ಲಿಸಲು ನೀವು ರಿಮೈಂಡರ್ ಹಾಕಿಕೊಂಡಿದ್ದೀರಾ?',
      },
    ],
  },
  {
    id: 'pm-vishwakarma-artisan',
    title: {
      en: 'PM Vishwakarma — Trade Toolkit, Stipend & Loan',
      kn: 'PM ವಿಶ್ವಕರ್ಮ — ಸಲಕರಣೆ ನೆರವು, ಸ್ಟೈಪೆಂಡ್ ಮತ್ತು ಸಾಲ',
    },
    categoryLabel: {
      en: 'Self-Employment & Artisan Support',
      kn: 'ಸ್ವಯಂ ಉದ್ಯೋಗ ಮತ್ತು ಕುಶಲಕರ್ಮಿ ನೆರವು',
    },
    shortSummary: {
      en: 'For youth aged 18+ working or starting in hands-on trades (Tailoring, Barber/Beauty, Electrician/Wiring, Carpentry, Masonry, Cobbler). Includes ₹500/day training stipend + ₹15,000 toolkit e-voucher.',
      kn: 'ಟೈಲರಿಂಗ್, ಬ್ಯೂಟಿ/ಬಾರ್ಬರ್, ಎಲೆಕ್ಟ್ರಿಕಲ್/ವೈರಿಂಗ್, ಬಡಗಿ ಮುಂತಾದ ವೃತ್ತಿ ಪ್ರಾರಂಭಿಸುವ 18+ ಯುವಜನರಿಗೆ ದಿನಕ್ಕೆ ₹500 ತರಬೇತಿ ಭತ್ಯೆ + ₹15,000 ಸಲಕರಣೆ ವೋಚರ್.',
    },
    portalName: 'PM Vishwakarma Portal (MSME)',
    portalUrl: 'https://pmvishwakarma.gov.in',
    lastVerifiedDate: '2026-10-28',
    sourceStatus: 'verified',
    deadlineNote: {
      en: 'Open year-round via Common Service Centres (CSC) / Grama One / Bangalore One.',
      kn: 'CSC / ಗ್ರಾಮ ಒನ್ / ಬೆಂಗಳೂರು ಒನ್ ಮೂಲಕ ವರ್ಷಪೂರ್ತಿ ನೋಂದಣಿ ತೆರೆದಿರುತ್ತದೆ.',
    },
    goals: ['business', 'training'],
    interests: ['electrical', 'beauty', 'unsure'],
    minEducation: 'below_10',
    minAge: 18,
    maxAge: 60,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'bank_account'],
    optionalDocs: [],
    stipendOrSupport: {
      en: '₹500/day training stipend + up to ₹15,000 toolkit voucher + 5% interest ₹1L starter loan option',
      kn: 'ತರಬೇತಿಗೆ ದಿನಕ್ಕೆ ₹500 ಭತ್ಯೆ + ₹15,000 ವರೆಗೆ ಸಲಕರಣೆ ವೋಚರ್ + 5% ಬಡ್ಡಿಯಲ್ಲಿ ₹1 ಲಕ್ಷ ಸಾಲ ಆಯ್ಕೆ',
    },
    duration: {
      en: '5–7 days basic skill verification + optional 15 days advanced',
      kn: '5–7 ದಿನ ಮೂಲ ತರಬೇತಿ + ಐಚ್ಛಿಕ 15 ದಿನಗಳ ಉನ್ನತ ತರಬೇತಿ',
    },
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Visit a nearby CSC or Bangalore One centre with your Aadhaar, Ration Card, and Bank Passbook before Friday for biometric registration.',
          kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ನೋಂದಣಿಗಾಗಿ ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್, ರೇಷನ್ ಕಾರ್ಡ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನೊಂದಿಗೆ ಹತ್ತಿರದ CSC ಅಥವಾ ಬೆಂಗಳೂರು ಒನ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
        rural: {
          en: 'Visit Grama One / CSC before Friday with your Aadhaar & Ration Card, and inform your Gram Panchayat for 1st-stage verification.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್ ಮತ್ತು ರೇಷನ್ ಕಾರ್ಡ್‌ನೊಂದಿಗೆ ಗ್ರಾಮ ಒನ್ / CSC ಗೆ ಭೇಟಿ ನೀಡಿ ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಪರಿಶೀಲನೆಗೆ ತಿಳಿಸಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Ensure your Aadhaar, Ration Card family link, and Bank Account are ready before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್, ರೇಷನ್ ಕಾರ್ಡ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
        },
        rural: {
          en: 'Get your Bank Account opened and check your Ration Card family listing at Grama One before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆದು ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ರೇಷನ್ ಕಾರ್ಡ್ ವಿವರ ಪರಿಶೀಲಿಸಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Which exact one of the 18 listed trades matches the work you want to start?',
        kn: 'ಪಟ್ಟಿಯಲ್ಲಿರುವ 18 ವೃತ್ತಿಗಳಲ್ಲಿ ನೀವು ಪ್ರಾರಂಭಿಸಲು ಬಯಸುವ ಕೆಲಸಕ್ಕೆ ಯಾವುದು ಸರಿಯಾಗಿ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ?',
      },
      {
        en: 'Remember: do not take the ₹1 lakh loan unless you already have a steady plan for monthly customers—is the ₹15,000 toolkit enough to start first?',
        kn: 'ನೆನಪಿಡಿ: ಗ್ರಾಹಕರ ಸ್ಪಷ್ಟ ಯೋಜನೆ ಇಲ್ಲದೆ ₹1 ಲಕ್ಷ ಸಾಲ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ — ಮೊದಲು ₹15,000 ಸಲಕರಣೆ ವೋಚರ್‌ನಿಂದಲೇ ಪ್ರಾರಂಭಿಸಬಹುದೇ?',
      },
    ],
  },
  {
    id: 'rseti-karnataka-self-employment',
    title: {
      en: 'RSETI Karnataka — Free Self-Employment & Micro-Business Training',
      kn: 'RSETI ಕರ್ನಾಟಕ — ಉಚಿತ ಸ್ವಯಂ ಉದ್ಯೋಗ ಮತ್ತು ಸಣ್ಣ ವ್ಯಾಪಾರ ತರಬೇತಿ',
    },
    categoryLabel: {
      en: 'District Bank-Led Entrepreneurship',
      kn: 'ಜಿಲ್ಲಾ ಬ್ಯಾಂಕ್ ನೇತೃತ್ವದ ಸ್ವಯಂ ಉದ್ಯೋಗ',
    },
    shortSummary: {
      en: 'Free 10–30 day intensive practical training (Tailoring, Beauty Parlour, Mobile/AC Repair, Dairy, Computer Basics) run by Canara/SBI/Bank of Baroda RSETIs across every Karnataka district, with Mudra loan guidance.',
      kn: 'ಕರ್ನಾಟಕದ ಪ್ರತಿ ಜಿಲ್ಲೆಯಲ್ಲಿ ಕೆನರಾ/SBI/ಬ್ಯಾಂಕ್ ಆಫ್ ಬರೋಡಾ RSETI ನಡೆಸುವ 10–30 ದಿನಗಳ ಉಚಿತ ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ (ಟೈಲರಿಂಗ್, ಬ್ಯೂಟಿ ಪಾರ್ಲರ್, ಮೊಬೈಲ್ ರಿಪೇರಿ, ಕಂಪ್ಯೂಟರ್) ಮತ್ತು ಮುದ್ರಾ ಸಾಲ ಮಾರ್ಗದರ್ಶನ.',
    },
    portalName: 'RSETI / MoRD & Lead District Banks',
    portalUrl: 'https://www.rudsetacademy.org',
    lastVerifiedDate: '2026-08-25',
    sourceStatus: 'unconfirmed_deadline',
    deadlineNote: {
      en: 'Each district RSETI publishes monthly batch calendars locally—confirm next batch date by phone or in person.',
      kn: 'ಪ್ರತಿ ಜಿಲ್ಲಾ RSETI ಸ್ಥಳೀಯವಾಗಿ ತಿಂಗಳ ಬ್ಯಾಚ್ ವೇಳಾಪಟ್ಟಿ ಪ್ರಕಟಿಸುತ್ತದೆ — ಫೋನ್ ಅಥವಾ ಭೇಟಿಯ ಮೂಲಕ ದಿನಾಂಕ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    },
    goals: ['business', 'training'],
    interests: ['beauty', 'electrical', 'digital', 'retail', 'unsure'],
    minEducation: 'below_10',
    minAge: 18,
    maxAge: 45,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'bank_account'],
    optionalDocs: ['income_caste'],
    stipendOrSupport: {
      en: '100% Free training, materials & free food/boarding at district RSETI campus + 2-year business handholding',
      kn: '100% ಉಚಿತ ತರಬೇತಿ, ಸಾಮಗ್ರಿ ಮತ್ತು ಜಿಲ್ಲಾ RSETI ಕೇಂದ್ರದಲ್ಲಿ ಉಚಿತ ಊಟ/ವಸತಿ + 2 ವರ್ಷ ಮಾರ್ಗದರ್ಶನ',
    },
    duration: {
      en: '10 to 30 days intensive',
      kn: '10 ರಿಂದ 30 ದಿನಗಳ ತೀವ್ರ ತರಬೇತಿ',
    },
    isBridgeProgram: true,
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Contact the Bengaluru Rural / Nelamangala / Doddaballapura RSETI or DAY-NULM Urban Livelihood cell before Friday to note the next 30-day batch.',
          kn: 'ಮುಂದಿನ 30 ದಿನಗಳ ಬ್ಯಾಚ್ ತಿಳಿಯಲು ಶುಕ್ರವಾರದೊಳಗೆ ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ/ನೆಲಮಂಗಲ RSETI ಅಥವಾ DAY-NULM ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        },
        rural: {
          en: 'Visit or call your district RSETI (Lead Bank training institute at district headquarters) before Friday to put your name on the next batch register.',
          kn: 'ಮುಂದಿನ ಬ್ಯಾಚ್‌ನಲ್ಲಿ ಹೆಸರು ನೋಂದಾಯಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ನಿಮ್ಮ ಜಿಲ್ಲಾ ಕೇಂದ್ರದಲ್ಲಿರುವ RSETI ತರಬೇತಿ ಸಂಸ್ಥೆಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಭೇಟಿ ನೀಡಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Open an Aadhaar-linked Bank Account before Friday so you can enroll in RSETI and receive future Mudra micro-business support.',
          kn: 'RSETI ನೋಂದಣಿ ಮತ್ತು ಮುದ್ರಾ ಸಾಲದ ನೆರವಿಗಾಗಿ ಶುಕ್ರವಾರದೊಳಗೆ ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಿರಿ.',
        },
        rural: {
          en: 'Open an Aadhaar-linked Bank Account at your local bank or Grama One before Friday so your RSETI form is complete.',
          kn: 'ನಿಮ್ಮ RSETI ಅರ್ಜಿ ಪೂರ್ಣಗೊಳಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ಸ್ಥಳೀಯ ಬ್ಯಾಂಕ್ ಅಥವಾ ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಆಧಾರ್-ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಿರಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'What batch start date did the district RSETI coordinator give you for your chosen skill?',
        kn: 'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಕೌಶಲ್ಯಕ್ಕೆ ಜಿಲ್ಲಾ RSETI ಸಂಯೋಜಕರು ಯಾವ ಬ್ಯಾಚ್ ಪ್ರಾರಂಭ ದಿನಾಂಕ ನೀಡಿದರು?',
      },
      {
        en: 'Before starting small work, have you listed 5 people in your neighbourhood who would buy this service?',
        kn: 'ಸಣ್ಣ ಕೆಲಸ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು, ನಿಮ್ಮ ನೆರೆಹೊರೆಯಲ್ಲಿ ಈ ಸೇವೆಯನ್ನು ಖರೀದಿಸುವ 5 ಜನರ ಪಟ್ಟಿ ಮಾಡಿದ್ದೀರಾ?',
      },
    ],
  },
  {
    id: 'nios-open-school-bridge',
    title: {
      en: 'NIOS Open Schooling (10th / 12th Flexible Bridge)',
      kn: 'NIOS ಮುಕ್ತ ಶಾಲೆ (10ನೇ / 12ನೇ ತರಗತಿ ಸೇತುವೆ ಮಾರ್ಗ)',
    },
    categoryLabel: {
      en: 'Education Bridge Path',
      kn: 'ಶಿಕ್ಷಣ ಸೇತುವೆ ಮಾರ್ಗ',
    },
    shortSummary: {
      en: 'Central Govt. recognized 10th or 12th pass certificate you can complete while working or training—no daily school attendance required. Unlocks NAPS apprenticeships, ITI, and formal jobs.',
      kn: 'ಕೆಲಸ ಅಥವಾ ತರಬೇತಿ ಮಾಡುತ್ತಲೇ ಪೂರ್ಣಗೊಳಿಸಬಹುದಾದ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಮಾನ್ಯತೆ ಪಡೆದ 10ನೇ ಅಥವಾ 12ನೇ ತರಗತಿ ಪ್ರಮಾಣಪತ್ರ. ಪ್ರತಿದಿನ ಶಾಲೆಗೆ ಹೋಗುವ ಅಗತ್ಯವಿಲ್ಲ.',
    },
    portalName: 'NIOS Student Portal (Govt. of India)',
    portalUrl: 'https://sdmis.nios.ac.in',
    lastVerifiedDate: '2026-11-15',
    sourceStatus: 'verified',
    deadlineNote: {
      en: 'Stream 1 / On-Demand Exam registration open online; fee concessions for women & SC/ST.',
      kn: 'ಸ್ಟ್ರೀಮ್ 1 / ಆನ್-ಡಿಮ್ಯಾಂಡ್ ಪರೀಕ್ಷೆ ನೋಂದಣಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯ; ಮಹಿಳೆಯರು ಮತ್ತು SC/ST ಗೆ ಶುಲ್ಕ ರಿಯಾಯಿತಿ.',
    },
    goals: ['scholarship', 'training', 'job'],
    interests: ['digital', 'healthcare', 'retail', 'electrical', 'beauty', 'unsure'],
    minEducation: 'below_10',
    minAge: 14,
    maxAge: 35,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar'],
    optionalDocs: ['marks_10', 'income_caste'],
    stipendOrSupport: {
      en: 'Valid for all Govt. & private jobs, ITI, PUC; exam fee concession available',
      kn: 'ಎಲ್ಲಾ ಸರ್ಕಾರಿ/ಖಾಸಗಿ ಕೆಲಸ, ITI ಮತ್ತು PUC ಗೆ ಮಾನ್ಯ; ಪರೀಕ್ಷಾ ಶುಲ್ಕ ರಿಯಾಯಿತಿ ಲಭ್ಯ',
    },
    duration: {
      en: '6 to 12 months (study at your own pace)',
      kn: '6 ರಿಂದ 12 ತಿಂಗಳು (ನಿಮ್ಮ ವೇಗದಲ್ಲಿ ಓದಿ)',
    },
    isBridgeProgram: true,
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Sit with your Thriving Centre facilitator before Friday to check the nearest accredited NIOS Study Centre in Bengaluru and list 5 subjects (including a vocational subject).',
          kn: 'ಬೆಂಗಳೂರಿನ ಹತ್ತಿರದ ಮಾನ್ಯತೆ ಪಡೆದ NIOS ಅಧ್ಯಯನ ಕೇಂದ್ರವನ್ನು ಗುರುತಿಸಲು ಮತ್ತು 5 ವಿಷಯಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಶುಕ್ರವಾರದೊಳಗೆ ಸಹಾಯಕರೊಂದಿಗೆ ಕುಳಿತು ಪರಿಶೀಲಿಸಿ.',
        },
        rural: {
          en: 'Visit sdmis.nios.ac.in with your facilitator before Friday to locate the nearest Taluk/District NIOS Study Centre and confirm exam block fees.',
          kn: 'ಹತ್ತಿರದ ತಾಲೂಕು/ಜಿಲ್ಲಾ NIOS ಅಧ್ಯಯನ ಕೇಂದ್ರವನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಶುಕ್ರವಾರದೊಳಗೆ ಸಹಾಯಕರೊಂದಿಗೆ sdmis.nios.ac.in ಪರಿಶೀಲಿಸಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Get your Aadhaar Card updated/printed at Bangalore One before Friday so NIOS online registration can start immediately.',
          kn: 'NIOS ಆನ್‌ಲೈನ್ ನೋಂದಣಿಗಾಗಿ ಶುಕ್ರವಾರದೊಳಗೆ ಬೆಂಗಳೂರು ಒನ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್ ಸಿದ್ಧಪಡಿಸಿ.',
        },
        rural: {
          en: 'Get your Aadhaar Card copy ready at Grama One before Friday so NIOS online admission can begin.',
          kn: 'NIOS ಆನ್‌ಲೈನ್ ಪ್ರವೇಶ ಪ್ರಾರಂಭಿಸಲು ಶುಕ್ರವಾರದೊಳಗೆ ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಆಧಾರ್ ಕಾರ್ಡ್ ಸಿದ್ಧಪಡಿಸಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Which 1 vocational subject (like Data Entry or Home Science) will make NIOS easier for you to pass alongside work?',
        kn: 'ಕೆಲಸದ ಜೊತೆಗೆ NIOS ಪಾಸ್ ಮಾಡಲು ಸುಲಭವಾಗುವ ಯಾವ 1 ವೃತ್ತಿಪರ ವಿಷಯವನ್ನು (ಉದಾ: ಡೇಟಾ ಎಂಟ್ರಿ) ನೀವು ಆಯ್ಕೆ ಮಾಡಿಕೊಂಡಿರಿ?',
      },
      {
        en: 'Can you spare 45 minutes 3 evenings a week at the Thriving Centre to study for NIOS?',
        kn: 'NIOS ಓದಲು ವಾರದಲ್ಲಿ 3 ಸಂಜೆ 45 ನಿಮಿಷ ಥ್ರೈವಿಂಗ್ ಸೆಂಟರ್‌ನಲ್ಲಿ ಸಮಯ ಕೊಡಲು ಸಾಧ್ಯವೇ?',
      },
    ],
  },
  {
    id: 'karnataka-govt-iti',
    title: {
      en: 'Karnataka Govt. ITI — Technical Trade Diploma (NCVT)',
      kn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ITI — ತಾಂತ್ರಿಕ ವೃತ್ತಿ ತರಬೇತಿ (NCVT)',
    },
    categoryLabel: {
      en: 'Long-Term Technical Career',
      kn: 'ದೀರ್ಘಾವಧಿ ತಾಂತ್ರಿಕ ವೃತ್ತಿ',
    },
    shortSummary: {
      en: '1–2 year recognized technical trades (Electrician, Fitter, COPA Computer Operator, Cosmetology, Health Sanitary Inspector) with very low government fees and strong factory placement.',
      kn: 'ಕಡಿಮೆ ಸರ್ಕಾರಿ ಶುಲ್ಕ ಮತ್ತು ಉತ್ತಮ ಕಾರ್ಖಾನೆ ಉದ್ಯೋಗಾವಕಾಶದೊಂದಿಗೆ 1–2 ವರ್ಷದ ತಾಂತ್ರಿಕ ಕೋರ್ಸ್‌ಗಳು (ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, ಫಿಟ್ಟರ್, COPA ಕಂಪ್ಯೂಟರ್, ಕಾಸ್ಮೆಟಾಲಜಿ).',
    },
    portalName: 'Dept. of Employment & Training (Karnataka)',
    portalUrl: 'https://emptrg.karnataka.gov.in',
    lastVerifiedDate: '2026-11-01',
    sourceStatus: 'unconfirmed_deadline',
    deadlineNote: {
      en: 'Centralized admission counseling runs once per academic year (May–August); check portal for spot/vacant seat rounds.',
      kn: 'ವರ್ಷಕ್ಕೆ ಒಮ್ಮೆ ಪ್ರವೇಶ ಕೌನ್ಸೆಲಿಂಗ್ ನಡೆಯುತ್ತದೆ (ಮೇ–ಆಗಸ್ಟ್); ಖಾಲಿ ಸೀಟುಗಳ ಸುತ್ತುಗಳಿಗಾಗಿ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ.',
    },
    goals: ['training', 'job'],
    interests: ['electrical', 'digital', 'healthcare', 'beauty'],
    minEducation: 'pass_10',
    minAge: 14,
    maxAge: 40,
    allowedLocations: ['urban', 'rural'],
    requiredDocs: ['aadhaar', 'marks_10', 'income_caste', 'bank_account'],
    optionalDocs: [],
    stipendOrSupport: {
      en: 'Nominal Govt. fee (eligible for SSP fee reimbursement) + NCVT national trade certificate',
      kn: 'ಕಡಿಮೆ ಸರ್ಕಾರಿ ಶುಲ್ಕ (SSP ಶುಲ್ಕ ಮರುಪಾವತಿ ಲಭ್ಯ) + NCVT ರಾಷ್ಟ್ರೀಯ ವೃತ್ತಿ ಪ್ರಮಾಣಪತ್ರ',
    },
    duration: {
      en: '1 to 2 years (with industry apprenticeship pathway)',
      kn: '1 ರಿಂದ 2 ವರ್ಷ (ಕೈಗಾರಿಕಾ ಅಪ್ರೆಂಟಿಸ್‌ಶಿಪ್ ಮಾರ್ಗದೊಂದಿಗೆ)',
    },
    weeklyGoalAction: {
      eligible: {
        urban: {
          en: 'Visit the nearest Govt. ITI (e.g., Hosur Road / Peenya / Rajajinagar) or check emptrg.karnataka.gov.in before Friday to confirm current seat availability or next admission dates.',
          kn: 'ಹಾಲಿ ಸೀಟು ಲಭ್ಯತೆ ಅಥವಾ ಮುಂದಿನ ಪ್ರವೇಶ ದಿನಾಂಕ ತಿಳಿಯಲು ಶುಕ್ರವಾರದೊಳಗೆ ಹತ್ತಿರದ ಸರ್ಕಾರಿ ITI ಅಥವಾ emptrg.karnataka.gov.in ಪರಿಶೀಲಿಸಿ.',
        },
        rural: {
          en: 'Visit your Taluk Govt. ITI office before Friday with your 10th Marks Card to ask about current trade seats and hostel facilities.',
          kn: 'ಲಭ್ಯವಿರುವ ಟ್ರೇಡ್ ಸೀಟುಗಳು ಮತ್ತು ಹಾಸ್ಟೆಲ್ ಸೌಲಭ್ಯ ತಿಳಿಯಲು ಶುಕ್ರವಾರದೊಳಗೆ 10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿಯೊಂದಿಗೆ ತಾಲೂಕು ಸರ್ಕಾರಿ ITI ಗೆ ಭೇಟಿ ನೀಡಿ.',
        },
      },
      bridgeOrPrep: {
        urban: {
          en: 'Apply for your Income/Caste Certificate (RD Number) at Bangalore One and keep your 10th Marks Card ready before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಬೆಂಗಳೂರು ಒನ್‌ನಲ್ಲಿ ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ (RD ಸಂಖ್ಯೆ) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು 10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿ ಸಿದ್ಧಪಡಿಸಿ.',
        },
        rural: {
          en: 'Apply for your Income/Caste Certificate (RD Number) at Grama One and collect your 10th Marks Card before Friday.',
          kn: 'ಶುಕ್ರವಾರದೊಳಗೆ ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ (RD ಸಂಖ್ಯೆ) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು 10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿ ತನ್ನಿ.',
        },
      },
    },
    facilitatorPrompts: [
      {
        en: 'Are you able to commit to 1 year of full-time daytime classes, or do you need a short 3-month course first?',
        kn: 'ನೀವು 1 ವರ್ಷದ ಪೂರ್ಣಾವಧಿ ತರಗತಿಗೆ ಹಾಜರಾಗಲು ಸಾಧ್ಯವೇ, ಅಥವಾ ಮೊದಲು 3 ತಿಂಗಳ ಅಲ್ಪಾವಧಿ ಕೋರ್ಸ್ ಬೇಕೇ?',
      },
      {
        en: 'Which 2 ITI trades at your nearest Govt. ITI had seats or upcoming batches?',
        kn: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಸರ್ಕಾರಿ ITI ನಲ್ಲಿ ಯಾವ 2 ಟ್ರೇಡ್‌ಗಳಲ್ಲಿ ಸೀಟುಗಳು ಅಥವಾ ಮುಂಬರುವ ಬ್ಯಾಚ್‌ಗಳಿವೆ?',
      },
    ],
  },
];
