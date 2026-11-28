# Shared brief for content writers (xxd-orca)

## The operator's goal
An independent, open-source, unofficial learning site (planned at orca.xiaoxiaodong.ai) about Orca, the open-source desktop app by stablyai that runs several AI coding agents side by side, each task in its own workspace (a git worktree). The reader the operator cares most about is a **beginner who should enjoy learning it** (小白乐在其中): someone who chats with AI, has just started (or is about to start) letting an agent like Claude Code or Codex edit files, and has never learned Git. The site also serves people who already use Orca and want to understand it. v1 is Chinese (root) and English (`/en/`).

The sister site in `/Volumes/T7-usb/js/xxd-keyboard-maestro` (read-only for you) is the model for tone and page shapes: it reads like a friend who knows the product explaining it (one core idea per page, a picture or small story first, connected sentences). Read 2 or 3 of its matching pages before you write: `src/pages/start/1-first-macro.mdx`, `src/pages/guide/1-groups.mdx`, `src/pages/howto/paste-plain.mdx`, `src/data/wiki.js` (first two entries), `src/data/faq.js`, and their `/en/` twins.

## Read before writing
1. `docs/MAINTAINING.md` in this project: the hard rules, the 「怎么写」 voice section, 「让新手学得进去的三样东西」, 「界面名字」. Follow them exactly.
2. `docs/sources/README.md`: facts worth remembering and what never goes on the site.
3. The official docs for your pages, in full: `docs/sources/raw/orca/docs/site/content/docs/**/*.mdx` (the file path is the URL: `model/worktrees.mdx` is `https://orca.dev/docs/model/worktrees`; `index.mdx` is `https://orca.dev/docs`). Bots pages exist only online; plain-text copies are in `docs/sources/raw/web/*.txt` (first line is the URL). `docs/sources/raw/orca/README.md` is the repo README.
4. `src/data/nav.js`: the page list, titles, one-line summaries and the GLOSSARY (`<Term k="…" />` keys). Your page must deliver what its nav.js title and `sum` promise.
5. `src/components/*.astro`: each component's props are in its header comment.

## Facts and sources
- Every factual statement about Orca (what a feature does, its options, shortcuts, limits, defaults) comes from the official docs copy. Write it in your own words; quote at most one sentence at a time; link the page (`https://orca.dev/docs/<path>`). Use an `#anchor` only for a heading that exists on that page; fumadocs ids are the heading lower-cased with spaces as hyphens and punctuation dropped (`## Agent-finished pings` → `#agent-finished-pings`). When unsure, link the page without an anchor.
- Not in the docs → don't write it. If you know something from experience but can't find it in the copy, leave it out or say "see the official docs" with a link.
- **The docs lag behind the app.** For a button or menu name, the app's own strings win (see UI labels below). When the docs describe a flow whose labels you can't confirm in the strings, describe what the control does instead of naming it. You may read the app's source (`docs/sources/raw/orca/src/renderer/src/`, `mobile/`) to confirm what the interface shows (which items a menu has, what a dialog asks), but describe only what the reader sees, never internals.
- Orca is free and open source (MIT). Agents need the reader's own subscriptions: say "see each vendor's site", never a price, never tips for getting around rate limits. The official account-switching features may be described only as the docs describe them.
- Orca launches agents with their permission-bypass flag by default, and the official docs warn that a workspace is an isolated checkout, not a security sandbox. Wherever a page has the reader start an agent for the first time or widen what agents can reach (remote machines, bots, automations), say this plainly and say where to change it. No scare tone, no shrugging it off.
- Never tell readers to weaken OS security, paste keys or tokens into prompts, or share accounts. Shell commands must be ones the official docs show or trivially safe ones (`pwd`, `git status`); never `sudo`, never anything that deletes.
- The site is unofficial. Don't speak for the Orca team.

