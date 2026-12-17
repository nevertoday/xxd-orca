// Wiki 条目（第 a 部分）。结构和写法见 ../wiki.js 开头的说明。英文在 a.en.js，slug 和顺序要一样。
export const WIKI_A = [
  // ---------- 基本概念 ----------
  {
    slug: "workspace", title: "工作区", group: "基本概念",
    one: "工作区是给一件事单独准备的一份项目副本：自己的文件夹、自己的分支、自己的智能体终端，在一个工作区里改的东西，不会出现在别的工作区里。",
    like: "像老师把同一份讲义复印了三份，发给三个同学各自写批注。谁也写不到别人那张纸上，原件还好好地收在抽屉里；最后挑写得最好的那份留下，另外两份扔掉也不心疼。工作区就是这样一份复印件，只是在上面写字的是智能体。",
    here: [
      "官方文档里它叫 worktree，因为背后用的是 Git 的 worktree。平常让 AI 改文件，大家挤在同一个文件夹里，一个还没改完，另一个就没法开工。Orca 的做法是每件事都在磁盘上另放一份项目副本，每份有自己的[分支](/wiki/git/)、自己的文件和自己的智能体终端，官方说==正因为这样，几个智能体同时干活才不会踩到彼此的文件==（[Worktrees](https://orca.dev/docs/model/worktrees#the-model)）。新建一个的时候，起个名字（不填的话 Orca 会用一种海洋生物给它起名），再选好从哪里分出来，通常就是[基准分支](/wiki/base-ref/)（[Your first 3-agent session](https://orca.dev/docs/first-session)）。对话框一提交就关了，副本在后台准备，侧边栏上看得到进度（[Worktrees](https://orca.dev/docs/model/worktrees#creation-runs-in-the-background)）。",
      "一个工作区从头到尾大致是这样走的：建出来，让智能体在里面干活，看它的[改动对比](/wiki/diff/)，满意了提交、推送，最后删掉。有一件事新手常被绊到：新工作区是一份干净的副本，依赖、缓存、`.env` 这类不进 Git 的东西不在里面，要靠[共享路径](/wiki/shared-paths/)带过去。这些都写在官方的 [Worktrees](https://orca.dev/docs/model/worktrees) 一页里。",
    ],
    myths: [
      "「智能体关在自己的工作区里，出不去，所以很安全。」不是这样。工作区隔开的是文件的改动，官方的原话是它是一份隔离的副本，不是安全沙箱，智能体仍然碰得到它那个进程能碰到的文件和网络（[Supported agents](https://orca.dev/docs/agents/supported)）。要不要让它先问你再动手，看[权限模式](/wiki/permission-mode/)。",
      "「删掉工作区，只是把它从侧边栏拿掉。」不止。删除会连那个文件夹、里面还没提交的改动和它的分支一起删，删之前会让你确认；Git 觉得分支上可能还有没合并的提交时，Orca 可以留着分支让你再看一眼（[Worktrees](https://orca.dev/docs/model/worktrees#the-model)）。没提交的改动会跟着文件夹一起没掉，想留下的，先提交、推送。",
    ],
    see: ["project", "base-ref", "shared-paths"],
    step: 1, howto: "race-agents",
  },
  {
    slug: "agent", title: "智能体", group: "基本概念",
    one: "智能体是能自己读文件、改文件、跑命令的 AI 帮手，比如 Claude Code、Codex；Orca 不自带，它启动的是你自己装好、登录好的那一个。",
    like: "Orca 像一间合用的工作室：桌子、灯、一个个隔间都备好了，可是来干活的师傅得你自己请，工钱也是你和师傅之间的事。工作室只管让几位师傅各有各的位置，谁在忙、谁在等你回话，你站在门口一眼看得到。",
    here: [
      "官方在介绍里专门写了一句「Not a model」：Orca 不是模型，它跑的是你已经在用的智能体，订阅也是你自己的（[What is Orca?](https://orca.dev/docs)）。各家怎么订、怎么登录，以各家官网为准。在一个新[工作区](/wiki/workspace/)里，终端一打开就有一个选智能体的下拉框，你选谁，Orca 就在这个工作区的文件夹里把谁的命令行程序启动起来（[Your first 3-agent session](https://orca.dev/docs/first-session)）。每启动一次，就是一个[会话](/wiki/session/)。",
      "选谁都行。官方说 Orca 能配合任何命令行智能体，因为那个下拉框做的只是在终端里启动一个程序；列表里预先配好了几十个，Claude Code、Codex、Cursor CLI、Grok、GitHub Copilot CLI、OpenCode 都在其中。配合的深浅不一样：Claude Code 和 Codex 是「深度整合」，能看用量、能换账号，别的多半是帮你把安装和启动配好（[Supported agents](https://orca.dev/docs/agents/supported)）。还有一件事要早点知道：Orca 默认让智能体不问就动手，这归[权限模式](/wiki/permission-mode/)管。",
    ],
    myths: [
      "「装了 Orca，就有 AI 可以用了。」还不行。Orca 自己不带模型，也不带智能体，你得先装好并登录一个，比如 Claude Code 或 Codex，Orca 才有东西可启动（[What is Orca?](https://orca.dev/docs)）。",
      "「我用的那个智能体不在列表里，就没法用。」能用。官方说任何命令行智能体都行，在终端里把它启动起来就是了。只是 Orca 不认识的程序不会有[状态图标](/wiki/status/)，你得自己点进去看它做到哪了（[Agents & sessions](https://orca.dev/docs/model/agents-sessions#state-indicators)）。",
    ],
    see: ["session", "permission-mode", "status"],
    step: 2, howto: "pick-agent",
  },
  {
    slug: "project", title: "项目", group: "基本概念",
    one: "项目就是你加进 Orca 的那个文件夹，通常是一个 Git 仓库；工作区都是从它分出来的。",
    like: "像文件柜上的一个抽屉，外面贴着名字：「小店价目表」「社团报名页」。拉开来，里面是一个个文件夹，每个装着正在办的一件事。抽屉只要装一次，里面的文件夹来来去去，办完一件抽走一个。",
    here: [
      "加项目从侧边栏的 **添加项目** 开始，菜单里有三条路：**浏览文件夹…** 选电脑上已有的文件夹，**从 URL 克隆…** 把网上的仓库拉下来，**创建新项目…** 从头建一个。官方文档里这个按钮还叫 Add Repo，是旧名字，以你屏幕上的为准。加进来以后，Orca 会读这个文件夹的 Git 状态，把默认分支记成[基准分支](/wiki/base-ref/)，以后每个新[工作区](/wiki/workspace/)默认都从它分出来（[Your first 3-agent session](https://orca.dev/docs/first-session)）。",
      "加好以后它就在侧边栏里了。侧边栏默认按项目分组：最上面一层是项目，展开是你正在用的工作区，要开新的，点项目名旁边的 **+**（[Worktrees](https://orca.dev/docs/model/worktrees#sidebar-layout)）。如果你加的是一个大文件夹，里面装着好几个 Git 仓库，Orca 可以把选中的仓库分开导入，也可以把它们归成一个项目组放在一起，这是官方 [Worktrees](https://orca.dev/docs/model/worktrees) 一页后半讲的内容，刚开始用不到。",
    ],
    myths: [
      "「把项目加进 Orca，文件就被搬到别处去了。」没有搬。官方的说法是让 Orca「指向」你电脑上的那个文件夹，它还在原来的地方；之后建的每个工作区，是 Orca 在它自己管的目录下另放的一份副本（[Your first 3-agent session](https://orca.dev/docs/first-session)）。",
      "「每做一件新的事，都要重新加一次项目。」不用。项目只加一次，之后每件事是在它下面新建一个工作区（[Your first 3-agent session](https://orca.dev/docs/first-session)）。",
    ],
    see: ["workspace", "git", "base-ref"],
    step: 1,
  },
  {
    slug: "git", title: "Git 和分支", group: "基本概念",
    one: "Git 是给文件夹记历史的工具：每次提交存下一个版本，分支是同一个项目里一条平行的历史线；Orca 的工作区就建在这两样东西上面。",
    like: "像写一份重要的东西时用的「另存为」。改之前先另存一份「方案二」，在那份上放开手改，原稿一个字不动；改得好就拿它替掉原稿，改砸了删掉就是。Git 做的是同一件事，只是不用你满桌面堆「最终版」「最终版2」，每个版本、每条线它都替你记着。",
    here: [
      "先认三个词就够了。被 Git 记着历史的文件夹叫仓库。把眼下这批改动存成一个版本、附一句说明，叫提交，以后随时能回到这个版本。分支是同一个仓库里的一条平行线：在分支上改东西，主线不受影响，改好了再合回去。主线通常叫 `main`；你会常看到的 `origin/main`，指的是放在 GitHub 这类网站上的那份仓库的主线。",
      "这些在 Orca 里你多半不用自己敲命令。每个[工作区](/wiki/workspace/)有自己的分支和自己的一份文件，建的时候 Orca 在后台替你把 Git 的活干了；看[改动对比](/wiki/diff/)、[提交和推送](/wiki/commit-push/)也都有按钮。可它没有把 Git 藏起来另搞一套：官方说每个工作区都是真正的 git worktree，你随时可以在里面开个终端，敲 `git status` 看一眼，Orca 下次刷新就跟上了（[Worktrees](https://orca.dev/docs/model/worktrees#using-plain-git)）。",
    ],
    myths: [
      "「不会 Git，就用不了 Orca。」日常的操作点按钮就行，可是提交、分支这几个词得懂。官方说得很直白，Orca 是给会看改动、在意提交的人设计的，不是一个不碰代码的工具（[What is Orca?](https://orca.dev/docs)）。好在要懂的就是上面那三个词，用几次就熟了。",
      "「智能体在分支上改坏了，我的主线也跟着坏。」不会。每个工作区有自己的分支和自己的文件，它改的是那一份（[Worktrees](https://orca.dev/docs/model/worktrees#the-model)）；你没把这条分支合回去，主线就还是原来的样子。",
    ],
    see: ["workspace", "base-ref", "commit-push"],
    step: 1,
  },
  {
    slug: "base-ref", title: "基准分支", group: "基本概念",
    one: "基准分支是新工作区默认从哪里分出来，通常是 origin/main，也就是项目的主线。",
    like: "像借同学的笔记抄一份，再接着往下写。你抄的是哪一天的版本，你的起点就是那天的内容。平时抄的都是全班公认的那份定稿，偶尔也会特意去抄某个同学还没交上去的那一版，因为你要接着他的往下做。",
    here: [
      "你把一个[项目](/wiki/project/)加进 Orca 的时候，它会读这个文件夹的 Git 状态，把默认分支记成基准分支。官方管它叫 base ref，说它是每个新工作区分出来的地方，通常是 `origin/main`，以后想换，可以在这个项目的设置里改（[Your first 3-agent session](https://orca.dev/docs/first-session)）。",
      "基准分支只是默认值。每次新建[工作区](/wiki/workspace/)，都可以在 **创建来源** 那里单独挑这一个从哪里开始：项目的基准分支（最快的一条路）、本机的另一条分支、某一次具体的提交，或者远程上已有的一条分支，Orca 会替你取下来。从别的分支开始，最常见的用处是那边有一份还在等人审的改动，你想接着它往下做（[Worktrees](https://orca.dev/docs/model/worktrees#start-from-picker)）。之后看[改动对比](/wiki/diff/)，比的也是这个起点。",
    ],
    myths: [
      "「基准分支定了，所有工作区都只能从主线开始。」不是。它只管默认从哪里分；新建工作区的时候，随时可以换成别的分支或某一次提交（[Worktrees](https://orca.dev/docs/model/worktrees#start-from-picker)）。",
      "「origin/main 就是我电脑上的 main。」差一点。`origin/main` 说的是远程那份仓库的主线，也就是 GitHub 这类网站上的那一份，和你本机的 `main` 是两回事。新建工作区时，Orca 在后台跑的就有一步 `git fetch`，去远程把新的取回来（[Worktrees](https://orca.dev/docs/model/worktrees#creation-runs-in-the-background)）。",
    ],
    see: ["workspace", "git", "pull-request"],
    step: 1,
  },
  {
    slug: "session", title: "会话", group: "基本概念",
    one: "会话是一个智能体在一个工作区的一个终端里跑的这一回；Orca 一直替你盯着它是在忙、在等你，还是已经停了。",
    like: "像打一通电话。拨出去，说着话，对方说「我弄好了，你看看」，然后挂断。挂了也不要紧，照着通话记录还能再打回去。Orca 就像一部会同时亮好几条线的电话，哪条线在通话、哪条线上的人正等你开口，都有灯。",
    here: [
      "官方的定义很短：一个命令行智能体，跑在一个[工作区](/wiki/workspace/)的一个终端里，就是一个会话。它走四步：你从下拉框里选一个智能体，Orca 把它启动起来；它干活，状态跟着变；它从忙变成闲的那一刻，Orca 发一条「做完了」的[通知](/wiki/notifications/)；最后程序退出（[Agents & sessions](https://orca.dev/docs/model/agents-sessions#session-lifecycle)）。这一路上它在哪一步，都写在[状态图标](/wiki/status/)上。",
      "退出不等于没了。智能体不管是正常退出还是崩了，标签页上都会出现一个 **重新启动**，点一下，同一个智能体就在同一个文件夹里又起来了（[Agents & sessions](https://orca.dev/docs/model/agents-sessions#restart-chip)）。隔了几天想接着聊，就去右侧栏的[会话历史](/wiki/session-history/)：那里列着各个智能体留在磁盘上的对话记录，挑一条让它恢复，Orca 会开一个新终端，回到原来的文件夹，接上原来那段对话（[Agent session history](https://orca.dev/docs/agents/session-history)）。",
    ],
    myths: [
      "「智能体退出了，刚才聊的就全没了。」没有丢。对话记录是各个智能体自己存在磁盘上的，Orca 的会话历史面板读的就是这些，找到那一条就能接着聊（[Agent session history](https://orca.dev/docs/agents/session-history)）。",
      "「一个工作区里只能有一个会话。」可以有好几个。官方说每个工作区有自己的一组智能体终端（[Worktrees](https://orca.dev/docs/model/worktrees#the-model)），再开一个智能体标签页，就是又一个会话。只是它们改的是同一份文件，想让两个智能体互不打扰，还是各开一个工作区。",
    ],
    see: ["status", "session-history", "notifications"],
    step: 2, howto: "resume-session",
  },
  {
    slug: "status", title: "状态图标", group: "基本概念",
    one: "状态图标是标签页和侧边栏上的小记号，让你不用一个个点进去，就知道每个智能体在忙、在等你、做完了，还是出了问题。",
    like: "像自助洗衣房里的一排洗衣机。你不用蹲在哪一台前面盯着滚筒，扫一眼面板上的灯就知道：这台还在转，那台洗完了，角落那台停在半路等人来处理。开着几个智能体的时候，侧边栏就是那一排灯。",
    here: [
      "智能体的标签页和侧边栏里工作区那一行，用的是同一套记号，一共六种，下面的表里都有（[Agents & sessions](https://orca.dev/docs/model/agents-sessions#state-indicators)）。其中最该留意的是琥珀色的问号：==它的意思是智能体停下来了，在等你批准一件事或者回答一个问题==，你不去看，它就一直停在那儿。侧边栏上「需要你」的计数，数的就是这个问号。",
      "Orca 怎么知道这些？官方说是从终端的标题和智能体自己发出的信号里读出来的，Claude Code、Codex 和另外几种智能体都会发。所以要是一个标签页上什么记号都没有，多半是 Orca 不认识里面跑的程序。官方的建议是从选智能体的下拉框启动它，不要自己手敲命令（[Agents & sessions](https://orca.dev/docs/model/agents-sessions)）。智能体从忙变成闲的那一刻，Orca 还会发一条[通知](/wiki/notifications/)，人不在屏幕前也知道。",
    ],
    listTitle: "六种记号",
    listHead: ["看到的", "意思"],
    list: [
      ["转圈", "在忙，正在干活"],
      ["琥珀色问号", "在等你：要你批准，或者有问题问你"],
      ["绿色对勾，或者侧边栏上的绿点", "做完了。侧边栏上的绿点也可能是会话还开着、只是暂时没动静"],
      ["红点", "卡住了、被打断了，或者失败了"],
      ["灰点", "闲着"],
      ["什么都没有", "普通终端，里面不是 Orca 认识的智能体"],
    ],
    myths: [
      "「变绿了，就是任务做对了。」绿色只说明它停手了，没说它做得对不对。对不对要你自己看：打开[改动对比](/wiki/diff/)，看它到底动了哪些地方（[Your first 3-agent session](https://orca.dev/docs/first-session)）。",
      "「标签页上没有图标，说明智能体挂了。」不是。出了问题是红点；什么都没有，是 Orca 把它当成了普通终端，没认出里面的智能体（[Agents & sessions](https://orca.dev/docs/model/agents-sessions#state-indicators)）。",
    ],
    see: ["session", "notifications", "permission-mode"],
    step: 2,
  },
  // ---------- 和它一起干活 ----------
  {
    slug: "chat-terminal", title: "聊天界面和终端", group: "和它一起干活",
    one: "同一个智能体有两种看法：聊天界面只给你看对话，终端把它打印的每一行都原样给你；两种都是正式支持的，可以按智能体分别选。",
    like: "像一家餐馆里的两种座位。坐大堂，菜做好了端上来，你只管吃；坐开放式厨房前的吧台，师傅切菜、颠锅、擦灶台，每个动作都在你眼前。菜是同一个厨房做的，区别只在你想看到多少。",
    here: [
      "聊天界面长得像聊天软件：上面是对话记录，下面是输入框，还有几样智能体的控制项。终端就是智能体本来的样子，Orca 的终端和 VS Code 用的是同一种（[Terminal](https://orca.dev/docs/terminal)）。官方是这样分的：聊天界面给你看对话，包括消息、它用了哪些工具、图片和文件链接；终端给你看它打印的一切，连每一行状态都在。聊天界面人人可用，第一次装 Orca 时引导里预先选好的就是它；早就在用的人，升级以后保持原来的选择。想换，到 **设置 ▸ 智能体**，**已安装** 列表里支持聊天的智能体，那一行有 **聊天** 和 **CLI** 两个选项，选 **CLI** 就是以后都开在终端里（[Chat UI](https://orca.dev/docs/agents/native-chat#choose-chat-or-cli)）。",
      "聊到一半想换一种看法也行。在开着的智能体标签页上点右键：聊天标签页上有 **在终端中继续**，终端标签页上有 **在聊天中继续**。在[会话历史](/wiki/session-history/)里，对应的是 **在新聊天中恢复** 和 **在新终端中恢复**，它们会开一个新标签页，带着这段对话的一份副本，原来的那份不动。官方也提醒，这几个动作要看智能体、看那段对话、看它跑在哪台机器上，不是每个会话都有（[Chat UI](https://orca.dev/docs/agents/native-chat#continue-a-conversation-in-chat-or-the-terminal)）。",
    ],
    myths: [
      "「聊天界面是给新手的简化版，正经干活还得用终端。」官方的原话是两种都完整支持。聊天界面的输入框里打 `/` 能用斜杠命令和技能，能换模型，主机支持的话还能附文件和图片；终端的长处是什么都不省略（[Chat UI](https://orca.dev/docs/agents/native-chat#composer)）。挑你看着舒服的那个。",
      "「在设置里把某个智能体改成聊天，正开着的那个终端会话也会跟着变。」不会。官方写明了改这个选项不会转换已经开着的会话，它只管之后新开的（[Chat UI](https://orca.dev/docs/agents/native-chat)）。想把眼前这段对话换过去，用上面说的 **在聊天中继续**。",
    ],
    see: ["tabs-panes", "session", "session-history"],
    step: 3,
  },
  {
    slug: "permission-mode", title: "权限模式", group: "和它一起干活",
    one: "权限模式管的是智能体动手之前要不要先问你；Orca 默认让它不问就做，想让它先问，可以在设置里改。",
    like: "像请师傅来家里修水管。你可以说「该换的零件直接换，不用一样样问我」，也可以说「动哪儿之前先跟我说一声」。前一种快，后一种稳。还有一点别忘了：你请他修的是厨房，可是家里别的房间的门并没有因此锁上。",
    here: [
      "先说默认是什么。Orca 启动每个它支持的智能体时，都预先带上了那个智能体「不用问就做」的启动参数，比如 Claude 的 `--dangerously-skip-permissions`、Codex 的 `--dangerously-bypass-approvals-and-sandbox`。官方的想法是让智能体在自己的[工作区](/wiki/workspace/)里一路做下去，不用每跑一条命令就停下来等你点头（[Agents & sessions](https://orca.dev/docs/model/agents-sessions#launch-defaults)）。可是官方在列出各家智能体的那一页写了提醒：==工作区是一份隔离的副本，不是安全沙箱==，智能体仍然碰得到它那个进程能碰到的文件和网络；除非你是有意信任这个智能体和这件事，否则建议改成先问（[Supported agents](https://orca.dev/docs/agents/supported)）。",
      "改的地方在 **设置 ▸ 智能体**。现在的界面上这一项叫 **权限**，早一点的配置里叫 **智能体权限**，以你屏幕上的为准。官方文档把两个选项叫 Yolo 和 Manual，App 里没有这两个名字：**完全访问** 就是默认的不问就做（文档说的 Yolo），**各智能体自己的设置**（文档说的 Manual）是 Orca 不再替它加那个参数，智能体照它自己的规矩来，通常就是动手前先问你。**请求批准** 只有叫 **权限** 的那一版才有，选了它，智能体在做还没被允许的改动和命令之前会先问你。菜单里还有一项 **替我批准**，界面上的说明是代你审核批准请求。后面这两项官方文档还没写到，用之前以界面为准。只想改某一个智能体，就展开它那一行改启动参数，旁边有按钮可以恢复成出厂的样子（[Agents & sessions](https://orca.dev/docs/model/agents-sessions#launch-defaults)）。",
    ],
    myths: [
      "「智能体只在自己的工作区里干活，所以让它不问就做也没什么风险。」工作区防的是几个智能体互相改乱文件，防不了别的。官方说得很清楚，它不是安全沙箱，智能体碰得到的文件和网络不止这个文件夹（[Supported agents](https://orca.dev/docs/agents/supported)）。练习用的空项目可以放手让它做，放着要紧东西的项目，先改成问你。",
      "「把总开关改了，所有智能体马上都会先问我。」有两处例外。这个开关只管之后新启动的智能体，已经在跑的不受影响；另外，你单独改过启动参数或环境变量的那个智能体，Orca 不去动它，免得把你自己写的命令冲掉（[Supported agents](https://orca.dev/docs/agents/supported#permissions-default)）。",
    ],
    see: ["agent", "workspace", "status"],
    step: 2, howto: "ask-first",
  },
];
