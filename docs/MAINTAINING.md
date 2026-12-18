# 维护说明

把 [Orca](https://orca.dev)（stablyai 做的开源桌面 App，让好几个 AI 智能体同时干活）讲给刚开始用 AI 改文件的人，也讲给已经在用、想弄明白的人，说人话。

五块内容：新手入门（三课）、完整教程（按顺序 0–7 步）、How-to（具体怎么做）、Wiki（这是什么）、常见问题。首页是 `src/views/Home.astro`：你是不是也这样 → 新手三课 → 用熟以后的几条路 → 适不适合 → 提问和讨论。

**本站是非官方学习站**，和 Orca 的开发团队没有关系。页脚、常见问题和 README 都要写明这一点，并链到官方文档。不用 Orca 的图标，不写成官方的口吻，不替官方说话。Orca 本身是 MIT 许可的开源软件。

- 站点骨架沿用 xxd-keyboard-maestro（`../xxd-keyboard-maestro`），那边一路来自 xxd-saily、xxd-grokbot、xxd-pstack 和小小东 VPS 教程站：同样的外壳、组件、搜索和写作规矩。
- 界面用 xxd-ui-kit（`public/xxd/` 里自带一份，不走 CDN）。
- 中英双语：中文在根路径，英文在 `/en/` 下，slug 相同，顶栏按钮切到对应页。改了一篇中文，**同一次提交里把英文版也改了**：
  - 正文：`src/pages/en/start/`、`src/pages/en/guide/`、`src/pages/en/howto/`（MDX，路径多一层 `../`；站内链接加 `/en`；`<Term k="中文键" />` 照原样，英文名在 `nav.js` 的 `GLOSSARY[k].en`）。
  - 数据：`nav.js` 各条目的 `en: {}`；Wiki 在 `src/data/wiki/a.js`、`b.js`、`c.js`，英文在同名的 `.en.js`；`faq.js` 和 `faq.en.js`（结构和条数要和中文一致）；`figs.js` 各图的 `en`；界面文字在 `src/data/ui.js` 的 zh / en 两份。
  - 改完数据或界面文字，跑 `node scripts/l10n.mjs export`，更新英文模板 `src/l10n/en/`（以后加语言时交给翻译的就是它）。
  - 强调：每页最多一处 `<mark>`（这页最要紧的一句），`<u>` 只给照做会失败的坑；英文页放在对应的那句上。
- **另外 8 种语言（繁體中文、日、韩、德、法、西、葡、俄）** 2026-12-18 起都是全站：界面文字、导航、Wiki、常见问题、图示、新手入门、完整教程和 How-to 都有本语言版。语言清单在 `nav.js` 的 `LANGS`（`full: true` 是全站）和 `src/l10n/load.js` 的 `L10N_LANGS`；语言菜单里原来的「中文」改叫「简体中文」。
  - 怎么翻的：Gemini 4 Hydrogen XHigh（`agy -p … --model gemini-4-hydrogen-xhigh`）一次一个文件，照 `docs/TRANSLATE.md`、`docs/l10n/glossary/<语言>.md`（术语表，每种语言翻别的之前先定）和 `docs/l10n/labels/<语言>.md`（按钮名对照表）翻；每个文件翻完跑 `l10n check` 和 `check-ui-labels`，没过的把报错交回给它改。然后每种语言三位 Claude 审读（数据、新手入门加完整教程、How-to）对照原文通读，直接改。
  - **繁體中文（`zh-hant`，网址 `/zh-hant/`）从简体中文原文转**，不是从英文翻；英文只当结构的参照。用词按台湾的说法。`l10n check` 对它不查「有汉字」，查有没有留着只有简体才用的字。`<Term k>` 的键仍是简体。
  - **按钮名照那种语言的 Orca 界面写**：Orca 自己有这 8 种语言的界面。`node scripts/orca-labels.mjs --ref v<版本>` 除了 `tools/orca-labels.json`（现在带 `langs`，每种语言一份；那种语言没翻的键用英文补），还生成 `docs/l10n/labels/<语言>.md`：英文页里加粗写到的每个名字，在中文界面和那种语言的界面里叫什么。`check-ui-labels` 对这 8 种语言只认那种语言的界面和 macOS 的三个系统名字；`src/l10n/<语言>/wiki.json`、`faq.json` 也查。日、韩、繁中每一处加粗都算名字，其余语言大写开头的加粗才算。Orca 升级改了按钮名：重新生成，`npm run check` 会报出 8 种语言里要改的地方。
  - 查不到的：写在 `<strong>` 里的界面文字（比如用量弹窗里的状态）和带数字的名字（「发送 3 条备注」）脚本不认，审读时人工对过界面文件，以后改到要再对。韩语里 `**+**` 后面紧跟助词渲染不出来，写成 `<strong>+</strong>`。
  - 英文改了以后：`node scripts/l10n.mjs export`，按 `git diff src/l10n/en` 和改过的 `src/pages/en/` 重翻对应的那几处，8 种一起改；中文改了，繁体跟着改。
  - 审读留下、还没定的：韩语桌面端「创建 PR」按钮实际是 `PR 만들기`（页面写的是界面文件里有的 `PR 생성`）；法语界面自己混用 jumeler / appairer；西语、葡语 设置 ▸ 智能体 里「已安装」那一栏的写法没有在 App 里点过；德语 How-to 标题「Einen Agenten vorher fragen lassen」有歧义。README 仍只有中文和英文两份。

```bash
npm install
npm run dev        # http://localhost:4470 ；用完关掉
npm run build      # 输出到 dist/
npm run check      # 构建以后跑：多语言、整站、界面名字、例子
node scripts/check-page.mjs <mdx 文件>…   # 写一页时先查这一页，不用构建
```

## 现在的状态

v1（2026-11-28）：新手入门三课、完整教程 0–7 步、20 篇 How-to、27 个 Wiki 条目和 22 条常见问题，中英文各一份。内容核对到 Orca 仓库 `aa7691f7`（2026-11-28，`package.json` 写的版本 1.4.214）和当天的官方文档。还没部署，仓库和域名也还没建（见「部署」）。

写完以后做过一轮独立的事实核对（六位核对者，照 `docs/FACTCHECK.md`，对着官方文档和 App 源码一句一句查，约 1250 处，改了约 55 处）。查出来最多的一类是「官方文档这么写，App 已经不是这样了」：批注发出去以后会从那一行消失、加批注的键是 `Cmd+Shift+A`、权限那一栏有新旧两种样子、浏览器里没有叫 Design Mode 的按钮、自动化在桌面 App 里建不成「停用的」。这些都记在 `docs/sources/README.md` 的对照表里，下次同步先看那张表。另外把中文页里 578 处界面名字和作者机器上装的 Orca 1.4.281（`/Applications/Orca.app` 里的 `zh-*.json`）逐个比过：除了带数字的「发送 N 条备注」和手机 App 的两个名字（桌面 App 里本来就没有），只有 1 处对不上（「创建起点」应为「创建来源」），已改。新手三课的每一步对着 App 源码查过，但没有在一台全新安装的机器上真人点过一遍，上线前值得找一位新手照着做一次。

`npm run release` 在部署前查 `src/pages`、`src/views`、`src/l10n` 里还有没有 `待写` 或 `TBD:`，有就停下并列出文件。

## 怎么改

- **站点结构**只在 `src/data/nav.js` 改：新手入门三课（`LESSONS`）、主线 8 步（`STEPS`）、How-to 清单（`HOWTO`）、术语解释（`GLOSSARY`）、本站仓库（`REPO`）、官方文档（`DOCS`）、官网（`SITE`）、Orca 的仓库（`SOURCE`）。
- **新手入门**每一课是 `src/pages/start/<n>-<slug>.mdx`，开头写 `layout: ../../layouts/Lesson.astro` 和 `lesson: n`。
- **主线教程**每一步是 `src/pages/guide/<n>-<slug>.mdx`，开头写 `layout: ../../layouts/Guide.astro` 和 `step: n`。
- **How-to** 是 `src/pages/howto/<slug>.mdx`（`layout: ../../layouts/HowTo.astro`，`slug` 要和 `HOWTO` 里一致，`step` 是相关的主线步骤，可以不写）。
- **Wiki** 和 **常见问题** 只改数据：`src/data/wiki/*.js`、`src/data/faq.js`。Wiki 条目可以带一张 `list` 表。`GLOSSARY` 的每个术语用 `wiki:` 指向一条 Wiki 条目；加了新条目，记得把对应术语指过去，并在 `wiki.js` 的 `WIKI_GROUPS` 里有它的分组。
- **教程组件**（在 MDX 里 import）：`Callout`（`ok` / `warn` / `no` / `tip`）、`Term`（术语，`k` 对应 `GLOSSARY`）、`Checkpoint`（可打勾的检查点）、`Quiz`（猜一猜，一道选择题）、`Q`（「卡住了？」里的一条）、`Tabs`（按系统或做法切换同一处内容）、`Copy`（带复制按钮的一段文字或命令）、`Cmd`（正文里一点就复制的命令）、`Reply`（示意 Orca 里出现的提示、智能体的回复）、`Shot`（配图）、`Annot`（带箭头和编号的截图）、`Fig`（图示）。
- **读者的学习记录**（2026-12 加的，全部只存在读者自己的浏览器里，网站没有后端）：
  - 只有一份数据：每个检查点勾了哪几条（`xxd-orca-check:<id>`）。「这一页做完了」是从它算出来的。检查点的 `id` 固定是 `lesson-<n>` 和 `guide-<n>`，侧栏、首页都按这个名字找，不要改。
  - 侧栏里做完的课和步骤，序号变成一个勾。读者亲手勾完一页的最后一条，检查点下面出「去下一课 / 下一步」的按钮。
  - 首页的大按钮：没来过是「新手从第 1 课开始」；来过以后，上次那页没做完就是「接着上次」，做完了就是它后面第一个没做完的。首页路线下面有一行小字「清掉我的学习记录」，有记录才出现，点两次才清。
  - 逻辑都在 `src/layouts/Site.astro` 末尾的脚本里，文字在 `ui.js` 的 `progress`。
- **可以改的空**：`Copy` 的 `code` 里用 `[[…]]` 括起来的字，页面上带虚线，读者可以点进去换成自己的话，复制到的是换过的整段；括号里写例子的字，不改就照它复制。只给「读者会拿去做自己的事」的那几个字留空（名字、规矩、时间），练习里要和后文对得上的字不要留。中英文同一个 `id` 的空个数要一样，`node scripts/check-slots.mjs` 会查（已经在 `npm run check` 里）。
- **卡住了，贴给智能体**：每一课、每一步、每篇 How-to 末尾自动带一个折叠块（`src/components/AskAgent.astro`），里面是一段写好的话：页面标题、地址、这一页的 `tldr`，请智能体先看做到了哪一步。文字在 `ui.js` 的 `askAgent`，所以每页的 `tldr` 要写成「这一页做成什么」。
- **翻页**：`site.css` 里一条 `@view-transition`（浏览器自带的跨页过渡，系统设了减少动态效果就没有），`Site.astro` 里一小段脚本让侧栏翻页后停在原来的位置。不认过渡的浏览器照旧整页切换。**不要加预取**（speculation rules、`rel=prefetch`）：试过，Cloudflare 对 Worker 托管的站一律拒绝预取请求（返回 503，响应头 `cf-speculation-refused: prefetch refused: disabled for worker requests`），只会白发请求。
- **整站的交互脚本**在 `public/site.js`（搜索、目录抽屉、学习进度、检查点、猜一猜、可以改的空）。它和 `site.css` 一样带内容指纹、缓存一小时，页面上要用的文字从 DOM 的 `data-*` 里读，所以文件里没有任何一种语言的字。
- **搜索**（⌘K）自动收录新手入门每一课、主线每一步、每篇 How-to、每个 Wiki 条目和每条常见问题，正文按小节做全文搜索。
- **界面文字**（顶栏、侧栏、首页、页面框架和组件里固定的字）只改 `src/data/ui.js`：中文、英文各一份。改完 `node scripts/l10n.mjs export`。
- How-to 新加一组，要给它一个 `id`。
- **UI Kit 升级**：在 xxd-ui-kit 里 `pnpm xxd sync <本目录>`，不要手改 `public/xxd/`。改完界面跑 `pnpm xxd doctor <本目录>`。

## 让新手学得进去的三样东西

这个站要让没写过代码的人也愿意往下做。靠的不是口号，是下面三样，改新手三课时别丢：

1. **三课做同一个小练习：一张自己的名片网页。** 第 1 课一个智能体把它做出来，第 2 课两个智能体同时给它加东西，第 3 课读者自己验收。练习用一个新建的空项目，做坏了也不心疼，和读者手上真正的项目分开。每一课前五分钟内，屏幕上就要出现一样看得见的东西。
2. **每课一道「猜一猜」**（`Quiz` 组件）：问读者刚学到的那一个判断，点一下马上知道对不对，答对了才显示解释。不考记忆，不设陷阱。完整教程的一步最多也放一道，How-to 不放。
3. **每课末尾的检查点 id 固定是 `lesson-1`、`lesson-2`、`lesson-3`。** 读者都勾上以后，首页那一课后面出现「做完了」，三课都做完有一句祝贺（`Home.astro` 和 `Site.astro` 的脚本读同一份本地存储）。改 id 会让读者已经点亮的进度消失。

每课还可以有一个「顺手玩一下」的小挑战，标明是可选的，不做也不影响下一课。

## 资料来源

本站写的每一条事实，都要能在官方找到出处：

1. **Orca 官方文档** [orca.dev/docs](https://orca.dev/docs)（只有英文）。源文件在 Orca 的仓库里，本地副本是 `docs/sources/raw/orca/docs/site/content/docs/**/*.mdx`，路径和网址一一对应（`model/worktrees.mdx` 就是 `orca.dev/docs/model/worktrees`）。Bots 那几页和「从 Conductor 迁移」仓库里没有源文件，抓成了纯文字放在 `docs/sources/raw/web/`。功能、选项、限制、快捷键都以这里为准。中英文页链同一篇。
2. **App 自己的界面字符串和源码**（同一个仓库，`docs/sources/raw/orca/src/`、`mobile/`）：按钮、菜单、设置项的名字照 App 屏幕上的字写，见下面「界面名字」。官方文档没写清的界面流程（比如添加项目的菜单里有哪几项），可以读源码确认，写成读者看得到的样子，不讲内部实现。
3. **仓库的 README 和 Releases**：支持哪些智能体、怎么安装、许可证。
4. **用的人的经验**（X 上的帖子和长文、访谈、博客）：整理在 `docs/COMMUNITY.md`，每条有出处。它们只当作「某人是这样用的」写进页面：写明是谁、附原帖链接、用自己的话讲，引原话不超过一句。它们从来不是功能或步骤的出处，页面里凡是讲 Orca 怎么动、按钮在哪，仍然只看上面三样。`COMMUNITY.md` 里标了「转述，待核」的不用；模型谁强谁弱、谁家更省额度这类几周就变的说法不写。2026-11-30 起用在：How-to 的「给智能体立几条规矩」「让另一个智能体挑一遍毛病」「同一件事让三个智能体各做一遍」，完整教程第 0 步，新手第 3 课，常见问题的两条。

- 原文副本只留在本地（`docs/sources/raw/`，`.gitignore` 里排除了）。读资料的笔记记在 `docs/sources/README.md`。
- 写进网站的内容一律用自己的话讲，引用原话一次不超过一句，并附官方那一页的链接。
- 资料里没写的行为、选项、数字，不写。拿不准就不写，或者写「以官方文档为准」并给链接。
- **官方文档比 App 旧的地方不少。** 2026-11-28 核对时，文档里的 `Add Repo`、`Create Workspace`、`Agent Permissions`、`Design Mode`、`Worktree Shared Paths` 这些叫法，在 App 的界面字符串里都找不到一模一样的。按钮名以 App 为准；文档描述的流程在 App 里确认不了时，按「它做什么」来写，不写具体的按钮名。
- 会变的东西（支持的智能体、默认快捷键、设置项的位置）以官方为准，变了就改 `data/` 或页面里对应的那一处。Orca 几乎每天发版。
- **别人的订阅和价格不写数字。** Orca 自己免费、开源（README 的原话）。Claude Code、Codex 这些智能体要各自的订阅，写「以各家官网为准」，不写价格、不比价、不教省钱的门道，不教多账号绕过额度（官方的账号切换功能照官方文档讲它是什么，不往这上面引）。
- **默认的全自动权限要讲明白。** Orca 默认给每个智能体带上「不用问就做」的启动参数。官方自己的提醒是：工作区是一份隔离的副本，不是安全沙箱，智能体仍然碰得到它那个进程能碰到的文件和网络。新手第 1 课就要用一个 `warn` 把这件事和「怎么改成先问我」说清楚，不吓人，也不轻描淡写。
- **不教削弱系统安全的做法**，不让读者把密钥、令牌贴进提示词或截图。Shell 命令只用官方文档里出现过的，或者明显安全的（`pwd`、`git status`）；不写 `sudo`，不写会删东西的命令。
- **遥测照官方说的讲**（`telemetry.mdx`）：收什么、不收什么、怎么关，附链接，不加评价。

## 同步

Orca 更新很快。每隔一阵、或者读者说哪里对不上了：

```bash
node scripts/sync-docs.mjs          # 更新本地的 Orca 仓库副本和线上才有的几页，列出新增、删除、改动的官方文档页，更新 docs/sources/official.json
git -C docs/sources/raw/orca fetch --depth 1 origin tag v1.4.312   # 换成最新正式版的标签（gh release view --repo stablyai/orca）
node scripts/orca-labels.mjs --ref v1.4.312   # 照正式版重新整理界面名字，更新 tools/orca-labels.json
npm run build && npm run check      # 多语言检查 + 整站检查（<mark>、站内链接和锚点、示意标题、占位字、分享大图）+ 界面名字 + 例子
node scripts/check-doc-links.mjs    # 联网查官方文档、官网和 Orca 仓库的链接打得开、文档页的 #锚点在线上页面里真的有
```

- `sync-docs` 列出的改动页面，对照 `docs/sources/README.md` 的「和本站的对应」表，改掉本站用到的地方，再提交 `official.json`。只想看本地副本和上次比有没有变：加 `--check`。
- `orca-labels` 以后，`npm run check` 里的界面名字检查会报出改了名的按钮，照新的改。
- 本站每页链了哪些官方页面：`node scripts/source-map.mjs --write` 重新数一遍，写进 `docs/sources/README.md`。

### 2026-12-05 同步

- 仓库副本更新到 `167e7b067`（`package.json` 仍写 1.4.214；发布渠道是 1.4.290），官方文档 69 页。界面名字全部对得上，没有改名的。
- Bot：新增两篇 How-to，`bot-templates`（从模板建 Bot）和 `bot-connectors`（接 Slack、GitHub、Linear、Google、Webhook，谁可以提问，怎么收回）。`first-bot`、第 7 步、Wiki 的 Bot 条目都加了指过去的话。内容全部出自官方 Bots 五页，**没有在 App 里实际建过模板 Bot、接过连接器**；Slack 那边的按钮名（Your App Configuration Tokens、Generate Token、Refresh Token、Open this thread in Orca）是官方文档的写法，不是 Orca 界面上的字，所以没加粗。两篇都没有截图。
- 照 `git diff aa7691f7 167e7b067 -- docs/site/content/docs` 把另外 16 页改动和本站对了一遍，改了三处：用量追踪现在读得到 Antigravity 和 Gemini；日志改成直接给文件夹路径（官方删了 Help → Open Logs）；发送反馈在侧边栏最下面的帮助菜单里，不在菜单栏。
- 还没写进本站、读者用得上的：Gemini 重新成为受支持的智能体；新的 MCP servers 页（设置里加一次，新会话都有）；内置浏览器在 macOS 和 Linux 上用不了通行密钥；`orca pair revoke` 从命令行收回远程访问。
- **线上文档和仓库里的文档不一样**：`check-doc-links` 查的是线上。这次线上少了 `model/orca-yaml` 一页（仓库里还有），`mobile` 页没有了 Access and trust、Revoke a phone 两节，`terminal` 页没有了 Resource Manager 一节，另有四个小节改了名。链接都改到了现在还在的地方（orca.yaml 指到 Worktrees 页的 Shared directories 一节，手机那两处指到 Pairing）。本站关于「配对的手机没有只读一档」和「怎么撤销一台手机」的说法还留着，但线上文档眼下找不到对应的小节，下次同步时对着 App 再核一遍。

### 2026-12-16 同步（只对了和两篇长文有关的部分）

- 仓库副本更新到 `a43c71268`，界面名字全部对得上。起因是把 Phil 和雪踏乌云的两篇长文融进来，记录在 `docs/COMMUNITY.md` 第七节。新增两篇 How-to：`bot-items`（看懂 Bot 的事项）和 `bot-many-projects`（一个 Bot 管好几摊事），依据是官方 Bots 页、App 的界面文字和 `src/main/bots/bot-preamble.ts`，**没有在 App 里实际走过一遍**，也没有截图。
- 顺着改掉两处过时的：全局搜索新装是 `Cmd+K`（老用户保留 `Cmd+J`，见 `definitions-core-1.ts` 和 `getLegacySearchBindings`，官方文档还没改）；首次安装的引导现在预选聊天界面，不再是终端。
- 界面名字改成照**最新正式版**（1.4.312）对：**设置 ▸ 代理** → **设置 ▸ 智能体**、**代理睡眠** → **智能体睡眠**、**新代理** → **新智能体** 等。入口换了位置的也重写了：默认智能体、清理工作区、上级工作区、新项目开在哪台服务器、对比里的网页预览、聊天界面的总默认。依据是正式版的界面字符串和仓库源码，没有在 App 里逐个点过。
- 界面名字检查以前会放过改了名的按钮：词表里有 `{{name}}` 这种纯占位的格式，什么字都套得上。现在占位只认数字。
- 源码里已经改、1.4.312 还没发布的名字，等正式版出来再跟：**智能体睡眠** → **让空闲智能体休眠**、**专注时抑制** → **聚焦时静音**、**Claude 用量轮询** → **检查 Claude 用量**、**粘贴和拖放的图片预览** → **窗格标题栏图片预览**。
- **还没做**：官方文档从 `167e7b067` 到这次改了 77 个文件，除了上面这些，其余没有逐页对。新增的页有 activity、plugins、multi-repo-projects、secrets-and-environment、wsl-hosts；连接器多了 Telegram 和 Discord，`bot-connectors` 还没写。

## 截图

全站目前只有「设计模式」那篇 How-to 有截图（2026-12-04，Orca 1.4.290，中文界面），图在 `public/img/design-mode/`，用 `Annot.astro` 加编号和箭头（坐标就是图片像素）。拍法：写一张不含任何真实信息的演示网页，本地起一个静态服务，`orca tab create --url … --split right --focus` 在 Orca 浏览器里打开，用 `orca computer click` 点工具栏和页面，`screencapture -l <窗口号>` 截整个窗口，**只裁出浏览器那一格**（侧栏里有真实的项目名，不能进图）。拍完关掉标签页、停掉服务。英文页用的是同一组中文界面的图，标注和说明是英文的，图下面有一句说明。Orca 改了界面以后照这个办法重拍。

## 界面名字

Orca 的界面有中文。所以**中文页照中文界面写，英文页照英文界面写**，一律加粗；读者照着屏幕找得到。

- `scripts/orca-labels.mjs` 从 Orca 源码里读界面字符串（桌面 App 和手机 App 的 `en.json`、`zh.json`），写进 `tools/orca-labels.json`（提交）。
- 查一个按钮在另一种语言里叫什么：`node scripts/orca-labels.mjs find "Add project"`（给中文也行）。同一句英文在界面不同地方可能有两种中文译法，拿不准时到 `locales/zh.json` 里按键名看它在哪个界面。
- `scripts/check-ui-labels.mjs`（`npm run check` 里跑）查页面和 Wiki、常见问题数据里的 `**加粗**`：
  - 英文页：以大写字母开头、不超过 8 个词、不以句号问号叹号结尾的加粗，当作界面名字查。
  - 中文页：每一处加粗都查，认中文界面的字，也认英文界面的字（中文界面里留着英文的，比如 **Bots**）。
  - 菜单路径（带 `▸`）拆开逐段查。
  - 对得上、套得上带 `{{…}}` 的格式、或者在脚本开头的 `ALLOW` 里，就算认识；不认识的逐条报 `文件:行`。
  - **所以 `**…**` 只给界面名字。** 要强调一句话、几个字，用 `<strong>`（不查）。
- `ALLOW` 是核对过、但 App 字符串里没有的名字（macOS 系统设置里的几项），每条写明出处。写手觉得它报错了一个真名字，写进报告，由维护的人核对后再加。
- 智能体的名字（Claude Code、Codex、Cursor）、Git、GitHub 是产品名，不加粗。
- 快捷键写成 `Cmd+J` 这样的代码，macOS 和 Windows / Linux 不一样时两个都给，或者用 `Tabs` 分开。默认键位以官方文档为准。

## 写作规矩（硬规矩）

- **界面上的名字照 App 屏幕上的字写，加粗**（见上）。菜单路径用 ▸：**设置 ▸ 代理**（中文界面里设置的那一栏叫「代理」，正文里说的还是智能体）。
- **本站自己的几个词**：
  - 「工作区」/ workspace：一件事的那份项目副本。官方文档多半叫 worktree，App 的界面两个词都有；本站正文统一说工作区，第一次出现时带一句「背后是 Git 的 worktree」，之后不再提，除非在讲 Git。
  - 「智能体」/ agent：Claude Code、Codex 这类。第一次出现时顺口解释成「能自己动手改文件的 AI」。不叫「代理」「机器人」。Bot 是 Orca 里另一样东西，原样写 Bot。
  - 「项目」/ project：加进 Orca 的那个文件夹。讲 Git 时才说「仓库」。
  - 「改动对比」/ diff。「提交」「推送」「分支」「PR」第一次出现都用 `Term`。
- 事实只写资料里有的（见上面「资料来源」）。
- 强调：每页最多一处 `<mark>`，放这页的核心那一句；`<u>` 只给照做会出错的坑。
- Orca 里出现的提示、智能体的回复，用 `Reply` 组件，标题写「示意」，不冒充真实截图。示意里不出现真实的姓名、邮箱、路径里的用户名、密钥。v1 不放真实截图（作者机器上的 Orca 里都是自己的项目）。
- 要读者照抄的文字（给智能体的一句话、一行命令）放进 `Copy` 或代码块。
- 中文页和 `/en/` 下的英文页一起改，讲的事实和结构保持一致。
- 第一次出现的站内术语用 `Term` 包起来，悬停有一句解释。
- 站内链接只链到页面，不链别的页面的小标题（小标题会改）；常见问题的 `/faq/#组-序号` 除外。
- MDX 正文里不能出现裸的 `<`、`{`、`}`：占位符写在代码里，比如 `` `<你的名字>` ``。

## 怎么写：像一个懂行的朋友，坐在旁边讲给你听

这套写法从 Grok Bot 站经 Saily、Keyboard Maestro 站沿用过来（2026-11-19 的读者反馈：切成电报的短句读着累）。参照凯文·凯利那种「抓住一个核心，用一个画面讲透」的写法：对话的口吻比说明书好学，故事比条目好记，意思连贯的长句比切碎的短句省力。

1. **一页一个核心。** 开头几句就把它说出来，最好落在读者自己的处境上。这一句用 `<mark>` 标出来，全页只这一处。
2. **先讲画面，再讲方法。** 用电脑前真会遇到的事讲成小故事：让 AI 改一个地方要等十分钟、两个 AI 改了同一个文件、它说改好了你却不知道改了哪。道理放在故事后面，一两句就够。
3. **让句子连起来。** 该用「因为」「所以」「可是」「其实」「比如」「于是」就用。长句短句交替，不机械地拆句。写完念出声，哪里卡住就改哪里。
4. **像说话，不像说明书。** 用「你」，用平常的口语。避开公文腔和翻译腔：进行、基于、用于、对……进行、以……的方式、相关、该（当「这个」用）。也别喊口号、别装熟：正文里不写「超简单」「爽翻」「赋能」「效率翻倍」，具体说它做了什么、替你省了什么。
5. **段与段之间有过渡。** 读者应该一直知道「为什么现在讲这个」。
6. **格式克制。** 列表只放真正并列的几样东西；加粗留给界面名字；Callout 一页一两个，只放真有用的提醒。「你应该看到」只用在界面会变化、读者需要确认自己没走错的地方。
7. **新词顺手解释。** 像朋友那样一句带过（「分支，就是同一个项目的一条平行的历史线」），不要一段里堆好几个新词。Git 的词尤其要这样：读者多半没学过 Git。
8. **收个尾。** 页末一两句：刚才学会了什么，下一步去哪。
9. **给智能体的话像平时说话。** 「帮我做一张个人名片网页，放我的名字、一句介绍和三个联系方式，做好了告诉我怎么打开看。」不用填空模板腔，各页的提示词不要一个句式。
10. **英文页同理。** Conversational, warm and plain. Contractions are fine. Vary sentence length. No corporate words (leverage, utilize, seamless, empower). No em dashes.

例子要照顾到各种读者，哪个国家的都行：学生、上班族、老师、家长、照顾父母的人、自由职业者、小店老板、找工作的人、写东西的人、做志愿者或社团的人。先讲痛点，再讲办法。Orca 是给项目文件夹用的，所以例子都是「一个文件夹里的东西」：一张名片网页、小店的价目表页面、课程笔记、社团的活动报名页、简历、一份旅行清单、家里的菜谱集。不写只有某个国家才有的东西，品牌只提官方文档自己提到的（Claude Code、Codex、Cursor、GitHub、Linear、Slack……）。每页已经用了哪种人、哪件事记在 `docs/EXAMPLES.md`，写新页先挑那里还没用过的；`npm run check` 里的 `scripts/check-examples.mjs` 拦品牌、只属于某个国家的例子和几页共用的套话。

每类页面的样子：

- **新手入门三课**（`src/pages/start/`，数据在 `nav.js` 的 `LESSONS`）：给会和 AI 聊天、刚开始让 AI 改文件的人。开头一个小场景，然后马上动手；只给一条路，别的做法放进页尾「不对怎么办」，按读者看到的现象写（「选了智能体，终端里说找不到命令」）；不出现没解释过的词；说清楚三课之外的都是「遇到了再查」。见上面「让新手学得进去的三样东西」。
- **完整教程**（`guide/`）：一个核心想法，配一个日常的例子，再把要点的操作讲清楚，最后「卡住了？」。
- **How-to**：一件具体的事。开头一句说做完你会得到什么，然后按「什么时候会遇到、怎么做、做完怎么确认」讲下去，写成连贯的话，不是几个填空。
- **Wiki**：保留「一句话 → 打个比方 → 在 Orca 里 → 常见误区」的结构，每一块都用说话的口吻写。

## 正文里的图示（`<Fig id="…" />`）

一张图讲清一个关系，放在最需要的那一节：两条路的对比、几步的顺序、哪一层、一个带几个。不是每节都配；同一页最多两张。

- **数据和文字**在 `src/data/figs.js`：每张图一个 id，`type` 选画法（compare、term、folder、anatomy、stack、flow、night、ladder、fan、tree），`base` 放和语言无关的部分（图标、命令、哪一步要你动手），`zh` / `en` 放文字。每种画法要哪些字段，看 `Fig.astro` 里对应的那段。
- **画法**在 `src/components/Fig.astro`，样式在 `public/site.css` 的「图示」一节。全部是 HTML + CSS：颜色、圆角用令牌，跟着亮暗、直角圆角、主色走；字能换行，正文栏窄了自动竖排（容器查询）。
- **动画**：进入视野后一步步亮起来，放两遍停在完整的样子，图下面出「再看一遍」。只动 opacity / transform；系统设了减少动效、或者没有脚本时直接显示完整的图。
- **图里的字**：一格一件事，短。不抄正文整句，也不喊卖点。界面上的名字照那种语言的 App 界面写。
- **新加一张**：先在 `figs.js` 写数据，再在中文页、`/en/` 页同一位置放 `<Fig id="…" />` 并 `import Fig`；`npm run build` 后亮色、暗色、手机宽度各看一眼。

## 反馈入口

每页末尾一行（`Feedback.astro`）：没看懂、照做不成，就到 GitHub 提（带好页面信息的 issue 模板：系统、Orca 版本、用的智能体、想做什么、实际发生了什么、试过什么），或者先翻常见问题。首页和常见问题页末尾是「提问和讨论」卡片（`Contact.astro`）；下面一行提醒发截图或终端文字之前，先去掉密钥、令牌和不想公开的项目内容。不放个人二维码。

## 部署

计划的地址：<https://orca.xiaoxiaodong.ai>　仓库：<https://github.com/nevertoday/xxd-orca>（网站 2026-11-30 首次部署，Worker `xxd-orca-site`；GitHub 仓库 2026-12-03 建好，公开，每页末尾的反馈链接指向它的 issue 页）。
Cloudflare Workers 静态资源，Worker 叫 `xxd-orca-site`，配置在 `wrangler.jsonc`（只走自定义域名，`workers_dev`、`preview_urls` 都关着）。更新：`npm run release`（构建、跑 `npm run check`、确认没有还空着的页和占位文字，都过了才 `wrangler deploy`；需要先 `npx wrangler login`）。

## 分享大图和标志

- 分享大图：样子在 `tools/og.html`（一张 HTML 海报：`?lang=zh` / `?lang=en` 是全站那张，`?kind=wiki&title=…&one=…&group=…` 是 Wiki 条目那张）。截哪些卡、填什么字在 `src/data/og.js`。`npm run og` 用 Chrome 截图，每张的指纹记在 `tools/og-manifest.json`，没变的不重截；`npm run check` 照指纹查过期。加了 Wiki 条目，或者改了条目名、一句话、分组，跑 `npm run og`，把 `public/og/` 和 `tools/og-manifest.json` 一起提交。
- 本站标志（`Site.astro` 里的 `site-mark` 和 `public/favicon.svg`）是几条并排的泳道：墨色方块里三条横线，每条线头上一个小方点，讲的是「几个智能体各走各的道」。和小小东其他站同一套笔法，故意不像 Orca 官方的图标。
- 配色要干净通透：画布接近白，卡片纯白，线和次要文字用 UI Kit 的 `--line`、`--muted`。不要灰米色底和偏棕的阴影。
