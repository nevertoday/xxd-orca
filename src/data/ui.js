// 界面文字：外壳、首页、各页面框架和组件里的固定文字，按语言一份。
// zh、en 写在这里（英文是另外 8 种语言的模板，`node scripts/l10n.mjs export` 把它写成 src/l10n/en/ui.json）；
// 另外 8 种语言在 src/l10n/<语言>/ui.json，结构和 en 一样，缺的键显示英文。
// {名字} 是占位，由 fmt() 换成值，翻译时原样保留。链接、网址、命令不放这里。
// 改了中文，同一次提交里把英文也改了，再跑一次 export。
import { isFull } from "./nav.js";
import { load, overlay, L10N_LANGS } from "../l10n/load.js";

const zh = {
  site: {
    brand: "Orca 新手教程", desc: "Orca 的非官方学习站：在一个窗口里让好几个 AI 智能体同时干活，各有各的工作区，互不覆盖。从装好它、让第一个智能体开工，到看懂它的改动、用手机盯进度，说人话。",
    skip: "跳到正文", menu: "打开目录", search: "搜索教程", searchPh: "搜课程、步骤、How-to、名词、问题……", searchEmpty: "没找到，换个词试试", look: "外观", lang: "语言",
    repo: "本教程的 GitHub 仓库", repoMore: "更多：Orca 官方文档和官网", repoDefault: "默认",
    repos: [["本教程", "教程的源码，有问题在这里提"], ["Orca 官方文档", "功能和用法以这里为准"], ["Orca 官网", "下载"]],
    navLabel: "网站目录", start: "开始", home: "首页", lessons: "新手入门：三课", main: "完整教程：想弄明白的人看", pending: "编写中", ref: "查资料", howto: "How-to：具体怎么做",
    wiki: "Wiki：这是什么", faq: "常见问题", toc: "本页", tocLabel: "本页目录", hintMain: "完整教程", hintLesson: "新手入门", hintFaq: "常见问题", section: "小节",
    docsLink: "官方文档",
    foot: "本站是 Orca 的非官方学习站，和 Orca 的开发团队没有关系。Orca 是开源软件（MIT 许可）。功能和用法以 {docs} 为准。教程源码和问题反馈在 {github}。",
    appearance: { cornersDesc: "关掉就是直角" },
  },
  home: {
    h1: "让好几个 AI 同时替你干活，还不打架",
    lead: ["Orca 是一个开源的桌面 App。你已经在用的 Claude Code、Codex 这类 AI 智能体，它帮你一次开好几个：每件事有自己的一份项目副本，各改各的，谁也盖不掉谁；谁在忙、谁在等你、谁做完了，一眼看得见；它改了什么，一行一行摆给你看。这个网站讲给刚开始用 AI 改文件的人，也讲给已经在用 Orca、想弄明白的人。", "这是非官方学习站", "，和 Orca 的开发团队没有关系；功能和用法以官方文档为准。"],
    cta: "新手从第 1 课开始", ctaHowto: "已经在用了？看 How-to",
    ctaNote: "三课做的是同一个小练习：一张你自己的名片网页。第 1 课让一个智能体把它做出来，第 2 课两个智能体同时给它加东西，第 3 课你来验收。不用自己写代码。",
    painH: "你是不是也这样",
    PAIN: [
      "让 AI 改一个地方，它一改就是十分钟。你只能干等，另一件想做的事排在后面。",
      "开了两个窗口让两个 AI 同时干活，结果它们改了同一个文件，一个把另一个的改动冲掉了。",
      "窗口开了五六个，哪个做完了、哪个停在那里等你点头，得一个一个切过去看。",
      "AI 说「改好了」。可它到底动了哪些文件、哪几行，你心里没数，又不敢直接用。",
      "想让两个不同的 AI 各做一版比一比，光是准备两份互不干扰的文件夹就够折腾。",
      "出去吃了顿饭，回来才发现它十分钟前就停下来问了你一句话，一直在等。",
    ],
    lessonsH: "新手只要三课",
    lessonsP: "按顺序看，一课十几二十分钟，跟着做就行。学完这三课，你就能让几个智能体同时干活，也看得懂它们交回来的东西；网站上别的内容，遇到了再查。",
    lessonsLabel: "新手入门：共 3 课", lessonDone: "做完了", lessonsAllDone: "三课都做完了。你已经能让几个智能体同时干活，也看得懂它们交回来的东西。接下来想知道什么，再查什么。",
    tracksH: "用熟以后看这里",
    tracksP: "用过几天以后，你会想知道它背后是怎么回事。完整教程按顺序分成 8 步，大致是三条路，挑你眼下用得上的那条看。",
    TRACKS: [
      ["Orca 是怎么转起来的", "工作区管「在哪儿改」，智能体管「谁来改」，聊天和终端是你跟它说话的两种方式。把这三样弄懂，界面上的东西你就都认得了。"],
      ["把它交回来的东西看明白", "改动对比怎么看，意见怎么留在那一行上发回去，网页做得对不对就在旁边打开看，看好了再提交。"],
      ["不守着它，和再往深走", "做完了让它叫你，人在外面用手机回一句话；用顺了，让它在另一台机器上跑，定时跑，或者建一个 Bot。"],
    ],
    tracksLabel: "完整教程里对应的步骤",
    stepLink: "第 {n} 步：{title}",
    pending: "编写中",
    fitH: "适不适合你", yesH: "适合", noH: "先不用",
    YES: [
      "你已经在用（或者正打算用）Claude Code、Codex 这类能自己改文件的 AI 智能体",
      "你常常想同时做两三件事，不想干等一个做完再开下一个",
      "你想看清楚 AI 到底改了什么，再决定要不要",
      "你愿意认识几个 Git 的词：提交、分支、推送。新手三课里用到的，都当场讲",
    ],
    NO: [
      "你只在网页里和 AI 聊天，从不让它动你电脑上的文件：Orca 帮不上忙",
      "你想要一个不用碰项目文件的工具：官方文档自己说了，Orca 不是这一类",
      "你一次只做一件小事，一个智能体就够用：直接用它，不用再套一层",
    ],
  },
  lesson: { eyebrow: "新手入门 · 第 {n} 课，共 {total} 课", prog: "进度：第 {n} 课，共 {total} 课", nav: "上一课和下一课", prev: "上一课", next: "下一课", title: "第 {n} 课：{title}", tldr: "一句话" },
  guide: { head: "第 {n} 步：{title}", eyebrow: "完整教程 · 第 {n} 步，共 {last} 步", prog: "进度：第 {n} 步，共 {last} 步", need: "要准备：", nav: "上一步和下一步", prev: "上一步", next: "下一步", pending: "下一步（编写中）", tldr: "一句话" },
  howto: { tldr: "一句话", for: "适用：", step: "完整教程第 {n} 步：", related: "同类文章", more: "「{group}」的其他文章" },
  howtoIndex: { h: "How-to：具体怎么做", p: "一篇只讲一件事。找到和你遇到的情况一样的那篇，照着做就行。" },
  faq: { h: "常见问题", p: ["第一次用 Orca 时最常冒出来的问题。没找到你的？到 ", " 提一个，或者按 ", " 搜索全站。"] },
  notFound: { h: "找不到这个页面", p: ["链接可能写错了，或者页面换了地址。可以按 ", " 搜索，或者从这里重新开始："], home: "首页", step0: "新手入门：第 1 课", howto: "How-to", faq: "常见问题" },
  wikiIndex: { h: "Wiki：这是什么", p1: "教程里出现的每个词，用大白话讲清楚。每篇第一句就是答案，想多了解再往下看。", p2: "不想看完整文章的话：教程正文里带虚线的词，鼠标停在上面就能看到一句话解释，点一下进到这里。" },
  wikiEntry: { like: "打个比方", here: "在 Orca 里", list: "清单", head: ["名字", "说人话"], myths: "常见误区", try: "动手操作：", step: "完整教程第 {n} 步：", see: "相关条目：", sep: "、" },
  callout: { ok: "你应该看到", warn: "注意", no: "别这样做", tip: "小提示" },
  checkpoint: { title: "做到这里，检查一下", done: "都勾上了，可以去下一步。" },
  quiz: { title: "猜一猜", right: "答对了。", wrong: "再想想，换一个试试。" },
  // titleSlots：这段话里有可以改的空时用的标题；slot：读屏软件念到一个空时说的话
  copy: { title: "复制下面这段", copy: "复制", titleSlots: "带虚线的地方可以先改成你自己的，再复制", slot: "可以改成你自己的话" },
  // 学习进度（只记在读者自己的浏览器里）：侧栏和首页的「做完了」、首页按钮「接着上次」、清掉记录
  progress: { done: "做完了", resume: "接着上次：{title}", next: "接着做：{title}", reset: "清掉我的学习记录", resetSure: "再点一次，确认清掉", resetDone: "记录已经清掉。" },
  // 每页末尾：卡住时复制给智能体的一段话。{title} 页面标题，{url} 页面地址，{tldr} 这一页开头的那句概括
  askAgent: {
    summary: "卡住了？让你的智能体帮你查",
    lead: "把下面这段话贴给 Orca 里的智能体。它会先看你做到了哪一步，再告诉你接下来怎么办。",
    title: "贴给智能体",
    // 这一页有检查点时，它的每一条会接在这句后面（Site.astro 的脚本加的），智能体不用打开网页也知道做完是什么样
    checks: "做完这一页，下面每一条都应该成立：",
    prompt: "我在照着一篇 Orca 教程做，卡住了。教程是《{title}》：{url}（打不开这个地址也没关系，按下面的信息判断）\n这一页要做成的事：{tldr}\n先不要改任何文件。请看一下我现在的项目和工作区，然后告诉我：我已经做到了哪一步，哪里和教程说的不一样，接下来我该做什么。判断不了的地方直接问我。",
  },
  cmd: { done: "已复制命令", label: "复制命令：{c}" },
  reply: { title: "示意：Orca 里大概是这样" },
  tabs: { label: "选择" },
  shot: { stamp: "截图于 {date}，界面以实际为准。" },
  annot: { stamp: "截图于 {date}，页面以实际为准。" },
  feedback: { lead: "这一页有没看懂、或者照做不成的地方？", gh: "到 GitHub 提出来", faq: ["，也可以先翻翻", "常见问题", "。"] },
  contact: {
    h: "提问和讨论",
    p: "卡在哪一步、哪里没写清楚，或者想分享你用 Orca 的办法，都欢迎到 GitHub 上提出来。问得多的，我会补进教程。",
    faq: ["问之前可以先看看", "常见问题", "，很多答案已经在那里了。"],
    btn: "到 GitHub 提问或讨论",
    x: "作者在 X 上",
    privacy: "发截图或终端里的文字之前，先把密钥、令牌、账号邮箱和不想公开的项目内容去掉。",
  },
};

