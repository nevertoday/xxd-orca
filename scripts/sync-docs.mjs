// Orca 官方资料同步。官方文档的源文件就在 Orca 的开源仓库里（stablyai/orca，MIT）：docs/site/content/docs/**/*.mdx，
// 线上是 https://orca.dev/docs/<路径>。界面字符串也在仓库里（src/renderer/src/i18n/locales/、mobile/src/i18n/locales/）。
// 这个脚本把仓库浅克隆（或更新）到 docs/sources/raw/orca，再抓仓库里没有、只在线上的 Bots 文档（orca.dev/docs/bots…）存成纯文字，
// 然后和 docs/sources/official.json 里上次的指纹比对，列出新增、删除、改动的页面，最后更新 official.json。
//
//   node scripts/sync-docs.mjs          拉取并比对
//   node scripts/sync-docs.mjs --check  只比对本地已有的副本，不联网、不写文件（有变化时退出码 1）
//
// 改动的页面要对照 docs/sources/README.md 里的「和本站的对应」表，改掉本站相应的地方；然后跑 node scripts/orca-labels.mjs 更新界面名字。
import { writeFileSync, readFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = join(ROOT, "docs/sources/raw");
const SRC = join(RAW, "orca");
const WEB = join(RAW, "web");
const INDEX = join(ROOT, "docs/sources/official.json");
const DOCS = "docs/site/content/docs";
const HOST = "https://orca.dev";
// 只在线上、仓库里没有源文件的官方文档页
const WEB_PAGES = ["bots", "bots/use-cases", "bots/connectors", "bots/import", "bots/security", "migrate-from-conductor"];
const CHECK = process.argv.includes("--check");
const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const git = (...a) => execFileSync("git", a, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();

if (!CHECK) {
  mkdirSync(RAW, { recursive: true });
  if (existsSync(join(SRC, ".git"))) { git("-C", SRC, "fetch", "--depth", "1", "origin", "HEAD"); git("-C", SRC, "reset", "--hard", "FETCH_HEAD"); }
  else git("clone", "--depth", "1", "--filter=blob:limit=2m", "https://github.com/stablyai/orca.git", SRC);
  mkdirSync(WEB, { recursive: true });
  for (const p of WEB_PAGES) {
    const url = `${HOST}/docs/${p}`;
    const res = await fetch(url, { headers: { "user-agent": "docs-sync" } });
    if (!res.ok) { console.log(`⚠ ${url}：${res.status}，这一页没更新`); continue; }
    const html = await res.text();
    const main = (html.match(/<article[\s\S]*?<\/article>/) ?? html.match(/<main[\s\S]*?<\/main>/) ?? [html])[0];
    const text = main.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, "").replace(/<h([1-4])[^>]*?(?:id="([^"]*)")?[^>]*>/g, (m, n, id) => `\n\n${"#".repeat(+n)} ${id ? `{#${id}} ` : ""}`).replace(/<\/(p|li|h\d|tr|div)>/g, "\n").replace(/<li[^>]*>/g, "- ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    writeFileSync(join(WEB, `${p.replace(/\//g, "__")}.txt`), `${url}\n\n${text}\n`);
  }
}
if (!existsSync(SRC)) { console.log("没有 docs/sources/raw/orca，先跑 node scripts/sync-docs.mjs（要联网）"); process.exit(1); }

const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith(".mdx") ? [p] : []; });
const pages = {};
for (const f of walk(join(SRC, DOCS))) {
  const text = readFileSync(f, "utf8");
  const id = relative(join(SRC, DOCS), f).replace(/\.mdx$/, "").replace(/(^|\/)index$/, "") || "index";
  pages[id] = { title: text.match(/^title:\s*['"]?(.*?)['"]?\s*$/m)?.[1] ?? id, url: `${HOST}/docs${id === "index" ? "" : "/" + id}`, sha: sha(text), chars: text.length };
}
if (existsSync(WEB)) for (const f of readdirSync(WEB).filter((x) => x.endsWith(".txt"))) {
  const text = readFileSync(join(WEB, f), "utf8");
  const id = f.replace(/\.txt$/, "").replace(/__/g, "/");
  pages[id] = { title: text.match(/^# (?:\{#[^}]*\} )?(.+)$/m)?.[1] ?? id, url: text.split("\n")[0], sha: sha(text.split("\n").slice(1).join("\n")), chars: text.length, web: true };
}
const meta = { commit: git("-C", SRC, "rev-parse", "--short", "HEAD"), date: git("-C", SRC, "log", "-1", "--format=%cs"), version: JSON.parse(readFileSync(join(SRC, "package.json"), "utf8")).version };
const old = existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, "utf8")) : { pages: {} };
const added = Object.keys(pages).filter((k) => !old.pages[k]);
const removed = Object.keys(old.pages).filter((k) => !pages[k]);
const changed = Object.keys(pages).filter((k) => old.pages[k] && old.pages[k].sha !== pages[k].sha);
console.log(`Orca ${meta.version}（${meta.commit}，${meta.date}）：${Object.keys(pages).length} 页官方文档，其中 ${Object.values(pages).filter((p) => p.web).length} 页只在线上`);
for (const [name, list] of [["新增", added], ["删除", removed], ["改动", changed]]) if (list.length) console.log(`${name} ${list.length} 页：\n  ${list.join("\n  ")}`);
if (!added.length && !removed.length && !changed.length) console.log("✓ 和上次一样");
if (CHECK) process.exit(added.length || removed.length || changed.length ? 1 : 0);
writeFileSync(INDEX, JSON.stringify({ ...meta, pages: Object.fromEntries(Object.entries(pages).sort(([a], [b]) => a.localeCompare(b))) }, null, 2) + "\n");
