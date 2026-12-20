import { SpecialtyCategory } from './hospitalData';
import { LanguageCode } from './translations';

export interface CareShortcutItem {
  id: 'ear' | 'nose' | 'throat' | 'vertigo';
  category: Exclude<SpecialtyCategory, 'all'>;
  anchorId: string;
  label: string;
  hint: string;
}

export const CARE_SHORTCUT_META: Record<
  LanguageCode,
  {
    kicker: string;
    heading: string;
    callNow: string;
    tapToSee: string;
    items: CareShortcutItem[];
  }
> = {
  en: {
    kicker: 'How can we help?',
    heading: 'Tap what brings you here today',
    callNow: 'Call Now',
    tapToSee: 'See treatments',
    items: [
      {
        id: 'ear',
        category: 'ear',
        anchorId: 'cochlear-implant',
        label: 'Ear & Hearing',
        hint: 'Pain, discharge, hearing loss',
      },
      {
        id: 'nose',
        category: 'nose',
        anchorId: 'allergy-clinic',
        label: 'Nose & Breathing',
        hint: 'Blocked nose, allergy, snoring',
      },
      {
        id: 'throat',
        category: 'throat',
        anchorId: 'tonsillectomy-adenoid',
        label: 'Throat & Voice',
        hint: 'Tonsils, cough, hoarse voice',
      },
      {
        id: 'vertigo',
        category: 'ear',
        anchorId: 'vertigo-clinic',
        label: 'Dizziness / Vertigo',
        hint: 'Spinning feeling, imbalance',
      },
    ],
  },
  hi: {
    kicker: 'हम आपकी क्या मदद करें?',
    heading: 'अपनी परेशानी पर टैप करें',
    callNow: 'अभी कॉल करें',
    tapToSee: 'उपचार देखें',
    items: [
      {
        id: 'ear',
        category: 'ear',
        anchorId: 'cochlear-implant',
        label: 'कान और सुनना',
        hint: 'दर्द, कान बहना, कम सुनना',
      },
      {
        id: 'nose',
        category: 'nose',
        anchorId: 'allergy-clinic',
        label: 'नाक और साँस',
        hint: 'बंद नाक, एलर्जी, खर्राटे',
      },
      {
        id: 'throat',
        category: 'throat',
        anchorId: 'tonsillectomy-adenoid',
        label: 'गला और आवाज़',
        hint: 'टॉन्सिल, खराश, आवाज़ बैठना',
      },
      {
        id: 'vertigo',
        category: 'ear',
        anchorId: 'vertigo-clinic',
        label: 'चक्कर / वर्टिगो',
        hint: 'सिर घूमना, संतुलन बिगड़ना',
      },
    ],
  },
  gu: {
    kicker: 'અમે તમારી શું મદદ કરીએ?',
    heading: 'તમારી તકલીફ પર ટૅપ કરો',
    callNow: 'હમણાં કૉલ કરો',
    tapToSee: 'સારવાર જુઓ',
    items: [
      {
        id: 'ear',
        category: 'ear',
        anchorId: 'cochlear-implant',
        label: 'કાન અને સાંભળવું',
        hint: 'દુખાવો, રસી, ઓછું સંભળાવું',
      },
      {
        id: 'nose',
        category: 'nose',
        anchorId: 'allergy-clinic',
        label: 'નાક અને શ્વાસ',
        hint: 'બંધ નાક, એલર્જી, નસકોરા',
      },
      {
        id: 'throat',
        category: 'throat',
        anchorId: 'tonsillectomy-adenoid',
        label: 'ગળું અને અવાજ',
        hint: 'ટોન્સિલ, દુખાવો, અવાજ બેસવો',
      },
      {
        id: 'vertigo',
        category: 'ear',
        anchorId: 'vertigo-clinic',
        label: 'ચક્કર / વર્ટિગો',
        hint: 'માથું ફરવું, અસંતુલન',
      },
    ],
  },
};
