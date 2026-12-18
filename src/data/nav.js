import { existsSync } from "node:fs";
import { join } from "node:path";
import { load, overlay, L10N_LANGS } from "../l10n/load.js";
// 站点结构的唯一来源：左侧导航、首页路线图、上一步 / 下一步、How-to 目录、搜索都从这里读。
// ready: false 的页面还没写，导航里显示「编写中」，不给链接。
// 中文在根路径，英文在 /en/ 下（同样的 slug）。英文文字放在各条目的 en: {} 里，用 t(x, key, lang) 取。
// 另外 8 种语言的文字在 src/l10n/<语言>/nav.json，加载时叠到各条目的 <语言>: {} 上（见文件末尾）。

const BASE = (import.meta.env?.BASE_URL || "/").replace(/\/$/, "");
/**
 * 网站的语言。zh、en 是全站。另外 8 种语言 full: true 才是全站（导航、搜索、链接都指向 /<语言>/…）；
 * 没有 full 的只有首页和新手入门三课，别的页面链到英文版，构建后 scripts/l10n-dist.mjs 把它们已有的其他页面删掉。
 * 预览一种还没打开的语言：L10N_FULL=ja npm run build（逗号分隔几种），不用改这里。
 */
export const LANGS = [
  { code: "en", name: "English", html: "en", full: true },
  { code: "zh", name: "简体中文", html: "zh-CN", full: true },
  { code: "zh-hant", name: "繁體中文", html: "zh-Hant", full: true },
  { code: "ja", name: "日本語", html: "ja", full: true },
  { code: "ko", name: "한국어", html: "ko", full: true },
  { code: "de", name: "Deutsch", html: "de", full: true },
  { code: "fr", name: "Français", html: "fr", full: true },
  { code: "es", name: "Español", html: "es", full: true },
  { code: "pt", name: "Português (Brasil)", html: "pt-BR", full: true },
  { code: "ru", name: "Русский", html: "ru", full: true },
];
const PREVIEW = (globalThis.process?.env?.L10N_FULL || "").split(",").map((x) => x.trim()).filter(Boolean);
const FULL = new Set([...LANGS.filter((l) => l.full).map((l) => l.code), ...PREVIEW]);
export const langInfo = (lang) => LANGS.find((l) => l.code === lang) ?? LANGS[0];
const PREFIXED = LANGS.filter((l) => l.code !== "zh").map((l) => l.code);
const PREFIX_RE = new RegExp(`^/(${PREFIXED.join("|")})(?=/|$)`);
/** 当前页面的语言：看路径前缀（/en/、/ja/……），没有前缀是中文 */
export const langOf = (pathname = "") => pathname.slice(BASE.length).match(PREFIX_RE)?.[1] ?? "zh";
/** 去掉子路径和语言前缀以后的站内路径：/en/guide/1-workspaces/ → /guide/1-workspaces/ */
export const stripLang = (pathname = "") => (pathname.slice(BASE.length) || "/").replace(PREFIX_RE, "") || "/";
/** 这种语言是不是全站（zh、en 是；另外 8 种看 LANGS 里的 full 和 L10N_FULL） */
export const isFull = (lang) => FULL.has(lang);
/** 只在全站语言里存在的页面（完整教程、How-to、Wiki、常见问题）：非全站语言链到英文版 */
export const fullLang = (lang) => (isFull(lang) ? lang : "en");
/** 站内链接：部署在子路径时自动加前缀；非中文加 /<语言> */
export const link = (path, lang = "zh") => `${BASE}${lang === "zh" ? "" : "/" + lang}${path}`;
/**
 * 这种语言有没有这一页（path 不带语言前缀，如 /guide/1-workspaces/）。中文、英文全都有；首页和新手入门每种语言都有；
 * 全站语言里，完整教程和 How-to 要 src/pages/<语言>/ 下有那篇 MDX（还没翻的那篇链到英文版），其余页面由数据生成，都有。
 */
