// Wiki 条目：每条同样的结构，一句话（one）、打个比方（like）、在 Orca 里（here，两段）、可选的清单表（list）、常见误区（myths）、相关（see）。
// 条目分三个文件写（wiki/a.js、b.js、c.js，英文在同名的 .en.js），这里只管分组的顺序和把它们接起来。
// 文字里可以用 **粗体**（只给界面上的名字）、==荧光笔==（每条最多一处）、++粗墨线++（只给照做会出错的坑）、`代码`、[外链](https://…) 和 [站内链接](/路径/)（lib/md.js 里简单转换）。
// 写法照 docs/MAINTAINING.md 的「怎么写」：像懂行的朋友讲给你听。like 是读者认得出的一个画面；here 写成连着的话；myths 先引读者心里的那句话，再直接回答。
// 内容依据见「资料来源」：Orca 官方文档（orca.dev/docs，只有英文，中英文页链同一篇）。界面上的名字，中文条目照 Orca 的中文界面写，英文条目照英文界面写，加粗。step: 对应的主线步骤；howto: 对应的 How-to。
// nav.js 的 GLOSSARY 用 wiki: 指向这里的 slug；加了条目，记得把对应术语指过去。
import { WIKI_A } from "./wiki/a.js";
import { WIKI_B } from "./wiki/b.js";
import { WIKI_C } from "./wiki/c.js";

export const WIKI_GROUPS = ["基本概念","和它一起干活","看和收","不守着它","再往深走"];

const all = [...WIKI_A, ...WIKI_B, ...WIKI_C];
// 按分组的顺序排：同一组的条目可以分在两个文件里
export const WIKI = WIKI_GROUPS.flatMap((g) => all.filter((w) => w.group === g));
