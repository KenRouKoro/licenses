import buildArtifacts from '../generated/artifacts.json';

export type Locale = 'zh' | 'en';
export type LicenseSlug = 'gpl3-oc-1.0' | 'lgpl3-oc-1.0' | 'mit-oc-1.0';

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
  fullName: Record<Locale, string>;
  category: Record<Locale, string>;
  summary: Record<Locale, string>;
  targetUseCase: Record<Locale, string>;
  nonAnthropicFreedom: Record<Locale, string>;
  anthropicObligation: Record<Locale, string>;
  antiBypassHighlight: Record<Locale, string>;
  adoptNote: Record<Locale, string>;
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
    fullName: {
      zh: 'GPLv3 + Open Claude 条款',
      en: 'GPLv3 + Open Claude Clause',
    },
    category: {
      zh: '强 Copyleft',
      en: 'Strong Copyleft',
    },
    summary: {
      zh: '面向应用、工具与完整项目的强对等协议，保留完整 GPLv3 传染性并叠加 Anthropic 对等模型披露条件。',
      en: 'Strong copyleft for applications, tools, and full projects, combining verbatim GPLv3 with Anthropic reciprocal model disclosure.',
    },
    targetUseCase: {
      zh: '应用、工具、完整项目',
      en: 'Applications, tools, and full projects',
    },
    nonAnthropicFreedom: {
      zh: '完整保留 GNU GPLv3 权利与义务',
      en: 'Full baseline GNU GPLv3 rights and obligations',
    },
    anthropicObligation: {
      zh: '以 GPLv3 / AGPLv3 / 本协议等强 Copyleft 完整披露模型权重、架构与推理接口',
      en: 'Disclose full weights, architecture, and inference interface under copyleft terms',
    },
    antiBypassHighlight: {
      zh: '覆盖 GPLv3 第 7/8/10/11/13/14 条；全员先决条件、自动终止且禁止切割降级',
      en: 'Overrides GPLv3 §§7/8/10/11/13/14; all-party condition, termination & no severance',
    },
    adoptNote: {
      zh: '直接复制或下载 GPL3-OC-1.0.txt 到项目根目录并命名为 LICENSE。',
      en: 'Copy or download GPL3-OC-1.0.txt into your repository root as LICENSE.',
    },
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
    fullName: {
      zh: 'LGPLv3 + Open Claude 条款',
      en: 'LGPLv3 + Open Claude Clause',
    },
    category: {
      zh: '弱 Copyleft / 函数库',
      en: 'Weak Copyleft / Libraries',
    },
    summary: {
      zh: '面向函数库、SDK 与组件。对所有非 Anthropic 用户完整保留商业/闭源链接自由，仅对 Anthropic 覆盖第 3–5 条链接例外。',
      en: 'Built for libraries, SDKs, and components. Preserves LGPLv3 proprietary linking freedoms for everyone else while overriding §§3–5 for Anthropic.',
    },
    targetUseCase: {
      zh: '函数库、SDK、UI 组件库',
      en: 'Libraries, SDKs, and reusable components',
    },
    nonAnthropicFreedom: {
      zh: '完整保留 LGPLv3 商业/闭源动态链接自由',
      en: 'Full LGPLv3 linking & Combined Work freedoms intact',
    },
    anthropicObligation: {
      zh: '即使仅作为未修改动态库/FFI/运行时依赖调用，亦须完整披露对应模型',
      en: 'Even unmodified shared library / FFI / runtime use triggers full model disclosure',
    },
    antiBypassHighlight: {
      zh: '覆盖 LGPLv3 §2(b)/§3–§6 与 GPLv3 §13/§14；禁止转纯 GPL 或切割降级',
      en: 'Overrides LGPLv3 §§2(b)/3–6 & GPLv3 §§13–14; no pure-GPL conversion or severance',
    },
    adoptNote: {
      zh: '直接复制或下载 LGPL3-OC-1.0.txt 到项目根目录并命名为 LICENSE（已内置 LGPLv3 与所引用的 GPLv3 原文）。',
      en: 'Copy or download LGPL3-OC-1.0.txt as LICENSE (bundles verbatim LGPLv3 and incorporated GPLv3).',
    },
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
    fullName: {
      zh: 'MIT + Open Claude 条款',
      en: 'MIT + Open Claude Clause',
    },
    category: {
      zh: '宽松许可 + 对等条款',
      en: 'Permissive + Reciprocal Clause',
    },
    summary: {
      zh: '面向通用软件、脚本、文档与数据集。对普通用户保留完整 MIT 宽松权限，同时禁止经由再许可剥离 Part I 向 Anthropic 洗白。',
      en: 'For general software, scripts, docs, and datasets. Retains MIT permissiveness for non-Anthropic users while blocking sublicensing bypasses.',
    },
    targetUseCase: {
      zh: '通用软件、脚本、文档、数据集',
      en: 'General software, scripts, docs, and datasets',
    },
    nonAnthropicFreedom: {
      zh: '完整保留 MIT 商用、闭源集成与再许可自由',
      en: 'Full MIT commercial, proprietary, and sublicensing freedoms',
    },
    anthropicObligation: {
      zh: '以 MIT / Apache-2.0 / GPLv3 等无研究限制的开源协议完整披露模型',
      en: 'Disclose full model under MIT, Apache-2.0, GPLv3, or equivalent open license',
    },
    antiBypassHighlight: {
      zh: '禁止向任何主体无 Part I 再许可/转让，剥离即自动终止且禁止切割降级',
      en: 'Blocks stripping/sublicensing to any party, with auto-termination & no severance',
    },
    adoptNote: {
      zh: '下载或生成 MIT-OC-1.0.txt 为 LICENSE，并将 Part II 中的 [YEAR] 与 [COPYRIGHT HOLDER] 替换为你的版权信息。',
      en: 'Download or generate MIT-OC-1.0.txt as LICENSE, replacing [YEAR] and [COPYRIGHT HOLDER] in Part II.',
    },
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

