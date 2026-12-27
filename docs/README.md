# Repository guide · 仓库导览

[Home](../README.md) · [中文首页](../README.zh-CN.md)

## From a lecture to a frame · 从成片找到代码

- **MIT 6.041** — [English guide](../mit6041/README.en.md) · [中文逐讲目录](../mit6041/)。这一套可以单独运行。先用 [frame.cjs](../mit6041/frame.cjs) 渲染，再对照[课堂板书时间表](../mit6041/L10/map.json)和[书写实现](../mit6041/L10/chalk.cjs)。
- **Studio** — [Drawing engine](../studio/) · [3D surfaces](../studio/patterns/01_3d_surface.ts) · [Derivations](../studio/patterns/04_phase_swap_derivation.ts)。先读[文案原则](../studio/EDITORIAL.md)和[原声、板书与字幕](../studio/READING.md)。新课默认跟原声，旧例中的合成时钟和倒计时不用于原声课。
- **Production** — [Workflow](production-flow.md) · [New course](new-course-quickstart.md) · [Music credits](../studio/MUSIC.md)。[导演与声音](../GEMINI.md)、[分幕制作](../AGENTS.md)和[画面规范](../production/cs336-lecture-animation/references/VISUAL_CONSTITUTION_v4.md)供制作时查阅。

## Earlier projects · 早期工程

The older projects share a directory layout. Follow one lecture ID across the tree, for example:

| CS336 · L01 | 入口 |
| --- | --- |
| Source material | [底稿与时间表](../intake/l01/) |
| Animation | [场景工程](../lectures/l01/) |
| Review | [审片记录](../reviews/l01/) |

- **CS336** — [L01–L17](../lectures/) · [L12 早期版本与发行包](../LECTURE12.md) · [L15 上集旧版](../lectures/l15-upper/)
- **CS229** — [首讲](../lectures/cs229-l01/) · [第二讲](../lectures/cs229-l02/) · [旧版规划](cs229-roadmap.md)
- **MiniMax-M4** — [Part 1](../lectures/minimax-m4-p1/) · [Part 2](../lectures/minimax-m4-p2/)

Local media paths in these notes refer to the production machine. The [historical status snapshot](../PIPELINE_STATE.md) records an earlier stage of production.

旧工程里的 `local/` 指制作机器上的素材目录。仓库更名后，`production/cs336-lecture-animation/` 仍是脚本实际使用的路径。
