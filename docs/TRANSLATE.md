# Translation brief: 8 more languages

This is a tutorial website about **Orca** (orca.dev), a desktop app that runs several AI coding agents (Claude Code, Codex and others) side by side, each in its own workspace. The site is unofficial. The originals are Chinese (site root) and English (`/en/`). Since 2026-12-18 the whole site is also in Traditional Chinese (`zh-hant`), Japanese (`ja`), Korean (`ko`), German (`de`), French (`fr`), Spanish (`es`), Brazilian Portuguese (`pt`) and Russian (`ru`): the data files under `src/l10n/<lang>/` and the pages under `src/pages/<lang>/`. When the English changes, the same change is translated into all 8.

Translation is done by Gemini (`agy -p … --model gemini-4-hydrogen-xhigh`), one file per call. Claude reviews each language against the English. This file is the brief every translator receives, together with `docs/l10n/glossary/<lang>.md` (the term list for that language; on this site also `docs/l10n/labels/<lang>.md`, the Orca app's own interface names in your language).

## Who reads it
People who use AI agents to get things done on their computer but are not professional programmers: a shop owner, a teacher, a student, a designer. Most never learned Git. The site reads like a friend who knows Orca explaining it: a small everyday scene first, the pain, then the steps, in connected sentences. The translation must read that way in your language, written as a native technical writer would write a friendly tutorial, never word for word.

## Voice
- Address the reader as friendly tutorials in your language do: ja です／ます調; ko 해요체; es tú; pt (Brazil) você; fr vous; de du; ru вы; zh-hant 你.
- Short and long sentences mixed, joined with your language's natural "because / so / but / for example". Plain everyday words. No officialese, no marketing words.
- Faithful: same facts, steps, numbers, warnings and emphasis. Add nothing, drop nothing, explain no more than the source does.
- **No em dashes (—).** The English uses none. Join clauses with a comma, colon, parentheses or a new sentence. Russian keeps the dash its grammar requires between subject and predicate, only not as a clause joiner.
- Never refer to a person whose gender the source does not state with he/she; rephrase.
- French: non-breaking space before `:` `?` `!` `;` and inside « ». German: „…“. Japanese and Chinese: full-width punctuation, 「」 for quotes.

## Traditional Chinese (`zh-hant`) is made from the Chinese original
For `zh-hant` the source is the **Simplified Chinese** file, not the English (the English is given only as the structure reference). Convert it to Traditional Chinese **as written in Taiwan**: both the characters and the vocabulary (软件→軟體, 文件→檔案 when it means a file, 文件夹→資料夾, 默认→預設, 设置→設定, 窗口→視窗, 屏幕→螢幕, 鼠标→滑鼠, 程序→程式, 网络→網路, 服务器→伺服器, 保存→儲存, 链接→連結, 视频→影片, 信息→訊息, 项目→專案, 终端→終端機, 粘贴→貼上, 搜索→搜尋, 数据→資料, 界面→介面, 支持→支援, 打印→列印, 内存→記憶體, 登录→登入, 账号→帳號, 用户→使用者, 插件→外掛程式, 菜单→選單, 点击→點擊 or 按一下, 运行→執行, 命令行→命令列, 文本→文字, 字符→字元, 质量→品質, 智能→智慧 where Taiwan says so). Keep the source's sentences, tone and punctuation (「」 stays); do not rewrite or shorten. Everything below about structure applies to `zh-hant` too.

## Never change (copy exactly)
- Code, inline code, commands, flags, file names and paths, URLs of other sites, version numbers, keyboard keys, `{placeholders}`.
- Shell code blocks. A code block that is a prompt in plain prose for the reader to give an agent is translated (keep commands, paths and names inside it).
- MDX/JSX structure: every component tag and attribute name, and the values of `id`, `k` (Term keys are Chinese words: keep them exactly, also in `zh-hant`), `type`, `src`, `w`, `h`, `lang`, `date`, `group`. `import` lines untouched. Frontmatter keys stay; keep `layout`, `step`, `slug`, `lesson` exactly; translate only the values of `title`, `tldr`, `description`, `need`, `time`, `for`.
- In `src/l10n/<lang>/*.json`: every key, array length and `{placeholder}` stays exactly; translate only string values. Keys that are Chinese words (wiki `groups`, nav `glossary`) are keys: keep them.
- Text inside `[[…]]` in a `<Copy code>` is a blank the reader fills in: keep the double brackets and the same number of blanks, translate the words inside.

## Orca interface names (the most important rule on this site)
- The Orca app is localized into your language. Every button, menu, tab and setting name is written **exactly as the Orca app shows it in your language**, in bold: English `**Add project**` becomes the name in `docs/l10n/labels/<lang>.md` (column "This language's app"). Look every bold name up in that table. Never translate a label yourself, never leave it in English unless the table's entry for your language is English.
- When the table has several rows for one English name, pick the row whose Chinese matches what the Chinese page writes at the same spot (the Chinese page is given to you for this).
- Menu paths keep ▸ and each part is looked up separately: `**Settings ▸ Agents**`.
- A bold name with a number in it (`**Send 3 notes**`) follows the app's wording in your language with the same number; find the pattern by searching the label table for the words around the number, or keep the sentence free of the bold name if you cannot find it and say what the button does.
- `**…**` is ONLY for interface names. For emphasis the English uses `<strong>…</strong>`: keep it as `<strong>` on the corresponding words. Never turn `<strong>` into `**` or the other way round. In languages with capital letters, never start a bold span with a capital letter unless it is an interface name.
- macOS names use Apple's wording in your language (System Settings, Privacy & Security, Files and Folders).
- Product names are never bold and never translated: Orca, Claude Code, Codex, Cursor, Git, GitHub, GitLab, Linear, Slack, Tailscale, VS Code, Ghostty. "Bot" stays `Bot` unless your language's Orca app uses another word (check the table).
- Site vocabulary: use the words the Orca app itself uses in your language for workspace, agent, project, note, Chat UI, terminal (look them up in the label table) so that the prose and the bold names agree. Git words (branch, commit, push, worktree, diff) use what developers say in your language; they are explained on first use because most readers never learned Git.
- Keyboard shortcuts stay as written inside code: `Cmd+J`, `Ctrl+Shift+P`.
- Example people keep their names (write foreign names the way your language normally does). Examples stay universal: do not localize them to your country, add no brands, holidays, currencies or documents that the English does not have.

## Keep consistent across the whole site
- **Term list first.** Use `docs/l10n/glossary/<lang>.md` for every term in it, the same way on every page.
- **Link text = the target page's title** in your language (`src/l10n/<lang>/nav.json`: lessons, steps, howto). Do not paraphrase it.
- **The `## Stuck?` heading** (at the end of every guide and how-to page) is the same words on every page, as the term list has it.
- Headings are short labels, not sentences. Keep them as short as the English.

## Do translate
- All prose, headings, list items, table cells, `title="…"`, `q="…"`, Checkpoint `items`, Quiz questions, options and explanations, Callout titles, Reply bodies, figure captions.
- Prompts the reader copies (`<Copy code="…">`): translate them so a reader of your language would naturally say them to an agent, keeping commands, paths, names and `[[blanks]]`.
- Every `<Term k="…" />` gets a `text="…"` attribute holding your language's term from the term list, inflected to fit the sentence (the English pages don't need it, yours do: without it the page shows the English term mid-sentence). If the English already has `text=`, translate its value.
- Internal links: `/en/…` becomes `/<lang>/…` everywhere (`/en/guide/1-x/` → `/ja/guide/1-x/`), anchors (`#…`) unchanged. External links stay identical.

