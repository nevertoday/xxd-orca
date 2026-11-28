// 正文里的图示（components/Fig.astro 画）。每张图一个 id，MDX 里写 <Fig id="…" />。
//   type：画法（compare 两条路对比、term 终端、folder 文件夹、anatomy 一句话拆成几块、stack 分层、
//         flow 几步流程、night 一夜、ladder 由强到弱、fan 几个模型挑刺、tree 一个带几个）
//   base：和语言无关的部分（图标、命令、哪一步要你开口……；term 的窗口标题写在 base.app）
//   zh / en：文字。以后加的语言在 src/l10n/<语言>/figs.json，结构和这里的 en 一样（模板由 node scripts/l10n.mjs export 生成）；
//   新手三课用到的图（LESSON_FIGS）还不是全站的语言也要有（l10n.mjs check 会查）。
// 每种画法要哪些字段，看 Fig.astro 里对应的那一段。
// 写图里的字：短，一格一件事；不重复正文的整句，也不重复「卖点」（见 docs/MAINTAINING.md）。
export const FIG_UI = {
  zh: { label: "图示", replay: "再看一遍" },
  en: { label: "Diagram", replay: "Replay" },
};

// 新手三课用到的图（每种语言都要有）
export const LESSON_FIGS = ["l1-chain", "l2-collide", "l2-status", "l3-review"];

