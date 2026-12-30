#!/usr/bin/env node
// sloplint detector. Static scan and diff checks. No network, no LLM.
import { readFileSync, statSync, readdirSync, existsSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { execFileSync } from "node:child_process";

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", "coverage", ".next", ".cache"]);
const TEXT_EXTS = new Set([".html", ".htm", ".css", ".ts", ".tsx", ".mts", ".cts", ".js", ".jsx", ".mjs", ".cjs", ".vue", ".svelte", ".astro"]);
const TS_EXTS = new Set([".ts", ".tsx", ".mts", ".cts"]);
const CODE_EXTS = new Set([".ts", ".tsx", ".mts", ".cts", ".js", ".jsx", ".mjs", ".cjs"]);
const HTML_EXTS = new Set([".html", ".htm", ".vue", ".svelte", ".astro", ".jsx", ".tsx"]);
const CSS_LIKE_EXTS = new Set([".css", ".html", ".htm", ".vue", ".svelte", ".astro"]);

const findings = [];

function add(file, line, rule, message) {
  findings.push({ file, line, rule, message });
}

function waiverFor(lines, idx) {
  const out = [];
  for (const j of [idx, idx - 1]) {
    if (j < 0) continue;
    const m = lines[j].match(/sloplint-ignore(?:\s+([\w,\/-]+))?/);
    if (m) out.push(m[1] ? new Set(m[1].split(",").map((s) => s.trim())) : "all");
    if (m) break;
  }
  if (out.length === 0) return null;
  if (out[0] === "all") return { all: true };
  return { all: false, ids: out[0] };
}

function isWaived(waiver, rule) {
  if (!waiver) return false;
  if (waiver.all) return true;
  return waiver.ids.has(rule);
}

function isTestPath(file) {
  const p = file.replace(/\\/g, "/");
  if (/(^|\/)(__tests__|tests?|spec|fixtures?)(\/|$)/.test(p)) return true;
  if (/\.(test|spec)\.[cm]?[jt]sx?$/.test(p)) return true;
  if (/(^|\/)test[-_][^/]*$/.test(p)) return true;
  return false;
}

const CLASS_RULES = [
  ["design/indigo-default", /(?<![\w-])(?:from-indigo(?:-\d{2,3})?|(?:bg|text|border|from|via|to|ring|fill|stroke|divide)-(?:indigo|purple|violet|fuchsia)-\d{2,3})(?![\w-])/, "default indigo/violet palette; pick the product's own hue (M_001)"],
  ["design/rounded-2xl", /(?<![\w-])rounded-2xl(?![\w-])/, "rounded-2xl default radius; pick a deliberate radius (M_103)"],
  ["design/shadow-lg", /(?<![\w-])shadow-lg(?![\w-])/, "diffuse shadow-lg default; use contained elevation (M_014)"],
  ["design/shadow-xl", /(?<![\w-])shadow-xl(?![\w-])/, "diffuse shadow-xl default; use contained elevation (M_014)"],
  ["design/animate-pulse", /(?<![\w-])animate-pulse(?![\w-])/, "pulse animation default; give motion a purpose (M_018, M_100)"],
  ["design/animate-bounce", /(?<![\w-])animate-bounce(?![\w-])/, "bounce easing; no bounce or elastic motion (M_018)"],
  ["design/gradient-r", /(?<![\w-])bg-gradient-to-r(?![\w-])/, "default gradient background; use at most one focal gradient (M_029)"],
  ["design/backdrop-blur", /(?<![\w-])backdrop-blur(?:-\w+)?(?![\w-])/, "backdrop blur default; restrict glass to overlapping surfaces (M_096)"],
  ["design/spacing-arbitrary", /(?<![\w-])(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|gap-x|gap-y|space-x|space-y)-\[[^\]]+\]/, "off-scale arbitrary spacing; use the spacing scale (M_237)"],
  ["copy/slop-term", /\b(?:seamlessly|effortlessly|unlock(?:s|ed|ing)?|revolutioniz(?:e|es|ed|ing)|elevat(?:e|es|ed|ing)|supercharg(?:e|es|ed|ing)|the future of|empower(?:s|ed|ing|ment)?)\b/i, "AI marketing term; write a specific claim (M_105, M_021)"],
];