const en = {
  site: {
    brand: "Orca for beginners", desc: "An unofficial guide to Orca: run several AI agents in one window, each in its own workspace so they never collide. From installing it and putting your first agent to work to reading its changes and checking in from your phone, in plain words.",
    skip: "Skip to content", menu: "Open menu", search: "Search the guide", searchPh: "Search lessons, steps, how-tos, terms, questions…", searchEmpty: "Nothing found. Try another word", look: "Appearance", lang: "Language",
    repo: "This guide on GitHub", repoMore: "More: the official Orca docs and website", repoDefault: "Default",
    // 三个链接：[名字, 一句说明]，顺序固定（本教程、官方 Wiki、官网）；地址和路径在 Site.astro，不翻
    repos: [["This guide", "Source for this guide; file issues here"], ["Orca docs", "The source of truth for features and how they work"], ["Orca website", "Download"]],
    navLabel: "Site navigation", start: "Start", home: "Home", lessons: "Beginner track: three lessons", main: "Full guide: to understand it", pending: "In progress", ref: "Reference", howto: "How-to: how exactly",
    wiki: "Wiki: what is it", faq: "FAQ", toc: "On this page", tocLabel: "On this page", hintMain: "Full guide", hintLesson: "Beginner track", hintFaq: "FAQ", section: "Section",
    // 页脚里 {docs} 那个链接上的字（官方 Wiki）；{docs} 和 {github} 会换成链接
    docsLink: "official docs",
    foot: "An unofficial guide to Orca, not affiliated with the team that builds it. Orca is open-source software under the MIT License. For features and how they work, the {docs} are the source of truth. Source and feedback for this guide are on {github}.",
    // 顶栏「外观」面板（UI Kit 的外观设置组）；中文、英文用 UI Kit 自带的文字，只换 cornersDesc
    appearance: {
      group: "Appearance", theme: "Theme", light: "Light", dark: "Dark", system: "System",
      corners: "Rounded corners", cornersDesc: "Off keeps every corner square",
      accent: "Accent", accentDesc: "Used for buttons, selection and focus",
    },
  },
  home: {
    h1: "Put several AIs to work at once, without them colliding",
    // lead：前半句、荧光笔那一句、后半句
    lead: ["Orca is an open-source desktop app. It takes the AI agents you already use, like Claude Code or Codex, and runs several of them at once: every task gets its own copy of the project, so no agent overwrites another's work. You can see at a glance who is working, who is waiting for you and who is done, and every change is laid out line by line. This site is for people who have just started letting AI edit files, and for people who already use Orca and want to understand it. ", "This is an unofficial guide", ", not affiliated with the team that builds Orca. For features and how they work, the official docs are the source of truth."],
    // cta：第 1 课的按钮；ctaHowto：How-to 的按钮
    cta: "New? Start with lesson 1", ctaHowto: "Already using it? The how-tos",
    ctaNote: "All three lessons build one small thing: a personal card page of your own. In lesson 1 one agent makes it, in lesson 2 two agents add to it at the same time, and in lesson 3 you review their work. You won't write any code yourself.",
    painH: "Sound familiar?",
    PAIN: [
      "You ask an AI to change one thing and it takes ten minutes. All you can do is wait, with the next job stuck behind it.",
      "You opened two windows so two AIs could work at once. They edited the same file and one wiped out the other's changes.",
      "With five or six windows open, you click through them one by one to find which is finished and which is sitting there waiting for your OK.",
      "The AI says it's done. Which files did it touch, and which lines? You're not sure, so you don't dare use it.",
      "You'd like two different AIs to each have a go so you can compare, but setting up two folders that don't interfere is a chore in itself.",
      "You went out for lunch and came back to find it stopped ten minutes in to ask you one question, and has been waiting ever since.",
    ],
    lessonsH: "Beginners need just three lessons",
    lessonsP: "Read them in order. Each takes fifteen or twenty minutes and you build as you go. After these three you can keep several agents working at once and make sense of what they hand back. Everything else on the site is there to look up when you need it.",
    lessonsLabel: "Beginner track: 3 lessons", lessonDone: "Done", lessonsAllDone: "All three lessons done. You can keep several agents working at once and make sense of what they hand back. From here, look things up as you need them.",
    tracksH: "Once you're comfortable",
    tracksP: "After a few days you'll want to know what's going on underneath. The full guide runs in 8 steps, roughly along three tracks. Start with whichever one you need right now.",
    // TRACKS：每个是 [标题, 说明]，图标、顺序和对应的教程步骤固定（views/Home.astro）
    TRACKS: [
      ["How Orca fits together", "Workspaces decide where changes happen, agents are who makes them, and chat and the terminal are two ways to talk to an agent. Understand those three and everything on screen makes sense."],
      ["Making sense of what comes back", "How to read a diff, leave a note on the exact line and send it back, open the page next to the agent to see if it's right, and commit once you're happy."],
      ["Not babysitting, and going further", "Have it ping you when it's done and answer from your phone while you're out. Later, run agents on another machine, on a schedule, or as a bot."],
    ],
    tracksLabel: "Matching steps in the full guide",
    // 每条路下面链到完整教程的一步：{n} 是第几步，{title} 是那一步的标题
    stepLink: "Step {n}: {title}",
    pending: "In progress",
    fitH: "Is it for you?", yesH: "Yes, if", noH: "Not yet, if",
    YES: [
      "You already use, or are about to use, an AI agent that edits files on its own, like Claude Code or Codex",
      "You often want two or three things done at once instead of waiting for one to finish",
      "You want to see exactly what the AI changed before you decide to keep it",
      "You're willing to meet a few Git words: commit, branch, push. The beginner lessons explain each one as it comes up",
    ],
    NO: [
      "You only chat with AI in a web page and never let it touch files on your computer. Orca has nothing to add",
      "You want a tool where you never deal with project files. The official docs say it themselves: Orca isn't that kind of tool",
      "You do one small thing at a time and one agent is plenty. Use it directly without another layer",
    ],
  },
  // 新手入门一课的页面框架
  lesson: { eyebrow: "Beginner track · lesson {n} of {total}", prog: "Progress: lesson {n} of {total}", nav: "Previous and next lesson", prev: "Previous", next: "Next", title: "Lesson {n}: {title}", tldr: "In one line" },
  // 完整教程一步的页面框架
  guide: { head: "Step {n}: {title}", eyebrow: "Full guide · step {n} of {last}", prog: "Progress: step {n} of {last}", need: "You need: ", nav: "Previous and next step", prev: "Previous", next: "Next", pending: "Next (in progress)", tldr: "In one line" },
  // How-to 一篇的页面框架
  howto: { tldr: "In one line", for: "For: ", step: "Full guide step {n}: ", related: "Related articles", more: "More in “{group}”" },
  howtoIndex: { h: "How-to: how exactly", p: "One task per article: find the one that matches your situation and follow it." },
  // p：链接「GitHub」前、⌘K 前、⌘K 后
  faq: { h: "FAQ", p: ["The questions that come up most when people first use Orca. Didn't find yours? Open one on ", ", or press ", " to search the whole site."] },
  // p：⌘K 前、⌘K 后
  notFound: { h: "Page not found", p: ["The link may be wrong, or the page has moved. Press ", " to search, or start again from here:"], home: "Home", step0: "Beginner track: lesson 1", howto: "How-to", faq: "FAQ" },
  wikiIndex: { h: "Wiki: what is it", p1: "Every term in the guide, explained in plain words. Each one starts with a single sentence; read on only if you want more.", p2: "Don't want the full article? Hover over any word with a dotted underline in the guide for a one-line explanation; click it to come here." },
  wikiEntry: { like: "An analogy", here: "In Orca", list: "List", head: ["Name", "In plain words"], myths: "Common misconceptions", try: "Try it: ", step: "Full guide step {n}: ", see: "Related: ", sep: ", " },
  // 正文里用到的组件
  callout: { ok: "You should see", warn: "Heads up", no: "Don't do this", tip: "Tip" },
  checkpoint: { title: "Before moving on, check", done: "All ticked. On to the next step." },
  // 猜一猜：一道选择题的标题、答对和答错时的一句话（答对的那句后面接着显示解释）
  quiz: { title: "Quick guess", right: "Right. ", wrong: "Not quite. Try another." },
  copy: { title: "Copy this", copy: "Copy", titleSlots: "Change the dashed parts to your own words, then copy", slot: "Editable: put your own words here" },
  progress: { done: "Done", resume: "Pick up where you left off: {title}", next: "Up next: {title}", reset: "Clear my progress", resetSure: "Click again to clear it", resetDone: "Progress cleared." },
  askAgent: {
    summary: "Stuck? Have your agent look into it",
    lead: "Paste this to an agent in Orca. It will work out how far you got, then tell you what to do next.",
    title: "Paste to your agent",
    checks: "When this page is done, each of these should be true:",
    prompt: "I'm following an Orca tutorial and I'm stuck. The page is \"{title}\": {url} (if you can't open it, go by what follows)\nWhat this page is meant to get done: {tldr}\nDon't change any files yet. Look at my project and workspace as they are now, then tell me which step I've reached, what differs from the tutorial, and what I should do next. If you can't tell, ask me.",
  },
  cmd: { done: "Command copied", label: "Copy command: {c}" },
  // 示意的标题：开头那个词（Illustration）scripts/check-site.mjs 用来认出示意，翻译时冒号前放这种语言的同义词
  reply: { title: "Illustration: roughly what Orca shows" },
  tabs: { label: "Choose" },
  shot: { stamp: "Screenshot {date}; the interface may have changed since." },
  annot: { stamp: "Screenshot {date}; the page may have changed since." },
  // 每页末尾一行：{lead} {gh 链接}{faq[0]}{faq[1] 链接}{faq[2]}
  feedback: { lead: "Something on this page unclear, or didn't work as written?", gh: "Bring it up on GitHub", faq: [". Or check the ", "FAQ", " first."] },
  // 首页、常见问题末尾的「提问和讨论」卡片
  contact: {
    h: "Questions and discussion",
    p: "Stuck on a step, found something unclear, or have a way of using Orca worth sharing? Bring it to GitHub. The questions that come up most get worked into the guide. Writing in your own language is fine.",
    faq: ["Before asking, check the ", "FAQ", ": many answers are already there."],
    btn: "Ask or discuss on GitHub",
    x: "The author is on X",
    privacy: "Before sending screenshots or terminal text, remove keys, tokens, account emails and any project content you don't want public.",
  },
  // 这种语言还不是全站时（只有首页和新手入门，其他页面链到英文版）替换上面对应的几句
  partial: {
    more: "More (in English)",
    main: "Full guide: 8 steps",
    hintMain: "Full guide (English)",
    hintFaq: "FAQ (English)",
    ctaHowto: "Already using it? The how-tos (English)",
    devNote: "The full guide is in English (and Chinese) for now. The three beginner lessons are in your language.",
  },
};

export const UI = { zh, en };

const cache = {};
/** 某种语言的界面文字：zh、en 直接用；另外 8 种按 en 的结构叠上 src/l10n/<语言>/ui.json，还不是全站的换上 partial 那几句 */
export function ui(lang) {
  if (UI[lang]) return UI[lang];
  if (!L10N_LANGS.includes(lang)) return UI.en;
  if (cache[lang]) return cache[lang];
  const u = overlay(UI.en, load(lang, "ui"));
  if (!isFull(lang)) {
    const p = u.partial;
    u.site = { ...u.site, main: p.main, hintMain: p.hintMain, hintFaq: p.hintFaq, more: p.more };
    u.home = { ...u.home, ctaHowto: p.ctaHowto };
  }
  return (cache[lang] = u);
}
