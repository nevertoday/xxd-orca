# 资料来源笔记

规矩在 `docs/MAINTAINING.md` 的「资料来源」：事实只出自 Orca 官方文档；按钮名对照 App 自己的界面字符串；社区里的帖子只当作标明出处的经验。这里记读资料时的要点、本站哪页用到，和官方文档自己的毛病。

## 文件

- `official.json`（提交）：同步到的 Orca 提交、日期、版本，和每个官方文档页的指纹（键是 `orca.dev/docs/` 后面那段，首页是 `index`；`web: true` 的是仓库里没有源文件、从线上抓的）。`node scripts/sync-docs.mjs` 更新它。
- `raw/`（只在本地，不提交）：
  - `orca/`：stablyai/orca 仓库的浅克隆（MIT）。官方文档在 `docs/site/content/docs/`，界面字符串在 `src/renderer/src/i18n/locales/` 和 `mobile/src/i18n/locales/`，官方给智能体的技能说明在 `skill-guides/`。
  - `web/`：线上才有的几页（Bots 五页、从 Conductor 迁移），纯文字，第一行是网址，`# {#id} 标题` 里的 id 是线上的锚点。

## 版本

- 2026-11-28 同步：仓库 `aa7691f7`（`package.json` 版本 1.4.214），官方文档 61 页源文件 + 6 页线上页。作者机器上装的 Orca 是 1.4.281（发布渠道的版本号和仓库主线的不一样，以界面为准）。
- 平台：macOS（Apple 芯片和 Intel）、Windows、Linux；手机 App 有 iOS 和 Android（`install.mdx`、README）。

## 写的时候要记得的几条

- Orca 不是模型，也不带智能体：它启动的是你自己装好、登录好的 CLI（`index.mdx`「What Orca is not」）。
- 官方自己说它是给「已经靠写代码吃饭、想把 AI 当杠杆」的人设计的，会看改动、在意提交；想找不碰代码的工具，Orca 不是（`index.mdx`「Who it's for」）。本站对新手照实说，再把这些前提用大白话讲清楚。
- 每件事一个 git worktree：自己的分支、自己的文件、自己的智能体终端；删工作区会连目录带分支一起删（要确认）（`model/worktrees.mdx`）。
- 新工作区是一份干净的副本，不进 Git 的东西（依赖、缓存、`.env`）不在里面，有三种办法带过去（`model/worktrees.mdx`「Shared directories & gitignored files」、`model/orca-yaml.mdx`）。
- 不填名字时，Orca 用一种海洋生物给工作区起名（`first-session.mdx`）。新手课里可以当个小彩蛋提一句。
- 状态图标：转圈是在忙，琥珀色问号是等你，绿色对勾 / 绿点是做完，红点是卡住或失败，灰点是闲着，没有图标是普通终端（`model/agents-sessions.mdx`）。
- 默认启动参数是各家的「不用问就做」；官方的提醒是工作区不是安全沙箱（`agents/supported.mdx`、`model/agents-sessions.mdx`）。
- 聊天界面人人可用，新装默认是终端；每个智能体可以单独选（`agents/native-chat.mdx`）。
- 智能体从忙变闲时发通知；macOS 的程序坞图标上有未读数（`notifications.mdx`）。
- 自动更新默认跟稳定版（`install.mdx`）。Linux 上命令行叫 `orca-ide`，不是 `orca`。
- Bots 默认只有你自己叫得动；Bot 的新对话默认是 Full access（`bots/security`）。Bot 只有在它那台电脑醒着、联网时才干活。

## 官方文档和 App 对不上的地方

按钮名以 App 的界面字符串为准（`node scripts/orca-labels.mjs find "…"`）。2026-11-28 发现的：