export const FIGS = {
  // 第 1 课：你说、它做、你看，最后存一版
  "l1-chain": {
    type: "flow",
    base: { icons: ["FolderOpen", "Bot", "MessageSquare", "Eye", "Check"] },
    zh: {
      steps: [
        { t: "项目", d: "新建一个练习用的文件夹" },
        { t: "智能体", d: "你自己装好的那个 AI" },
        { t: "一句话", d: "告诉它做什么" },
        { t: "看结果", d: "就在旁边打开" },
        { t: "存一版", d: "满意了，提交一次" },
      ],
      loop: "哪里不顺眼，再说一句，它再改",
      cap: "这一课从左到右走一遍：你说，它做，你看",
    },
    en: {
      steps: [
        { t: "Project", d: "a new folder to practice in" },
        { t: "Agent", d: "the AI you installed" },
        { t: "One sentence", d: "tell it what to do" },
        { t: "Look", d: "open the result right beside it" },
        { t: "Save a version", d: "happy with it, commit once" },
      ],
      loop: "Not quite right? Say one more sentence and it revises",
      cap: "This lesson, left to right: you say, it does, you look",
    },
  },
  // 第 2 课：两个智能体挤一个文件夹，和各有一个工作区
  "l2-collide": {
    type: "compare",
    base: { a: { icons: ["Folder", "Users", "Pencil"] }, b: { icons: ["Copy", "User", "Pencil"] } },
    zh: {
      a: { who: "两个智能体，一个文件夹", steps: ["都在同一份文件里干活", "一个加深色模式，一个加新段落", "都改了同一个文件"], end: "后存的把先存的盖掉了" },
      b: { who: "一人一个工作区", steps: ["每件事有自己的一份副本", "一个加深色模式，一个加新段落", "各改各的那一份"], end: "两份改动都在，你挑着收" },
      cap: "同样两件事同时做，差别只在它们是不是各有一份文件",
    },
    en: {
      a: { who: "Two agents, one folder", steps: ["Both work in the same files", "One adds dark mode, one adds a section", "Both edit the same file"], end: "The later save wipes out the earlier one" },
      b: { who: "A workspace each", steps: ["Each task has its own copy", "One adds dark mode, one adds a section", "Each edits its own copy"], end: "Both changes survive, and you choose" },
      cap: "The same two jobs at the same time. The only difference is whether each has its own files",
    },
  },
  // 第 2 课：侧边栏上的记号各是什么意思
  "l2-status": {
    type: "stack",
    base: { icons: ["Loader", "CircleHelp", "CircleCheck", "CircleAlert", "Moon"], hi: 1 },
    zh: {
      layers: [
        { t: "转圈", d: "它在忙，不用管" },
        { t: "琥珀色问号", d: "它停下来等你：要你点头，或者问了你一句话" },
        { t: "绿色", d: "做完了，可以去看结果" },
        { t: "红点", d: "卡住了、被打断了，或者出错了" },
        { t: "灰点", d: "闲着，没在干活" },
      ],
      cap: "五个记号里，问号最要紧：它不等到你，就不往下走",
    },
    en: {
      layers: [
        { t: "Spinner", d: "It's working. Leave it alone" },
        { t: "Amber question mark", d: "It stopped for you: it needs your OK or asked a question" },
        { t: "Green", d: "Done. Go and look at the result" },
        { t: "Red dot", d: "Blocked, interrupted or failed" },
        { t: "Gray dot", d: "Idle, not doing anything" },
      ],
      cap: "Of the five, the question mark matters most: it won't move on until you answer",
    },
  },
  // 第 3 课：验收的一圈
  "l3-review": {
    type: "flow",
    base: { icons: ["Eye", "MessageSquarePlus", "Send", "Check"], gateAt: 3 },
    zh: {
      steps: [
        { t: "看改动", d: "红的是删掉的，绿的是加上的" },
        { t: "留意见", d: "写在不满意的那一行上" },
        { t: "发回去", d: "它照着意见再改" },
        { t: "提交", d: "满意了，存成一个版本" },
      ],
      gate: "你来定",
      loop: "还不满意，就再看、再留、再发一轮",
      cap: "收不收，最后那一下永远是你来按",
    },
    en: {
      steps: [
        { t: "Read the diff", d: "red was removed, green was added" },
        { t: "Leave a note", d: "on the line you don't like" },
        { t: "Send it back", d: "it revises from your notes" },
        { t: "Commit", d: "happy with it, save a version" },
      ],
      gate: "your call",
      loop: "Still not right? Read, note and send again",
      cap: "Whether to keep it is always your decision in the end",
    },
  },
  // 第 1 步：一个项目带几个工作区
  "g1-tree": {
    type: "tree",
    base: { rootIcon: "FolderOpen", kidIcon: "GitBranch" },
    zh: {
      root: { t: "项目", d: "你加进 Orca 的那个文件夹", tag: "主线" },
      kids: [{ t: "改价格", tag: "自己的分支" }, { t: "重排版式", tag: "自己的分支" }, { t: "加营业时间", tag: "自己的分支" }],
      note: "每个工作区有自己的文件夹和分支，从主线分出来，互相看不见对方的改动",
      cap: "一个项目可以同时带好几个工作区，一件事一个",
    },
    en: {
      root: { t: "Project", d: "the folder you added to Orca", tag: "main line" },
      kids: [{ t: "update-prices", tag: "own branch" }, { t: "new-layout", tag: "own branch" }, { t: "add-opening-hours", tag: "own branch" }],
      note: "Each workspace has its own folder and branch off the main line, and can't see the others' changes",
      cap: "One project can carry several workspaces at once, one per task",
    },
  },
  // 第 7 步：智能体可以在哪跑
  "g7-where": {
    type: "stack",
    base: { icons: ["Laptop", "Terminal", "Server", "Cloud"], hi: 0 },
    zh: {
      layers: [
        { t: "这台电脑", d: "默认就是这样。合上盖子，活就停了" },
        { t: "SSH 连过去的机器", d: "工作区开在那台机器上，窗口还在你面前" },
        { t: "远程 Orca 服务器", d: "那台机器上一直开着 Orca，你这边关了它照样跑" },
        { t: "按工作区开的云端机器", d: "一个工作区一台，用你自己的云账号" },
      ],
      cap: "从上往下，离你的笔记本越来越远，也越来越不怕你合上盖子",
    },
    en: {
      layers: [
        { t: "This computer", d: "The default. Close the lid and work stops" },
        { t: "A machine over SSH", d: "The workspace lives there while the window stays in front of you" },
        { t: "A Remote Orca Server", d: "Orca stays running on that machine and keeps going when you quit yours" },
        { t: "A cloud machine per workspace", d: "One per workspace, on your own cloud account" },
      ],
      cap: "Going down, further from your laptop and less bothered when you close the lid",
    },
  },
  // 第 0 步：哪样东西是谁的
  "g0-whose": {
    type: "stack",
    base: { icons: ["User", "Bot", "Copy", "Laptop"], hi: 2 },
    zh: {
      layers: [
        { t: "你", d: "说要做什么，最后决定收不收" },
        { t: "智能体", d: "你自己装好、登录好的，订阅也是你的" },
        { t: "Orca", d: "给每件事一份副本，替你启动智能体、盯着状态、摆出改动" },
        { t: "你的电脑", d: "默认一切都在这台机器上跑" },
      ],
      cap: "四层里只有中间这一层是 Orca：它不出智能体，也不出机器",
    },
    en: {
      layers: [
        { t: "You", d: "Say what to do, and decide what to keep" },
        { t: "The agent", d: "Installed and signed in by you, on your subscription" },
        { t: "Orca", d: "Gives each task a copy, starts your agent, watches its status and lays out the changes" },
        { t: "Your computer", d: "By default everything runs on this machine" },
      ],
      cap: "Only one of the four layers is Orca. It supplies neither the agent nor the machine",
    },
  },
  // 第 4 步：提交、推送、PR，各走到哪一步谁看得见
  "g4-ladder": {
    type: "ladder",
    base: { icons: ["Check", "Cloud", "Users"] },
    zh: {
      high: "只在你这台电脑上", low: "别人也看得到",
      rungs: [
        { t: "提交", d: "存成一个版本，还在你的电脑里" },
        { t: "推送", d: "传到网上的仓库，换台电脑也拿得到" },
        { t: "开 PR", d: "请别人看一看，同意了再合进主线" },
      ],
      cap: "三步是分开的：提交了不等于别人已经看到",
    },
    en: {
      high: "Only on your computer", low: "Others can see it",
      rungs: [
        { t: "Commit", d: "Saved as a version, still on your computer" },
        { t: "Push", d: "Uploaded to the online repository, reachable from any computer" },
        { t: "Open a PR", d: "Ask others to look, and merge into the main line once they agree" },
      ],
      cap: "Three separate steps: committing doesn't mean anyone else has seen it",
    },
  },
};
