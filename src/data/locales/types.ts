export type Locale = 'zh' | 'en' | 'ja' | 'ko' | 'ko-kp' | 'ru';
export type LicenseSlug = 'gpl3-oc-1.0' | 'lgpl3-oc-1.0' | 'mit-oc-1.0' | 'apache2.0-oc-1.0';

export interface LocaleMeta {
  id: Locale;
  /** Native display name shown inside the dropdown menu */
  nativeName: string;
  /** Short badge code shown in the compact dropdown trigger */
  shortCode: string;
  /** HTML lang attribute and hreflang value */
  htmlLang: string;
  /** Open Graph locale tag */
  ogLocale: string;
  /** URL prefix ('' for default zh, '/en' for English, etc.) */
  prefix: string;
}

export interface VariantLocaleCopy {
  fullName: string;
  category: string;
  summary: string;
  targetUseCase: string;
  nonAnthropicFreedom: string;
  anthropicObligation: string;
  antiBypassHighlight: string;
  adoptNote: string;
}

export interface CorePillar {
  index: string;
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
}

export interface DisclaimerItem {
  code: string;
  title: string;
  body: string;
  metricLabel: string;
  metricValue: string;
}

export interface LocalePack {
  siteTitle: string;
  siteDescription: string;
  primaryNavLabel: string;
  langSwitcherLabel: string;
  langChangedToast: string;
  backToTopLabel: string;
  toast: {
    copied: string;
    copyFailed: string;
    switchedDark: string;
    switchedLight: string;
    copiedCustomMit: string;
    downloadedCustomMit: string;
    copiedActiveText: string;
    downloadedFile: string;
  };
  nav: {
    overview: string;
    licenses: string;
    artifacts: string;
    adopt: string;
  };
  hero: {
    kicker: string;
    title: string;
    lead: string;
    quote: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: [
      { label: string; value: string; note: string },
      { label: string; value: string; note: string },
      { label: string; value: string; note: string },
      { label: string; value: string; note: string },
    ];
    tile1Title: string;
    tile1Caption: string;
    tile2Caption: string;
    tile3Caption: string;
  };
  sections: {
    overviewKicker: string;
    overviewTitle: string;
    overviewSub: string;
    pillarsKicker: string;
    pillarsTitle: string;
    pillarsSub: string;
    adoptKicker: string;
    adoptTitle: string;
    adoptSub: string;
    artifactsKicker: string;
    artifactsTitle: string;
    artifactsSub: string;
    disclaimerKicker: string;
    disclaimerTitle: string;
  };
  table: {
    name: string;
    spdx: string;
    useCase: string;
    nonAnthropic: string;
    antiBypass: string;
    actions: string;
  };
  buttons: {
    readFull: string;
    rawTxt: string;
    download: string;
    saveShort: string;
    copy: string;
    copied: string;
    copySpdx: string;
    copyCurl: string;
    copyText: string;
    downloadTxt: string;
    openAllArtifacts: string;
    openMitViewer: string;
    backHome: string;
    toggleDark: string;
    toggleLight: string;
  };
  home: {
    directEndpoints: string;
    registryCardDesc: string;
    holderPlaceholder: string;
    livePreview: string;
    outputFormat: string;
  };
  variants: Record<LicenseSlug, VariantLocaleCopy>;
  pillars: CorePillar[];
  disclaimers: [DisclaimerItem, DisclaimerItem, DisclaimerItem];
  detail: {
    backToOverview: string;
    switchVariantLabel: string;
    viewerHeading: string;
    switchViewLabel: string;
    tabMerged: string;
    tabClause: string;
    tabBase: string;
    tabExtraBase: string;
    searchPlaceholder: string;
    searchMatches: string;
    clearSearch: string;
    mitGeneratorTitle: string;
    mitGeneratorSub: string;
    yearLabel: string;
    holderLabel: string;
    holderPlaceholder: string;
    quickCommands: string;
    checksumLabel: string;
    clickCopySha: string;
    bytesLabel: string;
    linesLabel: string;
    langOriginal: string;
    langLocalized: string;
    langSwitchAria: string;
    translationNotice: string;
    translationShaNote: string;
  };
  artifactsPage: {
    kicker: string;
    title: string;
    sub: string;
    filterLabel: string;
    filterPlaceholder: string;
    filterGroupAria: string;
    categoriesAria: string;
    groupsHeading: string;
    catAll: string;
    catShortcut: string;
    catMeta: string;
    metaCatalogDesc: string;
    metaChecksumsDesc: string;
    filesUnit: string;
    cfAssetsNote: string;
    treeTitle: string;
    cfTitle: string;
    cfBody: string;
  };
  footer: {
    sub: string;
    typeNote: string;
    ariaLabel: string;
    registryLink: string;
    cookieSettings: string;
  };
  cookieConsent: {
    kicker: string;
    title: string;
    body: string;
    necessaryLabel: string;
    prefsLabel: string;
    accept: string;
    decline: string;
    acceptedToast: string;
    declinedToast: string;
    dialogAria: string;
  };
}
