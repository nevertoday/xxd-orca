| English | Chinese | German | rule |
| --- | --- | --- | --- |
| workspace | 工作区 | Arbeitsbereich | translate to match Orca UI (`der Arbeitsbereich`, Pl. `Arbeitsbereiche`); keep `Workspace` only for Slack workspaces or literal English docs |
| agent | 智能体 | Agent | keep English (matches Orca UI); capitalize and decline as weak noun (`der Agent`, Gen./Dat./Akk. `Agenten`, Pl. `Agenten`; compounds `Agenten-`, `Standard-Agent`) |
| project | 项目 | Projekt | translate to match Orca UI (`das Projekt`, Pl. `Projekte`) |
| Git | Git | Git | keep English; never bold and never translate; hyphenate compounds (`Git-Repository`) |
| branch | 分支 | Branch | keep English (matches Orca UI and German dev usage); `der Branch`, Pl. `Branches`; gloss on first use (`eine parallele Verlaufslinie`) |
| base ref | 基准分支 | Basis-Ref | hybrid compound (`die Basis-Ref`); gloss on first use (`der Standard-Ausgangspunkt für neue Arbeitsbereiche, meist origin/main`) |
| session | 会话 | Sitzung | translate to match Orca UI (`Verlauf der Agentensitzungen`; `die Sitzung`, Pl. `Sitzungen`) |
| status glyph | 状态图标 | Statussymbol | translate (`das Statussymbol`, Pl. `Statussymbole`) |
| Chat UI | 聊天界面 | Chat-Oberfläche | translate to match Orca Settings UI (`die Chat-Oberfläche`); use bold `**Chat-UI**` only for the onboarding radio option (`settings.defaultAgentView.chat`) |
| terminal | 终端 | Terminal | keep English (matches Orca UI); capitalize as neuter noun (`das Terminal`, Pl. `Terminals`) |
| permission mode | 权限模式 | Berechtigungsmodus | translate (`der Berechtigungsmodus`); aligns with `Berechtigungen` in Orca UI |
| split pane | 分屏 | geteilter Bereich | translate (`der geteilte Bereich`, Pl. `geteilte Bereiche`; aligns with `Terminal teilen` in Orca UI) |
| Jump Palette | 跳转面板 | Jump Palette | keep English (official docs name, `die Jump Palette`); gloss on first use (`das Suchfeld zum schnellen Wechseln per Cmd+K`) |
| diff | 改动对比 | Diff | keep English (`der Diff`, Pl. `Diffs`); gloss on first use (`der Vorher-nachher-Vergleich deiner Änderungen`) |
| annotation | 批注 | Anmerkung | translate (`die Anmerkung`, Pl. `Anmerkungen`); note that inside the diff UI Orca labels each item `Notiz` |
| staging | 暂存 | Vormerken | translate to match Orca UI (`**Vormerken**` / `**Alle vormerken**`; `das Vormerken`, verb `vormerken`, part. `vorgemerkt`); mention `Staging` once in the wiki if helpful |
| commit | 提交 | Commit | keep English (matches Orca UI and German dev usage); `der Commit`, Pl. `Commits`, verb `committen`; explain on first use |
| push | 推送 | Push | keep English (matches Orca UI and German dev usage); `der Push`, Pl. `Pushes`, verb `pushen`, part. `gepusht`; explain on first use |
| PR | PR | PR | keep English (matches Orca UI); `der PR`, Pl. `PRs`; spell out `Pull Request` where English does and explain on first use |
| notification | 通知 | Benachrichtigung | translate to match Orca UI (`die Benachrichtigung`, Pl. `Benachrichtigungen`) |
| mobile app | 手机 App | mobile App | translate (`die mobile App`, in titles `Mobile App`) |
| hibernation | 休眠 | Ruhezustand | translate to match Orca UI (`der Ruhezustand`); note that the app setting is `**Agenten-Ruhezustand**` |
| session history | 会话历史 | Sitzungsverlauf | translate (`der Sitzungsverlauf`); use bold `**Verlauf der Agentensitzungen**` for the right-sidebar panel heading |
| built-in browser | 内置浏览器 | integrierter Browser | translate (`der integrierte Browser`, in titles `Integrierter Browser`; or `Orca-Browser` when echoing menu labels) |
| Design Mode | 设计模式 | Design Mode | keep English (official docs name, `der Design Mode`); gloss on first use (`Anklicken eines Seitenelements für den Agenten`, in the app `**Anmerken, Erfassen oder Zeichnen**`) |
| shared paths | 共享路径 | gemeinsam genutzte Pfade | translate to match Orca UI (`gemeinsam genutzte Pfade`, in titles `Gemeinsam genutzte Pfade`; bold `**Gemeinsam genutzte Worktree-Pfade**` for the setting) |
| SSH | SSH | SSH | keep English (`das SSH`); gloss on first use (`der Standardweg zur Anmeldung auf einem anderen Computer`) |
| Remote Orca Server | 远程 Orca 服务器 | entfernter Orca-Server | translate to match Orca UI (`ein entfernter Orca-Server`, Pl. `entfernte Orca-Server`; bold `**Entfernte Orca-Server**` in Settings) |
| automation | 自动化 | Automatisierung | translate to match Orca UI (`die Automatisierung`, Pl. `Automatisierungen`) |
| Bot | Bot | Bot | keep English (matches Orca UI); always capitalize as German noun (`der Bot`, Pl. `Bots`) |
| orchestration | 编排 | Orchestrierung | translate (`die Orchestrierung`) |
| Orca CLI | Orca CLI | Orca CLI | keep English (`die Orca CLI`); gloss on first use (`der Befehl orca für das Terminal`) |
| worktree | 工作树 | Worktree | keep English (matches Orca UI); `der Worktree`, Pl. `Worktrees`; gloss on first use (`ein zusätzlicher Arbeitsordner für dasselbe Git-Repository`) |
| note | 备注 | Notiz | translate to match Orca UI (`die Notiz`, Pl. `Notizen`; for feedback pinned to a diff line or browser element) |
| prompt | 提示词 | Prompt | keep English (matches Orca UI); `der Prompt`, Pl. `Prompts`; gloss on first use if needed (`die Anweisung an den Agenten`) |
| sidebar | 侧边栏 | Seitenleiste | translate to match Orca UI (`die Seitenleiste`, Pl. `Seitenleisten`; `linke` / `rechte Seitenleiste`) |
| tab | 标签页 | Tab | keep English (matches Orca UI); `der Tab`, Pl. `Tabs`; compounds like `Browser-Tab`, `Agenten-Tab` |
| pane | 窗格 / 区域 | Bereich | translate (`der Bereich`, Pl. `Bereiche`; or `Fensterbereich` when contrasting with a tab) |
| sleep (an agent sleeping) | 休眠 / 智能体睡眠 | in den Ruhezustand versetzen / ruhen | translate to match Orca UI (`**In Ruhezustand versetzen**`, `**Im Ruhezustand**`, `**Ruhende**`); never use `Schlaf` |
| lesson | 课 | Lektion | translate (`die Lektion`, Pl. `Lektionen`) |
| step | 步 | Schritt | translate (`der Schritt`, Pl. `Schritte`) |
| how-to | How-to | Kurzanleitung | translate (`die Kurzanleitung`, Pl. `Kurzanleitungen`) |
| checkpoint | 检查点 | Checkpoint | keep English (`der Checkpoint`, Pl. `Checkpoints`; component UI title is `Bevor du weitergehst, prüf kurz`) |
| Stuck? | 卡住了？ | Kommst du nicht weiter? | translate; fixed `##` heading at the end of every guide and how-to page (and in cross-references) |
| Illustration | 示意 | Beispiel | translate (`Beispiel: So ungefähr sieht es in Orca aus`) |

- Address the reader consistently with lowercase `du` / `dir` / `dein` (capitalized only at sentence start) and direct informal imperatives (`Probier`, `Schau`, `Klick`, `Zieh`), keeping sentences plain and free of stiff *Behördendeutsch*.
- Use `der Agent` with weak declension (`dem`/`den Agenten`, Pl. `die Agenten`), `das` or neuter treatment for `Orca` without bolding product names, and never assume gender when the source does not state one.
- Always use German typographic quotation marks `„…“` in prose, UI strings, and JSX/MDX attribute values so attribute delimiters never break.
- Never use em dashes (U+2014); join clauses with commas, colons, parentheses, or new sentences, and attach `…` directly to the preceding word without a space.
- Reserve `**…**` strictly for Orca interface labels looked up in `docs/l10n/labels/de.md`; keep emphasis in `<strong>…</strong>` and keyboard shortcuts (`Cmd+K`, `Ctrl+K`) verbatim inside inline code.