const HEX_RE = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g;
const OUTLINE_RE = /\boutline\s*:\s*(?:none|0)(?:px)?\s*(?:!important)?\s*[;}]?/i;

function scanFile(file) {
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch (err) {
    add(file, 1, "io/unreadable", `could not read file: ${err.message}`);
    return;
  }
  const lines = text.split(/\r?\n/);
  const ext = extname(file).toLowerCase();
  const isTs = TS_EXTS.has(ext);
  const isCode = CODE_EXTS.has(ext);
  const isHtml = HTML_EXTS.has(ext);
  const isCssLike = CSS_LIKE_EXTS.has(ext);
  const isTest = isTestPath(file);
  const hasFocusVisible = /focus-visible/.test(text);
  let inRoot = false;
  let firstInteractive = 0;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const waiver = waiverFor(lines, i);
    const lineNo = i + 1;
    const report = (rule, message) => {
      if (!isWaived(waiver, rule)) add(file, lineNo, rule, message);
    };

    for (const [rule, re, message] of CLASS_RULES) {
      if (re.test(raw)) report(rule, message);
    }

    if (/\b(font-family|fonts\.googleapis\.com|fonts\.gstatic\.com)\b|@import\s+url/i.test(raw) && /\b(Inter|Roboto|Poppins)\b/.test(raw)) {
      report("design/default-font", "Inter/Roboto/Poppins as default face; pick a distinctive display face (M_004)");
    }

    if (isCssLike) {
      const lineInRoot = inRoot || /:root\b/.test(raw) || /^\s*--[\w-]+\s*:/.test(raw);
      const tokenDecl = /--[\w-]+\s*:/.test(raw);
      if (!lineInRoot && !tokenDecl && HEX_RE.test(raw)) {
        report("design/raw-hex", "raw hex color outside a token; use a :root token (M_189, M_002)");
      }
      HEX_RE.lastIndex = 0;
      if (/:root\b/.test(raw)) {
        inRoot = true;
        if (raw.includes("}") && raw.indexOf("}") > raw.indexOf("{")) inRoot = false;
      } else if (inRoot && raw.includes("}")) {
        inRoot = false;
      }
    }

    if (OUTLINE_RE.test(raw)) {
      const windowText = lines.slice(i, i + 4).join("\n");
      if (!/focus-visible|box-shadow/i.test(windowText)) {
        report("a11y/outline-none", "outline removed without a visible focus replacement (M_130)");
      }
    }

    if (isHtml && !firstInteractive && /<(button|a\s|input|select|textarea)\b/i.test(raw)) {
      firstInteractive = lineNo;
    }

    const code = raw.replace(/\/\/.*$/, "").replace(/\/\*.*?\*\//g, "");
    const commentLine = /^\s*(\/\/|\*|\/\*)/.test(raw);

    if (isTs && !commentLine && /(?::\s*any\b|\bas\s+any\b|<any>|\bany\s*\[\]|\bArray<\s*any\s*>)/.test(code)) {
      report("code/any", "`any` in TypeScript; use a real type (M_174, M_169)");
    }
    if (isCode && !isTest && /\bconsole\.log\s*\(/.test(code)) {
      report("code/console-log", "console.log outside tests (floor ban 10)");
    }
    if (isCode && /(?<!\.)\bcatch\s*(?:\([^)]*\))?\s*\{\s*\}/.test(code)) {
      report("code/empty-catch", "empty catch block; handle or rethrow (floor ban 10)");
    }
    if (isCode && /\.catch\s*\(\s*(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*\{\s*\}\s*\)/.test(code)) {
      report("code/empty-catch-promise", "silent .catch(() => {}); handle the error (floor ban 10)");
    }
  }

  if (isHtml && firstInteractive && !hasFocusVisible) {
    const waived = isWaived(waiverFor(lines, firstInteractive - 1), "a11y/focus-visible-missing");
    if (!waived) add(file, firstInteractive, "a11y/focus-visible-missing", "interactive elements with no :focus-visible style (M_016)");
  }
}

function collect(inputs) {
  const out = [];
  const errors = [];
  const stack = [...inputs];
  while (stack.length) {
    const p = stack.pop();
    let st;
    try {
      st = statSync(p);
    } catch {
      errors.push(p);
      continue;
    }
    if (st.isDirectory()) {
      for (const ent of readdirSync(p, { withFileTypes: true })) {
        const child = join(p, ent.name);
        if (ent.isDirectory()) {
          if (!SKIP_DIRS.has(ent.name)) stack.push(child);
        } else if (TEXT_EXTS.has(extname(ent.name).toLowerCase())) {
          out.push(child);
        }
      }
    } else {
      out.push(p);
    }
  }
  return { files: out.sort(), errors };
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}

function readScope(file) {
  if (!existsSync(file)) return { scope: null, expectedLoc: null };
  let scope = null;
  let expectedLoc = null;
  for (const raw of readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^expected_loc\s*=\s*(\d+)/);
    if (m) { expectedLoc = Number(m[1]); continue; }
    const s = line.match(/^scope\s*=\s*(.+)$/);
    if (s) { scope = s[1].split(",").map((v) => v.trim()).filter(Boolean); continue; }
    if (!scope) scope = [];
    scope.push(line);
  }
  return { scope, expectedLoc };
}

