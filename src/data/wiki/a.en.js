// English Wiki entries (part a): same slugs and order as a.js. Only the text fields. See ../wiki.en.js for the rules.
export const WIKI_A_EN = {
  "workspace": {
    title: "Workspace", group: "Basics",
    one: "A workspace is a separate copy of your project for one task, with its own folder, its own branch and its own agent terminals. Edits made in one workspace don't show up in another.",
    like: "Picture a teacher photocopying the same handout three times and giving a copy to three students to mark up. Nobody can write on anyone else's sheet, and the original stays safe in the drawer. At the end you keep the best copy and throw the other two away without a second thought. A workspace is one of those photocopies, except the one writing on it is an agent.",
    here: [
      "The official docs call it a worktree, because Git's worktree feature is what's underneath. Normally, when you let AI edit files, everything shares one folder, so a second job can't start until the first is done. Orca instead puts a separate copy of the project on disk for every task, each with its own [branch](/en/wiki/git/), its own files and its own agent terminals. The docs say ==that's what lets several agents work at once without stepping on each other's files== ([Worktrees](https://orca.dev/docs/model/worktrees#the-model)). To create one, give it a name (leave it blank and Orca names it after a marine creature) and choose where it branches from, which is usually the [base ref](/en/wiki/base-ref/) ([Your first 3-agent session](https://orca.dev/docs/first-session)). The dialog closes as soon as you submit, the copy is prepared in the background, and the sidebar shows the progress ([Worktrees](https://orca.dev/docs/model/worktrees#creation-runs-in-the-background)).",
      "A workspace's life goes roughly like this: create it, let an agent work in it, read the [diff](/en/wiki/diff/), commit and push when you're happy, then delete it. One thing trips up beginners: a new workspace is a clean copy, so dependencies, caches, `.env` and anything else Git ignores aren't in it. [Shared paths](/en/wiki/shared-paths/) are how you bring them along. All of this is on the official [Worktrees](https://orca.dev/docs/model/worktrees) page.",
    ],
    myths: [
      "\"The agent is locked inside its workspace, so it's safe.\" It isn't locked in. A workspace keeps file changes apart, and the docs put it plainly: it's an isolated checkout, not a security sandbox, and the agent can still reach the files and network its process can reach ([Supported agents](https://orca.dev/docs/agents/supported)). Whether it asks before acting is a separate setting: see [permission mode](/en/wiki/permission-mode/).",
      "\"Deleting a workspace just removes it from the sidebar.\" It does more. Deleting removes the folder, any changes in it you haven't committed, and its branch, after asking you to confirm. If Git thinks the branch may still hold unmerged commits, Orca can keep the branch so you can look again ([Worktrees](https://orca.dev/docs/model/worktrees#the-model)). Uncommitted changes go with the folder, so commit and push anything you want to keep first.",
    ],
  },
  "agent": {
    title: "Agent", group: "Basics",
    one: "An agent is an AI helper that reads files, edits them and runs commands on its own, like Claude Code or Codex. Orca doesn't include one. It starts the one you installed and signed in to.",
    like: "Think of Orca as a shared workshop. The benches, the lights and the booths are all set up, but you bring the craftspeople yourself, and what you pay them is between you and them. The workshop's job is to give each one a place and let you see from the door who's busy and who's waiting for your answer.",
    here: [
      "The official intro spells it out under \"Not a model\": Orca runs agents you already use, on your own subscription ([What is Orca?](https://orca.dev/docs)). For plans and sign-in, see each vendor's site. In a new [workspace](/en/wiki/workspace/), a terminal opens with an agent picker. Choose one and Orca launches that agent's command-line program in the workspace's folder ([Your first 3-agent session](https://orca.dev/docs/first-session)). Each launch is one [session](/en/wiki/session/).",
      "You can pick whichever you like. The docs say Orca works with any command-line agent, because the picker simply starts a program in a terminal. Dozens come preconfigured, including Claude Code, Codex, Cursor CLI, Grok, GitHub Copilot CLI and OpenCode. How deep the support goes varies: Claude Code and Codex get \"deep integration\" with usage tracking and account switching, while most others get install and launch set up for you ([Supported agents](https://orca.dev/docs/agents/supported)). One more thing worth knowing early: by default Orca lets agents act without asking, which is what [permission mode](/en/wiki/permission-mode/) controls.",
    ],
    myths: [
      "\"Once Orca is installed, I have AI.\" Not yet. Orca ships with no model and no agent. Install and sign in to one first, such as Claude Code or Codex, so Orca has something to launch ([What is Orca?](https://orca.dev/docs)).",
      "\"My agent isn't on the list, so I can't use it.\" You can. The docs say any command-line agent works: just start it in a terminal. The catch is that a program Orca doesn't recognize gets no [status glyph](/en/wiki/status/), so you'll have to click in to see how far it got ([Agents & sessions](https://orca.dev/docs/model/agents-sessions#state-indicators)).",
    ],
  },
  "project": {
    title: "Project", group: "Basics",
    one: "A project is the folder you add to Orca, usually a Git repository. Every workspace branches off it.",
    like: "It's one drawer in a filing cabinet with a label on the front: \"Shop price list\", \"Club sign-up page\". Pull it open and there are folders inside, each holding one job in progress. You set up the drawer once. The folders come and go, and you pull one out whenever a job is finished.",
    here: [
      "You add a project from **Add project** in the sidebar. Its menu offers three ways in: **Browse folder…** picks a folder already on your computer, **Clone from URL…** downloads a repository from the web, and **Create new project…** starts one from scratch. The official docs still call the button Add Repo, an older name, so go by what's on your screen. Once it's added, Orca reads the folder's Git state and records its default branch as the [base ref](/en/wiki/base-ref/), which every new [workspace](/en/wiki/workspace/) branches from by default ([Your first 3-agent session](https://orca.dev/docs/first-session)).",
      "After that it lives in the sidebar. The sidebar groups by project by default: projects are the top-level rows, and each expands into the workspaces you're using. To open a new one, click the **+** next to the project's name ([Worktrees](https://orca.dev/docs/model/worktrees#sidebar-layout)). If you add a big folder that holds several Git repositories, Orca can import the ones you select separately or keep them together as one project group. That's covered in the second half of the official [Worktrees](https://orca.dev/docs/model/worktrees) page, and you won't need it at the start.",
    ],
    myths: [
      "\"Adding a project moves my files somewhere else.\" Nothing moves. The docs describe it as pointing Orca at the folder on your computer, and it stays where it is. Each workspace you create later is a separate copy that Orca places under a directory it manages ([Your first 3-agent session](https://orca.dev/docs/first-session)).",
      "\"I have to add the project again for every new task.\" No. You add a project once, and each task after that is a new workspace under it ([Your first 3-agent session](https://orca.dev/docs/first-session)).",
    ],
  },
  "git": {
    title: "Git and branches", group: "Basics",
    one: "Git is a tool that keeps a folder's history: each commit saves a version, and a branch is a parallel line of history in the same project. Orca's workspaces are built on those two things.",
    like: "Think of \"Save As\" on something important. Before changing it, you save a copy called \"option two\" and edit that one freely while the original stays untouched. If it turns out well, it replaces the original. If not, you delete it. Git does the same job without a desktop full of \"final\" and \"final 2\": it remembers every version and every line of work for you.",
    here: [
      "Three words are enough to start. A folder whose history Git keeps is a repository. Saving the current batch of changes as one version, with a short message, is a commit, and you can return to that version any time. A branch is a parallel line in the same repository: changes on a branch leave the main line alone until you merge them back. The main line is usually called `main`. You'll also see `origin/main`, which means the main line of the copy that lives on a site like GitHub.",
      "In Orca you mostly won't type any of this. Each [workspace](/en/wiki/workspace/) has its own branch and its own copy of the files, and Orca does the Git work in the background when you create one. Reading the [diff](/en/wiki/diff/) and [committing and pushing](/en/wiki/commit-push/) have buttons too. Still, Orca doesn't hide Git behind a system of its own. The docs say every workspace is a real git worktree: open a terminal in it, run `git status` to take a look, and Orca catches up the next time it refreshes ([Worktrees](https://orca.dev/docs/model/worktrees#using-plain-git)).",
    ],
    myths: [
      "\"I can't use Orca without knowing Git.\" The everyday actions are buttons, but you do need to know what a commit and a branch are. The docs are frank about it: Orca is designed for people who read diffs and care about commits, and it isn't a no-code tool ([What is Orca?](https://orca.dev/docs)). The good news is that the three words above cover it, and they sink in after a few uses.",
      "\"If an agent breaks things on a branch, my main line breaks too.\" It doesn't. Each workspace has its own branch and its own files, and that copy is what the agent changes ([Worktrees](https://orca.dev/docs/model/worktrees#the-model)). Until you merge that branch back, the main line stays as it was.",
    ],
  },
  "base-ref": {
    title: "Base ref", group: "Basics",
    one: "The base ref is where a new workspace branches from by default, usually origin/main, the project's main line.",
    like: "Imagine copying a classmate's notes and carrying on from there. Whichever day's version you copy is your starting point. Most of the time you copy the agreed final version the whole class uses. Now and then you deliberately copy one classmate's unfinished draft, because you're continuing their work.",
    here: [
      "When you add a [project](/en/wiki/project/), Orca reads the folder's Git state and records its default branch as the base ref. The docs describe it as the ref every new workspace branches from, usually `origin/main`, and you can change it later in that project's settings ([Your first 3-agent session](https://orca.dev/docs/first-session)).",
      "The base ref is only the default. Each time you create a [workspace](/en/wiki/workspace/), **Create From** lets you choose where this one begins: the project's base ref (the fast path), another local branch, one specific commit, or an existing remote branch, which Orca fetches for you. The usual reason to start from another branch is that it holds a change still waiting for review and you want to build on top of it ([Worktrees](https://orca.dev/docs/model/worktrees#start-from-picker)). Later, the [diff](/en/wiki/diff/) is measured against this same starting point.",
    ],
    myths: [
      "\"Once the base ref is set, every workspace has to start from the main line.\" No. It only decides the default. When you create a workspace you can switch to another branch or a specific commit ([Worktrees](https://orca.dev/docs/model/worktrees#start-from-picker)).",
      "\"origin/main is the main on my computer.\" Close, but no. `origin/main` is the main line of the remote repository, the copy on a site like GitHub, and your local `main` is a different thing. When you create a workspace, one of the steps Orca runs in the background is a `git fetch`, which collects what's new from the remote ([Worktrees](https://orca.dev/docs/model/worktrees#creation-runs-in-the-background)).",
    ],
  },
  "session": {
    title: "Session", group: "Basics",
    one: "A session is one run of one agent in one terminal in one workspace. Orca keeps track of whether it's working, waiting for you, or stopped.",
    like: "It's a phone call. You dial, you talk, the other person says \"done, take a look\", and you hang up. Hanging up isn't the end either, because you can call back from the call history. Orca is a phone with several lines lit at once: a light shows which lines are busy and which caller is waiting for you to speak.",
    here: [
      "The official definition is short: one command-line agent running in one terminal in one [workspace](/en/wiki/workspace/) is a session. It goes through four stages. You pick an agent from the picker and Orca launches it. It works, and its state changes as it goes. The moment it goes from working to idle, Orca sends an agent-finished [notification](/en/wiki/notifications/). Finally the program exits ([Agents & sessions](https://orca.dev/docs/model/agents-sessions#session-lifecycle)). Where it is along the way shows in its [status glyph](/en/wiki/status/).",
      "Exiting doesn't mean it's gone. Whether the agent quit cleanly or crashed, the tab shows **Restart**, and one click brings the same agent back in the same folder ([Agents & sessions](https://orca.dev/docs/model/agents-sessions#restart-chip)). To pick a conversation up days later, go to [session history](/en/wiki/session-history/) in the right sidebar. It lists the transcripts your agents left on disk. Choose one to resume and Orca opens a fresh terminal in the original folder and reconnects to that conversation ([Agent session history](https://orca.dev/docs/agents/session-history)).",
    ],
    myths: [
      "\"The agent exited, so everything we discussed is lost.\" It isn't. Each agent stores its own transcripts on disk, and Orca's session history panel reads exactly those, so you can find the conversation and continue it ([Agent session history](https://orca.dev/docs/agents/session-history)).",
      "\"A workspace can only have one session.\" It can have several. The docs say each workspace has its own set of agent terminals ([Worktrees](https://orca.dev/docs/model/worktrees#the-model)), and every extra agent tab is another session. They all edit the same copy of the files, though, so if two agents shouldn't get in each other's way, give each its own workspace.",
    ],
  },
  "status": {
    title: "Status glyphs", group: "Basics",
    one: "Status glyphs are the small marks on tabs and sidebar rows that tell you, without clicking into each one, whether an agent is working, waiting for you, done, or in trouble.",
    like: "Picture a row of machines at a laundromat. You don't crouch in front of one watching the drum. A glance at the lights tells you this one is still spinning, that one has finished, and the one in the corner stopped halfway and needs someone. With several agents running, the sidebar is that row of lights.",
    here: [
      "Agent tabs and workspace rows in the sidebar share one set of marks. There are six, all in the table below ([Agents & sessions](https://orca.dev/docs/model/agents-sessions#state-indicators)). The one to watch for is the amber question mark: ==it means the agent has stopped and is waiting for you to approve something or answer a question==, and it will sit there until you look. The \"Needs You\" count in the sidebar counts this same mark.",
      "How does Orca know? The docs say it reads the state from the terminal's title and from signals the agent sends, which Claude Code, Codex and several other agents do. So a tab with no mark at all usually means Orca doesn't recognize the program running in it. The official advice is to start the agent from the agent picker instead of typing its command by hand ([Agents & sessions](https://orca.dev/docs/model/agents-sessions)). And the moment an agent goes from working to idle, Orca also sends a [notification](/en/wiki/notifications/), so you find out even when you're not looking at the screen.",
    ],
    listTitle: "The six marks",
    listHead: ["What you see", "What it means"],
    list: [
      ["Spinner", "Working"],
      ["Amber question mark", "Waiting for you: it needs permission or has a question"],
      ["Green check, or a green dot in the sidebar", "Done. The sidebar's green dot also covers a session that is live but quiet"],
      ["Red dot", "Blocked, interrupted or failed"],
      ["Gray dot", "Idle"],
      ["Nothing", "A plain terminal, not an agent Orca recognizes"],
    ],
    myths: [
      "\"Green means the task was done right.\" Green only says the agent has stopped. It doesn't say the result is correct. That part is yours: open the [diff](/en/wiki/diff/) and see what it changed ([Your first 3-agent session](https://orca.dev/docs/first-session)).",
      "\"No glyph on the tab means the agent died.\" No. Trouble is a red dot. No mark at all means Orca is treating the tab as a plain terminal and didn't recognize an agent in it ([Agents & sessions](https://orca.dev/docs/model/agents-sessions#state-indicators)).",
    ],
  },
  "chat-terminal": {
    title: "Chat UI and the terminal", group: "Working with agents",
    one: "There are two ways to look at the same agent: Chat UI shows you the conversation, and the terminal shows every line the agent prints. Both are fully supported, and you can choose per agent.",
    like: "Think of two kinds of seats in one restaurant. In the dining room the dish arrives finished and you just eat. At the counter facing the open kitchen you watch the cook chop, toss the pan and wipe down the stove. The food comes from the same kitchen. The only difference is how much you want to see.",
    here: [
      "Chat UI looks like a messaging app: the transcript above, a composer below, and a few agent controls. The terminal is the agent as it natively runs, and Orca's terminal is the same kind VS Code uses ([Terminal](https://orca.dev/docs/terminal)). The docs draw the line this way: chat shows the conversation, meaning messages, tool activity, visuals and file links, while the terminal shows everything the agent prints, down to every status line. Chat UI is available to everyone, and it's the choice already selected when you set Orca up for the first time. People who were using Orca before keep what they had. To change it, open **Settings ▸ Agents**. In the **Installed** list, each agent that supports chat has a **Chat** or **CLI** choice on its row, and **CLI** means its new sessions open in the terminal ([Chat UI](https://orca.dev/docs/agents/native-chat#choose-chat-or-cli)).",
      "You can also switch views partway through a conversation. Right-click an open agent tab: a chat tab offers **Continue in terminal**, and a terminal tab offers **Continue in chat**. In [session history](/en/wiki/session-history/) the matching actions are **Resume in New Chat** and **Resume in New Terminal**, which open a new tab with a copy of the conversation and leave the original as it was. The docs add that these actions depend on the agent, the saved conversation and the machine it runs on, so not every session has them ([Chat UI](https://orca.dev/docs/agents/native-chat#continue-a-conversation-in-chat-or-the-terminal)).",
    ],
    myths: [
      "\"Chat UI is a simplified version for beginners, and real work needs the terminal.\" The docs say both are fully supported. In the chat composer you can type `/` for slash commands and skills, switch models, and attach files and images when the host supports it. The terminal's strength is that it leaves nothing out ([Chat UI](https://orca.dev/docs/agents/native-chat#composer)). Use the one you find easier to read.",
      "\"If I switch an agent to chat in Settings, the terminal session I have open will change too.\" It won't. The docs state that changing this choice doesn't convert existing sessions. It only applies to new ones ([Chat UI](https://orca.dev/docs/agents/native-chat)). To move the conversation in front of you, use **Continue in chat** as described above.",
    ],
  },
  "permission-mode": {
    title: "Permission mode", group: "Working with agents",
    one: "Permission mode decides whether an agent asks before it acts. By default Orca lets it act without asking, and you can change that in Settings.",
    like: "It's like having a plumber in to fix a pipe. You can say \"replace whatever needs replacing, no need to check with me\", or \"tell me before you touch anything\". The first is faster and the second is safer. And remember one thing: you asked for the kitchen to be fixed, but that didn't lock the doors to the other rooms.",
    here: [
      "First, the default. Orca launches every supported agent with that agent's full-autonomy flag already applied, for example `--dangerously-skip-permissions` for Claude and `--dangerously-bypass-approvals-and-sandbox` for Codex. The idea, per the docs, is that the agent can keep going inside its own [workspace](/en/wiki/workspace/) without stopping for approval on every command ([Agents & sessions](https://orca.dev/docs/model/agents-sessions#launch-defaults)). On their agent list, the docs add a caution: ==a workspace is an isolated checkout, not a security sandbox==. The agent can still reach the files and network its process can reach, and unless you intentionally trust the agent and the task, the docs recommend making it ask ([Supported agents](https://orca.dev/docs/agents/supported)).",
      "You change it in **Settings ▸ Agents**. Current setups title the setting **Permissions**, and older ones show **Agent permissions**, so go by what's on your screen. The official docs call the two options Yolo and Manual, names the app doesn't use. **Full access** is the default act-without-asking mode (the docs' Yolo). **Each agent's own settings** (the docs' Manual) means Orca stops adding that flag, so the agent follows its own rules, which normally means asking you first. **Ask for approval**, which only the **Permissions** version has, makes the agent ask before edits and commands it isn't already allowed to make. The menu also has **Approve for me**, described in the interface as reviewing approval requests for you. The docs don't cover these last two yet, so go by what the interface says before relying on them. To change a single agent, expand its row and edit its launch arguments. A button next to the field restores the shipped value ([Agents & sessions](https://orca.dev/docs/model/agents-sessions#launch-defaults)).",
    ],
    myths: [
      "\"The agent only works inside its workspace, so letting it act without asking carries no real risk.\" A workspace stops agents from scrambling each other's files and nothing more. The docs are clear that it isn't a security sandbox, and the files and network an agent can reach go beyond that one folder ([Supported agents](https://orca.dev/docs/agents/supported)). An empty practice project is a fine place to let it run. For a project with things that matter, switch to asking first.",
      "\"Once I flip the global switch, every agent asks me first right away.\" There are two exceptions. The switch applies to agents launched from now on, so ones already running aren't affected. And any agent whose launch arguments or environment you customized is left alone, so your own command isn't overwritten ([Supported agents](https://orca.dev/docs/agents/supported#permissions-default)).",
    ],
  },
};
