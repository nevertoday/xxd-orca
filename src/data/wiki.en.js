// English Wiki entries: same slugs and structure as wiki.js. Only the text fields; slug/see/step/howto come from the Chinese files.
// The entries live in wiki/a.en.js, b.en.js and c.en.js; this file joins them.
// Same voice as the Chinese (docs/MAINTAINING.md): a friend who knows the app, explaining it plainly. `like` is a picture the reader recognizes,
// `here` is connected sentences, and each myth quotes what the reader might think, then answers it. At most one ==highlight== per entry.
// Site links point at /en/…; official links point at orca.dev/docs. UI labels in bold, exactly as the app's English interface shows them.
import { WIKI_A_EN } from "./wiki/a.en.js";
import { WIKI_B_EN } from "./wiki/b.en.js";
import { WIKI_C_EN } from "./wiki/c.en.js";

export const WIKI_GROUPS_EN = {
  "基本概念": "Basics",
  "和它一起干活": "Working with agents",
  "看和收": "Review and keep",
  "不守着它": "Not babysitting",
  "再往深走": "Going further"
};

export const WIKI_EN = { ...WIKI_A_EN, ...WIKI_B_EN, ...WIKI_C_EN };
