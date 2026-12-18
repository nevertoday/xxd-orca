# Orca tutorial glossary: Japanese (`ja`)

| English | Chinese | Japanese | rule |
| --- | --- | --- | --- |
| workspace | 工作区 | ワークスペース | translate; matches Orca app (**ワークスペース**). |
| agent | 智能体 | Agent | keep English `Agent` to match Orca's Japanese UI (**Agent**, **デフォルトの Agent**, **Agent の権限**); explain simply on first use as an AI that reads and edits files itself. |
| project | 项目 | プロジェクト | translate; matches Orca app (**プロジェクト**). |
| Git | Git | Git | keep English; product name, explain simply on first use as a tool that keeps folder history. |
| branch | 分支 | ブランチ | translate; matches Orca app (**ブランチ名**), explain simply on first use as a parallel line of history. |
| base ref | 基准分支 | ベース参照 | translate as `ベース参照` (matches **ベース参照を変更する** in Source Control); gloss on first use as `ベース参照（base ref）` and note Settings may show `基本参照`. |
| session | 会话 | セッション | translate; matches Orca app (**Agent セッション履歴**). |
| status glyph | 状态图标 | ステータスアイコン | translate; describe the spinner, amber question mark, green check, and red/gray dots in plain words. |
| Chat UI | 聊天界面 | チャット UI | translate as `チャット UI` to match Orca app (**チャット UI**); shorten to `チャット` only when matching UI **チャット**. |
| terminal | 终端 | ターミナル | translate; matches Orca app (**ターミナル**). |
| permission mode | 权限模式 | 権限モード | translate; matches **権限** / **Agent の権限** in Orca app. |
| split pane | 分屏 | 分割ペイン | translate as `分割ペイン` (matches Orca app); use `ペインを分割する` or `画面を分割する` for the action. |
| Jump Palette | 跳转面板 | ジャンプパレット | translate; gloss on first use as `ジャンプパレット（Jump Palette）`. |
| diff | 改动对比 | 差分 | translate as `差分` (matches Orca app); gloss on first use as `差分（diff）` so beginners recognize the English term. |
| annotation | 批注 | 注釈 | translate as `注釈` (matches **注釈** in Orca app); note that diff line comments are labeled `メモ` (**メモを追加**) in the app. |
| staging | 暂存 | ステージング | translate as `ステージング` (verb: `ステージする`; matches **ステージ** and **ステージオール**). Explain simply as picking what to include before committing. |
| commit | 提交 | コミット | translate as `コミット` (verb: `コミットする`; matches **コミット**); keep English in commands like `git commit`, explain simply on first use. |
| push | 推送 | プッシュ | translate as `プッシュ` (verb: `プッシュする`; matches **プッシュ**); keep English in commands like `git push`, explain simply on first use. |
| PR | PR | PR | keep English; gloss on first use as `PR（プルリクエスト）` and explain simply as a GitHub proposal to merge changes. |
| notification | 通知 | 通知 | translate; matches Orca app (**通知**). |
| mobile app | 手机 App | モバイルアプリ | translate as `モバイルアプリ` (matches Orca app `Orca モバイルアプリ`); use `スマートフォン` for "phone". |
| hibernation | 休眠 | スリープ | translate as `スリープ` (matches **スリープ** / **Agent のスリープ** in Orca app); note it pauses idle Agent terminals to free memory. |
| session history | 会话历史 | セッション履歴 | translate; matches Orca app (**Agent セッション履歴**). |
| built-in browser | 内置浏览器 | 内蔵ブラウザ | translate as `内蔵ブラウザ` (use `ブラウザ` without trailing `ー` to match **ブラウザ** and **Orca ブラウザで開く**). |
| Design Mode | 设计模式 | デザインモード | translate as `デザインモード`; gloss on first use as `デザインモード（Design Mode）` and mention the toolbar label **注釈、取得、描き込み**. |
| shared paths | 共享路径 | 共有パス | translate; matches Orca app (**ワークツリー共有パス**). |
| SSH | SSH | SSH | keep English; standard protocol name. |
| Remote Orca Server | 远程 Orca 服务器 | リモート Orca サーバー | translate; matches Orca app (**リモート Orca サーバー**). |
| automation | 自动化 | オートメーション | translate as `オートメーション` (matches Settings **オートメーション** and **オートメーションボタンを表示**); match **自動化** / **新しい自動化** when citing those exact UI rows. |
| bot | Bot | ボット | translate as `ボット` (matches **ボットを有効にする**, **新規ボット**, **ボットに引き渡す…** in `docs/l10n/labels/ja.md`); use **Bots** only for `settings.bots.title` if shown there. |
| orchestration | 编排 | オーケストレーション | translate; matches Orca app (`オーケストレーション`), explain simply on first use as one Agent coordinating several others. |
| Orca CLI | Orca CLI | Orca CLI | keep English; CLI/tool name (`orca` command). |
| worktree | worktree / 工作树 | ワークツリー | translate as `ワークツリー` (matches **ワークツリー** in Orca app); keep `git worktree` in English for the Git command/feature, gloss on first use as `ワークツリー（同じ Git リポジトリの別作業フォルダ）`. |
| note | 备注 | メモ | translate as `メモ` for diff line comments to match Orca app labels (**メモを追加**, **すべての未送信のメモ**, **メモの送信先**). |
| prompt | 提示词 | プロンプト | translate as `プロンプト` (matches **プロンプト** in Orca app); use `メッセージ` when English says "message". |
| sidebar | 侧边栏 | サイドバー | translate as `サイドバー` (matches **右サイドバーの切り替え**); write `右サイドバー` / `左サイドバー` without extra spaces. |
| tab | 标签页 | タブ | translate as `タブ`; matches Orca app (**新規タブで再開**, **新規ブラウザタブ**). |
| pane | 窗格 | ペイン | translate as `ペイン` (matches Orca app `分割ペイン` / `ターミナルペイン`); gloss simply on first use as a split section of the window. |
| sleep | 休眠 / 睡眠 | スリープ | translate as `スリープ` (verb: `スリープする` / `スリープ状態にする`) to match **スリープ** / **Agent のスリープ** in Orca app. |
| lesson | 课 | レッスン | translate as `レッスン` (e.g., `レッスン 1`, `3 つのレッスン`); matches `入門コース` naming. |
| step | 步 | ステップ | translate as `ステップ` (e.g., `ステップ 1`, `8 ステップ`); matches `完全ガイド` naming. |
| how-to | How-to | How-to | keep English; matches site section title `How-to：具体的なやり方`. |
| checkpoint | 检查点 | チェックポイント | translate as `チェックポイント` for the concept; keep the component box title as `次に進む前に確認`. |
| Stuck? | 卡住了？ | つまずいたときは？ | translate; use this exact heading at the end of every guide and how-to page. |
| Illustration | 示意 | 表示例 | translate as `表示例` for example output/reply boxes (`表示例：Orca ではだいたいこんな表示になります`). |

