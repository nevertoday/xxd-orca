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
| Settings → Agents → Agent Permissions，Yolo / Manual | Agent permissions（智能体权限）；选项名以界面为准 |
| Worktree Shared Paths | 以界面为准，查不到就按功能描述 |

## 和本站的对应

本站每一页链了哪些官方页面，由 `node scripts/source-map.mjs --write` 从页面里的 orca.dev/docs 链接数出来，写在下面两行标记之间（中英文两页合在一起，不算 #锚点；两页链的不一样，它会提醒）。改了页面的链接，或者 `sync-docs` 报了改动的页面，重跑一遍，再按这张表找本站要改的地方。

<!-- source-map:start -->
<!-- source-map:end -->
