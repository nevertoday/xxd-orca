# Fact-check brief (xxd-orca)

The site in this folder is an unofficial learning site for Orca, the open-source desktop app by stablyai. Chinese is at the root and English is under /en/. Its rule: every factual statement about Orca comes from the official docs, and every UI label from the app's own strings. You check that, independently of the writers.

## Sources (local copies; read the ones your pages cite in full)
- Official docs: `docs/sources/raw/orca/docs/site/content/docs/<path>.mdx` (a link `https://orca.dev/docs/<path>` maps to that file; `https://orca.dev/docs` is `index.mdx`). Online-only pages (bots, migrate-from-conductor): `docs/sources/raw/web/<path with __ for />.txt`.
- Repo README: `docs/sources/raw/orca/README.md`.
- UI labels: `node scripts/orca-labels.mjs find "<fragment>"`; `node scripts/check-ui-labels.mjs <files>` compares bold labels against the app's strings. Where a page describes an interface flow the docs don't cover, the app source under `docs/sources/raw/orca/src/renderer/src/` is the reference.

## What to check, sentence by sentence
1. **Supported.** Each claim about Orca (what a feature does, options, shortcuts, defaults, limits, platforms) is stated or clearly implied by the official page it links or a nearby one, or visible in the app's strings/source. Plain-language explanation and the writer's own clearly marked examples are fine. Invented options, numbers or behavior are not.
2. **Not distorted.** Permission defaults, what a workspace isolates (files, not security), what deleting a workspace removes, telemetry, what runs where (local / SSH / remote server), bots' reach and who can ask them: exactly what the docs say, no stronger and no weaker.
3. **Forbidden content absent.** No prices for agent subscriptions, no rate-limit workarounds, no advice to weaken OS security, no keys or tokens in prompts. Shell commands are ones the docs show or trivially safe, with no `sudo` and nothing that deletes.
4. **Labels.** Bold labels match the app in that page's language. A label copied from the docs that the app no longer uses is an error.
5. **Links.** Each official link points at a page that exists locally and supports the sentence. An `#anchor` matches a heading on that page (lower-case, hyphens).
6. **zh and en agree** on every fact.
7. **No copying** of official paragraphs. At most one short quote per page.
8. **Beginner safety.** A reader who has never used Git could follow the steps without being told to do something that could lose their own work without a warning.

## What to do
- Fix problems directly in your files only, with the smallest edit: correct, soften to what the source says, or delete. Keep the voice and the rules in `docs/MAINTAINING.md`. Edit zh and en together.
- Don't run `npm run build` or any server. Don't run git commands that change state. Don't touch files outside your list.
- Report: each change (file:line, old claim, what the source says with file and a few words, new text), borderline claims you kept, and counts (claims checked, changed, deleted).