- **Register and tone**: Use polite です／ます調 in a warm, approachable voice with mixed short and long sentences and everyday vocabulary; omit `あなた` unless needed for clarity or contrast.
- **Spacing around Latin text and numbers**: Put a half-width space between Japanese characters and half-width Latin words or digits (`はじめての Orca`, `3 つのレッスン`, `Agent を動かす`), except next to full-width Japanese punctuation (`。`, `、`, `：`, `（`, `）`, `「`, `」`).
- **Punctuation and quotes**: Use full-width Japanese punctuation (`。`, `、`, `：`, `？`, `！`, `（…）`, `…`), full-width `：` for labels and subheadings (`完全ガイド：8 ステップ`), and `「…」` for quoted phrases, UI references in prose, and inner quotes inside MDX attributes. Never use em dashes (`—`).
- **Orca interface names**: Wrap every UI button, menu, tab, and setting name in `**…**` using the exact Japanese label from `docs/l10n/labels/ja.md`, and keep `<strong>…</strong>` strictly for prose emphasis.
- **Untranslated tokens in Japanese sentences**: Keep product names (`Orca`, `Claude Code`, `Codex`, `Cursor`, `Git`, `GitHub`, `GitLab`, `Linear`, `Slack`, `Tailscale`, `VS Code`, `Ghostty`), file names, commands, shortcuts, and `{placeholders}` verbatim in English, spaced naturally from surrounding Japanese characters.
