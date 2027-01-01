#!/usr/bin/env node
// Fails when docs or site disagree with catalog.json on mechanic ids, smell names or counts.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const refs = "skills/game-smells/references";
const { mechanics, meta } = JSON.parse(read(`${refs}/catalog.json`));
const n = mechanics.length;
const errors = [];
const norm = (s) => s.replace(/\bor\b|\//g, "").replace(/\s+/g, " ").trim();

for (const [file, lang] of [["skills/game-smells/SKILL.md", "en"], ["README.md", "en"], ["README.ko.md", "ko"]]) {
  const rows = read(file).split("\n").filter((l) => /^\| \d+ \|/.test(l));
  if (rows.length !== n) errors.push(`${file}: ${rows.length} table rows, catalog has ${n}`);
  mechanics.forEach((m, i) => {
    const row = norm(rows[i] ?? "");
    if (!row.startsWith(`| ${m.id} | ${norm(m.title[lang])}`)) errors.push(`${file}: row ${i + 1} is not #${m.id} ${m.title[lang]}`);
    if (!row.includes(norm(m.smellName[lang]))) errors.push(`${file}: #${m.id} lacks smell "${m.smellName[lang]}"`);
  });
}

const headings = fs.readdirSync(path.join(root, refs)).filter((f) => /^\d\d-.*\.md$/.test(f))
  .flatMap((f) => [...read(`${refs}/${f}`).matchAll(/^## #(\d+) (.+?) — Smell: \*(.+?)\*/gm)]);
for (const m of mechanics) {
  const h = headings.filter((x) => Number(x[1]) === m.id);
  if (h.length !== 1) errors.push(`references: #${m.id} has ${h.length} sections`);
  else if (h[0][2] !== m.title.en || h[0][3] !== m.smellName.en) errors.push(`references: #${m.id} heading differs from catalog`);
}

const labs = read("site/src/components/InteractiveLabs.tsx") + read("site/src/components/RetentionLabs.tsx");
const diagrams = read("site/src/components/DiagramSvg.tsx");
for (const m of mechanics) {
  if (!new RegExp(`case ${m.id}:`).test(labs)) errors.push(`site: no lab for #${m.id}`);
  if (!new RegExp(`id === ${m.id} &&`).test(diagrams)) errors.push(`site: no diagram for #${m.id}`);
}

const sample = JSON.parse(read(`${refs}/sample-audit-owang.json`));
if (sample.findings.length !== n) errors.push(`sample audit has ${sample.findings.length} findings; regenerate it`);

const credits = [meta.attribution, ...meta.additionalAttributions].map((a) => a.sourceUrl);
for (const file of ["README.md", "README.ko.md", "skills/game-smells/SKILL.md"]) {
  for (const url of credits) if (!read(file).includes(url)) errors.push(`${file}: missing credit link ${url}`);
  for (const [, c] of read(file).matchAll(/\b(\d+)(?:-Pattern| Mechanics|가지 메카닉)/g)) {
    if (Number(c) !== n) errors.push(`${file}: says ${c}, catalog has ${n}`);
  }
}
if (!read("site/index.html").includes(`${n} Game Mechanics`)) errors.push(`site/index.html: title count is not ${n}`);

if (errors.length) {
  console.error("SYNC FAIL:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`SYNC PASS: ${n} mechanics agree across catalog, SKILL.md, READMEs, references, labs, diagrams and sample audit.`);