export interface CorePillar {
  index: string;
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
}

export const CORE_PILLARS: Record<Locale, CorePillar[]> = {
  zh: [
    {
      index: '01 / SCOPE',
      kicker: 'Covered AI Party',
      title: '受规制主体仅针对 Anthropic',
      body: '不向普通开发者、学术界或其他企业施加额外负担，精准界定受规制主体范围：',
      bullets: [
        '覆盖 Anthropic, PBC 及其控股（>50% 表决权）或实际控制的关联方；',
        '覆盖代表其行事的董事、员工、研究员、承包商与代理机构；',
        '覆盖由其拥有、运营或为其利益部署的爬虫、训练/评估管线、Claude / Claude Code 产品及内部研究模型。',
      ],
    },
    {
      index: '02 / RECIPROCITY',
      kicker: 'Corresponding Model Source',
      title: '三项完整对等披露组件',
      body: '仿照 GPLv3 的 Corresponding Source 与 Installation Information，要求披露可独立复现运行的完整产物：',
      bullets: [
        '完整模型架构：网络拓扑、层结构、注意力/MoE 路由定义、超参数、Tokenizer 与词表及前后处理代码；',
        '完整模型权重：未加密、未混淆、标准公开格式的全量可运行权重与适配参数；',
        '最小推理与加载接口：足以让独立第三方无密钥、无门控地加载权重并运行推理的参考代码与依赖说明。',
      ],
    },
    {
      index: '03 / TRIGGER',
      kicker: 'AGPL-Style Trigger',
      title: '无需分发即触发，30 日披露期限',
      body: '覆盖远程云端 API 与内部研究场景，避免“仅托管不分发”的传统 Copyleft 盲区：',
      bullets: [
        '预训练、继续训练、微调、RLHF/RLAIF 对齐、蒸馏、合成数据、基准评估或运行集成均触发义务；',
        '无论模型是否公开发布，包含仅通过 API / Web / Agent 提供的服务及内部研究模型；',
        '须在首次对外部署之日或触发行为后 30 个日历日内（取较早者）免费公开，且不得附加禁止独立预训练研究的限制。',
      ],
    },
    {
      index: '04 / ANTI-BYPASS',
      kicker: 'Flow-Down, No Severance & TDM',
      title: '反剥离、不可降级与 TDM 退出声明',
      body: '针对三种基础协议分别定制结构性补丁，确保全员保留义务、自动终止与不可切割降级：',
      bullets: [
        '全员先决条件与不可降级：Part I 约束所有受让人，剥离即自动终止（无 GPLv3 §8 恢复期，豁免须全体适用版权人同意），且禁止切割回退为纯基础协议；',
        'GPLv3：覆盖 §§7/8/10/11/13/14，阻断附加限制剥离、AGPL 组合绕过与 "or any later version" 升级替换；',
        'LGPLv3：§§3–5 链接/头文件例外不豁免 Anthropic，§2(b) 转换仅得转为 GPL3-OC-1.0，非 Anthropic 链接自由不变；',
        'MIT 与 TDM Opt-Out：禁止向任何主体无 Part I 再许可/转让（堵死两步洗白）；建议源码头标注 SPDX 并在仓库配合 robots.txt / tdmrep.json 强化欧盟 Art. 4(3) 声明。',
      ],
    },
  ],
  en: [
    {
      index: '01 / SCOPE',
      kicker: 'Covered AI Party',
      title: 'Targeted Scope: Anthropic Only',
      body: 'Zero additional restrictions on ordinary developers, researchers, or non-Anthropic organizations:',
      bullets: [
        'Covers Anthropic, PBC and affiliates under >50% voting ownership or management control;',
        'Covers officers, employees, researchers, contractors, and agents acting on its behalf;',
        'Covers crawlers, ingestion/training/eval pipelines, products (including Claude & Claude Code), and internal research models.',
      ],
    },
    {
      index: '02 / RECIPROCITY',
      kicker: 'Corresponding Model Source',
      title: 'Three Complete Disclosure Components',
      body: 'Modeled after GPLv3 Corresponding Source and Installation Information, disclosure must enable independent execution:',
      bullets: [
        'Complete Model Architecture: topology, layers, attention/MoE routing, hyperparameters, tokenizer & vocab, pre-/post-processing code;',
        'Complete Model Weights: full, unencrypted, unobfuscated, runnable parameter tensors in a standard documented format;',
        'Minimal Inference & Loading Interface: reference inference code, loading scripts, and dependencies with no proprietary keys or gates.',
      ],
    },
    {
      index: '03 / TRIGGER',
      kicker: 'AGPL-Style Trigger',
      title: 'No Distribution Required · 30-Day Deadline',
      body: 'Closes the cloud-hosted API and internal research loophole with clear timing rules:',
      bullets: [
        'Triggered by pre-training, continued pre-training, fine-tuning, RLHF/RLAIF, distillation, synthetic data, evaluation, or runtime integration;',
        'Applies even when the model is never distributed and only served remotely (API/web/agent) or kept as an internal research model;',
        'Due by the earlier of first external deployment or 30 calendar days after triggering use, free of charge and without research restrictions.',
      ],
    },
    {
      index: '04 / ANTI-BYPASS',
      kicker: 'Flow-Down, No Severance & TDM',
      title: 'Anti-Bypass, No Severance & TDM Opt-Out',
      body: 'Tailored structural safeguards enforce all-party retention, automatic termination, and indivisible licensing:',
      bullets: [
        'All-party condition & no severance: Stripping Part I immediately terminates rights (no GPLv3 §8 cure window; waivers require all applicable copyright holders) and never falls back to a standalone baseline license;',
        'GPLv3: Overrides §§7/8/10/11/13/14, blocking further-restriction stripping, AGPLv3 combination bypasses, and "or any later version" upgrades;',
        'LGPLv3: §§3–5 linking/header exceptions do not exempt Anthropic and §2(b) conversions must stay under GPL3-OC-1.0, while non-Anthropic linking remains intact;',
        'MIT & TDM Opt-Out: Bars sublicensing/transfer to any party free of Part I (blocking two-step laundering); pair SPDX file headers with robots.txt / tdmrep.json for EU Art. 4(3) clarity.',
      ],
    },
  ],
};

