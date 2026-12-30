export type Lang = 'ko' | 'en';

export interface Bilingual {
  en: string;
  ko: string;
}

export interface Category {
  id: string;
  en: string;
  ko: string;
  description: Bilingual;
}

export interface BuildStep {
  label: string;
  detail: string;
}

export interface Mechanic {
  id: number;
  slug: string;
  category: string;
  title: Bilingual;
  smellName: Bilingual;
  abstract: Bilingual;
  figureCaption: Bilingual;
  theory: Bilingual;
  howToBuild: {
    en: BuildStep[];
    ko: BuildStep[];
  };
  keyConstants: string[];
  seenIn: {
    game: string;
    en: string;
    ko: string;
  };
  commonMistake: Bilingual;
  aiPrompt: Bilingual;
  genres: string[];
  codeRecipes: {
    godot: string;
    unity: string;
    typescript: string;
  };
  auditRules: {
    positive: string[];
    smell: string[];
  };
}

export interface Catalog {
  meta: {
    name: string;
    version: string;
    tagline: Bilingual;
    attribution: {
      author: string;
      sourceUrl: string;
      note: Bilingual;
    };
    categories: Category[];
  };
  mechanics: Mechanic[];
}

export interface AuditHit {
  file: string;
  line: number;
  snippet: string;
}

export interface AuditFinding {
  id: number;
  slug: string;
  title: string;
  titleKo: string;
  smellName: string;
  smellNameKo: string;
  category: string;
  priorityForGenre: boolean;
  status: 'DETECTED' | 'SMELL' | 'MISSING' | 'OPTIONAL';
  positiveHits: AuditHit[];
  smellHits: AuditHit[];
  commonMistake: string;
  aiPrompt: string;
}

export interface SampleAuditReport {
  meta: {
    repo: string;
    scannedFiles: number;
    engine: string;
    genre: string;
    priorityTotal: number;
    detectedPriority: number;
    smellCount: number;
    coveragePct: number;
    note: string;
  };
  smells: AuditFinding[];
  missingPriority: AuditFinding[];
  findings: AuditFinding[];
}
