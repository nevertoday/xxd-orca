// 从 Orca 的源码里整理界面上的字，写进 tools/orca-labels.json（提交）。check-ui-labels.mjs 只读这个文件。
//
//   node scripts/orca-labels.mjs --ref v1.4.312        照这个正式版的标签读（平时用这个，读者屏幕上是正式版）
//   node scripts/orca-labels.mjs                       照 docs/sources/raw/orca 现在检出的源码读（常常比正式版新，名字可能还没发布）
//   标签要先拉下来：git -C docs/sources/raw/orca fetch --depth 1 origin tag v1.4.312
//
// 来源：docs/sources/raw/orca（node scripts/sync-docs.mjs 拉下来的 stablyai/orca 仓库）里
//   桌面 App  src/renderer/src/i18n/locales/{en,zh}.json
//   手机 App  mobile/src/i18n/locales/{en,zh}.json
// 只留 60 个字符以内的字符串（按钮、菜单、标题、设置项）；带 {{名字}} 占位的另存成 formats。
// pairs 是同一个键在英文和中文界面里的写法，写手查「这个按钮中文界面叫什么」用：
//   node scripts/orca-labels.mjs find "Add project"      英文 → 中文界面的写法（也可以反过来给中文）
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "docs/sources/raw/orca");
const OUT = join(ROOT, "tools/orca-labels.json");
const FILES = ["src/renderer/src/i18n/locales", "mobile/src/i18n/locales"];
const MAX = 60;
const REF = process.argv[2] === "--ref" ? process.argv[3] : null;
const git = (...a) => execFileSync("git", ["-C", SRC, ...a], { encoding: "utf8", maxBuffer: 1 << 28 });
const readSrc = (path) => (REF ? git("show", `${REF}:${path}`) : readFileSync(join(SRC, path), "utf8"));

const flat = (d, p = "", out = {}) => {
  for (const [k, v] of Object.entries(d)) {
    if (v && typeof v === "object") flat(v, `${p}${k}.`, out);
    else if (typeof v === "string") out[p + k] = v;
  }
  return out;
};
const readLocale = (lang) => Object.assign({}, ...FILES.map((dir, i) => {
  const map = flat(JSON.parse(readSrc(`${dir}/${lang}.json`)));
  return Object.fromEntries(Object.entries(map).map(([k, v]) => [`${i}:${k}`, v]));
}));

if (process.argv[2] === "find") {
  const q = process.argv.slice(3).join(" ").trim().toLowerCase();
  const L = JSON.parse(readFileSync(OUT, "utf8"));
  const hits = L.pairs.filter(([e, z]) => e.toLowerCase().includes(q) || z.toLowerCase().includes(q)).slice(0, 60);
  console.log(hits.length ? hits.map(([e, z]) => `${e}  ⇄  ${z}`).join("\n") : "没找到。换个词，或者直接搜 docs/sources/raw/orca 里的 locales/en.json、zh.json");
  process.exit(0);
}
if (!existsSync(SRC)) { console.log("没有 docs/sources/raw/orca，先跑 node scripts/sync-docs.mjs"); process.exit(1); }