export const hasPage = (lang, path) => {
  if (lang === "zh" || lang === "en") return true;
  if (path === "/" || path.startsWith("/start/")) return true;
  if (!isFull(lang) || /^\/404\/?$/.test(path)) return false;
  const m = path.match(/^\/(guide|howto)\/([^/]+)\/$/);
  return m ? existsSync(join(process.cwd(), "src/pages", lang, m[1], `${m[2]}.mdx`)) : true;
};
/** 链到一页：这种语言有这一页就用它，没有就用英文版 */
export const pageLang = (path, lang) => (hasPage(lang, path) ? lang : "en");
export const href = (path, lang = "zh") => link(path, pageLang(path, lang));
/** 同一页在另一种语言里的地址：那种语言没有这一页，就去它的首页 */
export const langHref = (pathname, target) => {
  const rel = stripLang(pathname);
  if (/\/404\/?$/.test(rel)) return link("/", target);
  return hasPage(target, rel) ? link(rel, target) : link("/", target);
};
/** 取某个对象在当前语言下的字段：先找 x[lang][key]，再找 x.en[key]（非中文的兜底），最后是中文 */
export const t = (x, key, lang) => {
  if (lang === "zh") return x[key];
  return x[lang]?.[key] ?? x.en?.[key] ?? x[key];
};

/** 这个教程站自己的仓库（反馈、源码） */
export const REPO = "https://github.com/nevertoday/xxd-orca";
/** Orca 官方文档：功能和用法以这里和 Orca 本身为准。官方文档只有英文 */
export const DOCS = "https://orca.dev/docs";
/** 官网（下载）和 Orca 的开源仓库（MIT，更新日志、提问题） */
export const SITE = "https://orca.dev";
export const SOURCE = "https://github.com/stablyai/orca";

// 新手入门：给会和 AI 聊天、刚开始用（或正打算用）Claude Code、Codex 这类智能体的人。三课，一条路走到底。
export const LESSONS = [
  { n: 1, slug: "1-first-agent", title: "装好 Orca，让第一个智能体开工", minutes: "20 分钟", sum: "下载、打开、新建一个练习项目，挑一个智能体，跟它说第一句话，在 Orca 里看到它做出来的名片", en: { title: "Install Orca and put your first agent to work", minutes: "20 minutes", sum: "Download it, open it, create a practice project, pick an agent, tell it what to do and see the card it builds right inside Orca" } },
  { n: 2, slug: "2-two-at-once", title: "同时开两个，各干各的", minutes: "15 分钟", sum: "再开一个工作区，让第二个智能体做另一件事；看懂侧边栏上的转圈、问号和对勾，一个快捷键在它们之间跳", en: { title: "Run two at once without them colliding", minutes: "15 minutes", sum: "Open a second workspace and give another agent a different job, read the spinner, question mark and check in the sidebar, and jump between them with one shortcut" } },
  { n: 3, slug: "3-check-and-keep", title: "看它改了什么，满意再收下", minutes: "15 分钟", sum: "打开改动对比，一行一行看它动了哪里；不满意就在那一行留句话发回去，满意了提交；用不上的工作区删掉", en: { title: "See what it changed and keep only what you like", minutes: "15 minutes", sum: "Open the diff and see exactly what it touched. Leave a note on a line and send it back, commit when you're happy, and delete the workspaces you don't need" } },
];
export const lessonHref = (s, lang = "zh") => link(`/start/${s.slug}/`, lang);

