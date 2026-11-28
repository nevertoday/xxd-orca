<div align="center">

# Orca for beginners

[中文](./README.md) · **English**

### Put several AIs to work at once, without them colliding

[Orca](https://orca.dev) is an open-source desktop app. It takes the AI agents you already use, like Claude Code or Codex, and runs several of them at once, each task in its own copy of the project.<br>This guide follows the official Orca docs and turns them into three lessons you can finish even if you've never learned Git.

<sub>Unofficial · free · open source · Chinese and English</sub>

</div>

## Sound familiar?

You ask an AI to change one thing and it takes ten minutes, so you wait. You open two windows so two AIs can work at once, and they edit the same file and one wipes out the other's changes. It says it's done, but you can't tell which lines it touched.

Those three things are what Orca handles. Each task gets a workspace, a separate copy of the project, so whatever an agent changes there can't touch another workspace. The sidebar shows who is working, who is waiting for you and who is done. Every change is laid out line by line, and you decide what to keep after you've looked.

Orca isn't a model and doesn't include an AI. It starts the agent you installed and signed in to, on your own subscription.

## Three beginner lessons

All three build one small thing: a personal card page of your own, in a fresh practice project that's safe to break.

| Lesson | What you do | Time |
| --- | --- | --- |
| 1 | Install Orca and put your first agent to work | 20 minutes |
| 2 | Run two at once without them colliding | 15 minutes |
| 3 | See what it changed and keep only what you like | 15 minutes |

Each lesson has a quick guess you answer with one click. Tick every item in a lesson's final checklist and the home page marks that lesson done.

## After the three lessons

- **Full guide** (8 steps): what Orca is, workspaces, agents, chat or terminal, reviewing changes, the built-in browser, being away from the desk, going further.
- **How-tos** (20): one task each. Race three agents on the same task, make an agent ask before it acts, fix a new workspace that's missing dependencies, reply from your phone, what to do when Orca gets slow.
- **Wiki** (27 entries): every term in the guide in one sentence, with an analogy, what it is in Orca, and common misconceptions.
- **FAQ**: whether you need to code, what it costs, whether the default full-autonomy mode is safe.

## Is it for you?

Yes, if you already use (or are about to use) an AI agent that edits files on its own, you often want two or three things done at once, and you want to see what the AI changed before keeping it.

Not yet, if you only chat with AI in a web page and never let it touch files on your computer, or you do one small thing at a time and one agent is plenty.

The official docs say Orca is designed for people who already write code and read diffs. What this guide adds is explaining those prerequisites in plain words.

## How the guide stays accurate

- Every fact is checked against the [official Orca docs](https://orca.dev/docs), and pages link their sources.
- Button and menu names are written exactly as the app shows them: Chinese pages follow the Chinese interface, English pages the English one. `npm run check` compares every bold label with the interface strings in Orca's source.
- If the official docs don't say it, the guide doesn't either.

Orca ships almost daily. The version this guide was checked against is in [docs/MAINTAINING.md](./docs/MAINTAINING.md) (in Chinese). If something no longer matches, please open an issue.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4470
npm run build      # output in dist/
npm run check      # after building: whole-site, UI label and example checks
```

## Disclaimer

This is an unofficial guide to Orca, not affiliated with the team that builds it. Orca is open-source software from [stablyai/orca](https://github.com/stablyai/orca) under the MIT License. For features and how they work, the [official docs](https://orca.dev/docs) are the source of truth.

The text and code of this guide are released under the MIT License. The interface uses [xxd-ui-kit](https://github.com/nevertoday/xxd-ui-kit).
