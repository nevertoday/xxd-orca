// 核对页面里写的 Orca 界面名字（按钮、菜单、标签页、设置项……）。名字一律照 App 屏幕上的字写、加粗：
// 中文页照 Orca 的中文界面写，英文页照英文界面写。官方文档里的叫法常常比 App 旧，以 App 为准。
//
//   node scripts/check-ui-labels.mjs              查 src/pages/**/*.mdx 和 src/data/ 的 wiki、faq（npm run check 里跑）
//   node scripts/check-ui-labels.mjs <文件>…      只查这几个文件（路径里有 /en/ 或文件名是 *.en.js 的按英文页查）
//
// 只读 tools/orca-labels.json（scripts/orca-labels.mjs 从 Orca 源码的界面字符串整理的），不用装 App。
// 查一个按钮在另一种语言的界面里叫什么：node scripts/orca-labels.mjs find "Add project"
//
// 哪些加粗算界面名字（只看 **…**，代码块、`代码` 和 {/* 注释 */} 里的不看）：
//   - 英文页：以 ASCII 大写字母开头、不超过 8 个词、不以 . ! ? 结尾的加粗。**Add project**、**Source Control**
//   - 中文页：每一处 **加粗** 都算，**添加项目**。中文界面里本来就是英文的（**Bots**），照英文写也认
//   - 菜单路径（带 ▸、→ 或 >）拆开逐段查：**设置 ▸ 智能体**
//   要强调一句话、一个词，用 <strong>，不用 **…**；<strong> 不查。英文页小写开头的加粗（**not**）不算。
// 怎么算认识：去掉末尾的 …、...、:、：、. 和多余空格，弯引号当直引号，然后
//   1. 和 orca-labels.json 里这种语言的 labels 某一条一字不差（大小写也算），或者
//   2. 套得上 formats 里某一条，{{名字}} 换成数字，或者
//   3. 在下面的 ALLOW 里。
// 不认识的逐条报 文件:行。只是大小写不同的，顺带给出 App 里的写法。
// 写手不要自己往 ALLOW 里加：App 里确实有、这里不认识的名字，写进报告，由维护的人核对后再加，并写明出处。
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const L = JSON.parse(readFileSync(join(ROOT, "tools/orca-labels.json"), "utf8"));

// 核对过、但 orca-labels.json 里没有的名字：[名字, 出处]。系统自己的东西和键名。
const ALLOW = [
  ["System Settings", "macOS 13 起的系统设置"],
  ["系统设置", "macOS 中文界面的系统设置"],
  ["Privacy & Security", "macOS 系统设置里的一栏"],
  ["隐私与安全性", "macOS 中文界面：Privacy & Security"],
  ["Files and Folders", "macOS 隐私与安全性里的一项；Orca 的提示里写作 Allow Orca under Files and Folders"],
  ["文件与文件夹", "macOS 中文界面：Files and Folders"],
  ["+", "侧边栏项目名旁边的加号按钮（官方 first-session：Click the + next to the repo name）"],
];