export const STEPS = [
  { n: 0, slug: "0-what", title: "Orca 是什么，适合谁", minutes: "读 5 分钟", ready: true, sum: "一个桌面 App：让好几个 AI 智能体同时干活，每件事有自己的一份项目副本。它不是模型，智能体和订阅都是你自己的", en: { title: "What Orca is and who it's for", minutes: "5-minute read", sum: "A desktop app that runs several AI agents side by side, each task in its own copy of the project. It isn't a model: the agents and subscriptions are yours" } },
  { n: 1, slug: "1-workspaces", title: "工作区：一件事一份副本", minutes: "15 分钟", ready: true, sum: "工作区背后是 git worktree：自己的文件夹、自己的分支。从哪里分出来、建的时候发生了什么、做完怎么删", en: { title: "Workspaces: one copy per task", minutes: "15 minutes", sum: "Behind a workspace is a git worktree with its own folder and branch. Where it branches from, what happens when you create one, and how to delete it when you're done" } },
  { n: 2, slug: "2-agents", title: "智能体：选谁、它在干嘛、它能做多少", minutes: "15 分钟", ready: true, sum: "Orca 认识哪些智能体，状态图标各是什么意思，默认的全自动权限意味着什么，退出了怎么一键重启", en: { title: "Agents: which one, what it's doing, how much it may do", minutes: "15 minutes", sum: "Which agents Orca knows, what each status glyph means, what the default full-autonomy launch means, and how to restart one that exited" } },
  { n: 3, slug: "3-chat-terminal", title: "聊天还是终端，窗口怎么摆", minutes: "10 分钟", ready: true, sum: "同一个智能体可以用聊天界面，也可以用原样的终端，对话还能在两边接着聊；标签页拖到边上就分屏", en: { title: "Chat or terminal, and arranging the window", minutes: "10 minutes", sum: "The same agent can run in Chat UI or as the raw terminal, and a conversation can continue in either. Drag a tab to an edge to split the pane" } },
  { n: 4, slug: "4-review", title: "审它的改动，再提交", minutes: "20 分钟", ready: true, sum: "改动对比怎么看，批注怎么攒成一批发回去，提交、推送、开 PR 都在 Orca 里做完", en: { title: "Review its changes, then commit", minutes: "20 minutes", sum: "How to read the diff, batch your notes and send them back, then commit, push and open a PR without leaving Orca" } },
  { n: 5, slug: "5-browser", title: "内置浏览器：让它看见网页", minutes: "10 分钟", ready: true, sum: "每个工作区有自己的浏览器标签页；点一下页面上的元素，就能把它交给智能体", en: { title: "The built-in browser: let it see the page", minutes: "10 minutes", sum: "Every workspace has its own browser tabs, and you can click an element on the page to hand it to the agent" } },
  { n: 6, slug: "6-away", title: "人不在电脑前的时候", minutes: "15 分钟", ready: true, sum: "做完了通知你，手机上看进度、回一句话；闲着的智能体自己休眠，关掉 Orca 再打开一切还在", en: { title: "When you're away from the desk", minutes: "15 minutes", sum: "Get notified when work finishes, check progress and reply from your phone. Idle agents sleep on their own, and everything is still there when you reopen Orca" } },
  { n: 7, slug: "7-further", title: "再往深走：远程、编排、自动化和 Bot", minutes: "读 10 分钟", ready: true, sum: "让智能体在另一台机器上跑，让一个智能体指挥几个，给一句话定个时间表，或者建一个能从别处叫得动的 Bot", en: { title: "Going further: remote machines, orchestration, automations and bots", minutes: "10-minute read", sum: "Run agents on another machine, let one agent direct several, put a prompt on a schedule, or create a bot you can call from elsewhere" } },
];
export const stepHref = (s, lang = "zh") => href(`/guide/${s.slug}/`, lang);

