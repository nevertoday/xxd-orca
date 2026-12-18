| English | Chinese | Russian | rule |
| --- | --- | --- | --- |
| workspace | 工作区 | рабочее пространство | translate: matches the Orca Russian UI («Рабочее пространство»); decline naturally. |
| agent | 智能体 | агент | translate: matches the Orca Russian UI («Агент»); decline naturally (never «agent»). |
| project | 项目 | проект | translate: matches the Orca Russian UI («Проект»); decline naturally. |
| Git | Git | Git | keep English: never translate or bold; keep uninflected («история Git», «внутри Git»). |
| branch | 分支 | ветка | translate: standard Russian Git term and matches the Orca UI («ветка»); explain on first use as «параллельная ветка истории проекта». |
| base ref | 基准分支 | базовая ветка | translate: matches Chinese «基准分支»; optionally gloss «в документации — base ref» on first technical mention. |
| session | 会话 | сессия | translate: matches the Orca Russian UI («История сессий агентов»); decline naturally. |
| status glyph | 状态图标 | значок статуса | translate: concrete, friendly Russian for the marks on tabs and sidebar rows (avoid calquing «глиф»). |
| Chat UI | 聊天界面 | интерфейс чата | translate: matches the Orca Russian UI («Интерфейс чата»); in bold UI labels verify exact rows in `docs/l10n/labels/ru.md` (one screen uses «Чат»). |
| terminal | 终端 | терминал | translate: matches the Orca Russian UI («терминал»); decline naturally. |
| permission mode | 权限模式 | режим разрешений | translate: matches the Orca Russian UI («Разрешения»); explain on first use that it sets whether the agent asks before acting. |
| split pane | 分屏 | разделение окна | translate: clear Russian for splitting the window into regions (verb «разделить окно на области»); avoids confusion with monitor-wide «экран». |
| Jump Palette | 跳转面板 | панель перехода | translate: friendly Russian for the `Cmd+K` search box; optionally gloss «в документации — Jump Palette» on first mention. |
| diff | 改动对比 | diff | keep English: standard among Russian developers; keep uninflected («открыть diff», «строки diff») and gloss on first use as «сравнение изменений до и после». |
| annotation | 批注 | аннотация | translate: matches the wiki/glossary concept; note on first use that individual comments in the Orca UI are called «заметки». |
| staging | 暂存 | добавление в индекс | translate: matches the Orca Russian UI («Добавить в индекс», «Добавить всё в индекс»); gloss on first use as «выбор файлов перед коммитом». |
| commit | 提交 | коммит | translate: universal Russian Git term («сделать коммит», «закоммитить») and matches the Orca UI («Коммит»); keep `git commit` in English. |
| push | 推送 | push | keep English as the Git term («выполнить push», gloss on first use as «отправка коммитов на сервер»); keep uninflected, and use **Отправить** for the Orca UI button per `labels/ru.md`. |
| PR | PR | PR | English + gloss on first use («Pull Request: предложение объединить изменения из ветки с основной линией»); keep uninflected («открыть PR», «в этом PR»). |
| notification | 通知 | уведомление | translate: matches the Orca Russian UI («Уведомления»); decline naturally. |
| mobile app | 手机 App | мобильное приложение | translate: natural Russian («мобильное приложение Orca»); use **Мобильный доступ** for the Settings section name per `labels/ru.md`. |
| hibernation | 休眠 | гибернация | translate: matches official docs' «hibernation»; note on first use that the Orca UI calls it **Сон агентов**. |
| session history | 会话历史 | история сессий | translate: matches the Orca Russian UI («История сессий агентов»). |
| built-in browser | 内置浏览器 | встроенный браузер | translate: natural Russian matching the Orca UI («браузер Orca»); decline naturally. |
| Design Mode | 设计模式 | режим дизайна | translate: friendly Russian; mention English `Design Mode` when citing the official docs, and use **Пометки, захват и рисование** for the toolbar tool per `labels/ru.md`. |
| shared paths | 共享路径 | общие пути | translate: matches the Orca Russian UI («Общие пути рабочих деревьев»). |
| SSH | SSH | SSH | keep English: standard acronym, uninflected («по SSH», «через SSH»); gloss on first use as «способ подключиться к другому компьютеру». |
| Remote Orca Server | 远程 Orca 服务器 | удалённый сервер Orca | translate: matches the Orca Russian UI («Удалённые серверы Orca»); capitalize only in bold UI menu names. |
| automation | 自动化 | автоматизация | translate: matches the Orca Russian UI («Автоматизации», «Новая автоматизация»); decline naturally. |
| Bot | Bot | бот | translate: the Orca Russian UI uses «бот» («Новый бот», «Передать боту…», «Включить ботов»); decline naturally, and keep **Bots** only for the sidebar section header per `labels/ru.md`. |
| orchestration | 编排 | оркестрация | translate: standard Russian term; explain plainly on first use («один агент становится координатором и распределяет задачи между другими»). |
| Orca CLI | Orca CLI | Orca CLI | keep English: product/tool name, uninflected («команды Orca CLI», «через Orca CLI»). |
| worktree | 工作树 | worktree | keep English for the Git concept («worktree в Git», gloss on first use as «отдельная рабочая папка репозитория»); for Orca UI labels use «рабочее дерево» per `labels/ru.md` (e.g. **Создать рабочее дерево**). |
| note (a comment the reader leaves on a diff line) | 备注 | заметка | translate: matches the Orca Russian UI («Добавить заметку», «Все неотправленные заметки», «Отправить заметки»); decline naturally. |
| prompt | 提示词 | промпт | translate: standard Russian spelling is «промпт» (never «промт»); for the bold UI field name in Automations use **Запрос** per `labels/ru.md`. |
| sidebar | 侧边栏 | боковая панель | translate: matches the Orca Russian UI («Показать или скрыть правую боковую панель»); specify «левая» or «правая» when the source does. |
| tab | 标签页 | вкладка | translate: matches the Orca Russian UI («Новая вкладка браузера», «Продолжить в новой вкладке»); decline naturally. |
| pane | 窗格 | область | translate: clear Russian for a split region of the window («область окна», «область»); avoids colliding with «боковая панель» (sidebar). |
| sleep (an agent sleeping) | 休眠（智能体睡眠） | сон | translate: matches the Orca Russian UI («Сон агентов», «Перевести в сон», «В спящем режиме», «Спящие»). |
| lesson | 课 | урок | translate: natural Russian for beginner-track units («урок 1», «урок {n} из {total}»). |
| step | 步 | шаг | translate: natural Russian for full-guide units («шаг 1», «шаг {n} из {last}»). |
| how-to | How-to | how-to | keep English: write «How-to» in headings and nav, and uninflected «how-to» (or «инструкция how-to») in prose. |
| checkpoint | 检查点 | контрольная точка | translate: clear, natural Russian for reader progress checklists (avoid «чекпоинт»). |
| `Stuck?` (the heading at the end of every page) | 卡住了？ | Застряли? | translate: exact heading at the end of every guide and how-to page; matches «Застряли?» in `ui.json`. |
| Illustration (the label on example replies) | 示意 | Пример | translate: exact prefix before `:` in `reply.title` («Пример: примерно так это выглядит в Orca»). |

## Style rules for Russian (`ru`)

- **Address and register (`вы`)**: Address the reader with polite lowercase `вы` (`вам`, `ваш`, capitalized only at sentence start). Keep prose friendly, plain, and direct, never word for word.
- **No em dashes (`—`) as clause joiners**: Join clauses with a comma, colon, parentheses, or a new sentence. Use `—` only where Russian grammar requires it between subject and predicate (e.g. «Orca — это…»).
- **Russian typography**: Use guillemets `« »` for quotations (keeping JSX `code="…"` attributes valid), the ellipsis character `…`, and always write `ё` («всё», «ещё», «удалённый», «завершённый»).
- **Uninflected English terms**: Never attach Russian case endings with hyphens to Latin words (avoid «PR-а», «diff-а», «worktree-ев»); leave them uninflected («в этом PR», «строки diff», «внутри worktree»).
- **Gender neutrality**: Never refer to a person whose gender the source does not state using `он`/`она` or gendered past-tense verbs; rephrase cleanly.
- **Orca interface names (`**…**`)**: Bold spans are strictly for Orca UI names copied verbatim from `docs/l10n/labels/ru.md`. Use `<strong>…</strong>` for emphasis. Write `ИИ` in Russian prose (never `AI`).