const norm = (s) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().replace(/(…|\.\.\.|[.:：])+$/, "").trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const build = (...sets) => {
  const known = new Set([...sets.flatMap((s) => s.labels), ...ALLOW.map(([l]) => l)].map(norm));
  const byLower = new Map([...known].map((l) => [l.toLowerCase(), l]));
  // 占位只认数字（**发送 3 条备注**）。认任意字的话，{{name}} 什么都套得上，Clear {{name}} 会放过早就改名的按钮
  const formats = sets.flatMap((s) => s.formats).filter((f) => /[\p{L}\p{N}]/u.test(f.replace(/\{\{\w+\}\}/g, ""))).map((f) => new RegExp(`^${esc(norm(f)).replace(/\\\{\\\{\w+\\\}\\\}/g, "[\\d.,]+")}$`));
  return { isKnown: (label) => known.has(label) || formats.some((re) => re.test(label)), hint: (label) => byLower.get(label.toLowerCase()) };
};
// 英文页只认英文界面；中文页认中文界面，也认英文界面（中文界面里留着英文的那些名字）
const EN = build(L.en), ZH = build(L.zh, L.en);
// 另外 8 种语言：只认那种语言的界面（界面文件里没翻的键已经用英文补进去了）和下面这几个系统名字
const SYS = {
  "zh-hant": ["系統設定", "隱私權與安全性", "檔案與檔案夾"], ja: ["システム設定", "プライバシーとセキュリティ", "ファイルとフォルダ"], ko: ["시스템 설정", "개인정보 보호 및 보안", "파일 및 폴더"],
  es: ["Ajustes del Sistema", "Privacidad y seguridad", "Archivos y carpetas"], pt: ["Ajustes do Sistema", "Privacidade e Segurança", "Arquivos e Pastas"], fr: ["Réglages Système", "Confidentialité et sécurité", "Fichiers et dossiers"],
  de: ["Systemeinstellungen", "Datenschutz & Sicherheit", "Dateien und Ordner"], ru: ["Системные настройки", "Конфиденциальность и безопасность", "Файлы и папки"],
};
const MORE = Object.fromEntries(Object.entries(L.langs ?? {}).map(([code, set]) => [code, build({ labels: [...set.labels, ...(SYS[code] ?? []), "+"], formats: set.formats })]));
// 这三种语言没有大小写，每一处加粗都算界面名字（和中文页一样）
const EVERY_BOLD = new Set(["zh-hant", "ja", "ko"]);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith(".mdx") ? [p] : [];
});
const args = process.argv.slice(2);
const files = args.length
  ? args.map((f) => join(process.cwd(), f))
  : [...walk(join(ROOT, "src/pages")), ...["faq.js", "faq.en.js", ...readdirSync(join(ROOT, "src/data/wiki")).map((f) => `wiki/${f}`)].map((f) => join(ROOT, "src/data", f)),
    ...Object.keys(MORE).flatMap((l) => ["wiki.json", "faq.json"].map((f) => join(ROOT, "src/l10n", l, f))).filter((f) => existsSync(f))];
const isEnglish = (file) => /[\\/]en[\\/]/.test(relative(ROOT, file)) || /\.en\.js$/.test(basename(file));
/** 另外 8 种语言的文件：src/pages/<语言>/… 和 src/l10n/<语言>/… */
const moreLang = (file) => relative(ROOT, file).match(/^src[\\/](?:pages|l10n)[\\/]([a-z]{2}(?:-[a-z]+)?)[\\/]/)?.[1];

// 代码和注释换成同样长度的空白（换行留着），行号不变
const blank = (m) => m.replace(/[^\n]/g, " ");
const strip = (text) => text.replace(/```[\s\S]*?```/g, blank).replace(/\{\/\*[\s\S]*?\*\/\}/g, blank).replace(/`[^`\n]*`/g, blank);
const MENU = /\s*(?:▸|→|\s>\s)\s*/;

const bad = [];
let checked = 0;
for (const file of files) {
  const ml = moreLang(file);
  const more = ml && MORE[ml] ? ml : null;
  // 有大小写的语言和英文页一样：大写字母开头的加粗才算名字
  const en = isEnglish(file) || (more && !EVERY_BOLD.has(more));
  const K = more ? MORE[more] : en ? EN : ZH;
  const text = strip(readFileSync(file, "utf8"));
  for (const m of text.matchAll(/\*\*([^*\n]+?)\*\*/g)) {
    const bold = m[1].trim();
    const menu = MENU.test(bold);
    for (const part of menu ? bold.split(MENU) : [bold]) {
      if (en && !/^[\p{Lu}+]/u.test(part)) continue;
      if (en && !menu && (/[.!?]$/.test(part) || part.split(" ").length > 8)) continue;
      checked++;
      const label = norm(part);
      if (K.isKnown(label)) continue;
      const line = text.slice(0, m.index).split("\n").length;
      const hint = K.hint(label);
      bad.push(`${relative(process.cwd(), file)}:${line}  **${part}**${hint ? `（App 里写作 ${hint}）` : ""}`);
    }
  }
}

if (bad.length) {
  console.log(`✗ ${bad.length} 个加粗的名字在 Orca ${L.version}（${L.commit}）的界面字符串里找不到。照 App 屏幕上的字改（node scripts/orca-labels.mjs find "…" 能查）；只是想强调，改用 <strong>；确实是 App 里的名字，写进报告，别自己加 ALLOW：\n  ${bad.join("\n  ")}`);
  process.exitCode = 1;
} else {
  console.log(`✓ 界面名字：${checked} 处加粗的名字都对得上 Orca ${L.version}（${L.commit}）的界面（${files.length} 个文件）`);
}
