# E08-motion · 分叉与矩阵中的一条边

[第八讲原课时钟](../../SCENES.md#l08) · [全季制作规范](../../PRODUCTION.md)

这是确定 Spring 2026 画风的两段无声实验。全段 02:31.800，共 9,108 帧。短版取其中 20 秒。两版都用自己的剪辑时钟。整讲 [L08](../../L08/) 保留了教授的课堂节奏，每个公式的落笔另行对时。

在仓库根目录执行，给输出选一个新文件名。需要 Node.js 22.18+、[课程依赖](../../package.json)、Bash、FFmpeg（含 libx264）和 ffprobe。

```sh
npm ci --prefix cs229-s26 --ignore-scripts --no-audit --no-fund
bash cs229-s26/examples/e08-motion/replay.sh preview ../private/fork-edge.mp4
bash cs229-s26/examples/e08-motion/replay.sh full ../private/e08-motion.mp4
```

| 短版 | 全段 | 关掉字幕后要看得出的事 |
| --- | --- | --- |
| 00:00–00:06 | 00:56–01:02 | [一个加法门](gate.cjs)分成两份。金色的和随输入一起移动，右侧两行表达式留在原位。 |
| 00:06–00:10 | 01:10–01:14 | 两份合到一个加法门，再从结点分出两条线。式子里写了两次，电路里只算一次。 |
| 00:10–00:20 | 01:33.800–01:43.800 | [矩阵里的一个格子](edge.cjs)和它代表的连线同时变金。先看一行汇入哪个输出，再看一列从哪个输入出发。 |
| 全段末尾 | 02:10.800–02:30.800 | 连线两端给出偏导的两个因子。先认出这一项，再把行列展开成外积。 |

分叉来自[原课 05:30–06:28](https://www.youtube.com/watch?v=ne2ngVAoMG8&t=330s)。矩阵与连线对应[原课 52:56–55:00](https://www.youtube.com/watch?v=ne2ngVAoMG8&t=3176s)及[讲义印刷页 107](https://cs229.stanford.edu/main_notes.pdf#page=108) 的式 (7.68) 和 (7.69)。向量 v 的定义在式 (7.63) 之后。画出首项、所选项、末项和省略号，保留一般维数。

在约 480 像素宽的小窗看一遍，指一指同一个量去了哪里。再放大到原尺寸看转场中间有没有挤掉下标、穿过无关连线或丢掉上一步。可对照[整讲版对应一幕](../../L08/acts/h.cjs)和[整讲的书写时点](../../L08/board.tsv)。[取段代码](render.cjs)只调用这两个实验，复用本目录上层的 [Canvas 画笔](../../core/pen.cjs)。