function runDiff(ref, opts) {
  let statusOut;
  try {
    statusOut = git(["diff", "--name-status", ref]);
  } catch (err) {
    console.error(`sloplint: git diff failed for ${ref}: ${String(err.stderr || err.message).trim()}`);
    process.exit(2);
  }
  const changes = [];
  for (const line of statusOut.split(/\r?\n/).filter(Boolean)) {
    const parts = line.split("\t");
    const st = parts[0][0];
    if (st === "R" || st === "C") changes.push({ status: st, file: parts[2] });
    else changes.push({ status: st, file: parts[1] });
  }
  try {
    for (const f of git(["ls-files", "--others", "--exclude-standard"]).split(/\r?\n/).filter(Boolean)) {
      changes.push({ status: "A", file: f, untracked: true });
    }
  } catch { /* no untracked scan */ }

  const fileScope = readScope(".sloplint-scope");
  const scope = opts.scope ? opts.scope.split(",").map((s) => s.trim()).filter(Boolean) : fileScope.scope;
  const expectedLoc = opts.expectedLoc ?? fileScope.expectedLoc ?? null;

  const present = changes.filter((c) => c.status !== "D" && existsSync(c.file));
  for (const c of present) {
    if (TEXT_EXTS.has(extname(c.file).toLowerCase())) scanFile(c.file);
  }

  if (scope && scope.length > 0) {
    for (const c of present) {
      const inScope = scope.some((s) => c.file === s || c.file.startsWith(s) || c.file.startsWith(s.replace(/\/$/, "") + "/"));
      if (!inScope) add(c.file, 1, "diff/out-of-scope", `file touched outside scope (${scope.join(", ")})`);
    }
  }

  const changedTests = present.filter((c) => isTestPath(c.file));
  const changedSource = present.filter((c) => !isTestPath(c.file) && /\.(ts|tsx|mts|cts|js|jsx|mjs|cjs|vue|svelte|astro|html?|css)$/i.test(c.file));
  if (changedTests.length > 0 && changedSource.length === 0) {
    for (const c of changedTests) add(c.file, 1, "diff/test-without-source", "test file changed with no source change");
  }

  const entryRe = /^(index|main|app|layout|page|route|server|client|vite\.config|next\.config|tailwind\.config|postcss\.config|eslint\.config)/i;
  for (const c of present) {
    if (c.status !== "A") continue;
    const ext = extname(c.file).toLowerCase();
    if (!CODE_EXTS.has(ext) && !HTML_EXTS.has(ext) && ext !== ".css") continue;
    if (isTestPath(c.file) || entryRe.test(basename(c.file)) || /\.d\.ts$/.test(c.file)) continue;
    const stem = basename(c.file, ext);
    if (!stem || stem.length < 2) continue;
    let hits = [];
    try {
      hits = git(["grep", "-l", "-F", "--", stem]).split(/\r?\n/).filter(Boolean);
    } catch { hits = []; }
    hits = hits.filter((h) => h !== c.file);
    if (hits.length === 0) add(c.file, 1, "diff/uncalled-file", "new file with no caller or import");
  }

  if (expectedLoc !== null && Number.isFinite(expectedLoc) && expectedLoc >= 0) {
    let added = 0;
    try {
      for (const line of git(["diff", "--numstat", ref]).split(/\r?\n/).filter(Boolean)) {
        const [a, , name] = line.split("\t");
        if (a === "-" || isTestPath(name)) continue;
        if (/\.(md|txt|json|ya?ml|lock)$/i.test(name)) continue;
        added += Number(a);
      }
    } catch { /* ignore */ }
    if (added > expectedLoc * 2) {
      const first = present[0]?.file || ".";
      add(first, 1, "diff/loc-over", `added ${added} LOC, more than 2x expected ${expectedLoc}`);
    }
  }

  const addedDeps = new Set();
  const removedDeps = new Set();
  try {
    const pkgDiff = git(["diff", "-U12", ref, "--", "package.json"]);
    let inDeps = false;
    for (const line of pkgDiff.split(/\r?\n/)) {
      if (/"(?:dev|peer|optional)?dependencies"\s*:/.test(line)) inDeps = true;
      if (inDeps) {
        const dm = line.match(/^([+-])\s*"([^"]+)"\s*:\s*"[^"]+"/);
        if (dm && dm[1] === "+") addedDeps.add(dm[2]);
        if (dm && dm[1] === "-") removedDeps.add(dm[2]);
      }
      if (/^\s*\}\s*,?\s*$/.test(line) && !line.startsWith("+") && inDeps) inDeps = false;
    }
  } catch { /* ignore */ }
  for (const dep of addedDeps) {
    if (!removedDeps.has(dep)) add("package.json", 1, "diff/new-dependency", `new dependency added: ${dep}`);
  }

  for (const c of present) {
    const ext = extname(c.file).toLowerCase();
    if (!CODE_EXTS.has(ext) && ext !== ".css" && !HTML_EXTS.has(ext)) continue;
    let lines;
    try { lines = readFileSync(c.file, "utf8").split(/\r?\n/); } catch { continue; }
    const nonEmpty = lines.filter((l) => l.trim().length > 0);
    if (nonEmpty.length < 4) continue;
    const comment = nonEmpty.filter((l) => /^\s*(\/\/|\/\*|\*|\*\/|<!--)/.test(l));
    const density = comment.length / nonEmpty.length;
    if (density > 0.25) add(c.file, 1, "diff/comment-density", `comment density ${Math.round(density * 100)}% exceeds 25%`);
  }
}

