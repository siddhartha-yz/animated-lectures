# Repository guide · 仓库导览

[Home](../README.md) · [中文首页](../README.zh-CN.md)

## Find a lecture · 找课

| Course | Start here · 入口 |
| --- | --- |
| MIT 6.041 | [All 25 lectures](../mit6041/README.en.md) · [中文逐讲目录](../mit6041/) · [Trailer](../mit6041/L00/) |
| Stanford CS336 | [17 projects with notes and reviews](../lectures/README.md) · [L12 独立剪辑](../archive/cs336-l12/) · [L15 旧版](../lectures/l15-upper/) |
| Stanford CS229 · MiniMax-M4 | [Earlier projects · 旧版工程](../lectures/README.md#other-projects) |

For MIT 6.041, try the [frame renderer](../mit6041/frame.cjs). For the other courses, the project index connects each animation in [lectures](../lectures/) to its [source notes](../intake/) and [review records](../reviews/).

## Make an animation · 做动画

- **Start with the lecture.** [文案原则](../studio/EDITORIAL.md) · [原声、板书与字幕](../studio/READING.md) · [配乐与署名](../studio/MUSIC.md)。对照第 10 讲的[板书时间表](../mit6041/L10/map.json)和[书写实现](../mit6041/L10/chalk.cjs)，看老师停下来写字时动画怎么跟。
- **Draw a scene.** [Studio](../studio/) · [3D surfaces](../studio/patterns/01_3d_surface.ts) · [Derivations](../studio/patterns/04_phase_swap_derivation.ts)。原声课按课堂节奏走，不套用旧例的合成时钟和倒计时。
- **Produce a lecture.** [Pipeline](../pipeline/) · [制作流程](production-flow.md) · [新课指南](new-course-quickstart.md) · [导演与声音](../GEMINI.md) · [分幕制作](../AGENTS.md) · [视觉规范](../production/cs336-lecture-animation/references/VISUAL_CONSTITUTION_v4.md)。

## Earlier versions · 查旧版

- [CS336 L12 · 能力的影子](../archive/cs336-l12/) collects the old cuts, source files and editing tools. 从仓库根目录运行 `cd archive/cs336-l12` 后，旧版的 `film/`、`editions/` 和 `tools/` 相对路径仍然适用。
- [Production snapshot · 2026-12-06](PIPELINE_STATE.md) · [CS229 旧版规划](cs229-roadmap.md) · [Codex Cloud](codex-cloud-setup.md) · [GCP](gcp-workstation-setup.md)。历史记录中的 `local/` 指制作机器上的素材目录。
