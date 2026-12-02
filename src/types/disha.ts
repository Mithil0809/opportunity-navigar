export type Language = 'en' | 'kn';

export type AppTab = 'intake' | 'results' | 'action' | 'datacheck';

export type GoalOption = 'job' | 'training' | 'scholarship' | 'business';

export type InterestOption =
  | 'digital'
  | 'healthcare'
  | 'retail'
  | 'electrical'
  | 'beauty'
  | 'unsure';

export type EducationLevel =
  | 'below_10'
  | 'pass_10'
  | 'pass_12'
  | 'iti_diploma'
  | 'degree';

export type AgeGroup = '16-18' | '19-24';

export type KarnatakaDistrictId =
  | 'bagalkote'
  | 'ballari'
  | 'belagavi'
  | 'bengaluru_rural'
  | 'bengaluru_urban'
  | 'bidar'
  | 'chamarajanagar'
  | 'chikkaballapura'
  | 'chikkamagaluru'
  | 'chitradurga'
  | 'dakshina_kannada'
  | 'davanagere'
  | 'dharwad'
  | 'gadag'
  | 'hassan'
  | 'haveri'
  | 'kalaburagi'
  | 'kodagu'
  | 'kolar'
  | 'koppal'
  | 'mandya'
  | 'mysuru'
  | 'raichur'
  | 'ramanagara'
  | 'shivamogga'
  | 'tumakuru'
  | 'udupi'
  | 'uttara_kannada'
  | 'vijayanagara'
  | 'vijayapura'
  | 'yadgir';

export type LocationType = 'urban' | 'rural';

export type DocumentId =
  | 'aadhaar'
  | 'marks_10'
  | 'income_caste'
  | 'bank_account';

export type SourceStatus = 'verified' | 'unconfirmed_deadline';

export interface BilingualText {
  en: string;
  kn: string;
}

export interface IntakeState {
  goal: GoalOption;
  interest: InterestOption;
  education: EducationLevel;
  ageGroup: AgeGroup;
  district: KarnatakaDistrictId;
  location: LocationType;
  documents: DocumentId[];
  noDocuments: boolean;
}

export interface SchemeOpportunity {
  id: string;
  title: BilingualText;
  categoryLabel: BilingualText;
  shortSummary: BilingualText;
  portalName: string;
  portalUrl: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  sourceStatus: SourceStatus;
  deadlineNote: BilingualText;
  goals: GoalOption[];
  interests: InterestOption[];
  minEducation: EducationLevel;
  minAge: number;
  maxAge: number;
  allowedLocations: LocationType[];
  requiredDocs: DocumentId[];
  optionalDocs: DocumentId[];
  stipendOrSupport: BilingualText;
  duration: BilingualText;
  isBridgeProgram?: boolean;
  weeklyGoalAction: {
    eligible: {
      urban: BilingualText;
      rural: BilingualText;
    };
    bridgeOrPrep: {
      urban: BilingualText;
      rural: BilingualText;
    };
  };
  facilitatorPrompts: [BilingualText, BilingualText];
}

export type EligibilityBucket = 'eligible' | 'almost' | 'bridge';

export interface EvaluatedScheme {
  scheme: SchemeOpportunity;
  bucket: EligibilityBucket;
  honestReason: BilingualText;
  missingDocs: DocumentId[];
  isAgeBlocker: boolean;
  isEducationBlocker: boolean;
  isLocationBlocker: boolean;
  recommendedBridgeIds: string[];
}

export interface SelectedActionPlan {
  schemeId: string;
  bucketAtSelection: EligibilityBucket;
  checkedDocs: DocumentId[];
  savedOfflineReading: boolean;
  selectedAt: string;
}
