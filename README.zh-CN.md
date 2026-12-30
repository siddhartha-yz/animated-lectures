# Animated Lectures · 课堂动画

**[在 B 站看 MIT 概率论全 25 讲（推荐）](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=2)** · [课程预告](https://www.bilibili.com/video/BV1PVS7zwEgJ) · [YouTube 播放列表](https://www.youtube.com/playlist?list=PLXd2g7wCj67I)

[English](README.md) · [MIT 概率论源码](mit6041/) · [MacKay 信息论源码](mackay2012/) · [CS229 源码](cs229-s26/) · [YouTube 预告](https://youtu.be/Q1uZLG6lWgg)

最初做这套动画，是想让自己看课时舒服一点。老师往下推的时候，我还能回头看一眼上一步。

[MIT 6.041 第 9 讲](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=10&t=1765)，John Tsitsiklis 教授扔了 8 枚回形针，4 枚碰线。他用这 8 枚回形针估算 π，结果是 **2**。

[![8 枚回形针落下，碰线的 4 枚变黄。接着模拟一万次投针，画出 π 的估计值。](docs/buffon.gif)](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=10&t=1765)

前 8 枚是教授在课堂上亲手扔的。后面沿用课堂的线距和针长，[模拟投针](mit6041/L09/part34.ts)一万次。这次有 [3,229 次碰线](mit6041/L09/throws.csv)，算出来是 **10,000 / 3,229 ≈ 3.097**。

[YouTube 上的同一片段](https://youtu.be/RtQZ2srATu8?t=1765)

## 项目宣言

我们希望保留经典课堂原有的深度与严谨，通过现代可视化技术，让模糊的板书重新清晰，让抽象的概念变得可感，让漫长的学习过程更具吸引力。

我们相信，数学与计算机科学本身具有美感，而这种美感值得被更多人看见。

**降低学习的心理门槛，同时保留知识的智力挑战。**

## 自己画出这两帧

装好 Git、Node.js 22 和 npm。下面只取动画引擎和概率课源码，不用下载课堂录像或音轨。

```sh
git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/siddhartha-yz/animated-lectures.git
cd animated-lectures
git sparse-checkout set studio mit6041
npm ci --prefix studio --no-audit --no-fund
node mit6041/frame.cjs L09 1799 classroom.png
node mit6041/frame.cjs L09 1881 simulation.png
```

`L09` 后面是从正片开头算起的秒数。[把画面连成动画，或按时间找到对应的代码 →](mit6041/)

## 课程目录

| 课程 | 仓库里的内容 |
| --- | --- |
| [MIT 6.041 · 概率系统分析与应用概率](mit6041/) | 第 0 集预告和 25 讲动画源码。正片里老师的讲解、玩笑，连粉笔声都来自原课堂。 |
| [David MacKay · 信息论、模式识别与神经网络](mackay2012/) | 16 讲动画源码、板书时间表和本地随课阅读器。可以先看[随机游走如何落成直方图](mackay2012/examples/walk.gif)，再读[制作规范](mackay2012/PRODUCTION.md)。 |
| [Stanford CS336 · 从零构建语言模型](lectures/README.md) | 按讲查工程、底稿和审片记录，共 17 讲。另有[早期独立剪辑《能力的影子》](archive/cs336-l12/)。 |
| [Stanford CS229 · 机器学习 · 2026 年春季](cs229-s26/) | 17 讲动画源码。先看[神经网络的一条边对应矩阵里的哪一格](cs229-s26/examples/edge.gif)，也可以按时间[查找 167 幕](cs229-s26/SCENES.md)。旧版[第 1 讲](lectures/cs229-l01/)和[第 2 讲](lectures/cs229-l02/)工程单独保留。 |

想自己做动画，可以从 [Studio 绘图引擎](studio/)和[仓库导览](docs/)开始。

这是个人学习改编。谢谢 John Tsitsiklis 教授、[MIT OpenCourseWare](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/)、[David MacKay 教授](https://www.inference.org.uk/itprnn_lectures/)、Stanford Online、Tengyu Ma 和 Chris Ré 教授公开课程，也谢谢 Vincent Rubinetti 授权配乐。仓库不含课堂录音和音乐文件。来源与使用范围见 [MIT 6.041](mit6041/README.md#来源与使用范围)、[MacKay 信息论](mackay2012/README.md#来源与使用范围) 和 [CS229](cs229-s26/README.md#来源与使用范围)。