## MDX safety
- No bare `<`, `{` or `}` in prose; placeholders go inside inline code as in the English.
- Keep quotes in attribute values valid: if a translated `title="…"` or `code="…"` value needs a double quote, use your language's typographic quotes instead of `"`.
- Keep the single `<mark>` on the sentence that corresponds to the English one, `<u>` likewise.
- Never end a bold span with punctuation directly followed by text (`**…とき**。目的`, not `**…とき。**目的`).
- A frontmatter value that contains `: ` or starts with `[`, `"`, `'`, `*`, `&`, `!`, `%`, `@` or a backtick goes in double quotes.
- Markdown tables keep the same number of columns and rows.

## What to translate
Every file has an English template of the same name; translate it into the same path under your language, keeping its shape. Templates are generated (`node scripts/l10n.mjs export`); never edit `src/l10n/en/`.

| Your file | English template | What it holds |
| --- | --- | --- |
| `src/l10n/<lang>/ui.json` | `src/l10n/en/ui.json` | All fixed site text: top bar, sidebar, footer, search, home page, page frames, components. Arrays are text around a link or a key, in order. `partial` holds the few lines shown while a language has only the home page and lessons. |
| `src/l10n/<lang>/nav.json` | `src/l10n/en/nav.json` | Lessons and steps by slug (`title`, `minutes`, `sum`), how-to groups and titles, and `glossary` by Chinese term key (`label`: your term; `tip`: the one-line hover explanation). |
| `src/l10n/<lang>/wiki.json` | `src/l10n/en/wiki.json` | `groups` keyed by the Chinese group name; `entries` by slug. Inline markup as in English: `**bold**`, `==one highlight==`, `++underline++`, `` `code` ``, `[text](https://…)`, `[text](/<lang>/…)`. |
| `src/l10n/<lang>/faq.json` | `src/l10n/en/faq.json` | By group id: `title` and `items`, each a [question, answer] pair. Keep the order. |
| `src/l10n/<lang>/figs.json` (and `demos.json` where the site has one) | same name under `src/l10n/en/` | Text inside diagrams and demos: short labels. Keep keys, symbols and arrays. |
| `src/pages/<lang>/start/*.mdx`, `guide/*.mdx`, `howto/*.mdx` | `src/pages/en/…` | The three lessons, the full guide and the how-tos. Same file names, same frontmatter keys, same imports (paths as in the English page). |

The home page, wiki, FAQ, how-to index and 404 page are shells that read these files (`node scripts/l10n.mjs pages`).

## Term list (`docs/l10n/glossary/<lang>.md`)
A table `| English | Chinese | <your language> | rule |` with one row for every key of `glossary` in `nav.json` and for these words: workspace, agent, project, diff, commit, push, branch, worktree, note (a comment the reader leaves on a diff line), Chat UI, terminal, Bot, prompt, sidebar, tab, pane, sleep (an agent sleeping), lesson, step, how-to, checkpoint, `Stuck?` (the heading at the end of every page), Illustration (the label on example replies). It is written once per language before anything else is translated, and every later file follows it.

## Checks (maintainer)
`node scripts/l10n.mjs check <lang>` (keys, array lengths, placeholders, links, inline code, untranslated English or Chinese, leftover Simplified characters in `zh-hant`; for pages: frontmatter, imports, headings, component order and ids, Term `text`, compile, `<mark>`), `node scripts/l10n.mjs status`, `L10N_FULL=<lang> npm run build` to preview a language as a full site, then `npm run check`.
