# Stanford CS229｜机器学习 · 2026 年春季

[English](README.en.md) · [逐讲目录](#逐讲目录) · [167 幕索引](SCENES.md) · [制作规范](PRODUCTION.md) · [春季课程页](https://cs229.stanford.edu/index.html-spr26) · [讲义](https://cs229.stanford.edu/main_notes.pdf) · [中文首页](../README.zh-CN.md)

第八讲，马腾宇在 [53:28](https://www.youtube.com/watch?v=ne2ngVAoMG8&t=3208s) 指出神经网络里的一条边。它在权重矩阵的哪一格？

[![左边是权重矩阵，右边是网络。矩阵里第 i 行第 j 列和网络中从 z_j 指向 u_i 的边一起变黄。](examples/edge.gif)](L08/acts/h.cjs)

从这条边的起点读出 $z_j$，从终点读出传回的梯度 $\partial J/\partial u_i$。两者相乘，就是那一格的梯度。画面中边和格子始终用同一个颜色。再把这一格的计算铺满矩阵，就能看到单个样本的梯度为何写成一个外积。

[看这一幕的代码](L08/acts/h.cjs) · [对照课堂动作](L08/board.tsv) · [讲义 §7.4](https://cs229.stanford.edu/main_notes.pdf#page=100)

## 先渲染一条边

只需要 Git、Node.js 22.18 或更新版本和 npm。取帧不用下载原片、字幕或音乐。已有完整仓库时，从根目录的 `node` 命令开始。

```sh
git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/siddhartha-yz/animated-lectures.git
cd animated-lectures
git sparse-checkout set cs229-s26 studio/assets/fonts
node cs229-s26/frame.cjs L08 3228 --where
npm ci --prefix cs229-s26 --ignore-scripts --no-audit --no-fund
node cs229-s26/frame.cjs L08 @193680 edge.png
```

`3228` 秒即 53:48，也可写成从零开始的帧号 `@193680`。`--where` 无需安装依赖，就能找到原课链接、当前章节、[第八幕](L08/acts/h.cjs)、相关讲义、板书动作和这一刻的曲名。在这里能同时看到黄色的 $W_{ij}$ 与 $z_j \to u_i$。

安装 Python 3.10+、FFmpeg（含 libx264）和 ffprobe 后，可以取连续画面。第一行生成上面动图对应的 12 秒无声原画。第二行从 53:42 开始，接着看两端的量。输出用新文件名。

```sh
python3 -B cs229-s26/render.py L08 selection.mp4 --start 3207 --frames 720
python3 -B cs229-s26/render.py L08 edge.mp4 --start @193320 --frames 720
```

## 逐讲目录

本版保留 17 个公开录像各自的分集。正片合计 **20:36:10.917**，共 4,450,255 帧、1,000 个章节。点击讲号找一幕，点击主题看绘制代码，点击原课编号听课堂。时长按各讲帧数换算到毫秒，合计从总帧数计算。

| 分幕 | 主题与源码 | 讲者 | 原课编号 | 时长 |
| --- | --- | --- | --- | ---: |
| [L01](SCENES.md#l01) | [机器学习导论](L01/acts/) | Tengyu Ma | [Lecture 1](https://www.youtube.com/watch?v=DATnpGoGhM8) | 00:36:58.450 |
| [L02](SCENES.md#l02) | [线性回归、梯度下降与正规方程](L02/acts/) | Chris Ré | [Lecture 2](https://www.youtube.com/watch?v=cmNIMjPYdgM) | 01:18:09.867 |
| [L03](SCENES.md#l03) | [最小二乘的概率解释、逻辑回归与牛顿法](L03/acts/) | Chris Ré | [Lecture 3](https://www.youtube.com/watch?v=uJF_gL3jhxI) | 01:02:13.650 |
| [L04](SCENES.md#l04) | [指数族、广义线性模型与多分类](L04/acts/) | Chris Ré | [Lecture 4](https://www.youtube.com/watch?v=8gVi4Rk21Eg) | 01:14:11.900 |
| [L05](SCENES.md#l05) | [高斯判别分析与朴素贝叶斯](L05/acts/) | Chris Ré | [Lecture 5](https://www.youtube.com/watch?v=zRdE8A4UZes) | 01:21:37.417 |
| [L06](SCENES.md#l06) | [偏差与方差、正则化及模型选择](L06/acts/) | Chris Ré | [Lecture 6](https://www.youtube.com/watch?v=llnEgyyuYkQ) | 01:18:26.150 |
| [L07](SCENES.md#l07) | [神经网络、残差连接与归一化](L07/acts/) | Tengyu Ma | [Lecture 7](https://www.youtube.com/watch?v=fRM41w9jzQo) | 01:20:27.367 |
| [L08](SCENES.md#l08) | [计算图、链式法则与反向传播](L08/acts/) | Tengyu Ma | [Lecture 8](https://www.youtube.com/watch?v=ne2ngVAoMG8) | 01:02:12.833 |
| [L09](SCENES.md#l09) | [K 均值、高斯混合模型与 EM 初步](L09/acts/) | Chris Ré | [Lecture 9](https://www.youtube.com/watch?v=bSmIGBCoffA) | 01:16:29.800 |
| [L10](SCENES.md#l10) | [EM 的下界推导与主成分分析](L10/acts/) | Chris Ré | [Lecture 10](https://www.youtube.com/watch?v=sUS-eTa0l6s) | 01:20:05.200 |
| [L11](SCENES.md#l11) | [正向加噪、反向生成与证据下界](L11/acts/) | Tengyu Ma | [Lecture 11](https://www.youtube.com/watch?v=dqUMCzWjZSI) | 01:22:30.200 |
| [L12](SCENES.md#l12) | [扩散模型的训练与采样、预训练和微调](L12/acts/) | Tengyu Ma | [Lecture 12](https://www.youtube.com/watch?v=_kREM2UAiJ8) | 01:15:56.567 |
| [L13](SCENES.md#l13) | [表征学习、对比学习与语义检索](L13/acts/) | Tengyu Ma | [Lecture 13](https://www.youtube.com/watch?v=lNTajqxxOn4) | 01:00:41.833 |
| [L14](SCENES.md#l14) | [分词、自回归预测与 Transformer](L14/acts/) | Tengyu Ma | [Lecture 14](https://www.youtube.com/watch?v=pwQ0l4hFCVI) | 01:17:31.167 |
| [L15](SCENES.md#l15) | [注意力变体、混合专家与上下文学习](L15/acts/) | Tengyu Ma | [Lecture 16](https://www.youtube.com/watch?v=hHC-SF3utxg) | 01:13:18.517 |
| [L16](SCENES.md#l16) | [强化学习、马尔可夫决策过程与策略梯度](L16/acts/) | Tengyu Ma | [Lecture 18](https://www.youtube.com/watch?v=xveNBYVTrqw) | 01:16:24.500 |
| [L17](SCENES.md#l17) | [策略梯度、PPO 与大语言模型推理](L17/acts/) | Tengyu Ma | [Lecture 20](https://www.youtube.com/watch?v=J7CossjMvEg) | 01:18:55.500 |

最后三讲依次是原课的 Lecture 16、18、20。两组编号都写在 [L15](L15/lecture.json)、[L16](L16/lecture.json) 和 [L17](L17/lecture.json) 中。遇到标题与讲授内容不一致，可直接对照 [Lecture 18 开头](https://www.youtube.com/watch?v=xveNBYVTrqw&t=5s)和 [Lecture 20 开头](https://www.youtube.com/watch?v=J7CossjMvEg&t=6s)。这两讲接续讲强化学习。高斯混合模型、EM 和 PCA 见 [L09](SCENES.md#l09) 与 [L10](SCENES.md#l10)。

## 跟着课堂读

- [主成分分析](examples/projection.gif)里，转动视角可以看清投影的方向。[反向扩散](examples/pen.gif)里，老师停笔，未写完的式子也会停下来。两段的时间与改法见[制作规范](PRODUCTION.md)。
- [原声处理](audio/README.md)保留板书声和后排提问。[字幕](captions/README.md)把中文行内公式排好，英文保留老师实际念法。[离线阅读器](reader/README.md)用本地成片、原课和字幕在同一秒切换、搜索与留书签。
- `node cs229-s26/check.cjs --data` 核对讲次、时间和数据。装好依赖后，`npm test --prefix cs229-s26` 逐幕抽画。检查覆盖范围见[复核](PRODUCTION.md#复核)。[E08 画风样片](examples/e08-motion/)用独立时钟，整讲的原课位置请从[逐幕索引](SCENES.md#l08)查。

## 来源与使用范围

感谢 Stanford Online、Tengyu Ma 和 Chris Ré 公开这门课。讲义对应 Tengyu Ma 与 Andrew Ng 的 [CS229 Lecture Notes](https://cs229.stanford.edu/main_notes.pdf)。这是独立的个人学习项目。

这里提供重绘程序、定位信息、处理工具与无声动画示例。原课录音、录像、整讲字幕、课件、教材、获许可的曲目和带声成片均留在本地。Vincent Rubinetti 的配乐另行授权，[署名和适用范围](../studio/MUSIC.md)单列。请分别核实自备素材的使用范围。仓库中的代码不授予任何原课或音乐的发布权。

[仓库中的旧第一讲](../lectures/cs229-l01/)和[旧第二讲](../lectures/cs229-l02/)保留各自的制作记录。本目录的时钟和复现命令只适用于 Spring 2026。