function usage() {
  console.log("Usage: node scripts/detect.mjs [paths...] [--json] [--diff <ref>] [--scope a,b] [--expected-loc N]");
}

function main() {
  const args = process.argv.slice(2);
  const opts = { json: false, paths: [], diff: null, scope: null, expectedLoc: null };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--json") opts.json = true;
    else if (a === "--diff") { opts.diff = args[++i] ?? null; if (!opts.diff) { console.error("sloplint: --diff needs a ref"); process.exit(2); } }
    else if (a === "--scope") { opts.scope = args[++i] ?? null; if (!opts.scope) { console.error("sloplint: --scope needs paths"); process.exit(2); } }
    else if (a === "--expected-loc") { opts.expectedLoc = Number(args[++i]); if (!Number.isFinite(opts.expectedLoc)) { console.error("sloplint: --expected-loc needs a number"); process.exit(2); } }
    else if (a === "--help" || a === "-h") { usage(); process.exit(0); }
    else if (a.startsWith("--")) { console.error(`sloplint: unknown option ${a}`); process.exit(2); }
    else opts.paths.push(a);
  }

  if (opts.diff) {
    runDiff(opts.diff, opts);
  } else {
    const inputs = opts.paths.length > 0 ? opts.paths : ["."];
    const { files, errors } = collect(inputs);
    for (const e of errors) add(e, 1, "io/missing", "path not found");
    for (const f of files) scanFile(f);
  }

  findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule));

  if (opts.json) {
    console.log(JSON.stringify({ ok: findings.length === 0, findings }, null, 2));
  } else {
    for (const f of findings) console.log(`${f.file}:${f.line} ${f.rule} ${f.message}`);
    if (findings.length === 0) console.log("sloplint: no findings");
  }
  process.exit(findings.length > 0 ? 1 : 0);
}

main();
