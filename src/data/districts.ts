import { KarnatakaDistrictId } from '../types/disha';

export interface KarnatakaDistrictInfo {
  id: KarnatakaDistrictId;
  en: string;
  kn: string;
  defaultArea: 'urban' | 'rural';
  sevaCentreEn: string;
  sevaCentreKn: string;
}

export const KARNATAKA_DISTRICTS: KarnatakaDistrictInfo[] = [
  { id: 'bagalkote', en: 'Bagalkote', kn: 'ಬಾಗಲಕೋಟೆ', defaultArea: 'rural', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'ballari', en: 'Ballari', kn: 'ಬಳ್ಳಾರಿ', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'belagavi', en: 'Belagavi', kn: 'ಬೆಳಗಾವಿ', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'bengaluru_rural', en: 'Bengaluru Rural', kn: 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ', defaultArea: 'rural', sevaCentreEn: 'Grama One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್' },
  { id: 'bengaluru_urban', en: 'Bengaluru Urban', kn: 'ಬೆಂಗಳೂರು ನಗರ', defaultArea: 'urban', sevaCentreEn: 'Bangalore One', sevaCentreKn: 'ಬೆಂಗಳೂರು ಒನ್' },
  { id: 'bidar', en: 'Bidar', kn: 'ಬೀದರ್', defaultArea: 'rural', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'chamarajanagar', en: 'Chamarajanagar', kn: 'ಚಾಮರಾಜನಗರ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'chikkaballapura', en: 'Chikkaballapura', kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'chikkamagaluru', en: 'Chikkamagaluru', kn: 'ಚಿಕ್ಕಮಗಳೂರು', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'chitradurga', en: 'Chitradurga', kn: 'ಚಿತ್ರದುರ್ಗ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'dakshina_kannada', en: 'Dakshina Kannada (Mangaluru)', kn: 'ದಕ್ಷಿಣ ಕನ್ನಡ (ಮಂಗಳೂರು)', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'davanagere', en: 'Davanagere', kn: 'ದಾವಣಗೆರೆ', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'dharwad', en: 'Dharwad (Hubballi-Dharwad)', kn: 'ಧಾರವಾಡ (ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ)', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'gadag', en: 'Gadag', kn: 'ಗದಗ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'hassan', en: 'Hassan', kn: 'ಹಾಸನ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'haveri', en: 'Haveri', kn: 'ಹಾವೇರಿ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'kalaburagi', en: 'Kalaburagi', kn: 'ಕಲಬುರಗಿ', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'kodagu', en: 'Kodagu (Madikeri)', kn: 'ಕೊಡಗು (ಮಡಿಕೇರಿ)', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'kolar', en: 'Kolar', kn: 'ಕೋಲಾರ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'koppal', en: 'Koppal', kn: 'ಕೊಪ್ಪಳ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'mandya', en: 'Mandya', kn: 'ಮಂಡ್ಯ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'mysuru', en: 'Mysuru', kn: 'ಮೈಸೂರು', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'raichur', en: 'Raichur', kn: 'ರಾಯಚೂರು', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'ramanagara', en: 'Ramanagara', kn: 'ರಾಮನಗರ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'shivamogga', en: 'Shivamogga', kn: 'ಶಿವಮೊಗ್ಗ', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'tumakuru', en: 'Tumakuru', kn: 'ತುಮಕೂರು', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'udupi', en: 'Udupi', kn: 'ಉಡುಪಿ', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'uttara_kannada', en: 'Uttara Kannada (Karwar)', kn: 'ಉತ್ತರ ಕನ್ನಡ (ಕಾರವಾರ)', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'vijayanagara', en: 'Vijayanagara (Hosapete)', kn: 'ವಿಜಯನಗರ (ಹೊಸಪೇಟೆ)', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
  { id: 'vijayapura', en: 'Vijayapura', kn: 'ವಿಜಯಪುರ', defaultArea: 'urban', sevaCentreEn: 'Karnataka One / Grama One', sevaCentreKn: 'ಕರ್ನಾಟಕ ಒನ್ / ಗ್ರಾಮ ಒನ್' },
  { id: 'yadgir', en: 'Yadgir', kn: 'ಯಾದಗಿರಿ', defaultArea: 'rural', sevaCentreEn: 'Grama One / Karnataka One', sevaCentreKn: 'ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್' },
];

export const DISTRICT_MAP: Record<KarnatakaDistrictId, KarnatakaDistrictInfo> =
  KARNATAKA_DISTRICTS.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<KarnatakaDistrictId, KarnatakaDistrictInfo>);
