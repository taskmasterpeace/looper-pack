#!/usr/bin/env node
// pack.mjs — (re)generate looper-pack's plugin metadata and validate the bundle.
//
// looper-pack is its own source of truth: the engine skills live in skills/<engine>/ and the
// prefixed slash triggers in commands/looper-*.md. This tool validates they're all present, then
// (re)writes .claude-plugin/{plugin,marketplace}.json + LICENSE and refreshes the README badges/counts.
// Dependency-free. README prose is hand-maintained; this only keeps version, counts, and metadata in sync.
//
// Usage:
//   node tools/pack.mjs [--out <repo dir>] [--version x.y.z] [--repo owner/name]

import { writeFileSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i !== -1 ? args[i + 1] : d; };

const SELF = fileURLToPath(import.meta.url);
const ROOT = opt("--out", dirname(dirname(SELF)));   // repo root = parent of tools/
const VERSION = opt("--version", "1.0.0");
const REPO = opt("--repo", "taskmasterpeace/looper-pack");

// engine skill <- prefixed command that fronts it
const PAIRS = [
  { skill: "loop-architect",  cmd: "looper-design"   },
  { skill: "loop-builder",    cmd: "looper-build"    },
  { skill: "loop-discovery",  cmd: "looper-discover" },
  { skill: "loop-doctor",     cmd: "looper-audit"    },
];

const DESC = "Loop engineering for Claude Code: turn any request into a bounded, self-verifying agent loop — design it, build it into a one-command skill, discover what's worth looping, and audit existing loops. Fuses the 'write loops, not prompts' method with the Loop Library's rigor (named terminal states, no-progress stops, independent verification).";

// ---------- validate the bundle ----------
const missing = [];
let skn = 0, cmn = 0;
for (const p of PAIRS) {
  if (existsSync(join(ROOT, "skills", p.skill, "SKILL.md"))) skn++; else missing.push("skill:" + p.skill);
  if (existsSync(join(ROOT, "commands", p.cmd + ".md")))     cmn++; else missing.push("command:" + p.cmd);
}

// ---------- plugin.json ----------
writeFileSync(join(ROOT, ".claude-plugin", "plugin.json"),
  JSON.stringify({
    name: "looper-pack", version: VERSION, description: DESC,
    author: { name: "Machine King Labs" },
    keywords: ["loop", "loops", "loop-engineering", "automation", "agent", "orchestration", "verification", "schedule", "workflow"],
  }, null, 2) + "\n");

// ---------- marketplace.json ----------
writeFileSync(join(ROOT, ".claude-plugin", "marketplace.json"),
  JSON.stringify({
    name: "looper-pack-marketplace",
    owner: { name: "Machine King Labs" },
    plugins: [{ name: "looper-pack", source: "./", description: DESC }],
  }, null, 2) + "\n");

// ---------- LICENSE (MIT) ----------
writeFileSync(join(ROOT, "LICENSE"),
  `MIT License\n\nCopyright (c) 2026 Machine King Labs\n\n` +
  `Permission is hereby granted, free of charge, to any person obtaining a copy\n` +
  `of this software and associated documentation files (the "Software"), to deal\n` +
  `in the Software without restriction, including without limitation the rights\n` +
  `to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\n` +
  `copies of the Software, and to permit persons to whom the Software is\n` +
  `furnished to do so, subject to the following conditions:\n\n` +
  `The above copyright notice and this permission notice shall be included in all\n` +
  `copies or substantial portions of the Software.\n\n` +
  `THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\n` +
  `IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\n` +
  `FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\n` +
  `AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\n` +
  `LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\n` +
  `OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\n` +
  `SOFTWARE.\n`);

// ---------- refresh README badges + install owner/repo (prose stays hand-maintained) ----------
const readmePath = join(ROOT, "README.md");
if (existsSync(readmePath)) {
  let r = readFileSync(readmePath, "utf8");
  r = r.replace(/badge\/commands-\d+-/, `badge/commands-${cmn}-`);
  r = r.replace(/badge\/skills-\d+-/, `badge/skills-${skn}-`);
  r = r.replace(/\/plugin marketplace add [^\n]+/, `/plugin marketplace add ${REPO}`);
  writeFileSync(readmePath, r);
}

console.log(`looper-pack: v${VERSION} (${REPO})`);
console.log(`  skills:   ${skn}/${PAIRS.length}`);
console.log(`  commands: ${cmn}/${PAIRS.length}`);
if (missing.length) console.log(`  MISSING:  ${missing.join(", ")}`);
console.log(`  wrote:    .claude-plugin/{plugin,marketplace}.json, LICENSE; refreshed README badges`);
