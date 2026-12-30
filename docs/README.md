# Repository guide · 仓库导览

[Home](../README.md) · [中文首页](../README.zh-CN.md) · [第一次做原声课](new-course-quickstart.md) · [整讲制作与验收](production-flow.md)

## Find a lecture · 找课

| Course | What's here · 仓库中的版本 | Start here · 入口 |
| --- | --- | --- |
| MIT 6.041 | 25 讲原声阅读版的动画源码、时间表和混音记录 | **[B 站全集](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=2)** · [中文逐讲目录](../mit6041/) · [English index](../mit6041/README.en.md) · [预告](../mit6041/L00/) |
| David MacKay · Cambridge 2012 | 信息论、模式识别与神经网络 16 讲，含板书、动态混音和随课阅读器 | [中文逐讲目录](../mackay2012/) · [English index](../mackay2012/README.en.md) · [制作规范](../mackay2012/PRODUCTION.md) |
| Stanford CS336 | 已归档的 17 讲及早期剪辑 | [工程、底稿与审片记录](../lectures/README.md) · [L12 独立剪辑](../archive/cs336-l12/) · [L15 旧版](../lectures/l15-upper/) |
| Stanford CS229 · Spring 2026 | 机器学习 17 讲，含逐幕定位、原课板书、双音轨与本地检索 | [中文逐讲目录](../cs229-s26/) · [English index](../cs229-s26/README.en.md) · [制作规范](../cs229-s26/PRODUCTION.md) |
| Stanford CS229 · 旧版 | 前两讲工程 | [按讲查找](../lectures/README.md#other-projects) · [当时的规划](cs229-roadmap.md) |
| MiniMax-M4 | 上下两集旧版工程 | [工程和来源](../lectures/README.md#other-projects) |

## Make an animation · 做动画

- **Choose a passage.** [文案与来源](../studio/EDITORIAL.md) · [原声、板书与字幕](../studio/READING.md) · [配乐与署名](../studio/MUSIC.md)。
- **Follow the board.** 对照第十讲的[板书时间表](../mit6041/L10/map.json)、[书写实现](../mit6041/L10/chalk.cjs)和[取帧入口](../mit6041/frame.cjs)。第十一讲可对照[连续时间线](../mit6041/L11/timeline.json)与[混音记录](../mit6041/L11/mix.json)。
- **Draw and check.** [Studio](../studio/) · [视觉指南](../studio/VISUAL_CONSTITUTION.md) · [3D surfaces](../studio/patterns/01_3d_surface.ts) · [Derivations](../studio/patterns/04_phase_swap_derivation.ts) · [协作说明](../AGENTS.md)。

## Which tools belong together · 工程依赖

[MIT 6.041](../mit6041/) 直接加载 [Studio 绘图引擎](../studio/core/)和字体，使用课程自己的时间表。[Studio CLI](../studio/bin/studio) 处理 `studio/projects/` 下有独立清单的工程。两种入口共享绘制能力，项目数据格式各自独立。

[MacKay 信息论](../mackay2012/) 使用课程自己的 [Canvas 和 MathJax 版本](../mackay2012/package-lock.json)，共用 [Studio 字体](../studio/assets/fonts/)。运行 `node mackay2012/frame.cjs L16 412 --where` 可以从播放器时间找到课堂原片、板书动作和分幕入口。查时间无需安装绘图依赖。

[CS229 春季版](../cs229-s26/) 共用 Studio 字体，使用[独立依赖](../cs229-s26/package-lock.json)。运行 `node cs229-s26/frame.cjs L08 3228 --where` 可从原课时间找到权重矩阵和网络连线。查[逐幕索引](../cs229-s26/SCENES.md)可以在 17 讲中按主题定位。

旧版 [lectures](../lectures/) 通过讲次关联 [intake](../intake/) 和 [reviews](../reviews/)。继续复现时，按对应版本使用 [pipeline](../pipeline/) 和 [production](../production/) 中的工具。保留这些路径可以让旧脚本、CI 和历史审片链接继续工作。

## Earlier versions · 查旧版

- [CS336 L12](../archive/cs336-l12/) 保留 `film/`、`editions/` 和 `tools/` 的相对路径。[制作快照](PIPELINE_STATE.md) · [Codex Cloud](codex-cloud-setup.md) · [GCP](gcp-workstation-setup.md)。
- 旧指令和配音流程按提交归档，以下链接固定到同一个版本。 [动画实现](https://github.com/siddhartha-yz/animated-lectures/blob/fd256fa60c102c16b76226481da95c2cdbec621d/AGENTS.md) · [导演与声音](https://github.com/siddhartha-yz/animated-lectures/blob/fd256fa60c102c16b76226481da95c2cdbec621d/GEMINI.md) · [分幕协作](https://github.com/siddhartha-yz/animated-lectures/blob/fd256fa60c102c16b76226481da95c2cdbec621d/.agents/rules/swarm-ops.md) · [配音制作流程](https://github.com/siddhartha-yz/animated-lectures/blob/fd256fa60c102c16b76226481da95c2cdbec621d/docs/production-flow.md) · [Studio 旧命令](https://github.com/siddhartha-yz/animated-lectures/blob/fd256fa60c102c16b76226481da95c2cdbec621d/studio/README.md)。