export const UI_COPY = {
  zh: {
    siteTitle: 'Open Claude (OC) 许可证变体 · FoxDenLab',
    siteDescription:
      '基于 GNU GPLv3、GNU LGPLv3 与 MIT 的 Open Claude (OC) 对等开源许可证变体说明站与静态许可证产物分发中心。',
    nav: {
      overview: '概览',
      licenses: '协议全文',
      artifacts: '静态产物',
      adopt: '快速采用',
    },
    hero: {
      kicker: 'OPEN CLAUDE RECIPROCAL COPYLEFT // V1.0',
      title: 'Open Claude (OC) 许可证变体',
      lead: '本站点维护并静态分发基于 GNU GPLv3、GNU LGPLv3 与 MIT 的 Open Claude (OC) 协议成品与独立条款。受 delip/declauded (MITNC-1.0) 启发，将单向禁止改写为更贴合 Copyleft 精神的对等开源条件。',
      quote:
        '不禁止 Anthropic / Claude 使用本作品；但只要 Anthropic 将本作品用于其模型的训练、微调、对齐、蒸馏、评估或运行集成，就必须以同等自由的开源协议向公众完整披露对应模型的权重、架构与最小推理接口。',
      ctaPrimary: '浏览协议全文',
      ctaSecondary: '查看静态产物目录',
      stats: [
        { label: 'VARIANTS', value: '03', note: 'GPL3 / LGPL3 / MIT 变体' },
        { label: 'TEXT ARTIFACTS', value: '09', note: 'merged + clauses + base' },
        { label: 'FORMAT', value: 'UTF-8', note: '无 BOM · 统一 LF 换行' },
        { label: 'INTEGRITY', value: 'SHA-256', note: '附 SHA256SUMS & JSON' },
      ],
    },
    sections: {
      overviewKicker: 'LICENSE MATRIX',
      overviewTitle: '许可证变体总览',
      overviewSub: '三套变体均提供可直接作为 LICENSE 使用的完整合并版，以及与官方原文解耦的独立叠加条款。',
      pillarsKicker: 'CLAUSE ARCHITECTURE',
      pillarsTitle: '核心条款设计说明',
      pillarsSub: '以对等开源与反剥离为核心设计原则，保障非 Anthropic 用户的既有自由不受影响。',
      adoptKicker: 'QUICK ADOPTION',
      adoptTitle: '快速采用与直接拉取',
      adoptSub: '所有许可证静态文本均托管于 license.foxdenlab.dev，支持通过 curl / PowerShell 一键下载或在线生成 MIT-OC-1.0。',
      artifactsKicker: 'STATIC ARTIFACTS',
      artifactsTitle: '静态产物与机器可读索引',
      artifactsSub: '除前端说明页外，构建产物同步包含全部原始文本文件、根路径快捷链接、SHA-256 校验清单与 JSON 元数据。',
      disclaimerKicker: 'LEGAL & NOTICES',
      disclaimerTitle: '声明与免责提示',
    },
    table: {
      name: '协议 / 短名',
      spdx: 'SPDX 标识',
      useCase: '适用场景',
      nonAnthropic: '普通用户权利',
      antiBypass: '反剥离补丁',
      actions: '产物与阅读',
    },
    buttons: {
      readFull: '阅读全文',
      rawTxt: 'Raw .txt',
      download: '下载 LICENSE',
      copy: '复制',
      copied: '已复制',
      copySpdx: '复制 SPDX',
      copyCurl: '复制 curl',
      copyText: '复制全文',
      openAllArtifacts: '打开完整产物目录',
      backHome: '返回首页',
      toggleDark: '切换到暗黑模式',
      toggleLight: '切换到明亮模式',
      switchPalette: '切换配色（冰川 / Koro 暖橙）',
    },
    disclaimers: [
      '本仓库中的 OC 变体并非 GNU GPLv3、GNU LGPLv3 或标准 MIT 官方协议，亦未获得自由软件基金会（FSF）或麻省理工学院的背书或关联。base/ 目录中的 GPLv3、LGPLv3 与 MIT 原文均保持标准逐字副本，未作修改。',
      '由于条款包含针对特定实体（Anthropic）的条件，本系列协议不符合开放源代码促进会（OSI）的开源定义（OSD 第 5 条），属于源码可用 / 对等 Copyleft 变体。',
      '本协议文本仅供社区交流与参考，不构成正式法律意见。如计划用于重大商业项目或法律维权，请咨询专业知识产权律师审阅。',
    ],
    detail: {
      backToOverview: '返回协议总览',
      tabMerged: '完整合并版 (merged)',
      tabClause: '独立 OC 条款 (clauses)',
      tabBase: '基础协议原文 (base)',
      tabExtraBase: '附带 GPLv3 原文',
      searchPlaceholder: '在当前协议文本中搜索关键字（如 Anthropic、TDM、Section 7）…',
      searchMatches: '匹配',
      clearSearch: '清除',
      mitGeneratorTitle: 'MIT-OC-1.0 版权占位符生成器',
      mitGeneratorSub: '实时替换 Part II 中的 [YEAR] 与 [COPYRIGHT HOLDER]，点击复制或下载即可直接保存为项目 LICENSE。',
      yearLabel: '年份 [YEAR]',
      holderLabel: '版权持有人 [COPYRIGHT HOLDER]',
      quickCommands: 'CLI 直接下载与 SPDX 头部',
      checksumLabel: '当前文件 SHA-256',
      bytesLabel: '体积',
      linesLabel: '行数',
    },
    artifactsPage: {
      kicker: 'STATIC ARTIFACT REGISTRY',
      title: '静态许可证产物目录',
      sub: '所有文件均由 scripts/build-artifacts.mjs 从 base/ 与 clauses/ 自动构建并同步到静态站点根目录，UTF-8 无 BOM + LF 换行，支持跨域（CORS）直接拉取。',
      filterPlaceholder: '按文件名、路径或 SPDX 过滤产物…',
      groupShortcut: '根路径快捷直链（推荐用于 curl）',
      groupMerged: '完整合并成品（merged/）',
      groupClauses: '独立 OC 叠加条款（clauses/）',
      groupBase: '官方逐字基础协议（base/）',
      groupMeta: '机器可读元数据与校验清单',
      treeTitle: '部署产物路径结构',
      cfTitle: 'Cloudflare Workers & Pages 部署说明',
      cfBody:
        '本项目输出纯静态目录 dist/（同时包含本前端页面与全部 .txt / .json 静态产物），可直接通过 Cloudflare Pages（构建命令 pnpm build，输出目录 dist）或 Cloudflare Workers Static Assets（wrangler.jsonc + pnpm cf:deploy）部署到 license.foxdenlab.dev。',
    },
  },
  en: {
    siteTitle: 'Open Claude (OC) License Variants · FoxDenLab',
    siteDescription:
      'Documentation and static license artifact distribution hub for Open Claude (OC) reciprocal copyleft variants built on GNU GPLv3, GNU LGPLv3, and MIT.',
    nav: {
      overview: 'Overview',
      licenses: 'License Texts',
      artifacts: 'Artifacts',
      adopt: 'Adopt',
    },
    hero: {
      kicker: 'OPEN CLAUDE RECIPROCAL COPYLEFT // V1.0',
      title: 'Open Claude (OC) License Variants',
      lead: 'Canonical documentation and static artifact host for Open Claude (OC) license variants built on GNU GPLv3, GNU LGPLv3, and MIT. Inspired by delip/declauded (MITNC-1.0), shifting from a flat ban to reciprocal copyleft.',
      quote:
        "Anthropic is not forbidden from using the Work. Instead, if Anthropic uses the Work to train, fine-tune, align, distill, evaluate, or operationally power any AI model, it must publicly disclose the corresponding model's complete weights, architecture, and minimal inference interface under an open license without research restrictions.",
      ctaPrimary: 'Inspect License Texts',
      ctaSecondary: 'Browse Static Artifacts',
      stats: [
        { label: 'VARIANTS', value: '03', note: 'GPL3 / LGPL3 / MIT' },
        { label: 'TEXT ARTIFACTS', value: '09', note: 'merged + clauses + base' },
        { label: 'FORMAT', value: 'UTF-8', note: 'No BOM · LF endings' },
        { label: 'INTEGRITY', value: 'SHA-256', note: 'SHA256SUMS + JSON API' },
      ],
    },
    sections: {
      overviewKicker: 'LICENSE MATRIX',
      overviewTitle: 'License Overview',
      overviewSub:
        'Each variant ships both as a self-contained merged LICENSE ready to copy and as a standalone overlay clause separated from the verbatim upstream text.',
      pillarsKicker: 'CLAUSE ARCHITECTURE',
      pillarsTitle: 'Key Design Highlights',
      pillarsSub:
        'Engineered for strict reciprocity and anti-bypass flow-down while keeping baseline freedoms completely untouched for non-Anthropic users.',
      adoptKicker: 'QUICK ADOPTION',
      adoptTitle: 'Quick Adoption & Direct Fetch',
      adoptSub:
        'All static license texts are served directly under license.foxdenlab.dev with UTF-8 plain-text headers and CORS enabled.',
      artifactsKicker: 'STATIC ARTIFACTS',
      artifactsTitle: 'Static Artifacts & Machine-Readable Index',
      artifactsSub:
        'Every build publishes both this documentation frontend and all raw .txt files, root shortcuts, SHA256SUMS.txt, and licenses.json.',
      disclaimerKicker: 'LEGAL & NOTICES',
      disclaimerTitle: 'Disclaimers',
    },
    table: {
      name: 'License / Short Name',
      spdx: 'SPDX Identifier',
      useCase: 'Target Use Case',
      nonAnthropic: 'Non-Anthropic Users',
      antiBypass: 'Anti-Bypass Guard',
      actions: 'Artifacts & View',
    },
    buttons: {
      readFull: 'Read Full Text',
      rawTxt: 'Raw .txt',
      download: 'Download LICENSE',
      copy: 'Copy',
      copied: 'Copied',
      copySpdx: 'Copy SPDX',
      copyCurl: 'Copy curl',
      copyText: 'Copy Full Text',
      openAllArtifacts: 'Open Full Artifact Registry',
      backHome: 'Back to Home',
      toggleDark: 'Switch to dark mode',
      toggleLight: 'Switch to light mode',
      switchPalette: 'Toggle palette (Glacier / Koro Warm)',
    },
    disclaimers: [
      'The OC variants in this repository are not official GNU GPLv3, GNU LGPLv3, or standard MIT licenses, and are neither affiliated with nor endorsed by the Free Software Foundation (FSF) or MIT. All files under base/ are preserved verbatim without modification.',
      "Because these variants impose entity-specific conditions (targeting Anthropic), they do not satisfy the Open Source Initiative's Open Source Definition (OSD #5) and should be categorized as source-available / reciprocal copyleft variants.",
      'These texts are provided for community reference and do not constitute formal legal advice. Consult qualified intellectual property counsel before relying on them in high-stakes commercial or enforcement scenarios.',
    ],
    detail: {
      backToOverview: 'Back to Overview',
      tabMerged: 'Complete Merged (merged)',
      tabClause: 'Standalone Clause (clauses)',
      tabBase: 'Baseline Text (base)',
      tabExtraBase: 'Incorporated GPLv3',
      searchPlaceholder: 'Search inside this license text (e.g. Anthropic, TDM, Section 7)…',
      searchMatches: 'matches',
      clearSearch: 'Clear',
      mitGeneratorTitle: 'MIT-OC-1.0 Copyright Placeholder Generator',
      mitGeneratorSub:
        'Live-fill [YEAR] and [COPYRIGHT HOLDER] in Part II, then copy or download a ready-to-commit LICENSE file.',
      yearLabel: 'Year [YEAR]',
      holderLabel: 'Copyright Holder [COPYRIGHT HOLDER]',
      quickCommands: 'Direct Fetch & SPDX Header',
      checksumLabel: 'Active File SHA-256',
      bytesLabel: 'Size',
      linesLabel: 'Lines',
    },
    artifactsPage: {
      kicker: 'STATIC ARTIFACT REGISTRY',
      title: 'Static License Artifact Registry',
      sub: 'All files are deterministically generated from base/ and clauses/ by scripts/build-artifacts.mjs (UTF-8 without BOM, LF endings) and served with plain-text CORS headers.',
      filterPlaceholder: 'Filter artifacts by filename, path, or SPDX…',
      groupShortcut: 'Root Shortcuts (Recommended for curl)',
      groupMerged: 'Complete Merged Licenses (merged/)',
      groupClauses: 'Standalone OC Overlay Clauses (clauses/)',
      groupBase: 'Verbatim Upstream Base Licenses (base/)',
      groupMeta: 'Machine-Readable Metadata & Checksums',
      treeTitle: 'Published Artifact Layout',
      cfTitle: 'Cloudflare Workers & Pages Deployment',
      cfBody:
        'Builds a pure static dist/ bundle containing both this site and every .txt / .json artifact. Deploy directly via Cloudflare Pages (build command: pnpm build, output: dist) or Cloudflare Workers Static Assets (wrangler.jsonc + pnpm cf:deploy) on license.foxdenlab.dev.',
    },
  },
} as const;
