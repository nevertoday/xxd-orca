// Wiki 条目（第 c 部分）。结构和写法见 ../wiki.js 开头的说明。英文在 c.en.js，slug 和顺序要一样。
export const WIKI_C = [
  // ---------- 不守着它 ----------
  {
    slug: "notifications", title: "通知", group: "不守着它",
    one: "通知是 Orca 来叫你的办法：智能体从忙变成闲的那一刻，弹一条系统通知、响一声，并在那个工作区上留个记号。",
    like: "像美食广场给你的那只取餐呼叫器。点完餐你不用站在档口前盯着后厨，找张桌子坐下，该聊天聊天；它一震，你就知道那一份好了，起身去拿。同时点了三家也不怕，哪只震了去哪家。",
    here: [
      "Orca 能来叫你，是因为它跑的不只是一个终端窗口，它认得里面的智能体。官方的说法是，==它分得清智能体是真的做完了，还是只是停了一下==，所以你可以一口气交代三件事，走开，等第一件做完再回来（[Notifications & Inbox](https://orca.dev/docs/notifications)）。智能体从忙变成闲的那一刻，三样东西一起出现：系统通知、提示音、工作区上的一个记号。窗口顶上还有一个铃铛，攒着所有工作区里你还没看的通知，点一条就跳到对应的工作区和那块面板；在 macOS 上，程序坞的图标上也会显示未读的数目（[Notifications & Inbox](https://orca.dev/docs/notifications#persistent-bell)）。",
      "开关在 **设置 ▸ 通知**。**智能体任务完成** 管「它做完了」，**智能体需要输入** 管「它停下来等你」，后面这一种对应的就是[状态图标](/wiki/status/)里那个琥珀色的问号。提示音也可以换成你自己的音频文件，让它和邮件、聊天软件的声音分得开（[Notifications & Inbox](https://orca.dev/docs/notifications#custom-sounds)）。离开得久了，通知会攒成一串，这时候看侧边栏里汇总所有智能体动态的那个入口更省事，官方叫 Agents feed：谁做完了、谁在等你、它最后说了什么，都排在一处，还在忙的排在最上面（[Agents feed](https://orca.dev/docs/activity#what-shows-up)）。人不在电脑前的话，配对好的[手机 App](/wiki/mobile/) 会收到同样的完成通知。",
    ],
    myths: [
      "「通知响了，就是活干完、干对了。」它只说明智能体从忙变成了闲。官方列的动态里，一轮结束有两种情况：闲下来了，或者卡在一个问题上等你回答（[Agents feed](https://orca.dev/docs/activity#what-shows-up)）。所以听到响声先看一眼它是哪一种；就算是做完了，对不对也要你自己打开[改动对比](/wiki/diff/)看。",
      "「我离开了半天，错过的通知就找不回来了。」找得回来。铃铛里留着没读的那些，看过又想回头再处理的，在那条通知上点右键可以重新标成未读（[Notifications & Inbox](https://orca.dev/docs/notifications#mark-unread)）；Agents feed 本来就是给离开一阵再回来的人准备的（[Agents feed](https://orca.dev/docs/activity#interplay-with-notifications)）。",
    ],
    see: ["status", "mobile", "session"],
    step: 6, howto: "notify-done",
  },
  {
    slug: "mobile", title: "手机 App", group: "不守着它",
    one: "手机 App 是和电脑上的 Orca 配对的伴侣应用（iOS 和 Android，目前是测试版）：在手机上看智能体的进度、回它一句话、顺手做点小的收尾，活还是在电脑上干。",
    like: "像带对讲的婴儿监视器。孩子睡在里屋，你在客厅做别的事，瞄一眼屏幕就知道他醒了没有，按住按钮还能隔着墙说一句「妈妈在呢」。孩子并没有搬到你手里，他还在那间屋里；监视器只是让你不用每隔五分钟推门进去看一次。",
    here: [
      "配对以后，手机上能看到每个工作区里的智能体是在忙、做完了，还是在等你，能读它最近在终端里说了什么、问了什么；它等你的时候，可以回一句「继续」「可以」，也可以打一段字、附一张照片，或者点话筒说。它改了哪些文件也看得到，小的改动能直接在手机上暂存、提交，还能往终端里打字、新建工作区、运行你存好的快捷命令；智能体做完时手机会收到和电脑上一样的[通知](/wiki/notifications/)。官方给它的定位很清楚：它有意不做成完整的编辑器，是你那台正开着的电脑的遥控器（[Mobile companion](https://orca.dev/docs/mobile#what-you-can-do-from-mobile)）。iOS 从 App Store 装，Android 从 Google Play 装；用不了 Google Play 的手机，可以从 Orca 的下载页装安装包（[Install Orca Mobile on Android](https://orca.dev/docs/android-apk)）。",
      "配对从电脑这边开始：**设置 ▸ 移动端**，在 **配对手机** 下面点 **生成二维码**，再到手机 App 里选 **配对电脑** 去扫。官方文档写的还是旧流程（从账号菜单里拿配对码），以你屏幕上的为准。连接有两种：**Orca Relay** 要登录 Orca 账户；**局域网** 不用登录，但手机得够得着电脑，比如在同一个网络里，或者通过 Tailscale 连着（[Mobile companion](https://orca.dev/docs/mobile#pairing)）。配对之前有一件事要想清楚，官方写得很直白：==配对好的手机能读工作区里的文件、往终端里输入、指挥智能体==，没有「只读」这一档（[Mobile companion](https://orca.dev/docs/mobile#pairing)）。所以二维码和配对码当密码看待，只给你自己的手机，手机要设锁屏。",
    ],
    myths: [
      "「有了手机 App，电脑就可以关了。」不行。官方说电脑那边才是准的，你在手机上做的事，都是在那台电脑上发生的。电脑上的 Orca 一关，直连的手机就断了，重新打开以后手机会自己连回来（[Mobile companion](https://orca.dev/docs/mobile#pairing)）。想让活一直有地方跑，看[在哪台机器上跑](/wiki/ways-to-run/)。",
      "「不想让这部手机再连了，在手机上把那台电脑删掉就行。」不算数。官方写明，在手机上删掉保存的电脑，不能代替在电脑这边撤销。要到电脑上 **设置 ▸ 移动端** 的 **配对设备** 里把这部手机移除；而且撤销收不回已经存在手机里的文件和截图（[Mobile companion](https://orca.dev/docs/mobile#pairing)）。",
    ],
    see: ["notifications", "status", "ways-to-run"],
    step: 6, howto: "phone",
  },
  {
    slug: "hibernation", title: "休眠", group: "不守着它",
    one: "休眠是 Orca 把做完了、你又没在看的智能体终端悄悄停掉，把内存让出来；等你回到它的标签页，再用同一段对话接上。App 的界面里它叫「智能体睡眠」。",
    like: "像商场里的自动扶梯。没人的时候它慢下来、停住，省着电；有人一脚踏上去，它又转起来，把你送到楼上。你用不着找开关，也不会因为它刚才停过，就被送到别的楼层去。",
    here: [
      "工作区开得多了，闲着的智能体也会越积越多。每一个都是一个活着的终端，各占着一份内存，官方说休眠就是为这种情况做的（[Agent hibernation](https://orca.dev/docs/agents/hibernation)）。它还在实验阶段，默认是关的。官方文档叫它 Agent hibernation，App 里的名字不一样：到 **设置 ▸ 实验性** 打开 **智能体睡眠**，下面的 **睡眠等待时间** 是它闲多久才睡，默认 30 分钟，可以设成 1 分钟到 24 小时（[Agent hibernation](https://orca.dev/docs/agents/hibernation#tuning-the-idle-window)）。Orca 挑谁去睡很小心，官方列的条件要全部成立，其中有：它做完了上一轮、不在等你回话；它的标签页不在屏幕上；做完以后你没再往里面打过字；手机上没人正在操作它；它是一种能接着原来对话恢复的智能体，比如 Claude、Codex。官方的原话是，==一个终端只要有一条不满足，就照常开着==（[Agent hibernation](https://orca.dev/docs/agents/hibernation#what-gets-hibernated)）。",
      "醒过来不用你做什么。切回那个标签页，Orca 就用和[会话历史](/wiki/session-history/)里恢复时一样的办法，把智能体重新启动起来，对话、所在的文件夹都接着上次的来（[Agent hibernation](https://orca.dev/docs/agents/hibernation#resuming)）。除了让 Orca 自己判断，你也可以在侧边栏里手动让一整个工作区 **休眠**，这是把那个工作区整个停下，不是一个个终端地挑。还有一条限制：只有能恢复对话的那几种智能体会被休眠，Cursor CLI、Copilot 这些不在其中，会一直开着（[Agent hibernation](https://orca.dev/docs/agents/hibernation#limitations)）。",
    ],
    myths: [
      "「开了休眠，智能体干到一半的活会被掐断。」不会。被停掉的只有已经做完、又不在等你回话的那些；正在干活的、停下来问你的、你正看着的、手机上正在操作的，都不满足条件（[Agent hibernation](https://orca.dev/docs/agents/hibernation#what-gets-hibernated)）。",
      "「休眠过的智能体，回来得把事情从头再讲一遍。」不用，它接的是同一段对话。万一接不上，比如那份对话记录被删了，终端会从一个新的提示符开始，之前的记录仍然留在会话历史里（[Agent hibernation](https://orca.dev/docs/agents/hibernation#resuming)）。",
    ],
    see: ["session-history", "session", "status"],
    step: 6, howto: "sleep-agents",
  },
  {
    slug: "session-history", title: "会话历史", group: "不守着它",
    one: "会话历史是右侧栏里的一个面板，列着各个智能体留在这台电脑上的对话记录；挑一条恢复，就能在原来的文件夹里接着聊。",
    like: "像一个书架，上面每本读到一半的书里都夹着书签。你不用记得上次读到第几页，也不用从第一页重新翻，哪天想起哪本，抽出来，翻到书签那一页接着读就是。书签是你读的时候顺手夹的，书架只是把这些书排在一起，让你找得到。",
    here: [
      "和智能体聊过的内容，其实一直都在。Claude Code、Codex 这些程序每次对话都会在磁盘上留一份记录，官方说 Orca 做的是把这些记录扫一遍，列进右侧栏的一个面板（[Agent session history](https://orca.dev/docs/agents/session-history)）。也就是说，==对话记录是各个智能体自己存的，Orca 只是把它们读出来排在一处==，不用你事先打开什么。打开右侧栏，切到 **智能体** 标签页，面板的标题是 **智能体会话历史**。上面有搜索框，标题、文件夹、分支、模型、对话里的字都能搜；还能选范围，只看当前工作区的、当前项目的，或者这台电脑上找得到的全部。点开一条，能看到它在哪个文件夹、有多少条消息、你当初说的第一句话；点 **恢复**，Orca 会开一个新终端，回到那个文件夹，替你把智能体接回这段对话（[Agent session history](https://orca.dev/docs/agents/session-history#resume-a-session)）。",
      "它什么时候派得上用场？正常退出 Orca 再打开，智能体本来就还在跑，用不着它（[Session restore](https://orca.dev/docs/model/session-restore#what-gets-restored)）。可电脑重启以后，工作区和标签页的摆法会回来，智能体的进程却没了；或者几天前的一段对话，标签页早就关了。这两种时候，到会话历史里找到那一条恢复就行。想换一种看法接着聊，菜单里还有 **在新聊天中恢复** 和 **在新终端中恢复**，它们带着这段对话的一份副本开一个新标签页，原来的不动，见[聊天界面和终端](/wiki/chat-terminal/)。有一条限制：连着远程机器的工作区可以翻本机的历史，可是恢复只能在本机的工作区里做（[Agent session history](https://orca.dev/docs/agents/session-history#scope)）。",
    ],
    myths: [
      "「要先在 Orca 里打开记录功能，以后的对话才会进会话历史。」不用。官方写的是没有什么要额外打开的：智能体的程序只要写了对话记录，下一次扫描以后它就出现在面板里，面板顶上还有一个按钮可以马上重扫（[Agent session history](https://orca.dev/docs/agents/session-history#where-the-transcripts-come-from)）。",
      "「恢复，就是把当时那个标签页原样找回来。」不是。恢复是开一个新的终端，回到原来的文件夹，替你运行那个智能体自己的「接着聊」命令；回来的是那段对话，不是当时那个标签页（[Agent session history](https://orca.dev/docs/agents/session-history#resume-a-session)）。",
    ],
    see: ["session", "chat-terminal", "hibernation"],
    step: 6, howto: "resume-session",
  },
  // ---------- 再往深走 ----------
  {
    slug: "ways-to-run", title: "在哪台机器上跑", group: "再往深走",
    one: "每个工作区都跑在某一台机器上：默认是你面前这台，也可以是另一台你自己管的机器，这时候界面留在你手边，文件和智能体在那边。",
    like: "像打印一份东西。可以用自己桌上那台小打印机，也可以发到走廊尽头那台又大又快、整天开着的打印机去打。不管选哪台，你都是坐在原位点一下「打印」，区别只是纸从哪里出来；选了走廊那台，你关了自己的电脑去开会，它照样把剩下的几十页打完。",
    here: [
      "官方开头就说，Orca 没有被锁在你的笔记本上，每个工作区都跑在某个地方，一共四种，下面的表里都有（[Ways to run Orca](https://orca.dev/docs/ways-to-run#at-a-glance)）。多数人一直用的是第一种，什么都不用设。后面两种对普通人最有用。SSH 是从这台电脑登录另一台电脑的常用办法：那台机器本来就开着 SSH 服务的话，把它加进 Orca，新建工作区时在 **运行于** 里选它，文件和智能体就在那边，编辑器、改动对比和界面还在你这台，那边也不用装 Orca 的 App（[SSH worktrees](https://orca.dev/docs/ssh#use-a-target)）。远程 Orca 服务器是另一台开着 Orca 的电脑，项目、工作区、终端和智能体都归它管，你这台只负责显示和输入，所以==笔记本合上了，那边的智能体照样跑==。做法是在那台电脑的 **设置 ▸ 远程 Orca 服务器** 里 **共享此电脑**，点 **创建链接**，再到这台电脑上 **添加服务器**，把 **访问链接** 贴进去（[Remote Orca Servers](https://orca.dev/docs/remote-servers)）。这个功能目前是测试版。",
      "把活挪到另一台机器上，有几件事要先知道。Orca 默认让智能体不问就动手，而工作区不是安全沙箱；它在你眼前干活时你看得住，在另一台机器上就没人看着了，要不要先改成问你，见[权限模式](/wiki/permission-mode/)。访问链接等于那台电脑的钥匙，官方说要当密码对待，只发给你要配对的那台设备；两台电脑之间走你管得住的私有网络，比如 Tailscale 或家里的局域网，不要把 Orca 的端口直接转发到公网上（[Remote Orca Servers](https://orca.dev/docs/remote-servers#access-and-security)）。那台机器还得一直醒着、连着网。怎么选，官方给了一句话的判断：对方本来就开着 SSH 服务，用 SSH；对方是一台你平时也在用、装着 Orca 的电脑，用远程 Orca 服务器（[Ways to run Orca](https://orca.dev/docs/ways-to-run#how-to-choose)）。",
    ],
    listTitle: "四种跑法",
    listHead: ["跑在哪儿", "是什么，适合什么时候"],
    list: [
      ["本机", "文件和智能体都在你面前这台电脑上。装好就是这样，多数人平时用的就是它"],
      ["SSH 主机", "一台开着 SSH 服务的机器，比如租来的 Linux 主机。智能体在那边跑，界面留在你这台，那边不用装 Orca 的 App"],
      ["远程 Orca 服务器", "一台一直开着 Orca 的电脑，项目、工作区和智能体都归它管。笔记本合上了照样跑，手机也能连到同一处。测试版"],
      ["云端虚拟机", "给每个工作区临时开一个环境，用完就销毁，用的是你自己的云服务账号。要先在设置的实验性功能里打开"],
    ],
    myths: [
      "「想远程跑，得先向 Orca 买一台服务器。」Orca 不卖主机。官方写明，远程的几种跑法用的永远是你自己管的机器和你自己的云账号，费用也是你和那家服务商之间的事（[Ways to run Orca](https://orca.dev/docs/ways-to-run#at-a-glance)）。",
      "「我在笔记本上登录过 Claude Code，远程那台就能直接用了。」不能。智能体要在干活的那台机器上装好、登录好，官方的原话是笔记本上的登录不会自动带过去（[Remote Orca Servers](https://orca.dev/docs/remote-servers#what-runs-where)）。远程那边说找不到智能体，多半就是这个原因。",
    ],
    see: ["mobile", "permission-mode", "workspace"],
    step: 7, howto: "remote-machine",
  },
  {
    slug: "automation", title: "自动化", group: "再往深走",
    one: "自动化是一句提示词加一个时间表：到点了，Orca 自己开一个智能体去跑这句话，不用你动手打开工作区。",
    like: "像给阳台上的花装了一个定时浇水器。定好每天早上七点浇两分钟，以后你睡懒觉、出远门，它都照浇。也正因为到点的时候你不在旁边，装好的第一天，你会先手动开一次，看看水量是不是合适，水管有没有对着花盆，再放心交给它。",
    here: [
      "有些事是重复的：每周一看看两份简历里的日期对不对得上，每天傍晚总结一下今天改了什么。官方说自动化就是给这类反复要做的整理、检查和维护用的，让它们不用你每次动手去开工作区（[Scheduled automations](https://orca.dev/docs/cli/automations)）。时间表可以是每小时、每天、每个工作日、每周，也可以写更细的规则。每条自动化还要定在哪儿跑：给它一个项目，或者指定一个已有的[工作区](/wiki/workspace/)，让它每次都在那里面干（[Scheduled automations](https://orca.dev/docs/cli/automations#choose-where-runs-happen)）。官方那一页是按命令行写的，因为自动化属于 [Orca CLI](/wiki/orca-cli/) 的一部分；不敲命令也行，侧边栏的 **自动化** 页面列着所有的时间表，每条在哪台机器上、最近一次跑得怎么样，都在表里。",
      "它和平时让智能体干活只差一点：到点的时候你不在场。Orca 默认又让智能体不问就动手（见[权限模式](/wiki/permission-mode/)），所以起步要稳。官方的建议是，==第一条自动化先建成停用的==，把提示词和目标调好（[Scheduled automations](https://orca.dev/docs/cli/automations#create-a-safe-first-automation)），然后点 **立即运行** 手动跑一次看结果，满意了再启用（[Scheduled automations](https://orca.dev/docs/cli/automations#run-on-demand)）。本站再加一条自己的建议：头几条先写成只读的，让它「列出来」「总结一下」，别一上来就让它改文件。另外，一条自动化存在哪台机器上，就由哪台机器到点去跑（[Scheduled automations](https://orca.dev/docs/cli/automations#manage-automations-across-hosts)）。",
    ],
    myths: [
      "「定了时间，它就一定会准点跑。」不一定。自动化可以带一个预检命令，条件不满足时这一次会被跳过；它要用的那台 SSH 主机没连上的时候，也会被跳过（[SSH worktrees](https://orca.dev/docs/ssh#advanced-connection-options)）。每一次是成功、失败还是跳过，运行记录里都写着（[Scheduled automations](https://orca.dev/docs/cli/automations#precheck-before-a-scheduled-run)）。",
      "「想知道提示词写得对不对，只能等到下一个钟点。」不用等，点 **立即运行** 马上跑一次。官方特意说明，手动运行会绕过预检，为的就是让你能随时试（[Scheduled automations](https://orca.dev/docs/cli/automations#run-on-demand)）。",
    ],
    see: ["bot", "orca-cli", "permission-mode"],
    step: 7, howto: "schedule-prompt",
  },
  {
    slug: "bot", title: "Bot", group: "再往深走",
    one: "Bot 是一个有名字、有记忆、有固定差事的智能体：它住在某一台电脑的一个文件夹里，用你在那台电脑上登录好的 Claude Code、Codex 或别的受支持的智能体干活，你在 Orca 里、在 Slack 这类地方、或者靠时间表都叫得动它。",
    like: "像小店里请的一位店员。他有名字，记得老主顾的习惯，电话打到店里他就接，办完了回个话，拿不准的留着等你定。可他用的是你的收银台、盖的是你的店章，谁有资格给他派活得由你定；而且店门开着他才在，店一关，打来的电话只能先记在留言本上。",
    here: [
      "官方的介绍是：每个 Bot 有一个名字、一份职责、一份记忆和它的[自动化](/wiki/automation/)，住在一台电脑的一个文件夹里。它从自己的聊天、Slack、Linear、GitHub 或时间表接活，在你的电脑上干，在你问它的地方回话，需要你拿主意的时候，就在 Orca 里等你（[Bots quickstart](https://orca.dev/docs/bots)）。建一个，是在侧边栏的 **Bots** 一栏点 **+**，选 **新建 bot**。要改代码的活，它会交给一个开在新[工作区](/wiki/workspace/)里的智能体去做，改动以分支和 [PR](/wiki/pull-request/) 的样子回来，不碰你手上的那份文件。官方备了 24 个模板，多数是先汇报看到了什么，动手之前先问你（[Bot use cases](https://orca.dev/docs/bots/use-cases)）。想让它从 Slack、GitHub、Linear 接活，要给它加连接器，这几样都经过 Orca 的云端转接，所以要先登录 Orca 账户（[Bot connectors](https://orca.dev/docs/bots/connectors)）。",
      "它是这个站讲到的东西里够得最远的一样，官方专门写了一页安全说明，开头第一句就是：==Bot 替你办事，用的是你的权限==（[Bot security](https://orca.dev/docs/bots/security)）。这句话落到实处有四条。第一，在它那台电脑上，它碰得到你的文件、命令和账户；接了 GitHub，它是以你的身份评论和推送。第二，除非你改过聊天的权限设置，Bot 的新对话默认是 **完全访问**，不停下来问就跑命令、改文件；要让别人也叫得动它，或者让它读外面来的邮件、消息之前，官方建议先在它的设置里改成 **请求批准**。有的智能体没有这一档，它们的 Bot 只能是完全访问，官方的办法是换一个有的，比如 Claude Code 或 Codex。第三，默认只有你叫得动它，**谁可以提问** 里是 **仅你**；加进去的人用的是你的权限、你的电脑，官方的原话是只加那些你放心让他坐到你键盘前的人。第四，它那台电脑得醒着、连着网，它才干活。",
      "不知道让它干什么，可以从模板开始：建的时候选 **浏览模板**，官方说 Orca 自带 24 个，比如列出做完了还没人看的智能体工作、每天理一遍等你回复的事。模板自带的时间表一开始是关着的，要你告诉它看哪里、再亲手打开（[Bot use cases](https://orca.dev/docs/bots/use-cases)）。要改代码的活，Bot 不在你自己那份文件里动，而是交给一个工作者：一个在自己新[工作区](/wiki/workspace/)里跑的 Claude Code 或 Codex，列在侧边栏这个 Bot 的下面，改动以分支和 PR 的样子回来。要让别人从 Slack、GitHub、Linear 叫它，在它的 **连接器** 标签里加；Slack、GitHub、Linear 和 Webhook 都经过 Orca Cloud，要先登录 Orca 的账号（[Bot connectors](https://orca.dev/docs/bots/connectors)）。做法见[从模板建 Bot](/howto/bot-templates/)和[让别人在 Slack 里叫得动你的 Bot](/howto/bot-connectors/)。它接手的每件事会记成一条事项，哪件在等你一眼看得到，见[看懂 Bot 的事项](/howto/bot-items/)；手上有好几个项目，见[一个 Bot 管好几摊事](/howto/bot-many-projects/)。",
    ],
    myths: [
      "「Bot 跑在 Orca 的云上，我合上电脑它也在干活。」不是。Bot 在它住的那台电脑上干活，那台电脑醒着、连着网才行；从 Slack、GitHub、Linear 来的请求最多替你留一天，等电脑回来再办。**防止电脑休眠** 这个设置能让电脑不因为闲置而睡过去，可是 Mac 合上盖子照样会睡。官方的建议是，想让它随叫随到，就把它放在一台和 Orca 配对好、一直开着的服务器上（[Bots quickstart](https://orca.dev/docs/bots)）。",
      "「Orca 给 Bot 定了规矩，比如邮件只起草不发送，所以它不会越界。」规矩分两种。有的是 Orca 强制的，比如谁能叫它，每个请求到你电脑之前都要先对一遍名单。有的只是交代给 Bot 的话，比如只起草不发送、把别人写的邮件和消息当资料而不当指令，官方说这类规矩模型会照着做，却没法强迫它做到，这些设置没有哪一条是保证；别人写的内容可能藏着想带偏它的话，模型是可能被骗的（[Bot security](https://orca.dev/docs/bots/security)）。",
    ],
    see: ["automation", "permission-mode", "ways-to-run"],
    step: 7, howto: "first-bot",
  },
  {
    slug: "orchestration", title: "编排", group: "再往深走",
    one: "编排是让一个智能体当协调人：把一件大事拆成几个任务，派给几个各干各的智能体，再收它们的完成报告、回答它们的问题。",
    like: "像一家人准备一顿大餐，有一个人拿着清单分工：你洗菜，他炖汤，汤好了才能下面条，所以面条排在后头。谁做完了过来说一声，拿不准放多少盐的，先来问拿清单的人，不要各自去敲客人的门。拿清单的人自己不一定下厨，他管的是每件事有人做、做完了有人知道。",
    here: [
      "官方把编排叫作 Orca 里有章法的多智能体那一层，里面有几样东西（[Orchestration](https://orca.dev/docs/cli/orchestration#core-model)）。先有一个 Run，可以理解成这一摊事的名册，加上协调人的收件箱。大事拆成一个个任务，每个任务有自己的说明、依赖和状态，等着的、可以派了的、派出去了的、完成的、失败的、卡住的，都记着。任务派给一个受协调人照看的智能体，它可以就在当前的[工作区](/wiki/workspace/)里干，也可以在新开的一个工作区里干。做完了，它向协调人报告一次，成功还是没做成都要说；有问题，它问的是协调人，不是在自己的终端里弹个提示等人路过。协调人还能设一道「决定关卡」，一个任务要等某个问题有了答案才往下走。这些都是靠 [Orca CLI](/wiki/orca-cli/) 的命令做的，命令由智能体去敲，你要做的是跟协调人把事情说清楚。",
      "什么时候才用得上？官方给了三个条件：==需要分清谁负责哪一件、追踪每件做没做完，或者几件事之间有先后依赖==（[Orchestration](https://orca.dev/docs/cli/orchestration)）。只是想让同一件事由三个智能体各做一遍，挑最好的，那是开三个工作区的事，用不着编排（[Race three agents on the same task](https://orca.dev/docs/recipes/parallel-agents)）。编排目前是实验功能，要先在 **设置 ▸ 实验性** 里打开。它也不是派出去就不用管：被派去的智能体停在一个要批准的提示上时，官方写的是只有人能点允许，协调人能做的是先忙别的，或者带着理由拒绝，让它换条路走（[Orchestration](https://orca.dev/docs/cli/orchestration#preferred-supervised-loop)）。Orca 默认让智能体不问就动手，一次派出去好几个的时候，这件事更要先想清楚，见[权限模式](/wiki/permission-mode/)。",
    ],
    myths: [
      "「想让几个智能体同时干活，得先学会编排。」不用。几个智能体各在各的工作区里同时干，是 Orca 最基本的用法，自己开几个工作区就行（[Race three agents on the same task](https://orca.dev/docs/recipes/parallel-agents)）。编排多出来的是有人分工、有人记账、有先后顺序。",
      "「有了协调人，要批准的事它都会替我点。」默认不会，只有人能允许。设置里有一个开关可以让协调人也来批准被派去的智能体的权限提示，可是开了以后你仍然看得到允许和拒绝，谁先答算谁的（[Orchestration](https://orca.dev/docs/cli/orchestration#preferred-supervised-loop)）。",
    ],
    see: ["orca-cli", "workspace", "permission-mode"],
    step: 7,
  },
  {
    slug: "orca-cli", title: "Orca CLI", group: "再往深走",
    one: "Orca CLI 是命令行里的 `orca` 命令（Linux 上叫 `orca-ide`）：你在 Orca 里用鼠标点的事，脚本和智能体用它也能做。",
    like: "像一家餐馆，除了在柜台前开口点，桌上还放着一张可以勾的点菜单。嘴上说的和单子上勾的是同一份菜单，送进的是同一个厨房，端出来的菜没有区别。单子是给不方便到柜台前开口的人准备的；在 Orca 这里，那位客人多半是智能体，因为它没有手去点按钮。",
    here: [
      "官方的定义是：用来从任何一个命令行窗口指挥一个正在运行的 Orca。新建和查看工作区、读终端里的内容、往终端里送命令、打开文件和改动对比、操作[内置浏览器](/wiki/browser/)、管理定时的[自动化](/wiki/automation/)，都有对应的命令（[Orca CLI overview](https://orca.dev/docs/cli/overview)）。它随桌面 App 一起装好，要用的话到 **设置 ▸ 通用** 里的 Orca CLI 一项把它注册上，然后敲 `orca status --json`，有回应就说明它连上了正开着的 Orca（[Orca CLI reference](https://orca.dev/docs/cli/reference#verify-the-runtime)）。Linux 上这个命令叫 `orca-ide`，因为很多 Linux 桌面自带的一个读屏软件也叫 Orca，已经占了 `orca` 这个名字；不过在 Orca 自己的终端里，直接敲 `orca` 也行（[Install](https://orca.dev/docs/install#linux)）。",
      "其实敲这些命令的多半不是你，是智能体。Orca 备了几份「技能」说明，装进智能体以后，它就知道什么时候该用 Orca、怎么用。这份说明故意写得很短，只告诉智能体去向正在运行的 CLI 要完整的用法。官方解释了为什么这样做：==命令的细节放在程序里，就不会和 App 的版本对不上==（[Skills registry & MCP](https://orca.dev/docs/cli/skills#hybrid-stubs-vs-the-live-guide)）。App 更新带来新版技能的时候，Orca 会提示你，更新时只动它自己那份、没被你改过的副本（[Skills registry & MCP](https://orca.dev/docs/cli/skills#keep-skills-up-to-date)）。[编排](/wiki/orchestration/)就建在这套命令上面。也要记得，装了技能的智能体能自己开工作区、开终端、启动别的智能体，它够得着的范围比原来大了；让不让它不问就做，还是[权限模式](/wiki/permission-mode/)说了算。",
    ],
    myths: [
      "「CLI 是给会写脚本的人用的，跟我没关系。」你可以一条命令都不敲。官方的概览一开头讲的就是怎么给智能体装上对应的技能，让它来调用这些命令（[Orca CLI overview](https://orca.dev/docs/cli/overview)）；自动化和编排也都是靠它办成的。知道有这么一样东西，就够了。",
      "「在 Linux 上查到电脑里有 `orca` 这个命令，就说明 Orca CLI 装好了。」不一定。官方专门提醒，在 GNOME 桌面上查 `orca` 会查到，可查到的是那个读屏软件，不是 Orca。在自己的终端里请用 `orca-ide` 来确认（[Orca CLI reference](https://orca.dev/docs/cli/reference#verify-the-runtime)）。",
    ],
    see: ["orchestration", "automation", "browser"],
    step: 7,
  },
];
