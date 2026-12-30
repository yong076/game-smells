#!/usr/bin/env node
/**
 * Game Smells — Zero-Dependency Static Mechanics & Anti-Pattern Auditor
 * Scans any game codebase (Godot, Unity, JS/TS, Flutter, Rust, Unreal, Lua)
 * against the 20 core fun mechanics and 20 Game Smells in references/catalog.json.
 *
 * Usage:
 *   node skills/game-smells/scripts/audit-game.mjs <repo-path> [--genre puzzle|action|roguelike|platformer|racing|survivors|strategy|all] [--format md|json]
 *   node skills/game-smells/scripts/audit-game.mjs --self-test
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.resolve(__dirname, "../references/catalog.json");

const CODE_EXTS = new Set([
  ".gd", ".cs", ".ts", ".tsx", ".js", ".jsx", ".mjs",
  ".dart", ".rs", ".cpp", ".cc", ".h", ".hpp", ".lua", ".py"
]);

const IGNORE_DIRS = new Set([
  ".git", "node_modules", "dist", "build", ".godot", ".dart_tool",
  "DerivedData", "Library", "Temp", "Obj", "target", ".work",
  "artifacts", "Pods", ".gradle", "vendor", ".next", "coverage",
  "test", "tests", "__tests__", "e2e", "tool", "tools", "art", "fixtures"
]);

const GENRE_PRIORITY = {
  puzzle: [2, 3, 6, 7, 13, 14, 15, 18],
  action: [1, 3, 4, 8, 9, 10, 14, 18],
  roguelike: [1, 2, 5, 6, 8, 9, 14, 15, 18, 20],
  platformer: [1, 4, 9, 13, 14, 16, 17, 19],
  racing: [1, 2, 11, 14, 16, 17],
  survivors: [3, 5, 6, 10, 12, 14, 15, 18],
  strategy: [1, 5, 6, 7, 8, 11, 18, 20],
  all: Array.from({ length: 20 }, (_, i) => i + 1)
};

function loadCatalog() {
  return JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
}

function selfTest() {
  const catalog = loadCatalog();
  const errors = [];
  if (!Array.isArray(catalog.mechanics) || catalog.mechanics.length !== 20) {
    errors.push(`Expected 20 mechanics, found ${catalog.mechanics?.length}`);
  }
  const ids = new Set();
  const slugs = new Set();
  const catIds = new Set((catalog.meta?.categories ?? []).map((c) => c.id));
  for (const m of catalog.mechanics ?? []) {
    if (ids.has(m.id)) errors.push(`Duplicate id: ${m.id}`);
    ids.add(m.id);
    if (slugs.has(m.slug)) errors.push(`Duplicate slug: ${m.slug}`);
    slugs.add(m.slug);
    if (!catIds.has(m.category)) errors.push(`Invalid category on #${m.id}: ${m.category}`);
    for (const lang of ["en", "ko"]) {
      if (!m.title?.[lang] || !m.smellName?.[lang] || !m.abstract?.[lang] || !m.aiPrompt?.[lang]) {
        errors.push(`Missing ${lang} copy on #${m.id}`);
      }
      if (!Array.isArray(m.howToBuild?.[lang]) || m.howToBuild[lang].length !== 3) {
        errors.push(`howToBuild.${lang} must have 3 items on #${m.id}`);
      }
    }
    for (const eng of ["godot", "unity", "typescript"]) {
      if (!m.codeRecipes?.[eng]) errors.push(`Missing ${eng} recipe on #${m.id}`);
    }
    for (const p of [...(m.auditRules?.positive ?? []), ...(m.auditRules?.smell ?? [])]) {
      try {
        new RegExp(p, "i");
      } catch (e) {
        errors.push(`Invalid regex on #${m.id}: ${p} (${e.message})`);
      }
    }
  }
  if (errors.length > 0) {
    console.error("SELF-TEST FAIL:\n" + errors.map((e) => `  - ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`SELF-TEST PASS: ${catalog.mechanics.length} mechanics, ${catIds.size} categories, all bilingual fields, recipes, and audit regexes valid.`);
}

function walkFiles(rootDir, maxFiles = 1200) {
  const results = [];
  function walk(dir) {
    if (results.length >= maxFiles) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (results.length >= maxFiles) break;
      if (entry.name.startsWith(".") && entry.name !== ".github") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!IGNORE_DIRS.has(entry.name)) walk(full);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (CODE_EXTS.has(ext)) {
          try {
            const stat = fs.statSync(full);
            if (stat.size <= 512 * 1024) results.push(full);
          } catch {
            // skip unreadable files
          }
        }
      }
    }
  }
  walk(rootDir);
  return results;
}

function detectEngine(rootDir, files) {
  const exts = new Map();
  for (const f of files) {
    const ext = path.extname(f).toLowerCase();
    exts.set(ext, (exts.get(ext) ?? 0) + 1);
  }
  if (fs.existsSync(path.join(rootDir, "project.godot")) || fs.existsSync(path.join(rootDir, "game/project.godot")) || (exts.get(".gd") ?? 0) > 0) {
    return "Godot (GDScript)";
  }
  if (fs.existsSync(path.join(rootDir, "ProjectSettings")) || (exts.get(".cs") ?? 0) > 3) {
    return "Unity (C#)";
  }
  if (fs.existsSync(path.join(rootDir, "pubspec.yaml")) || (exts.get(".dart") ?? 0) > 0) {
    return "Flutter / Dart";
  }
  if (fs.existsSync(path.join(rootDir, "Cargo.toml")) || (exts.get(".rs") ?? 0) > 0) {
    return "Rust";
  }
  if ((exts.get(".ts") ?? 0) + (exts.get(".tsx") ?? 0) + (exts.get(".js") ?? 0) > 0) {
    return "Web (TypeScript / JavaScript)";
  }
  return "Unknown / Multi-language";
}

function inferGenre(fileContents) {
  const joined = fileContents.map((f) => f.text.slice(0, 6000)).join("\n").toLowerCase();
  const scores = {
    puzzle: (joined.match(/match|board|tile|grid|swap|cascade|moves|booster|blocker/g) ?? []).length,
    roguelike: (joined.match(/roguelike|upgrade|draft|relic|deck|dungeon|synergy|run_seed/g) ?? []).length,
    platformer: (joined.match(/jump|platform|gravity|coyote|checkpoint|wall_slide|dash/g) ?? []).length,
    racing: (joined.match(/lap|boost|drift|ghost|track|speedometer|finish_line/g) ?? []).length,
    survivors: (joined.match(/wave|horde|xp_gem|auto_fire|chest|level_up/g) ?? []).length,
    action: (joined.match(/parry|deflect|windup|hitbox|hurtbox|combo|enemy_hp|dodge/g) ?? []).length
  };
  let best = "all";
  let max = 12;
  for (const [g, count] of Object.entries(scores)) {
    if (count > max) {
      max = count;
      best = g;
    }
  }
  return best;
}

function findMatches(fileContents, patterns, maxHits = 3) {
  const hits = [];
  const regexes = patterns.map((p) => new RegExp(p, "i"));
  for (const file of fileContents) {
    for (let idx = 0; idx < file.lines.length; idx++) {
      const line = file.lines[idx];
      for (const re of regexes) {
        if (re.test(line)) {
          hits.push({
            file: file.rel,
            line: idx + 1,
            snippet: line.trim().slice(0, 110)
          });
          if (hits.length >= maxHits) return hits;
          break;
        }
      }
    }
  }
  return hits;
}

function runAudit(targetPath, opts) {
  const absRoot = path.resolve(targetPath);
  if (!fs.existsSync(absRoot)) {
    console.error(`Error: path not found: ${absRoot}`);
    process.exit(1);
  }
  const catalog = loadCatalog();
  const files = walkFiles(absRoot);
  const fileContents = files.map((full) => {
    const text = fs.readFileSync(full, "utf8");
    return {
      rel: path.relative(absRoot, full),
      text,
      lines: text.split(/\r?\n/)
    };
  });

  const engine = detectEngine(absRoot, files);
  const genre = opts.genre || inferGenre(fileContents);
  const priorityIds = new Set(GENRE_PRIORITY[genre] ?? GENRE_PRIORITY.all);

  const findings = catalog.mechanics.map((m) => {
    const positiveHits = findMatches(fileContents, m.auditRules.positive, 4);
    const smellHits = findMatches(fileContents, m.auditRules.smell, 4);
    const isPriority = priorityIds.has(m.id);

    let status;
    if (smellHits.length > 0) {
      status = "SMELL";
    } else if (positiveHits.length > 0) {
      status = "DETECTED";
    } else if (isPriority) {
      status = "MISSING";
    } else {
      status = "OPTIONAL";
    }

    return {
      id: m.id,
      slug: m.slug,
      title: m.title.en,
      titleKo: m.title.ko,
      smellName: m.smellName.en,
      smellNameKo: m.smellName.ko,
      category: m.category,
      priorityForGenre: isPriority,
      status,
      positiveHits,
      smellHits,
      commonMistake: m.commonMistake.en,
      aiPrompt: m.aiPrompt.en
    };
  });

  const priorityFindings = findings.filter((f) => f.priorityForGenre);
  const detectedPriority = priorityFindings.filter((f) => f.status === "DETECTED").length;
  const smellCount = findings.filter((f) => f.status === "SMELL").length;
  const missingPriority = priorityFindings.filter((f) => f.status === "MISSING");
  const smells = findings.filter((f) => f.status === "SMELL");

  return {
    meta: {
      repo: path.basename(absRoot),
      scannedFiles: files.length,
      engine,
      genre,
      priorityTotal: priorityFindings.length,
      detectedPriority,
      smellCount,
      coveragePct: priorityFindings.length > 0 ? Math.round((detectedPriority / priorityFindings.length) * 100) : 0,
      note: "Static heuristic scan only. Verify every cited file:line manually and playtest for human feel."
    },
    smells,
    missingPriority,
    findings
  };
}

function formatMarkdown(report) {
  const { meta, smells, missingPriority, findings } = report;
  const lines = [];
  lines.push(`# Game Smells Audit — \`${meta.repo}\``);
  lines.push("");
  lines.push(`- **Engine:** ${meta.engine}`);
  lines.push(`- **Genre Profile:** \`${meta.genre}\` (${meta.priorityTotal} priority mechanics)`);
  lines.push(`- **Files Scanned:** ${meta.scannedFiles}`);
  lines.push(`- **Priority Coverage:** **${meta.detectedPriority}/${meta.priorityTotal} (${meta.coveragePct}%)** | **Potential Smells Flagged:** **${meta.smellCount}**`);
  lines.push(`- **Caveat:** ${meta.note}`);
  lines.push("");

  lines.push("## 1. Flagged Potential Game Smells");
  if (smells.length === 0) {
    lines.push("- None flagged by static regex heuristics. Still verify pacing, retry latency, and loss fairness during playtest.");
  } else {
    for (const s of smells) {
      lines.push(`- **#${s.id} ${s.title} — Smell: \`${s.smellName}\`**`);
      lines.push(`  - Common mistake: ${s.commonMistake}`);
      for (const h of s.smellHits) {
        lines.push(`  - Evidence: \`${h.file}:${h.line}\` — \`${h.snippet}\``);
      }
      lines.push(`  - Fix prompt: "${s.aiPrompt}"`);
    }
  }
  lines.push("");

  lines.push("## 2. High-Leverage Missing Mechanics for This Genre");
  if (missingPriority.length === 0) {
    lines.push("- All priority mechanics for this genre have positive code signals. Audit depth & tuning values manually.");
  } else {
    for (const m of missingPriority.slice(0, 5)) {
      lines.push(`- **#${m.id} ${m.title}** (${m.titleKo}) — Risk if omitted: ${m.smellName}`);
      lines.push(`  - AI Prompt: "${m.aiPrompt}"`);
    }
  }
  lines.push("");

  lines.push("## 3. Full 20-Mechanic Scorecard");
  lines.push("| # | Mechanic | Priority | Status | First Code Signal |");
  lines.push("|---|---|---|---|---|");
  for (const f of findings) {
    const sig = f.smellHits[0]
      ? `SMELL \`${f.smellHits[0].file}:${f.smellHits[0].line}\``
      : f.positiveHits[0]
        ? `\`${f.positiveHits[0].file}:${f.positiveHits[0].line}\``
        : "—";
    lines.push(`| ${f.id} | ${f.title} | ${f.priorityForGenre ? "Core" : "Optional"} | **${f.status}** | ${sig} |`);
  }
  return lines.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
    console.log("Usage: node audit-game.mjs <repo-path> [--genre puzzle|action|roguelike|platformer|racing|survivors|strategy|all] [--format md|json]");
    console.log("       node audit-game.mjs --self-test");
    process.exit(0);
  }
  if (args.includes("--self-test")) {
    selfTest();
    process.exit(0);
  }
  let target = null;
  let genre = null;
  let format = "md";
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--genre" && args[i + 1]) {
      genre = args[++i];
    } else if (args[i] === "--format" && args[i + 1]) {
      format = args[++i];
    } else if (!args[i].startsWith("-")) {
      target = args[i];
    }
  }
  if (!target) {
    console.error("Error: please specify a target game repository path.");
    process.exit(1);
  }
  const report = runAudit(target, { genre });
  if (format === "json") {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(formatMarkdown(report));
  }
}

main();
