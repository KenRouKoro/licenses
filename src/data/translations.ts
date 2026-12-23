import type { Locale } from './locales/types';

export type TranslatableLocale = Exclude<Locale, 'en'>;

const SEP = '='.repeat(80);

// Eagerly import all localized license text files if present
const rawModules = import.meta.glob('./license-translations/*/*/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function normalize(text: string): string {
  return text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\n+$/g, '');
}

function getRaw(locale: TranslatableLocale, folder: 'base' | 'clauses', filename: string): string | null {
  const key = `./license-translations/${locale}/${folder}/${filename}`;
  const value = rawModules[key];
  return typeof value === 'string' && value.trim().length > 0 ? normalize(value) : null;
}

export interface TranslatedLicenseTexts {
  merged: string | null;
  clause: string | null;
  base: string | null;
  extraBase: string | null;
}

const PART_II_HEADERS: Record<TranslatableLocale, Record<string, string>> = {
  zh: {
    'GPL-3.0.txt': '第二部分：GNU 通用公共许可证第 3 版（基础协议参考译文）',
    'LGPL-3.0.txt': '第二部分：GNU 宽通用公共许可证第 3 版（基础协议参考译文）',
    'MIT.txt': '第二部分：MIT 许可证（基础协议参考译文）',
    'Apache-2.0.txt': '第二部分：Apache 许可证第 2.0 版（基础协议参考译文）',
  },
  ja: {
    'GPL-3.0.txt': '第 II 部：GNU 一般公衆利用許諾書 バージョン 3（ベースライセンス参考訳）',
    'LGPL-3.0.txt': '第 II 部：GNU 劣等一般公衆利用許諾書 バージョン 3（ベースライセンス参考訳）',
    'MIT.txt': '第 II 部：MIT ライセンス（ベースライセンス参考訳）',
    'Apache-2.0.txt': '第 II 部：Apache ライセンス バージョン 2.0（ベースライセンス参考訳）',
  },
  ko: {
    'GPL-3.0.txt': '제2부: GNU 일반 공중 사용 허가서 버전 3 (기본 라이선스 참고 번역)',
    'LGPL-3.0.txt': '제2부: GNU 약소 일반 공중 사용 허가서 버전 3 (기본 라이선스 참고 번역)',
    'MIT.txt': '제2부: MIT 라이선스 (기본 라이선스 참고 번역)',
    'Apache-2.0.txt': '제2부: Apache 라이선스 버전 2.0 (기본 라이선스 참고 번역)',
  },
  'ko-kp': {
    'GPL-3.0.txt': '제2부: GNU 일반 공중 사용허가서 판본 3 (기본 라이쎈스 참고 번역)',
    'LGPL-3.0.txt': '제2부: GNU 약소 일반 공중 사용허가서 판본 3 (기본 라이쎈스 참고 번역)',
    'MIT.txt': '제2부: MIT 라이쎈스 (기본 라이쎈스 참고 번역)',
    'Apache-2.0.txt': '제2부: Apache 라이쎈스 판본 2.0 (기본 라이쎈스 참고 번역)',
  },
  ru: {
    'GPL-3.0.txt': 'ЧАСТЬ II: GNU GENERAL PUBLIC LICENSE, ВЕРСИЯ 3 (СПРАВОЧНЫЙ ПЕРЕВОД БАЗОВОЙ ЛИЦЕНЗИИ)',
    'LGPL-3.0.txt': 'ЧАСТЬ II: GNU LESSER GENERAL PUBLIC LICENSE, ВЕРСИЯ 3 (СПРАВОЧНЫЙ ПЕРЕВОД БАЗОВОЙ ЛИЦЕНЗИИ)',
    'MIT.txt': 'ЧАСТЬ II: ЛИЦЕНЗИЯ MIT (СПРАВОЧНЫЙ ПЕРЕВОД БАЗОВОЙ ЛИЦЕНЗИИ)',
    'Apache-2.0.txt': 'ЧАСТЬ II: ЛИЦЕНЗИЯ APACHE, ВЕРСИЯ 2.0 (СПРАВОЧНЫЙ ПЕРЕВОД БАЗОВОЙ ЛИЦЕНЗИИ)',
  },
};

const PART_III_HEADERS: Record<TranslatableLocale, string> = {
  zh: '第三部分：GNU 通用公共许可证第 3 版（由 LGPLv3 援引并入）',
  ja: '第 III 部：GNU 一般公衆利用許諾書 バージョン 3（LGPLv3 により組み込み）',
  ko: '제3부: GNU 일반 공중 사용 허가서 버전 3 (LGPLv3에 의해 포함됨)',
  'ko-kp': '제3부: GNU 일반 공중 사용허가서 판본 3 (LGPLv3에 의하여 포함됨)',
  ru: 'ЧАСТЬ III: GNU GENERAL PUBLIC LICENSE, ВЕРСИЯ 3 (ВКЛЮЧЕНА ПО ССЫЛКЕ ИЗ LGPLv3)',
};

export function getTranslatedLicenseTexts(
  locale: Locale,
  clauseFile: string,
  baseFile: string,
  extraBaseFile?: string,
): TranslatedLicenseTexts | null {
  if (locale === 'en') return null;

  const clause = getRaw(locale, 'clauses', clauseFile);
  const base = getRaw(locale, 'base', baseFile);
  const extraBase = extraBaseFile ? getRaw(locale, 'base', extraBaseFile) : null;

  if (!clause && !base && !extraBase) return null;

  let merged: string | null = null;
  if (clause && base && (!extraBaseFile || extraBase)) {
    const parts = [
      clause,
      '',
      SEP,
      PART_II_HEADERS[locale][baseFile] ?? `PART II: ${baseFile}`,
      SEP,
      '',
      base,
    ];
    if (extraBaseFile && extraBase) {
      parts.push('', SEP, PART_III_HEADERS[locale], SEP, '', extraBase);
    }
    merged = `${parts.join('\n')}\n`;
  }

  return {
    merged,
    clause: clause ? `${clause}\n` : null,
    base: base ? `${base}\n` : null,
    extraBase: extraBase ? `${extraBase}\n` : null,
  };
}

export function countLines(text: string): number {
  return text.endsWith('\n') ? text.slice(0, -1).split('\n').length : text.split('\n').length;
}