| 官方文档写的 | App 里 |
| --- | --- |
| Add Repo | Add project（添加项目）；菜单里有 Browse folder…、Clone from URL…、Create new project… |
| Create Worktree / Create Workspace 对话框 | New workspace（新工作区）、Create workspace（创建工作区） |
| Settings → Agents → Agent Permissions，Yolo / Manual | Agent permissions（智能体权限），选项是 Approve for me（替我批准）、Full access（完全访问，就是文档说的 Yolo）、Each agent's own settings（各智能体自己的设置，就是文档说的 Manual）；新一点的界面这一栏叫 Permissions（权限），多一个 Ask for approval（请求批准）。Yolo mode 只在第一次打开时的引导里有 |
| Settings → Agents（中文） | 1.4.311 起中文界面叫「智能体」：设置 ▸ 智能体；右侧栏的 Agents、Agent Session History 是「智能体」「智能体会话历史」。更早的版本写作「代理」 |
| Worktree Shared Paths | Worktree shared paths（工作树共享路径），在设置里这个项目自己的那一页 |
| Generate with AI | Generate commit message with AI（使用 AI 生成提交信息） |
| Annotate AI Diff、Send to agent | 改动对比里的按钮是 Add note（添加备注）；发送是一个纸飞机图标，提示 Send notes to an agent（将笔记发送给智能体）。中文界面里备注 / 笔记 / 注释混用 |
| Stage Files | Stage All（全部暂存）；第一次推送显示 Publish Branch（发布分支） |
| Design Mode 开关 | 没有这个名字。浏览器工具栏的图标提示是 Annotate, grab or draw（注释、抓取或绘制），里面有 Annotate / Grab / Draw 三个工具 |
| Agent hibernation、Hibernate after | Agent sleep（代理睡眠）、Sleep after（睡眠等待时间），在 Settings ▸ Experimental |
| 手机配对：账号菜单里的配对码 | Settings ▸ Mobile ▸ Pair a phone ▸ Generate QR code；手机 App 里是 Pair a computer（配对电脑） |
| SSH 的 Add Target | Add host / Add SSH host |
| Parent workspace | Parent worktree（父工作树）；新建工作区的按钮是 Create（创建） |
| 每个智能体的 Chat \| CLI | 对得上（聊天 / CLI）；全局默认是 Open agents as（智能体打开方式），文档没提名字 |

权限那一栏有两种样子（读源码得知，没在运行的 App 里看过）：存过 `agentPermissionDefault` 的配置显示 Permissions 那一版（带 Ask for approval），新装的默认就是它；Agent permissions 是给更早的配置留的。页面里两种都提，让读者以屏幕为准。

## 和本站的对应

本站每一页链了哪些官方页面，由 `node scripts/source-map.mjs --write` 从页面里的 orca.dev/docs 链接数出来，写在下面两行标记之间（中英文两页合在一起，不算 #锚点；两页链的不一样，它会提醒）。改了页面的链接，或者 `sync-docs` 报了改动的页面，重跑一遍，再按这张表找本站要改的地方。