// How-to 每组的 id 只用来对上其他语言的翻译（src/l10n/<语言>/nav.json 的 howtoGroups）
export const HOWTO = [
  { id: "agents", group: "智能体", en: { group: "Agents" }, items: [
    { slug: "pick-agent", title: "换一个智能体，或者设个默认的", en: { title: "Switch agents or set a default" } },
    { slug: "ask-first", title: "让它动手之前先问你", en: { title: "Make an agent ask before it acts" } },
    { slug: "resume-session", title: "找回昨天聊到一半的对话", en: { title: "Pick up yesterday's conversation" } },
    { slug: "usage-limits", title: "看额度还剩多少", en: { title: "See how much of your limit is left" } },
    { slug: "house-rules", title: "给智能体立几条规矩", en: { title: "Give your agents a few house rules" } },
  ]},
  { id: "workspaces", group: "工作区", en: { group: "Workspaces" }, items: [
    { slug: "race-agents", title: "同一件事让三个智能体各做一遍", en: { title: "Race three agents on the same task" } },
    { slug: "jump-around", title: "一个快捷键跳到任何工作区", en: { title: "Jump to any workspace with one shortcut" } },
    { slug: "split-panes", title: "把终端、改动和网页并排放", en: { title: "Put the terminal, diff and browser side by side" } },
    { slug: "missing-files", title: "新工作区里少了依赖和 .env", en: { title: "A new workspace is missing dependencies and .env" } },
    { slug: "clean-up", title: "做完的工作区怎么收拾", en: { title: "Tidy up finished workspaces" } },
  ]},
  { id: "review", group: "看和收", en: { group: "Review and keep" }, items: [
    { slug: "second-opinion", title: "让另一个智能体挑一遍毛病", en: { title: "Have a second agent check the first one's work" } },
    { slug: "annotate-diff", title: "在它改的那一行上留意见", en: { title: "Leave a note on the exact line it changed" } },
    { slug: "commit-push", title: "提交、推送，开一个 PR", en: { title: "Commit, push and open a PR" } },
    { slug: "design-mode", title: "设计模式：指着网页上的按钮让它改", en: { title: "Design Mode: point at a button on the page and have it fixed" } },
    { slug: "drag-files", title: "把文件和截图拖给智能体", en: { title: "Drag files and screenshots to an agent" } },
  ]},
  { id: "away", group: "人不在电脑前", en: { group: "Away from the desk" }, items: [
    { slug: "notify-done", title: "它做完了叫你一声", en: { title: "Get pinged when an agent finishes" } },
    { slug: "phone", title: "用手机看进度、回一句话", en: { title: "Check progress and reply from your phone" } },
    { slug: "sleep-agents", title: "让闲着的智能体休眠", en: { title: "Let idle agents sleep" } },
    { slug: "slow-memory", title: "Orca 变卡、吃内存怎么办", en: { title: "When Orca gets slow or eats memory" } },
  ]},
  { id: "further", group: "再往深走", en: { group: "Going further" }, items: [
    { slug: "remote-machine", title: "让智能体在另一台电脑上跑", en: { title: "Run agents on another computer" } },
    { slug: "schedule-prompt", title: "给一句话定个时间表", en: { title: "Put a prompt on a schedule" } },
    { slug: "first-bot", title: "建你的第一个 Bot", en: { title: "Create your first bot" } },
    { slug: "bot-items", title: "看懂 Bot 的事项：哪件在等你", en: { title: "Keep track of what a bot is doing" } },
    { slug: "bot-many-projects", title: "一个 Bot 管好几摊事", en: { title: "Let one bot look after several projects" } },
    { slug: "bot-templates", title: "从模板建 Bot：挑一件现成的差事", en: { title: "Create a bot from a template" } },
    { slug: "bot-connectors", title: "让别人在 Slack 里叫得动你的 Bot", en: { title: "Let other people ask your bot from Slack" } },
  ]},
];
export const howtoHref = (slug, lang = "zh") => href(`/howto/${slug}/`, lang);

export const wikiHref = (slug, lang = "zh") => href(`/wiki/${slug}/`, lang);

