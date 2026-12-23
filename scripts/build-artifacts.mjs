import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const SITE = 'https://license.foxdenlab.dev';
const SEP = '='.repeat(80);

const baseDir = path.join(repoRoot, 'base');
const clausesDir = path.join(repoRoot, 'clauses');
const mergedDir = path.join(repoRoot, 'merged');
const publicDir = path.join(repoRoot, 'public');
const generatedDir = path.join(repoRoot, 'src', 'generated');

function readNormalized(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Required file not found: ${filePath}`);
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  return raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\n+$/g, '');
}

function writeUtf8Lf(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const normalized = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\n+$/g, '') + '\n';
  fs.writeFileSync(filePath, normalized, { encoding: 'utf8' });
  return normalized;
}

function sha256(text) {
  return crypto.createHash('sha256').update(Buffer.from(text, 'utf8')).digest('hex');
}

function statsOf(text) {
  const bytes = Buffer.byteLength(text, 'utf8');
  const lines = text.endsWith('\n') ? text.slice(0, -1).split('\n').length : text.split('\n').length;
  return {
    bytes,
    lines,
    sha256: sha256(text),
  };
}

// 1. Read verbatim base licenses and standalone OC overlay clauses
const gplBase = readNormalized(path.join(baseDir, 'GPL-3.0.txt'));
const lgplBase = readNormalized(path.join(baseDir, 'LGPL-3.0.txt'));
const mitBase = readNormalized(path.join(baseDir, 'MIT.txt'));
const apacheBase = readNormalized(path.join(baseDir, 'Apache-2.0.txt'));

const gplClause = readNormalized(path.join(clausesDir, 'OC-1.0-GPL3.txt'));
const lgplClause = readNormalized(path.join(clausesDir, 'OC-1.0-LGPL3.txt'));
const mitClause = readNormalized(path.join(clausesDir, 'OC-1.0-MIT.txt'));
const apacheClause = readNormalized(path.join(clausesDir, 'OC-1.0-Apache2.0.txt'));

// 2. Rebuild merged/ outputs identically to scripts/build.ps1 (UTF-8 no BOM, LF)
const gplMerged = [
  gplClause,
  '',
  SEP,
  'PART II: GNU GENERAL PUBLIC LICENSE, VERSION 3 (VERBATIM BASELINE TEXT)',
  '[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; DO NOT COPY APPENDIX BELOW]',
  SEP,
  '',
  gplBase,
].join('\n');

const lgplMerged = [
  lgplClause,
  '',
  SEP,
  'PART II: GNU LESSER GENERAL PUBLIC LICENSE, VERSION 3 (VERBATIM BASELINE TEXT)',
  '[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I]',
  SEP,
  '',
  lgplBase,
  '',
  SEP,
  'PART III: GNU GENERAL PUBLIC LICENSE, VERSION 3 (INCORPORATED BY LGPLv3)',
  '[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; DO NOT COPY APPENDIX BELOW]',
  SEP,
  '',
  gplBase,
].join('\n');

const mitMerged = [
  mitClause,
  '',
  SEP,
  'PART II: MIT LICENSE (VERBATIM BASELINE TEXT)',
  '[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; REPLACE [YEAR] AND [COPYRIGHT HOLDER]]',
  SEP,
  '',
  mitBase,
].join('\n');

const apacheMerged = [
  apacheClause,
  '',
  SEP,
  'PART II: APACHE LICENSE, VERSION 2.0 (VERBATIM BASELINE TEXT)',
  '[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; DO NOT COPY APPENDIX BELOW]',
  SEP,
  '',
  apacheBase,
].join('\n');

const mergedTexts = {
  'GPL3-OC-1.0.txt': writeUtf8Lf(path.join(mergedDir, 'GPL3-OC-1.0.txt'), gplMerged),
  'LGPL3-OC-1.0.txt': writeUtf8Lf(path.join(mergedDir, 'LGPL3-OC-1.0.txt'), lgplMerged),
  'MIT-OC-1.0.txt': writeUtf8Lf(path.join(mergedDir, 'MIT-OC-1.0.txt'), mitMerged),
  'Apache2.0-OC-1.0.txt': writeUtf8Lf(path.join(mergedDir, 'Apache2.0-OC-1.0.txt'), apacheMerged),
};

const clauseTexts = {
  'OC-1.0-GPL3.txt': `${gplClause}\n`,
  'OC-1.0-LGPL3.txt': `${lgplClause}\n`,
  'OC-1.0-MIT.txt': `${mitClause}\n`,
  'OC-1.0-Apache2.0.txt': `${apacheClause}\n`,
};

const baseTexts = {
  'GPL-3.0.txt': `${gplBase}\n`,
  'LGPL-3.0.txt': `${lgplBase}\n`,
  'MIT.txt': `${mitBase}\n`,
  'Apache-2.0.txt': `${apacheBase}\n`,
};

// 3. Publish static artifacts into public/ for Astro & Cloudflare Workers/Pages
const artifactRecords = [];

function publishArtifact({ id, group, filename, publicPath, content, spdx = null, variant = null, fragment = false }) {
  const dest = path.join(publicDir, publicPath.replace(/^\//, ''));
  const written = writeUtf8Lf(dest, content);
  const meta = statsOf(written);
  const record = {
    id,
    group,
    filename,
    path: publicPath,
    url: `${SITE}${publicPath}`,
    spdx,
    variant,
    ...(fragment ? { fragment: true } : {}),
    ...meta,
  };
  artifactRecords.push(record);
  return { record, content: written };
}

const variantConfigs = [
  {
    slug: 'gpl3-oc-1.0',
    shortName: 'GPL3-OC-1.0',
    spdx: 'LicenseRef-GPL3-OpenClaude-1.0',
    mergedFile: 'GPL3-OC-1.0.txt',
    clauseFile: 'OC-1.0-GPL3.txt',
    baseFile: 'GPL-3.0.txt',
  },
  {
    slug: 'lgpl3-oc-1.0',
    shortName: 'LGPL3-OC-1.0',
    spdx: 'LicenseRef-LGPL3-OpenClaude-1.0',
    mergedFile: 'LGPL3-OC-1.0.txt',
    clauseFile: 'OC-1.0-LGPL3.txt',
    baseFile: 'LGPL-3.0.txt',
  },
  {
    slug: 'mit-oc-1.0',
    shortName: 'MIT-OC-1.0',
    spdx: 'LicenseRef-MIT-OpenClaude-1.0',
    mergedFile: 'MIT-OC-1.0.txt',
    clauseFile: 'OC-1.0-MIT.txt',
    baseFile: 'MIT.txt',
  },
  {
    slug: 'apache2.0-oc-1.0',
    shortName: 'Apache2.0-OC-1.0',
    spdx: 'LicenseRef-Apache2.0-OpenClaude-1.0',
    mergedFile: 'Apache2.0-OC-1.0.txt',
    clauseFile: 'OC-1.0-Apache2.0.txt',
    baseFile: 'Apache-2.0.txt',
  },
];

// Publish root shortcuts (e.g. /MIT-OC-1.0.txt)
for (const v of variantConfigs) {
  publishArtifact({
    id: `shortcut-${v.slug}`,
    group: 'shortcut',
    filename: v.mergedFile,
    publicPath: `/${v.mergedFile}`,
    content: mergedTexts[v.mergedFile],
    spdx: v.spdx,
    variant: v.shortName,
  });
}

// Publish merged/
for (const v of variantConfigs) {
  publishArtifact({
    id: `merged-${v.slug}`,
    group: 'merged',
    filename: v.mergedFile,
    publicPath: `/merged/${v.mergedFile}`,
    content: mergedTexts[v.mergedFile],
    spdx: v.spdx,
    variant: v.shortName,
  });
}

// Publish clauses/ (marked as fragment — adopt merged/ files as complete LICENSE)
for (const v of variantConfigs) {
  publishArtifact({
    id: `clause-${v.slug}`,
    group: 'clauses',
    filename: v.clauseFile,
    publicPath: `/clauses/${v.clauseFile}`,
    content: clauseTexts[v.clauseFile],
    spdx: v.spdx,
    variant: v.shortName,
    fragment: true,
  });
}

// Publish base/ with current SPDX 3.0+ canonical identifiers
const BASE_SPDX_MAP = {
  'GPL-3.0.txt': 'GPL-3.0-only',
  'LGPL-3.0.txt': 'LGPL-3.0-only',
  'MIT.txt': 'MIT',
  'Apache-2.0.txt': 'Apache-2.0',
};
for (const baseFile of ['GPL-3.0.txt', 'LGPL-3.0.txt', 'MIT.txt', 'Apache-2.0.txt']) {
  publishArtifact({
    id: `base-${baseFile.replace(/\.txt$/i, '').toLowerCase()}`,
    group: 'base',
    filename: baseFile,
    publicPath: `/base/${baseFile}`,
    content: baseTexts[baseFile],
    spdx: BASE_SPDX_MAP[baseFile],
    variant: null,
  });
}

// 4. Write public/SHA256SUMS.txt
const checksumLines = artifactRecords
  .filter((a) => a.group !== 'shortcut')
  .map((a) => `${a.sha256}  ${a.path.replace(/^\//, '')}`);
const checksumText = writeUtf8Lf(path.join(publicDir, 'SHA256SUMS.txt'), checksumLines.join('\n'));
const checksumStats = statsOf(checksumText);

// 5. Write public/licenses.json (public machine-readable catalog)
const publicCatalog = {
  schemaVersion: '1.0',
  site: SITE,
  family: 'Open Claude (OC) License Variants',
  version: '1.0',
  encoding: 'UTF-8 (no BOM)',
  lineEndings: 'LF',
  checksumsUrl: `${SITE}/SHA256SUMS.txt`,
  variants: variantConfigs.map((v) => {
    const merged = artifactRecords.find((a) => a.id === `merged-${v.slug}`);
    const clause = artifactRecords.find((a) => a.id === `clause-${v.slug}`);
    const base = artifactRecords.find((a) => a.path === `/base/${v.baseFile}`);
    return {
      slug: v.slug,
      shortName: v.shortName,
      spdx: v.spdx,
      urls: {
        shortcut: `${SITE}/${v.mergedFile}`,
        merged: merged.url,
        clause: clause.url,
        base: base.url,
        pageZh: `${SITE}/licenses/${v.slug}/`,
        pageEn: `${SITE}/en/licenses/${v.slug}/`,
        pages: {
          zh: `${SITE}/licenses/${v.slug}/`,
          en: `${SITE}/en/licenses/${v.slug}/`,
          ja: `${SITE}/ja/licenses/${v.slug}/`,
          ko: `${SITE}/ko/licenses/${v.slug}/`,
          'ko-kp': `${SITE}/ko-kp/licenses/${v.slug}/`,
          ru: `${SITE}/ru/licenses/${v.slug}/`,
        },
      },
      merged: {
        path: merged.path,
        bytes: merged.bytes,
        lines: merged.lines,
        sha256: merged.sha256,
      },
      clause: {
        path: clause.path,
        bytes: clause.bytes,
        lines: clause.lines,
        sha256: clause.sha256,
      },
      base: {
        path: base.path,
        bytes: base.bytes,
        lines: base.lines,
        sha256: base.sha256,
      },
    };
  }),
  artifacts: artifactRecords,
};

const catalogJson = JSON.stringify(publicCatalog, null, 2) + '\n';
fs.writeFileSync(path.join(publicDir, 'licenses.json'), catalogJson, 'utf8');
const catalogStats = statsOf(catalogJson);

// 6. Write src/generated/artifacts.json (for Astro static pages at build time)
fs.mkdirSync(generatedDir, { recursive: true });
const buildData = {
  site: SITE,
  artifacts: artifactRecords,
  metaFiles: {
    catalog: {
      path: '/licenses.json',
      url: `${SITE}/licenses.json`,
      ...catalogStats,
    },
    checksums: {
      path: '/SHA256SUMS.txt',
      url: `${SITE}/SHA256SUMS.txt`,
      ...checksumStats,
    },
  },
  texts: {
    merged: mergedTexts,
    clauses: clauseTexts,
    base: baseTexts,
  },
};
fs.writeFileSync(
  path.join(generatedDir, 'artifacts.json'),
  JSON.stringify(buildData, null, 2) + '\n',
  'utf8',
);

console.log(`[build-artifacts] Synced ${artifactRecords.length} static license artifacts + licenses.json + SHA256SUMS.txt`);
