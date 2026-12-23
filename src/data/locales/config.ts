import type { Locale, LocaleMeta } from './types';

export const LANG_COOKIE_NAME = 'foxden_lang';
export const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export const LOCALE_LIST: LocaleMeta[] = [
  {
    id: 'zh',
    nativeName: '简体中文',
    shortCode: 'ZH',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    prefix: '',
  },
  {
    id: 'en',
    nativeName: 'English',
    shortCode: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
    prefix: '/en',
  },
  {
    id: 'ja',
    nativeName: '日本語',
    shortCode: 'JA',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    prefix: '/ja',
  },
  {
    id: 'ko',
    nativeName: '한국어',
    shortCode: 'KO',
    htmlLang: 'ko-KR',
    ogLocale: 'ko_KR',
    prefix: '/ko',
  },
  {
    id: 'ko-kp',
    nativeName: '조선어',
    shortCode: 'KP',
    htmlLang: 'ko-KP',
    ogLocale: 'ko_KP',
    prefix: '/ko-kp',
  },
  {
    id: 'ru',
    nativeName: 'Русский',
    shortCode: 'RU',
    htmlLang: 'ru',
    ogLocale: 'ru_RU',
    prefix: '/ru',
  },
];

export const LOCALE_IDS: Locale[] = LOCALE_LIST.map((l) => l.id);

export const LOCALE_MAP: Record<Locale, LocaleMeta> = Object.fromEntries(
  LOCALE_LIST.map((l) => [l.id, l]),
) as Record<Locale, LocaleMeta>;

export function getLocaleMeta(locale: Locale): LocaleMeta {
  return LOCALE_MAP[locale];
}

/**
 * Strip the locale prefix from a route path (e.g. '/ja/artifacts/' -> '/artifacts/').
 */
export function stripLocalePrefix(pathname: string): string {
  for (const meta of LOCALE_LIST) {
    if (!meta.prefix) continue;
    if (pathname === meta.prefix || pathname === `${meta.prefix}/`) return '/';
    if (pathname.startsWith(`${meta.prefix}/`)) {
      return pathname.slice(meta.prefix.length);
    }
  }
  return pathname || '/';
}

/**
 * Build the same logical route path for a target locale.
 */
export function localizePath(routePath: string, locale: Locale): string {
  const normalized = stripLocalePrefix(routePath);
  const clean = normalized.startsWith('/') ? normalized : `/${normalized}`;
  const prefix = LOCALE_MAP[locale].prefix;
  if (!prefix) return clean;
  return clean === '/' ? `${prefix}/` : `${prefix}${clean}`;
}
