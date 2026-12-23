export {
  LANG_COOKIE_MAX_AGE,
  LANG_COOKIE_NAME,
  LOCALE_IDS,
  LOCALE_LIST,
  LOCALE_MAP,
  getLocaleMeta,
  localizePath,
  stripLocalePrefix,
} from './config';
export type {
  CorePillar,
  DisclaimerItem,
  LicenseSlug,
  Locale,
  LocaleMeta,
  LocalePack,
  VariantLocaleCopy,
} from './types';

import type { Locale, LocalePack } from './types';
import { zh } from './zh';
import { en } from './en';
import { ja } from './ja';
import { ko } from './ko';
import { koKp } from './ko-kp';
import { ru } from './ru';

export const LOCALE_PACKS: Record<Locale, LocalePack> = {
  zh,
  en,
  ja,
  ko,
  'ko-kp': koKp,
  ru,
};

export function getLocalePack(locale: Locale): LocalePack {
  return LOCALE_PACKS[locale] ?? LOCALE_PACKS.zh;
}