<!-- source-map:start -->
| 本站 | 链到的官方页面 |
| --- | --- |
| 第 1 课 装好 Orca，让第一个智能体开工 | `agents/claude-code`、`agents/codex`、`agents/supported`、`browser/overview`、`index`、`install`、`model/agents-sessions`、`troubleshooting` |
| 第 2 课 同时开两个，各干各的 | `first-session`、`model/agents-sessions`、`model/quick-open`、`model/tabs-panes-splits`、`model/worktrees`、`notifications`、`troubleshooting` |
| 第 3 课 看它改了什么，满意再收下 | `model/worktrees`、`review/annotate-ai-diff`、`review/commit-push`、`review/diff-viewer`、`settings`、`troubleshooting` |
| 0 Orca 是什么，适合谁 | `agents/supported`、`first-session`、`index`、`install` |
| 1 工作区：一件事一份副本 | `model/worktrees` |
| 2 智能体：选谁、它在干嘛、它能做多少 | `agents/claude-code`、`agents/codex`、`agents/cursor-cli`、`agents/supported`、`agents/usage-tracking`、`model/agents-sessions` |
| 3 聊天还是终端，窗口怎么摆 | `agents/native-chat`、`model/tabs-panes-splits`、`terminal` |
| 4 审它的改动，再提交 | `recipes/review-ai-diff`、`review/annotate-ai-diff`、`review/attribution`、`review/commit-push`、`review/diff-viewer`、`review/github` |
| 5 内置浏览器：让它看见网页 | `browser/design-mode`、`browser/overview`、`browser/profiles`、`recipes/design-mode-fix` |
| 6 人不在电脑前的时候 | `activity`、`agents/hibernation`、`bots`、`mobile`、`model/session-restore`、`notifications` |
| 7 再往深走：远程、编排、自动化和 Bot | `bots`、`bots/security`、`cli/automations`、`cli/computer-use`、`cli/orchestration`、`cli/overview`、`cli/skills`、`remote-servers`、`ssh`、`ways-to-run` |
| How-to 换一个智能体，或者设个默认的 | `agents/supported`、`first-session`、`model/quick-open`、`model/worktrees`、`settings` |
| How-to 让它动手之前先问你 | `agents/supported` |
| How-to 找回昨天聊到一半的对话 | `agents/native-chat`、`agents/session-history`、`model/session-restore` |
| How-to 看额度还剩多少 | `agents/usage-tracking`、`settings` |
| How-to 给智能体立几条规矩 | `agents/hooks-memory`、`model/worktrees` |
| How-to 同一件事让三个智能体各做一遍 | `model/agents-sessions`、`recipes/parallel-agents` |
| How-to 一个快捷键跳到任何工作区 | `model/quick-open` |
| How-to 把终端、改动和网页并排放 | `model/session-restore`、`model/tabs-panes-splits` |
| How-to 新工作区里少了依赖和 .env | `model/worktrees` |
| How-to 做完的工作区怎么收拾 | `model/worktrees` |
| How-to 让另一个智能体挑一遍毛病 | `model/quick-open` |
| How-to 在它改的那一行上留意见 | `recipes/review-ai-diff`、`review/annotate-ai-diff` |
| How-to 提交、推送，开一个 PR | `github-errors`、`review/commit-push`、`review/github` |
| How-to 设计模式：指着网页上的按钮让它改 | `browser/design-mode`、`recipes/design-mode-fix` |
| How-to 把文件和截图拖给智能体 | `editing/file-explorer`、`terminal` |
| How-to 它做完了叫你一声 | `activity`、`notifications` |
| How-to 用手机看进度、回一句话 | `android-apk`、`mobile` |
| How-to 让闲着的智能体休眠 | `agents/hibernation` |
| How-to Orca 变卡、吃内存怎么办 | `model/worktrees`、`terminal`、`troubleshooting` |
| How-to 让智能体在另一台电脑上跑 | `remote-servers`、`ways-to-run` |
| How-to 给一句话定个时间表 | `cli/automations` |
| How-to 建你的第一个 Bot | `bots`、`bots/security` |
| How-to 看懂 Bot 的事项：哪件在等你 | `bots` |
| How-to 一个 Bot 管好几摊事 | （没有） |
| How-to 从模板建 Bot：挑一件现成的差事 | `bots/import`、`bots/security`、`bots/use-cases` |
| How-to 让别人在 Slack 里叫得动你的 Bot | `bots/connectors`、`bots/security` |
| Wiki 工作区 | `agents/supported`、`first-session`、`model/worktrees` |
| Wiki 智能体 | `agents/supported`、`first-session`、`index`、`model/agents-sessions` |
| Wiki 项目 | `first-session`、`model/worktrees` |
| Wiki Git 和分支 | `index`、`model/worktrees` |
| Wiki 基准分支 | `first-session`、`model/worktrees` |
| Wiki 会话 | `agents/session-history`、`model/agents-sessions`、`model/worktrees` |
| Wiki 状态图标 | `first-session`、`model/agents-sessions` |
| Wiki 聊天界面和终端 | `agents/native-chat`、`terminal` |
| Wiki 权限模式 | `agents/supported`、`model/agents-sessions` |
| Wiki 标签页和分屏 | `model/tabs-panes-splits` |
| Wiki 跳转面板 | `model/quick-open`、`model/worktrees`、`recipes/jump-worktrees` |
| Wiki 共享路径 | `model/worktrees` |
| Wiki 改动对比 | `recipes/review-ai-diff`、`review/diff-viewer` |
| Wiki 批注 | `recipes/review-ai-diff`、`review/annotate-ai-diff` |
| Wiki 提交和推送 | `review/commit-push` |
| Wiki PR | `recipes/jump-worktrees`、`review/commit-push`、`review/github` |
| Wiki 内置浏览器 | `browser/overview`、`browser/profiles` |
| Wiki 设计模式 | `browser/design-mode`、`recipes/design-mode-fix` |
| Wiki 通知 | `activity`、`notifications` |
| Wiki 手机 App | `android-apk`、`mobile` |
| Wiki 休眠 | `agents/hibernation` |
| Wiki 会话历史 | `agents/session-history`、`model/session-restore` |
| Wiki 在哪台机器上跑 | `remote-servers`、`ssh`、`ways-to-run` |
| Wiki 自动化 | `cli/automations`、`ssh` |
| Wiki Bot | `bots`、`bots/connectors`、`bots/security`、`bots/use-cases` |
| Wiki 编排 | `cli/orchestration`、`recipes/parallel-agents` |
| Wiki Orca CLI | `cli/overview`、`cli/reference`、`cli/skills`、`install` |
| 常见问题 | `agents/hibernation`、`agents/supported`、`index`、`install`、`mobile`、`model/session-restore`、`model/worktrees`、`settings`、`telemetry`、`troubleshooting`、`ways-to-run` |
<!-- source-map:end -->
