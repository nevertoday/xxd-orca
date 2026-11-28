// 从 Orca 的源码里整理界面上的字，写进 tools/orca-labels.json（提交）。check-ui-labels.mjs 只读这个文件。
//
//   node scripts/orca-labels.mjs
//
// 来源：docs/sources/raw/orca（node scripts/sync-docs.mjs 拉下来的 stablyai/orca 仓库）里
//   桌面 App  src/renderer/src/i18n/locales/{en,zh}.json
//   手机 App  mobile/src/i18n/locales/{en,zh}.json
// 只留 60 个字符以内的字符串（按钮、菜单、标题、设置项）；带 {{名字}} 占位的另存成 formats。
// pairs 是同一个键在英文和中文界面里的写法，写手查「这个按钮中文界面叫什么」用：
//   node scripts/orca-labels.mjs find "Add project"      英文 → 中文界面的写法（也可以反过来给中文）
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "docs/sources/raw/orca");
const OUT = join(ROOT, "tools/orca-labels.json");
const FILES = ["src/renderer/src/i18n/locales", "mobile/src/i18n/locales"];
const MAX = 60;

const flat = (d, p = "", out = {}) => {
  for (const [k, v] of Object.entries(d)) {
    if (v && typeof v === "object") flat(v, `${p}${k}.`, out);
    else if (typeof v === "string") out[p + k] = v;
  }
  return out;
};
const readLocale = (lang) => Object.assign({}, ...FILES.map((dir, i) => {
  const f = join(SRC, dir, `${lang}.json`);
  return existsSync(f) ? Object.fromEntries(Object.entries(flat(JSON.parse(readFileSync(f, "utf8")))).map(([k, v]) => [`${i}:${k}`, v])) : {};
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
const git = (...a) => execFileSync("git", ["-C", SRC, ...a], { encoding: "utf8" }).trim();
const out = {
  source: "stablyai/orca",
  commit: git("rev-parse", "--short", "HEAD"),
  date: git("log", "-1", "--format=%cs"),
  version: JSON.parse(readFileSync(join(SRC, "package.json"), "utf8")).version,
  en: pick(en), zh: pick(zh), pairs,
};
writeFileSync(OUT, JSON.stringify(out) + "\n");
console.log(`✓ tools/orca-labels.json：Orca ${out.version}（${out.commit}，${out.date}）英文 ${out.en.labels.length} 条 + ${out.en.formats.length} 个格式，中文 ${out.zh.labels.length} 条 + ${out.zh.formats.length} 个格式，中英对照 ${pairs.length} 对`);