// 正文里虚线标出的术语：悬停看一句话解释（Term 组件）。wiki: 对应的 Wiki 条目（src/data/wiki.js 的 slug）。
// 依据 Orca 官方文档（orca.dev/docs），出处跟着各自的 Wiki 条目走。tip 一句话说清楚，像朋友顺口解释。
// 键是本站正文里用的中文说法；Orca 中文界面上的字不一样时，以 App 的中文界面为准写进正文的加粗里（见 docs/MAINTAINING.md「界面名字」）。
export const GLOSSARY = {
  工作区: { tip: "给一件事单独准备的一份项目副本：自己的文件夹、自己的分支。在这里改的东西，不会出现在别的工作区里。", wiki: "workspace", en: { label: "workspace", tip: "A separate copy of your project for one task, with its own folder and branch. Edits made in one workspace don't show up in another." } },
  智能体: { tip: "Claude Code、Codex 这类能自己读文件、改文件、跑命令的 AI 帮手。Orca 不自带，用的是你自己装好、登录好的那个。", wiki: "agent", en: { label: "agent", tip: "An AI helper like Claude Code or Codex that reads files, edits them and runs commands on its own. Orca doesn't include one; it runs the one you installed and signed in to." } },
  项目: { tip: "你加进 Orca 的那个文件夹，通常是一个 Git 仓库。工作区都是从它分出来的。", wiki: "project", en: { label: "project", tip: "The folder you add to Orca, usually a Git repository. Every workspace branches off it." } },
  Git: { tip: "给文件夹记历史的工具：每次提交存一个版本，随时能回到以前。Orca 的工作区就建在它上面。", wiki: "git", en: { label: "Git", tip: "A tool that keeps a folder's history: each commit saves a version you can go back to. Orca's workspaces are built on it." } },
  分支: { tip: "同一个项目的一条平行的历史线。在分支上改东西，主线不受影响，改好了再合回去。", wiki: "git", en: { label: "branch", tip: "A parallel line of history in the same project. Changes on a branch leave the main line alone until you merge them back." } },
  基准分支: { tip: "新工作区默认从哪里分出来，通常是 origin/main，也就是项目的主线。", wiki: "base-ref", en: { label: "base ref", tip: "Where a new workspace branches from by default, usually origin/main, the project's main line." } },
  会话: { tip: "一个智能体在一个工作区里的一次对话。Orca 一直盯着它是在忙、在等你，还是已经做完。", wiki: "session", en: { label: "session", tip: "One conversation with one agent in one workspace. Orca keeps track of whether it's working, waiting for you, or done." } },
  状态图标: { tip: "标签页和侧边栏上的小记号：转圈是在忙，琥珀色问号是在等你，绿色是做完了，红点是出了问题。", wiki: "status", en: { label: "status glyph", tip: "The small mark on a tab or sidebar row: a spinner means working, an amber question mark means waiting for you, green means done, red means something went wrong." } },
  聊天界面: { tip: "像聊天软件一样和智能体对话的界面：上面是对话记录，下面是输入框。另一种用法是原样的终端。", wiki: "chat-terminal", en: { label: "Chat UI", tip: "A chat-style view of an agent: the transcript above, a composer below. The other way to run an agent is the raw terminal." } },
  终端: { tip: "打字下命令的黑窗口。智能体本来就是在终端里跑的程序，Orca 把它装进了标签页。", wiki: "chat-terminal", en: { label: "terminal", tip: "The text window where you type commands. Agents are programs that run in a terminal, and Orca puts that terminal in a tab." } },
  权限模式: { tip: "智能体动手之前要不要先问你。Orca 默认让它不问就做；想让它每次先问，可以改。", wiki: "permission-mode", en: { label: "permission mode", tip: "Whether an agent asks before it acts. By default Orca lets it act without asking, and you can change that." } },
  分屏: { tip: "把一个窗口分成几块，终端、改动对比、网页同时看。把标签页拖到边上就分出来了。", wiki: "tabs-panes", en: { label: "split pane", tip: "Dividing the window into panes so the terminal, the diff and a web page are visible together. Drag a tab to an edge to split." } },
  跳转面板: { tip: "按 Cmd+K（Windows、Linux 是 Ctrl+K）弹出来的搜索框，打几个字就跳到任何一个工作区或标签页。", wiki: "jump-palette", en: { label: "Jump Palette", tip: "The search box that opens with Cmd+K (Ctrl+K on Windows and Linux). Type a few letters to jump to any workspace or tab." } },
  改动对比: { tip: "把改之前和改之后放在一起，红色是删掉的，绿色是加上的。英文叫 diff。", wiki: "diff", en: { label: "diff", tip: "Before and after shown together: red for what was removed, green for what was added." } },
  批注: { tip: "在改动对比的某一行上留的一句意见（App 里叫「备注」）。可以攒几条，一次发回给智能体。", wiki: "annotate", en: { label: "annotation", tip: "A note you leave on one line of a diff. Collect several and send them back to the agent in one go." } },
  暂存: { tip: "提交之前先挑一下：把这次要收下的改动放进一个「待提交」的篮子。没放进去的，这次不提交。", wiki: "commit-push", en: { label: "staging", tip: "Choosing before you commit: putting the changes you want to keep this time into a to-be-committed basket. Anything left out isn't committed this time." } },
  提交: { tip: "把这一批改动存成一个版本，附一句说明。提交了才算收下，之后随时能回到这个版本。", wiki: "commit-push", en: { label: "commit", tip: "Saving a batch of changes as one version with a short message. Once committed it's kept, and you can always come back to it." } },
  推送: { tip: "把本机的提交传到 GitHub 这类网站上的仓库，别人才看得到，换台电脑也拿得到。", wiki: "commit-push", en: { label: "push", tip: "Uploading your local commits to the repository on a site like GitHub, so others can see them and you can get them on another computer." } },
  PR: { tip: "Pull Request：在 GitHub 上提的一份「请把这个分支的改动合进主线」的申请，大家可以先看、先讨论。", wiki: "pull-request", en: { label: "PR", tip: "A pull request: a proposal on GitHub to merge a branch's changes into the main line, which people can review and discuss first." } },
  通知: { tip: "智能体从忙变成闲的那一刻，Orca 弹系统通知、响一声，并在工作区上做个记号。", wiki: "notifications", en: { label: "notification", tip: "The moment an agent goes from working to idle, Orca shows a system notification, plays a sound and marks the workspace." } },
  "手机 App": { tip: "Orca 的手机伴侣（iOS、Android）。和电脑配对以后，在手机上看智能体的进度、回它的话。", wiki: "mobile", en: { label: "mobile app", tip: "Orca's companion app for iOS and Android. Pair it with your computer to watch agents and answer them from your phone." } },
  休眠: { tip: "后台闲着的智能体终端被 Orca 暂停，把内存让出来；你回到它那里时自动接着来。App 的中文界面里叫「智能体睡眠」。", wiki: "hibernation", en: { label: "hibernation", tip: "Orca pauses idle agent terminals in the background to free memory, and resumes them when you come back. The app calls it Agent sleep." } },
  会话历史: { tip: "右侧栏里的一个面板，列出以前和各个智能体的对话，挑一条就能接着聊。", wiki: "session-history", en: { label: "session history", tip: "A panel in the right sidebar listing past conversations with your agents. Pick one to continue it." } },
  内置浏览器: { tip: "Orca 里自带的浏览器标签页，跟着工作区走。智能体做的网页，就在旁边打开看。", wiki: "browser", en: { label: "built-in browser", tip: "A browser tab inside Orca that belongs to the workspace, so the page an agent built opens right next to it." } },
  设计模式: { tip: "官方文档里的叫法（Design Mode）：在内置浏览器里点一下页面上的元素，把它交给智能体，你只用说想怎么改。App 的工具栏上，这个工具叫「注释、抓取或绘制」。", wiki: "design-mode", en: { label: "Design Mode", tip: "The official docs' name for clicking an element in the built-in browser to hand it to the agent, so you only say what to change. In the app's toolbar the tool is called Annotate, grab or draw." } },
  共享路径: { tip: "依赖、缓存、.env 这类不进 Git 的文件夹和文件，Orca 可以从主文件夹带到每个新工作区里，不用重装、重配。", wiki: "shared-paths", en: { label: "shared paths", tip: "Folders and files Git ignores, like dependencies, caches and .env, that Orca can bring from the main checkout into each new workspace so you don't set them up again." } },
  SSH: { tip: "从这台电脑登录另一台电脑的常用办法。Orca 能通过它把工作区开在那台机器上。", wiki: "ways-to-run", en: { label: "SSH", tip: "The usual way to log in to another computer from this one. Orca can use it to create workspaces on that machine." } },
  "远程 Orca 服务器": { tip: "在另一台电脑上一直开着的 Orca。笔记本合上了，那边的智能体照样跑。", wiki: "ways-to-run", en: { label: "Remote Orca Server", tip: "Orca kept running on another computer, so agents there keep working after your laptop sleeps." } },
  自动化: { tip: "给一句提示词定个时间表，到点 Orca 自己开一个智能体去跑。", wiki: "automation", en: { label: "automation", tip: "A prompt on a schedule: when the time comes, Orca starts an agent to run it." } },
  Bot: { tip: "有名字、有记忆、有固定差事的智能体。可以在聊天里叫它，也可以从 Slack、GitHub、Linear 或定时叫它。", wiki: "bot", en: { label: "bot", tip: "An agent with a name, a memory and a standing job. Ask it in chat, from Slack, GitHub or Linear, or on a schedule." } },
  编排: { tip: "让一个智能体当协调人，把大任务拆开，派给几个各在自己工作区里的智能体，再把结果收回来。", wiki: "orchestration", en: { label: "orchestration", tip: "One agent acts as coordinator: it splits a big task, hands the parts to agents in their own workspaces and collects the results." } },
  "Orca CLI": { tip: "命令行里的 orca 命令。你在 Orca 里能点的事，智能体用它也能做：建工作区、开终端、操作浏览器。", wiki: "orca-cli", en: { label: "Orca CLI", tip: "The orca command. Anything you can click in Orca an agent can do with it: create workspaces, open terminals, drive the browser." } },
};

