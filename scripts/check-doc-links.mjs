// 查站里所有指向 Orca 官方的链接（官方文档 orca.dev/docs/…、官网 orca.dev、仓库 github.com/stablyai/orca）：页面打得开，文档页的 #锚点在线上页面里真的有。
// 锚点对着线上网页查（id="…"），不从本地副本的标题猜。只是大小写不对的，会提示线上的写法。
// 打不开、锚点不在，才算失败（退出码 1）。
//
//   node scripts/check-doc-links.mjs        要联网；每个网址只抓一次
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : /\.(mdx|js|astro)$/.test(f) ? [p] : [];
});
const readmes = readdirSync(ROOT).filter((f) => /^README(\.[\w-]+)?\.md$/.test(f)).map((f) => join(ROOT, f));
const files = [...walk(join(ROOT, "src")), ...readmes];

const links = new Map();
for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/https:\/\/(?:orca\.dev|github\.com\/stablyai\/orca)[^\s)"'`<>\]]*/g)) {
    const url = m[0].replace(/[.,;:，。、）]+$/, "");
    if (!links.has(url)) links.set(url, new Set());
    links.get(url).add(relative(ROOT, file));
  }
}

const pages = new Map();
const fetchPage = (url) => {
  if (!pages.has(url)) pages.set(url, fetch(url, { headers: { "user-agent": "docs-link-check" }, redirect: "follow" })
    .then(async (r) => ({ ok: r.ok, status: r.status, html: r.ok ? await r.text() : "" }))
    .catch((e) => ({ ok: false, status: e.message, html: "" })));
  return pages.get(url);
};

const bad = [];
for (const [url, where] of links) {
  const [page, hash] = url.split("#");
  const from = [...where].slice(0, 2).join(", ");
  const res = await fetchPage(page);
  if (!res.ok) { bad.push(`${url}：打不开（${res.status}） ← ${from}`); continue; }
  if (!hash || !page.includes("orca.dev/docs")) continue;
  const want = decodeURIComponent(hash);
  if (res.html.includes(`id="${want}"`)) continue;
  const near = [...res.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).find((x) => x.toLowerCase() === want.toLowerCase());
  bad.push(`${url}：线上页面没有 #${want}${near ? `（线上是 #${near}）` : ""} ← ${from}`);
}
console.log(bad.length ? `✗ ${bad.length} 个问题\n  ${bad.join("\n  ")}` : `✓ ${links.size} 个官方链接都打得开，锚点都在`);
process.exitCode = bad.length ? 1 : 0;
