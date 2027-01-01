import rawCatalog from '@skills/references/catalog.json';
import rawSampleAudit from '@skills/references/sample-audit-owang.json';
import rawSkillMd from '@skills/SKILL.md?raw';
import type { Catalog, SampleAuditReport } from '../types';

export const catalog = rawCatalog as Catalog;
export const MECHANIC_COUNT = catalog.mechanics.length;
export const sampleAudit = rawSampleAudit as SampleAuditReport;
export const skillMarkdown = rawSkillMd as string;

export const GITHUB_REPO = 'yong076/game-smells';
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