// 另外 8 种语言：src/l10n/<语言>/nav.json 的文字叠到各条目的 <语言>: {} 上（缺的键用英文），t(x, key, lang) 就能取到。
// 结构见 src/l10n/en/nav.json（scripts/l10n.mjs export 从上面的 en: {} 生成）。
for (const code of L10N_LANGS) {
  const n = load(code, "nav");
  if (!n) continue;
  for (const s of LESSONS) s[code] = overlay(s.en, n.lessons?.[s.slug]);
  for (const s of STEPS) s[code] = overlay(s.en, n.steps?.[s.slug]);
  HOWTO.forEach((g) => {
    g[code] = overlay(g.en, { group: n.howtoGroups?.[g.id] });
    for (const it of g.items) it[code] = overlay(it.en, { title: n.howto?.[it.slug] });
  });
  for (const [k, g] of Object.entries(GLOSSARY)) g[code] = overlay(g.en, n.glossary?.[k]);
}
/** How-to 拉平成一列；grp 是所在的组（组名用 t(h.grp, "group", lang) 取） */
export const HOWTO_FLAT = HOWTO.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group, groupEn: g.en.group, grp: g })));
/** 翻译模板（src/l10n/en/nav.json）：新手三课、完整教程每一步、How-to 的组名和标题、术语的名字和一句话解释 */
export const navTemplate = () => ({
  lessons: Object.fromEntries(LESSONS.map((s) => [s.slug, s.en])),
  steps: Object.fromEntries(STEPS.map((s) => [s.slug, s.en])),
  howtoGroups: Object.fromEntries(HOWTO.map((g) => [g.id, g.en.group])),
  howto: Object.fromEntries(HOWTO_FLAT.map((h) => [h.slug, h.en.title])),
  glossary: Object.fromEntries(Object.entries(GLOSSARY).map(([k, g]) => [k, g.en])),
});
/** 术语在某种语言里的名字和一句话解释（中文的名字就是键） */
export const termOf = (k, lang) => {
  const g = GLOSSARY[k];
  return lang === "zh" ? { label: k, tip: g.tip } : { label: t(g, "label", lang), tip: t(g, "tip", lang) };
};
