import buildArtifacts from '../generated/artifacts.json';
import {
  LOCALE_LIST,
  LOCALE_PACKS,
  getLocaleMeta,
  getLocalePack,
  localizePath,
  stripLocalePrefix,
  LANG_COOKIE_MAX_AGE,
  LANG_COOKIE_NAME,
  LOCALE_IDS,
  LOCALE_MAP,
  type CorePillar,
  type DisclaimerItem,
  type LicenseSlug,
  type Locale,
  type LocaleMeta,
  type LocalePack,
} from './locales';

export type {
  CorePillar,
  DisclaimerItem,
  LicenseSlug,
  Locale,
  LocaleMeta,
  LocalePack,
};

export {
  LANG_COOKIE_MAX_AGE,
  LANG_COOKIE_NAME,
  LOCALE_IDS,
  LOCALE_LIST,
  LOCALE_MAP,
  LOCALE_PACKS,
  getLocaleMeta,
  getLocalePack,
  localizePath,
  stripLocalePrefix,
};

export interface LicenseVariantMeta {
  slug: LicenseSlug;
  shortName: string;
  spdx: string;
  baseName: string;
  mergedFile: string;
  clauseFile: string;
  baseFile: string;
  extraBaseFile?: string;
  supportsPlaceholderGenerator?: boolean;
}

export const SITE_URL = buildArtifacts.site;
export const ARTIFACTS = buildArtifacts.artifacts;
export const META_FILES = buildArtifacts.metaFiles;
export const LICENSE_TEXTS = buildArtifacts.texts;

export const LICENSE_VARIANTS: LicenseVariantMeta[] = [
  {
    slug: 'gpl3-oc-1.0',
    shortName: 'GPL3-OC-1.0',
    spdx: 'LicenseRef-GPL3-OpenClaude-1.0',
    baseName: 'GNU GPLv3',
    mergedFile: 'GPL3-OC-1.0.txt',
    clauseFile: 'OC-1.0-GPL3.txt',
    baseFile: 'GPL-3.0.txt',
  },
  {
    slug: 'lgpl3-oc-1.0',
    shortName: 'LGPL3-OC-1.0',
    spdx: 'LicenseRef-LGPL3-OpenClaude-1.0',
    baseName: 'GNU LGPLv3 + GPLv3',
    mergedFile: 'LGPL3-OC-1.0.txt',
    clauseFile: 'OC-1.0-LGPL3.txt',
    baseFile: 'LGPL-3.0.txt',
    extraBaseFile: 'GPL-3.0.txt',
  },
  {
    slug: 'mit-oc-1.0',
    shortName: 'MIT-OC-1.0',
    spdx: 'LicenseRef-MIT-OpenClaude-1.0',
    baseName: 'MIT License',
    mergedFile: 'MIT-OC-1.0.txt',
    clauseFile: 'OC-1.0-MIT.txt',
    baseFile: 'MIT.txt',
    supportsPlaceholderGenerator: true,
  },
  {
    slug: 'apache2.0-oc-1.0',
    shortName: 'Apache2.0-OC-1.0',
    spdx: 'LicenseRef-Apache2.0-OpenClaude-1.0',
    baseName: 'Apache License 2.0',
    mergedFile: 'Apache2.0-OC-1.0.txt',
    clauseFile: 'OC-1.0-Apache2.0.txt',
    baseFile: 'Apache-2.0.txt',
  },
];

export function getVariant(slug: string): LicenseVariantMeta {
  const found = LICENSE_VARIANTS.find((v) => v.slug === slug);
  if (!found) {
    throw new Error(`Unknown license slug: ${slug}`);
  }
  return found;
}

export function getArtifactByPath(publicPath: string) {
  const found = ARTIFACTS.find((a) => a.path === publicPath);
  if (!found) {
    throw new Error(`Artifact not found: ${publicPath}`);
  }
  return found;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}