const en = readLocale("en"), zh = readLocale("zh");
const tidy = (s) => s.replace(/\s+/g, " ").trim();
const pick = (map) => {
  const all = [...new Set(Object.values(map).map(tidy))].filter((s) => s && s.length <= MAX);
  return { labels: all.filter((s) => !s.includes("{{")).sort(), formats: all.filter((s) => s.includes("{{")).sort() };
};
const pairs = [...new Set(Object.keys(en).filter((k) => zh[k] && en[k].length <= MAX && !en[k].includes("{{")).map((k) => JSON.stringify([tidy(en[k]), tidy(zh[k])])))].map((x) => JSON.parse(x)).sort((a, b) => a[0].localeCompare(b[0]));
// 另外 8 种语言：本站的语言代码 → Orca 的界面文件名。那种语言的界面文件里没有的键，App 显示英文，所以用英文补上
const MORE = { "zh-hant": "zh-Hant", ja: "ja", ko: "ko", es: "es", pt: "pt", fr: "fr", de: "de", ru: "ru" };
const more = Object.fromEntries(Object.entries(MORE).map(([code, file]) => [code, { ...en, ...readLocale(file) }]));
const out = {
  source: "stablyai/orca",
  commit: git("rev-parse", "--short", `${REF ?? "HEAD"}^{commit}`).trim(),
  date: git("log", "-1", "--format=%cs", REF ?? "HEAD").trim(),
  version: JSON.parse(readSrc("package.json")).version,
  en: pick(en), zh: pick(zh), langs: Object.fromEntries(Object.entries(more).map(([code, map]) => [code, pick(map)])), pairs,
};
writeFileSync(OUT, JSON.stringify(out) + "\n");
console.log(`✓ tools/orca-labels.json：Orca ${out.version}（${out.commit}，${out.date}）英文 ${out.en.labels.length} 条 + ${out.en.formats.length} 个格式，中文 ${out.zh.labels.length} 条 + ${out.zh.formats.length} 个格式，中英对照 ${pairs.length} 对，另外 ${Object.keys(more).length} 种语言各一份`);

// 给翻译的对照表 docs/l10n/labels/<语言>.md：英文页和英文数据里加粗写到的每个界面名字，在那种语言的界面里叫什么。
// 同一句英文在界面不同地方可能有几种译法：都列出来，带上中文界面的写法和键名，翻译照中文页那一处的写法挑。
const norm = (s) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().replace(/(…|\.\.\.|[.:：])+$/, "").trim();
const walk = (dir) => readdirSync(dir).flatMap((f) => { const q = join(dir, f); return statSync(q).isDirectory() ? walk(q) : [q]; });
const enFiles = [...walk(join(ROOT, "src/pages/en")).filter((f) => f.endsWith(".mdx")), join(ROOT, "src/data/faq.en.js"), ...readdirSync(join(ROOT, "src/data/wiki")).filter((f) => f.endsWith(".en.js")).map((f) => join(ROOT, "src/data/wiki", f))];
const used = new Set();
for (const f of enFiles) {
  const text = readFileSync(f, "utf8").replace(/```[\s\S]*?```/g, " ").replace(/`[^`\n]*`/g, " ");
  for (const m of text.matchAll(/\*\*([^*\n]+?)\*\*/g)) for (const part of m[1].trim().split(/\s*(?:▸|→|\s>\s)\s*/)) if (/^[A-Z+]/.test(part)) used.add(norm(part));
}
const byEn = new Map();
for (const k of Object.keys(en)) { const n = norm(tidy(en[k])); if (used.has(n)) (byEn.get(n) ?? byEn.set(n, []).get(n)).push(k); }
mkdirSync(join(ROOT, "docs/l10n/labels"), { recursive: true });
for (const [code, map] of Object.entries(more)) {
  const rows = [];
  for (const label of [...byEn.keys()].sort((a, b) => a.localeCompare(b))) {
    const seen = new Map();
    for (const k of byEn.get(label)) { const key = `${tidy(map[k])}\u0001${tidy(zh[k] ?? "")}`; if (!seen.has(key)) seen.set(key, k); }
    for (const [key, k] of seen) { const [tr, z] = key.split("\u0001"); rows.push(`| ${label} | ${z} | ${tr} | ${seen.size > 1 ? "`" + k.replace(/^\d:/, "") + "`" : ""} |`); }
  }
  writeFileSync(join(ROOT, "docs/l10n/labels", `${code}.md`), `# Orca ${out.version} interface names: English → ${MORE[code]}\n\nGenerated by \`node scripts/orca-labels.mjs --ref v${out.version}\`. Every interface name the English pages write in bold, as the Orca app shows it in this language. When one English name has several rows, the app uses different wording in different places: pick the row whose Chinese matches the Chinese page at that spot (the key says which screen it is).\n\n| English app | Chinese app | This language's app | key (only when ambiguous) |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n`);
}
console.log(`✓ docs/l10n/labels/：${Object.keys(more).length} 份对照表，各 ${byEn.size} 个英文名字（英文页里加粗但界面文件里找不到的 ${[...used].filter((u) => !byEn.has(u)).length} 个不在表里）`);
