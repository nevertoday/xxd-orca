// Wiki 条目（第 b 部分）。结构和写法见 ../wiki.js 开头的说明。英文在 b.en.js，slug 和顺序要一样。
export const WIKI_B = [
  // ---------- 和它一起干活 ----------
  {
    slug: "tabs-panes", title: "标签页和分屏", group: "和它一起干活",
    one: "一个标签页装一样东西（终端、文件、网页、改动对比），分屏是把窗口切成几块同时看；每个工作区都记着自己的那套摆法。",
    like: "像一张摊开的书桌。左边是正在写的作业，右边摊着课本，上角压着一张待办清单，三样东西一抬眼都看得到，不用收起一样才能看另一样。换一门功课就换一张桌子；等你回到原来那张，东西还在上次放的位置，连翻到第几页都没动。",
    here: [
      "官方的说法是，一个标签页只装一样东西：一个终端、一个打开的文件、一个浏览器、一份[改动对比](/wiki/diff/)，或者一个 PR。想同时看两样，就抓住一个标签页往一块区域的边上拖：拖到右边缘，左右分开；拖到下边缘，上下分开。分出来的还能再分，所以可以左边放智能体的终端，右上放改动对比，右下放[内置浏览器](/wiki/browser/)，三样同时在眼前（[Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits#split-panes)）。终端标签页还有一种分法，是在标签页里面再分：它的菜单里有 **向右拆分终端** 和 **向下拆分终端**。",
      "分好以后，分界线停在你放的地方，拉大拉小窗口也不会把布局打乱。更省心的是，==每个工作区有自己的一套标签页和分屏，切换工作区时整套一起换==，浏览器、终端、改动对比都回到你离开时的样子（[Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits#tab-groups-across-worktrees)）。标签页多了，可以用按键切：新装的 Orca 默认是 `Cmd+Shift+]` 和 `Cmd+Shift+[` 切到下一个、上一个（Windows 和 Linux 把 `Cmd` 换成 `Ctrl`），`Ctrl+Tab` 回到刚才用过的那个，想改就到 **设置 ▸ 快捷键**。",
    ],
    myths: [
      "「分一次屏，就是又开了一个智能体。」不是。分屏是把已经开着的标签页拖到边上，换个地方摆，里面跑的东西还是原来那个（[Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits#split-panes)）。想多一个智能体，是另开一个智能体标签页，或者另建一个[工作区](/wiki/workspace/)。",
      "「在这个工作区里摆好的分屏，切到别的工作区再回来就乱了。」不会。官方写的是每个工作区拥有自己的标签页布局，分界线的位置也按工作区存着，切回来就是你离开时的样子（[Tabs, panes & split layouts](https://orca.dev/docs/model/tabs-panes-splits#pinned-boundaries)）。",
    ],
    see: ["chat-terminal", "jump-palette", "browser"],
    step: 3, howto: "split-panes",
  },
  {
    slug: "jump-palette", title: "跳转面板", group: "和它一起干活",
    one: "跳转面板是按 Cmd+J（Windows、Linux 是 Ctrl+Shift+J）弹出来的搜索框，打几个字再回车，人就到了你要的那个工作区或标签页。",
    like: "像在手机通讯录里找人。存了三百个号码，你不会从第一个往下翻，而是在搜索框里打一两个字，名字就出来了。还没打字的时候，最上面排的是最近联系过的几位，多半你要找的就在里面。",
    here: [
      "官方说得很实在：工作区多到一只手数不过来以后，最慢的那一步就成了「我要的那个在哪」。按 `Cmd+J`（Windows、Linux 是 `Ctrl+Shift+J`），或者点侧边栏顶上的 **搜索**，面板就出来了。什么都不打的时候，最上面是 **最近的聊天和终端**，最多六条，等你回话的排最前，然后是做完的、闲着的，每条带着和标签页上一样的[状态图标](/wiki/status/)，按 `Cmd+1` 到 `Cmd+6`（Windows、Linux 是 `Ctrl+1` 到 `Ctrl+6`）直接过去；再往下是最近用过的工作区。开始打字以后，它会在所有[工作区](/wiki/workspace/)和打开的标签页里一起找，连 PR 的标题和编号（比如 `#123`）也认（[Quick Open & Jump Palette](https://orca.dev/docs/model/quick-open)）。",
      "结果太多的时候，在面板里按 `Tab`，可以只看某一台机器或某几个项目的；这个筛选是临时的，面板一关就还原。要是打的名字哪个工作区都对不上，面板还会多出一行，用你打的这几个字新建一个工作区；有对得上的结果时，回车仍然是跳过去，不会误建。Orca 里另外还有两个搜索框，找的东西不一样，下面的表里放在一起看。几个快捷键都能在 **设置 ▸ 快捷键** 里改。十来个工作区怎么来回走，官方有一篇短的 [Jump between 10 worktrees](https://orca.dev/docs/recipes/jump-worktrees)。",
    ],
    listTitle: "三个搜索框，各找各的",
    listHead: ["怎么打开", "找什么"],
    list: [
      ["`Cmd+J`（Windows、Linux 是 `Ctrl+Shift+J`）", "跳转面板：所有工作区、打开的标签页、最近的聊天和终端"],
      ["`Cmd+P`（官方文档只写了 macOS 的键）", "Quick Open：当前这个工作区里的文件，选中就在新的编辑器标签页里打开"],
      ["标签栏上的 **+**", "新标签页的输入框：打开的标签页、文件、网址、智能体，一个框里都能找"],
    ],
    myths: [
      "「被侧边栏的筛选藏起来的工作区，跳转面板里也找不到。」打字就找得到。官方写明，只是被侧边栏那几个「隐藏」开关藏起来的工作区，一输入关键词仍然能搜到；它保留的是侧边栏当前选的机器和项目范围，想放宽就按 `Tab` 调（[Worktrees](https://orca.dev/docs/model/worktrees#sidebar-layout)）。",
      "「Cmd+J 是用来找文件的。」找文件是另一个：`Cmd+P` 的 Quick Open 只在当前工作区里搜文件。跳转面板管的是「去哪个工作区、哪个标签页」（[Quick Open & Jump Palette](https://orca.dev/docs/model/quick-open)）。",
    ],
    see: ["workspace", "tabs-panes", "status"],
    step: 3, howto: "jump-around",
  },
  {
    slug: "shared-paths", title: "共享路径", group: "和它一起干活",
    one: "共享路径是你列给 Orca 的一张单子：依赖、缓存、.env 这类不进 Git 的东西，每次新建工作区时从主文件夹带过去，不用重装重配。",
    like: "接着复印讲义的那个画面说：复印机只印得出讲义上印着的字，夹在原件里的那张便利贴、别在封面上的一把钥匙，是印不出来的。共享路径就是你事先交代的一句话：「每发一份复印件，把这几样也带上。」带的办法有两种，一种是大家共用抽屉里的那一份，一种是每人各拿一份自己的。",
    here: [
      "新建的[工作区](/wiki/workspace/)是一份干净的副本。干净的意思是，只有 Git 记着的文件在里面；你特意叫 Git 不要记的那些（装好的依赖、缓存、写着本机密码的 `.env`）都不在，官方的原话是它们会一直缺着，直到你重新弄出来。所以新手常遇到的「新工作区里网页打不开」，多半不是哪里坏了，是这些东西没跟过来。Orca 给了三种互相补充的办法，下面的表里列着（[Worktrees](https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files)）。第一种在设置里这个[项目](/wiki/project/)自己的那一页，叫 **工作树共享路径**：把路径一条条加进去，以后每个新工作区都会从主文件夹带上它们。",
      "另外两种是放在项目根目录下的两个文件，官方建议把它们提交进仓库，这样一起做这个项目的人用的是同一套规矩，而密码这类内容仍然留在不进 Git 的文件里。`orca.yaml` 里的 `worktree.sharedDirectories` 列的是文件夹，一律用链接，适合 `node_modules`、`.cache` 这种又大又能重新生成的；`.worktreeinclude` 一行写一个路径，一律复制，适合 `.env` 这种每个工作区该有自己一份的。两者的差别要记住：==链接是大家共用同一份，在一处改了处处都变；复制是各有一份，互不相干==（[orca.yaml & .worktreeinclude](https://orca.dev/docs/model/orca-yaml#sharing-versus-copying-ignored-paths)）。这些规矩读的都是主文件夹（你加进 Orca 的那个）里的版本，而且只在新建工作区的那一刻生效。",
    ],
    listTitle: "三种办法",
    listHead: ["写在哪", "带过去的方式"],
    list: [
      ["设置里这个项目的 **工作树共享路径**（只管你自己这台电脑）", "文件或文件夹都行。macOS 上能克隆就克隆出独立的一份，不能就用链接"],
      ["项目根目录 `orca.yaml` 里的 `worktree.sharedDirectories`", "只收已经存在、而且不进 Git 的文件夹；一律链接到主文件夹的那一份"],
      ["项目根目录的 `.worktreeinclude`", "不进 Git 的文件或文件夹，一行一个完整路径（不认 `*` 这类通配符）；一律复制，每个工作区各有一份"],
    ],
    myths: [
      "「新工作区里少了依赖和 .env，是 Orca 把文件弄丢了。」没有丢，它们还在主文件夹里。新工作区本来就只有 Git 记着的文件，这是官方写明的设计；把缺的路径加进共享路径，之后新建的工作区就会带上（[Worktrees](https://orca.dev/docs/model/worktrees#shared-directories--gitignored-files)）。",
      "「带过去的东西是各管各的，在这个工作区里改了不影响别处。」要看是哪一种。复制过去的确实各管各的；用链接的那些指向主文件夹的同一份，在哪个工作区里改，改的都是它（[orca.yaml & .worktreeinclude](https://orca.dev/docs/model/orca-yaml#sharing-versus-copying-ignored-paths)）。",
    ],
    see: ["workspace", "project", "git"],
    step: 1, howto: "missing-files",
  },
  // ---------- 看和收 ----------
  {
    slug: "diff", title: "改动对比", group: "看和收",
    one: "改动对比把改之前和改之后摆在一起，让你一行一行看清智能体到底动了哪里；每个工作区都自带一份。",
    like: "像请人帮你改一篇稿子，对方没有重抄一遍交回来，而是直接改在原稿上：划掉的字还看得见，新添的字写在旁边。你不用把新旧两份从头到尾对着读，只看有记号的地方就够了。",
    here: [
      "英文叫 diff。官方说 Orca 的对比是给认真审查准备的，不是让你扫一眼就过。它默认拿这个[工作区](/wiki/workspace/)现在的样子，去和它当初分出来的那个起点比（起点怎么选，见[基准分支](/wiki/base-ref/)）；想换一个比法，对比的工具栏上可以改成和任意一次提交、一条分支或者项目的基准分支比（[Diff viewer](https://orca.dev/docs/review/diff-viewer#scoping)）。打开的地方在右侧边栏的 **源代码控制**：点一个文件看这一个，点 **查看全部**，所有文件的改动连成一页从上往下读。",
      "它能比的不只是文字。图片改了，可以并排看、滑动着看，或者叠在一起看；HTML 文件在合并的对比里多一个 **打开侧面预览**，在旁边分出一个浏览器，直接看网页现在的样子。一行太长要横着拖的时候，打开 **自动换行**（默认是关的）；改动多的时候，按 `F7` 和 `Shift+F7` 在一处处改动之间跳（[Diff viewer](https://orca.dev/docs/review/diff-viewer)）。看到不对的地方，不用切回去打字描述是第几行，直接在那一行留一条[批注](/wiki/annotate/)。",
    ],
    myths: [
      "「它新建的文件、还没提交的改动，对比里看不到。」看得到。官方列的第一项就是合并的对比，已暂存的、没暂存的、连 Git 还没开始记的新文件都算在里面（[Diff viewer](https://orca.dev/docs/review/diff-viewer#features)）。",
      "「它都说改好了，对比扫一眼就行。」官方专门写了一篇怎么审：每一处改动都问自己三件事，这处改动有没有必要、是不是已经最小、和文件里其他地方的写法合不合；整份看完，再把意见一起发回去（[Review an AI diff line-by-line](https://orca.dev/docs/recipes/review-ai-diff)）。",
    ],
    see: ["annotate", "commit-push", "base-ref"],
    step: 4,
  },
  {
    slug: "annotate", title: "批注", group: "看和收",
    one: "批注是你留在改动对比某一行上的一句意见；把整份改动看完，攒下的几条一次发回给智能体，让它照着改。",
    like: "像改一份打印出来的稿子。你拿着笔，在页边一处处写上「这句太长」「这个数字不对」，全部看完，再把整份稿子递回去。你不会每看到一处就跑去敲一次对方的门，那样他刚坐下又得站起来，哪一处都改不踏实。",
    here: [
      "官方管这个功能叫 Annotate AI Diff。在[改动对比](/wiki/diff/)里把鼠标移到某一行，行号旁边会出现一个 **+**，点它，写下你的意见（可以用 Markdown），再点 **添加备注**。这条批注就钉在这一行上了；官方说之后对比有变动、这一行挪了位置，批注也会跟着走。你不用抄行号，也不用切到别的窗口去描述「第几行那个词」（[Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff#leave-a-comment)）。",
      "整份看完了再发。对比上方有一个写着条数的发送按钮，比如 **发送 3 条备注**（窗口窄的时候只剩纸飞机图标和数字；官方文档里叫 Send to agent）。点它，Orca 把这些批注连同各自对应的行拼成一条消息，再让你在 **发送注释至** 下面挑这个工作区里的一个智能体，或者当场新开一个。为什么要攒着发，官方有解释：==一条一条发，智能体会被你带着来回摇摆；一批发过去，它想一轮、改一轮，改对的机会高得多==（[Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff#why-batch)）。有一处和官方文档不一样：文档说它改完以后批注还钉在原处，现在的 App 是送到智能体手里就把它们从行上收走，所以核对时直接看那几行改成了什么，没改对的再留一条新的。",
    ],
    myths: [
      "「看到一处就发一条，它改得更快。」反而慢。官方的说法是这样会让智能体来回摇摆，攒成一批能让意见前后连贯（[Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff#why-batch)）。写的时候用完整的句子，官方说这样效果最好（[Review an AI diff line-by-line](https://orca.dev/docs/recipes/review-ai-diff)）。",
      "「发出去的批注会留在那一行上，等我一条条核对。」官方文档是这么写的（[Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff#reply-resolve-re-review)），可现在的 App 把批注送到智能体手里以后，就从那一行上收走了。核对的办法是重新打开对比，看那几行改成了什么；没改对的，再留一条新的发过去。",
    ],
    see: ["diff", "commit-push", "design-mode"],
    step: 4, howto: "annotate-diff",
  },
  {
    slug: "commit-push", title: "提交和推送", group: "看和收",
    one: "提交是把这批改动存成一个版本、附一句说明，推送是把本机的提交传到 GitHub 这类网站上的仓库；两件事在 Orca 里都是点按钮。",
    like: "像写信。写完装进信封，在封面上写一句「这封说的是什么」，这是提交；信封好了，可它还躺在你的抽屉里。走到邮筒前投进去，这是推送，到这一步对方才收得到。你在抽屉里攒了十封没投，对方一封也看不到。",
    here: [
      "两件事都在右侧边栏的 **源代码控制** 里做。先「暂存」，也就是勾出这一次要存哪几个文件，图省事就点 **全部暂存**；再写一句说明，懒得写可以点 **使用 AI 生成提交信息**，让 Orca 照着暂存的改动起草一句；最后点 **提交**，键盘上是 `Cmd+Enter`（Windows、Linux 是 `Ctrl+Enter`）。面板底部那个主按钮会跟着状态变，该暂存时是暂存，该提交时是提交，再往后是推送，所以多半一路点它就行（[Commit & push from Orca](https://orca.dev/docs/review/commit-push#source-control-panel)）。项目里要是设了提交前的自动检查，它会照常跑；没通过的话，输出直接显示在面板里，失败详情里有 **用 AI 修复**，把失败的信息交给智能体去修。官方特意写明，交过去的只是一句「请修好」，不会叫它绕过检查、替你提交或推送。",
      "提交只存在你这台电脑上。点 **推送**，这条[分支](/wiki/git/)上的提交才传到远程的仓库；分支第一次上传时，按钮上写的是 **发布分支**。有一种情况值得知道：你的分支落后于远程的时候，==Orca 不会悄悄替你强推过去==。强制推送（拿本机的历史盖掉远程的）只在你改写过已经推上去的提交时，才作为单独的一个动作出现在面板上，要你自己明确去点；它用的也是比较稳妥的那种，远程要是有你没见过的新提交，它会停下来而不是盖掉别人的（[Commit & push from Orca](https://orca.dev/docs/review/commit-push#push)）。推送完了，下一步通常是开一个 [PR](/wiki/pull-request/)。",
    ],
    myths: [
      "「提交了，别人就能看到我的改动了。」还不能。提交是存在本机的一个版本；按官方的说法，推送才把这条分支传到 `origin`，也就是 GitHub 这类网站上的那份仓库（[Commit & push from Orca](https://orca.dev/docs/review/commit-push#push)）。",
      "「推不上去的时候，Orca 会自动强推，把远程的盖掉。」不会。官方写的是它不会悄悄强制推送，也从来不把强制推送当成普通推送失败后的替补（[Commit & push from Orca](https://orca.dev/docs/review/commit-push#push)）。推送没成功的时候，先看面板上写了什么，再决定怎么办。",
    ],
    see: ["diff", "pull-request", "git"],
    step: 4, howto: "commit-push",
  },
  {
    slug: "pull-request", title: "PR", group: "看和收",
    one: "PR（Pull Request）是在 GitHub 这类网站上提的一份申请：「请把这条分支的改动合进主线」，合之前大家可以先看、先讨论；在 Orca 里推送完就能开。",
    like: "像社团里往公告栏上贴通知。你写好了不是直接贴上去，而是先交给负责的人，附一句「这是下周活动的安排」。对方看了可以提意见，让你改两处，点了头才贴上墙。墙上的公告是主线，你递上去等着过目的那张纸就是 PR。",
    here: [
      "官方文档把它统称为 hosted review（放在网站上的审查），因为各家叫法不一样：GitHub 叫 pull request，GitLab 叫 merge request。先在 **设置 ▸ 集成** 里把你的仓库所在的那一家连上，官方说其中 GitHub 支持得最深（[Hosted reviews, issues & Actions](https://orca.dev/docs/review/github#connecting-a-provider)）。之后的路是这样的：[提交、推送](/wiki/commit-push/)，然后在 **源代码控制** 里点 **创建 PR**，确认要合进哪条分支、标题、说明，以及要不要先标成草稿。标题和说明可以让 AI 照着这条分支的改动起草，官方提醒创建之前自己把这几栏再看一遍（[Commit & push from Orca](https://orca.dev/docs/review/commit-push#open-a-hosted-review)）。",
      "开出来以后，PR 就和这个[工作区](/wiki/workspace/)连在一起了。侧边栏上看得到它现在是开着、已经合并还是关掉了；GitHub 上的自动检查、别人的审查意见和评论，都在 Orca 里的一个 PR 标签页里打开，不用切到浏览器。检查没通过的时候，PR 页面上有 **修复失败的检查**，把失败的那几项和链接交给智能体。对于开着的 GitHub PR，合并按钮那里还有 **启用自动合并**，意思是等检查和必需的审查都过了，由 GitHub 自己合进去（[Hosted reviews, issues & Actions](https://orca.dev/docs/review/github#reviews)）。合并以后，这个工作区的事就办完了；官方的建议是合并了的工作区尽早删掉（[Jump between 10 worktrees](https://orca.dev/docs/recipes/jump-worktrees)）。",
    ],
    myths: [
      "「开了 PR，我的改动就已经进主线了。」还没有。PR 是一份申请，官方说侧边栏会分别显示它是开着、已合并还是已关闭；要等有人点了合并，或者你开了自动合并、条件都满足了，改动才进去（[Hosted reviews, issues & Actions](https://orca.dev/docs/review/github#auto-merge)）。",
      "「项目不在 GitHub 上，这一套就用不了。」能用。GitLab 的 merge request 走的是同一套流程，Bitbucket Cloud 也能直接在 Orca 里开；Azure DevOps 和 Gitea 上的 PR 也会显示在侧边栏和检查面板里。只是功能深浅不一样，GitHub 最全（[Hosted reviews, issues & Actions](https://orca.dev/docs/review/github#connecting-a-provider)）。",
    ],
    see: ["commit-push", "git", "base-ref"],
    step: 4, howto: "commit-push",
  },
  {
    slug: "browser", title: "内置浏览器", group: "看和收",
    one: "内置浏览器是装在 Orca 标签页里的一个真正的浏览器，每个工作区有自己的一组网页标签，智能体做出来的页面就在它旁边打开看。",
    like: "像裁缝店里紧挨着缝纫机的试衣间。师傅改完一针，你转身就能穿上照镜子，不用抱着衣服跑到街对面去看效果。每位客人还各有一间，你的衣服不会和别人的挂混。",
    here: [
      "官方的说法是，它是一个真正的 Chromium 窗口，地址栏、历史记录、开发者工具都有，只是嵌在 Orca 的一块区域里。打开一个的办法是点标签栏上的 **+**，选 **新浏览器选项卡**。它和外面的浏览器最大的不同是：==标签页跟着工作区走==。你在「改报名页」的[工作区](/wiki/workspace/)里开着报名页，切到另一个工作区，看到的是那边自己的网页；再切回来，原来的标签页还在，连滚到哪里都记着（[Per-worktree browser](https://orca.dev/docs/browser/overview#worktree-scoping)）。平常用得上的几样它都有：前进、后退、刷新，`Cmd+F` 在页面里找字；改了样式却看不到变化时，在刷新按钮上点右键选 **硬刷新**，它会跳过缓存重新读。想看手机上的样子，可以给这一个标签页单独设一个宽高，不用把整个窗口拖窄。",
      "这个浏览器不只你能用。智能体通过 [Orca CLI](/wiki/orca-cli/) 也能打开网址、点按钮、填表，官方强调是同一个浏览器、同一批标签页，用的就是你眼前这几个（[Per-worktree browser](https://orca.dev/docs/browser/overview#automation)）。跟着来的是登录身份的问题。浏览器可以有好几个配置文件，在 **设置 ▸ 浏览器** 里点 **添加配置文件** 新建，再在浏览器工具栏上选用哪个；每个配置文件有自己的 Cookie、本地存储和缓存，互相不通，还能把 Chrome 或 Edge 里的 Cookie 导进来，只有 Google 的登录不导，要在 Orca 里直接登一次（[Browser-use profiles](https://orca.dev/docs/browser/profiles)）。想指着页面上的某个元素让智能体改，用的是[设计模式](/wiki/design-mode/)。",
    ],
    myths: [
      "「它只是个预览小窗，正经看网页还得开外面的浏览器。」官方写的是一个真正的 Chromium 窗口，有地址栏、历史记录和开发者工具，地址栏里打的不是网址时还会用你设的搜索引擎去搜（[Per-worktree browser](https://orca.dev/docs/browser/overview#controls)）。",
      "「智能体操作浏览器时，用的是一个和我无关的干净身份。」不是。官方写明，智能体发出的浏览器命令沿用当前选中的那个配置文件（[Browser-use profiles](https://orca.dev/docs/browser/profiles#use-a-profile)），你在里面登录了什么，它就带着什么。所以给它干活用的配置文件里，只放这件事用得着的登录。",
    ],
    see: ["design-mode", "tabs-panes", "orca-cli"],
    step: 5,
  },
  {
    slug: "design-mode", title: "设计模式", group: "看和收",
    one: "设计模式是内置浏览器里「指给它看」的办法：点一下网页上的某个元素，Orca 就替你把「是哪一个」告诉智能体，你只用说想怎么改。",
    like: "像在理发店里。你与其费劲形容「耳朵后面再往上一点、靠左的那一撮」，不如抬手指一下。位置指到了，剩下的话就短了：「这儿再短一点。」",
    here: [
      "设计模式是官方文档的叫法（Design Mode）。在 App 里你找不到叫这个名字的按钮，它是[内置浏览器](/wiki/browser/)工具栏上的一个图标，鼠标停上去写着 **注释、抓取或绘制**；点开有三样工具，下面的表里列着。前两样的道理是同一个：你在页面上点中一个元素，鼠标经过的元素会高亮，点下去 Orca 就把它记下来。按官方的说明，记下来的有这个元素自己和紧挨着它的一小段 HTML，它实际生效的样式（颜色、字体、间距），一张只截了这个元素的图，条件具备时还有它在源文件里的位置（[Design Mode](https://orca.dev/docs/browser/design-mode#drop-into-chat)）。现在的 App 里，**注释** 默认发过去的是网页地址、点中的是哪个元素和一条找得到它的选择器，加上你写的话；HTML 和样式要在发送的菜单里勾上 **包含页面详情** 才带上。",
      "官方说这样快，是因为==不用截图，不用翻网页结构，也不用抄选择器，智能体拿到的正是一个人帮你看问题时想要的那些东西==。用起来是一个小圈：打开有问题的那一页，打开这个工具，点中不对劲的元素，写一句想怎么改；智能体去改源文件，页面刷新，你再点一下同一个元素确认，不对就再来一轮，对了就[提交](/wiki/commit-push/)（[Fix a UI bug with Design Mode](https://orca.dev/docs/recipes/design-mode-fix)）。官方文档写的是点中的元素会直接落进智能体的对话里；现在的界面上，**抓取** 是复制下来由你贴过去，**注释** 是攒几条再发给智能体，具体以你屏幕上的为准。",
      "工具条开着的时候，按 `A`、`G`、`D` 在三样工具之间换，点 **完成** 或者按 `Esc` 收起来。留下的备注在发出去之前都能改、能清掉。官方文档还写了几件省心的事：没发的文字备注在刷新页面、重启 App 以后还在；发出去的会从页面上收走；备注还没发的时候，智能体可以用 `orca tab annotations` 自己读到（[Design Mode](https://orca.dev/docs/browser/design-mode)）。关掉还有备注没发的标签页，App 会先问 **放弃未发送的注释？**。",
    ],
    listTitle: "图标里的三样工具",
    listHead: ["工具", "做什么"],
    list: [
      ["**注释**", "点一个元素，写一句意见；可以连着点几处，攒在一起发给智能体"],
      ["**抓取**", "点一个元素，把它的上下文复制下来，由你贴给智能体"],
      ["**绘制**", "在页面截图上画圈、写字，做成一张标过的图"],
    ],
    myths: [
      "「我的 Orca 里没有叫设计模式的按钮，是版本不对。」不是版本的问题。Design Mode 是官方文档里的名字（[Design Mode](https://orca.dev/docs/browser/design-mode)），App 的界面上它是浏览器工具栏里鼠标停上去写着 **注释、抓取或绘制** 的那个图标。",
      "「点中了元素，它就知道我想怎么改。」它只知道你指的是哪一个。官方的步骤里，点完还有一步是你自己打字说要改成什么样，比如「这里的间距太挤，放宽到和上面的卡片一样」（[Fix a UI bug with Design Mode](https://orca.dev/docs/recipes/design-mode-fix)）。指得准，再加一句说得清，它才改得对。",
    ],
    see: ["browser", "annotate", "tabs-panes"],
    step: 5, howto: "design-mode",
  },
];