## UI labels
- zh pages use Orca's **Chinese** interface; en pages use its **English** interface. Write every button, menu, tab and setting name exactly as the app shows it, in bold: `**添加项目**` / `**Add project**`. Menu paths use ▸: `**设置 ▸ 代理**` (the Chinese UI calls the Settings entry 代理; site prose still says 智能体).
- Look labels up, don't guess, and don't copy them from the docs: `node scripts/orca-labels.mjs find "<English or Chinese fragment>"` prints matching English ⇄ Chinese pairs from the app's strings. For context (which screen a string is on), grep the key in `docs/sources/raw/orca/src/renderer/src/i18n/locales/en.json` and `zh.json` (same key in both; mobile app: `mobile/src/i18n/locales/`).
- `**…**` is only for UI labels. For emphasis use `<strong>` (in wiki/faq data strings, rephrase instead; `==highlight==` at most once per entry).
- Product names (Orca, Claude Code, Codex, Cursor, Git, GitHub) are not bold.
- Shortcuts in code: `Cmd+J`. Give macOS and Windows / Linux both when they differ, or use `<Tabs>`.
- `node scripts/check-page.mjs <your files>` runs the label check on your files. Fix what it flags. If it flags a real label it doesn't know, say so in your report; don't edit the allowlist.

## Site vocabulary (zh / en)
工作区 / workspace (the docs often say worktree; mention that once where it helps, e.g. "背后是 Git 的 worktree") · 智能体 / agent (first use on a page: 「能自己动手改文件的 AI，比如 Claude Code、Codex」) · 项目 / project · 改动对比 / diff · 提交 / commit · 推送 / push · 分支 / branch · 批注 / note or annotation · 聊天界面 / Chat UI · 终端 / terminal · Bot stays "Bot". Git words get a `<Term>` and a one-clause explanation on first use; most readers never learned Git.

## Examples
- Examples fit many kinds of readers in any country (see MAINTAINING). Everything is "something in a folder": a personal card page, a small shop's price-list page, course notes, a club's sign-up page, a résumé, a packing list, a family recipe collection. Pain first, then the fix. No country-specific things, no brands beyond what the official docs name.
- `docs/EXAMPLES.md` lists who and what each page uses; your brief names yours. Don't reuse another page's person or task.
- Prompts the reader gives an agent sound like talking to a capable friend, each one different in shape. They go in `<Copy>`.
- What an agent or Orca shows back goes in `<Reply>` (its default title already says 示意 / Illustration). Don't invent exact UI text there; keep it to plausible agent prose.
- Every step must be doable with what the docs and the app's strings show at the synced commit. Don't invent options.

## Files
- Write only the files your brief lists, zh and /en/ twin together, same facts, same structure, same components in the same order. Don't edit `src/data/nav.js`, `src/data/figs.js`, `src/data/ui.js`, scripts, or files another writer owns; list needed changes in your report (new glossary terms, a nav summary that no longer fits, a figure you want and where: say what relation it should show).
- The skeleton's pages contain one hidden comment (`{/* 待写：… */}` / `{/* TBD: … */}`) and placeholder `tldr`: replace them. Frontmatter: lessons `layout, lesson, tldr, description`; guide `layout, step, need, tldr, description`; how-to `layout, slug, step (optional), time, for, tldr, description`. `tldr` says in one sentence what the reader can do after the page (zh ≤ 60 chars). Quote a frontmatter value that contains `: ` or starts with `[`.
- Length: a lesson 900–1400 Chinese characters of prose plus components; a guide step 1000–1600; a how-to 500–900; a wiki entry like the sister site's. English about the same content, not longer.
- Site links go to pages only (`/guide/1-workspaces/`, `/en/guide/1-workspaces/`), never to another page's heading.

## Checks before you report
- `node scripts/check-page.mjs <all your mdx files>` passes (MDX compiles, components imported, Term keys and links valid, zh/en component counts equal, UI labels known). For data files (`src/data/wiki/*.js`, `faq*.js`): `node scripts/check-ui-labels.mjs <files>` passes and `node -e "import('./src/data/wiki.js')"` loads.
- **Do not run `npm run build`, `npm run dev`, or any server** (other writers share this folder; the maintainer builds). Don't run git commands that change state (no commit, no checkout, no stash).
- No bare `<`, `{`, `}` in MDX prose; one `<mark>` per page at most.

## Report
Files written; for each page its one core idea; the official pages each relies on; anything the docs and the app disagree on that you had to work around; statements you couldn't source (and left out); labels the checker rejected that you believe are real; figures you'd like (page, place, what it shows); glossary or nav changes you need.
