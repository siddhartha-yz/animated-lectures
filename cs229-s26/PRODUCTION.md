# CS229 Spring 2026 · 原声阅读版制作规范

[中文目录](README.md) · [English](README.en.md) · [逐幕索引](SCENES.md) · [文案规范](../studio/EDITORIAL.md) · [原声阅读版](../studio/READING.md) · [音乐与署名](../studio/MUSIC.md)

在 [L08 的 52:04](https://www.youtube.com/watch?v=ne2ngVAoMG8&t=3124s)，老师写了一个乘号，转身核对下标。要到 52:22，右边的 $z_j$ 才出现。看懂这一段，既要看清乘号右边空了多久，也要知道老师为什么停下。[代码](L08/acts/g.cjs)分别安排了乘号和 $z_j$ 的起笔。[板书表](L08/board.tsv)记下这段停顿对应的动作。

修订一幕时，先在原课中找到这一笔，回听前后两句话，确认上一步还留在什么位置。按原课时间改画面，再对听原声和配乐。尽量把推导留在同一张画布上。

## 从原课到帧号

1. 以 [Stanford 春季课程页](https://cs229.stanford.edu/index.html-spr26)和 [17 个原片链接](README.md#逐讲目录)确定学期、讲者和课堂。核对开头、结尾、黑板公式与例子。前 14 个文件夹和原课同号，L15、L16、L17 对应原课 16、18、20。文件名和网页标题只能辅助定位。
2. [讲义](https://cs229.stanford.edu/main_notes.pdf)对照 Tengyu Ma、Andrew Ng 署名的 2026 年 8 月 23 日版本。逐幕索引列了 52 组对应位置。链接用 PDF 页序，文字用印刷页码。若站点替换文件，先核章节名。该版 SHA-256 为 `87176d102dbeb431dc61f99f8e13a39b02209a01298eeafccf7ed69f7d69e1f8`。
3. 一段原课对应一讲，保留原始顺序、语速、问题、回答、笑声和必要的等待。讲者改口或学生指出一处错误时，动画跟着改。英文只做可追溯的轻编辑，中文保留原意。听不清的地方标明听辨状态。禁止重写教学讲稿、增加配音、例题、导读、总结或下集预告。
4. 整讲都以原课开头为零，按 60 fps 对齐。首帧为 `@0`，末帧为 `@N-1`（先计算 N−1，再输入整数）。帧区间统一为左闭右开。先对绝对起点和终点分别取最近帧，恰好半帧取后一个，再相减求长度。48 kHz 下每声道每帧对应 800 个采样，仅在整讲尾端补齐或裁到整帧。

### 同一帧查到什么

无需音视频或 npm 依赖，在仓库根目录运行

```sh
node cs229-s26/frame.cjs L08 3228 --where
node cs229-s26/frame.cjs L08 @193680 --where
```

两条命令都指向第八讲 53:48。[当前幕](L08/acts/h.cjs)从 `@189274` 起，到 `@200972` 前结束。这里的原 VTT 范围是第 906–957 条，当前板书记录是 `[192408, 194760)`。`--where` 还给出原片链接、章节、讲义、字幕空档、回看点与曲名。视频链接从向下取整的秒数开始，逐帧核对用本地时钟。

| 文件 | 读法 |
| --- | --- |
| [lecture.json](L08/lecture.json) | 讲次、题名、讲者、录像链接、帧数、字幕数、讲义和章节起帧。章节持续到下一章起点，最后一章到讲末。 |
| [timeline.json](L08/timeline.json) | `sourceFrames` 覆盖整讲。`sections` 的 167 个分幕在各自讲内连续。`sourceCues` 指原课 VTT 条号，从 1 开始、两端都算。28,150 个原条目与本版 26,338 对中英字幕分句不同。 |
| [board.tsv](L08/board.tsv) | 各讲共 72 处教学动作，记录落笔、停笔、改错、投影变化和对应画法。`review` 是另选的 51 个回看点。`captionGaps` 标出 184 段至少 5 秒的字幕空档，里面仍可能有书写、动作或课堂声。 |
| [acts/](L08/acts/) | `init()` 准备这一幕的字形和对象，`draw(t)` 接整讲秒数。个别幕在函数内部换算局部秒数，如 [h.cjs](L08/acts/h.cjs) 减去 3154.4。传入时不要再减。 |
| [voice.json](L08/voice.json) · [mix.json](L08/mix.json) | 每讲的原声处理、动态避让、用曲时间、音量与音频摘要。所有版本沿用相同的课堂时间。 |

[查找逻辑](core/clock.cjs)先验证每一幕都与相邻幕相接。更改分幕时，核实两侧到同一帧。改后用 `python3 cs229-s26/index.py` 重建[逐幕索引](SCENES.md)，并复核两份课程目录和[数量检查](check.cjs)。

## 画面

- 1920×1080、60 fps、纯黑底。画布里的字用英文。普通字用 [Latin Modern Roman 12 的常规与粗体](../studio/assets/fonts/)，数学式用 MathJax。强调语可用对应原课的一笔手写。保持[亮色](core/palette.cjs)和对象的身份一致，颜色让人看出哪一项对应哪条边。删去读者不需要的页眉、卡片、图标和装饰。不要加辉光、沿线光点和整屏压暗。
- [Write](core/write.cjs)按符号路径写出轮廓，再填成实字。分式横线从左向右延伸，分子、横线和分母可分别给进度。沿用前一步还有效的项，先留位置，再写入新量。把分母化开、擦去一项或把标量展开成矩阵，都要能看出前一步去了哪里。
- 说话跟词，书写跟笔。问答留住原来的对象，静写时只推进实际落下的笔画。原课等待时保留可读的画面，不加计时、金环和额外提示。镜头运动服务于几何关系，转完要留够时间读新视角。
- [每帧绘制](core/draw.cjs)结束时检查 `y ≥ 890` 为纯黑。保留 10 像素间隔，字幕用最下方 180 像素。章节切换本身不触发转黑。只有 `dips` 指定的 43 个场景转换在前一幕末尾和后一幕开头各用 20 帧，另有每讲末尾 20 帧淡出。

### 第八讲的一条边

[![矩阵里的一格和同一条边同时变黄。](examples/edge.gif)](L08/acts/h.cjs)

在 [L08 52:04.85](L08/acts/g.cjs)，乘点用 0.26 秒写出。$z_j$ 从 52:22.01 写到 52:23.59。下一幕把矩阵的第 $i$ 行、第 $j$ 列指回 $z_j$ 到 $u_i$ 的连线。先看 `@192420`，再看 `@193680`。只亮格子或只亮连线都需要修正。[E08-motion](examples/e08-motion/) 保留早期无声画风实验的程序和独立时钟。

### 第十讲的投影

[![视角转动，向量与一组投影的关系显现出来。](examples/projection.gif)](L10/acts/h.cjs)

学生提醒范数漏了平方，先留住原式，等到 [58:04.93–58:06.57](https://www.youtube.com/watch?v=sUS-eTa0l6s&t=3480s) 再补上角标。这里可以直接看出为什么只保留最终公式会错过提问。稍后从 60:59 看起，镜头在 61:02.47–61:08.93 转动，让观众看清投影与基底的位置关系。[同一幕](L10/acts/h.cjs)保留了两处变化。

### 第十一讲的停笔

[![反向过程的微分写到 dτ 后停下来，再写下一行的加号和扩散项。](examples/pen.gif)](L11/acts/h.cjs)

[反向过程](L11/acts/h.cjs)按落笔分段。47:13.46–47:15.31 写 $\mathrm d\tau$，到 47:16.62 再写下一行的加号。47:17.47–47:20.51 写 $g(T-\tau)$，47:21.09–47:24.92 才接上$\mathrm d\bar W_\tau$。对照[板书记号](L11/board.tsv)和[原课](https://www.youtube.com/watch?v=dqUMCzWjZSI&t=2832s)听下笔、停笔和续写的顺序。

三段动图由[同一份取帧程序](frame.cjs)生成。使用 Bash 和 FFmpeg，运行 `bash cs229-s26/examples/preview.sh ../private/gif`，也可在末尾加 `edge`、`projection` 或 `pen` 只生成一段。动图为 15 fps，裁掉预留的字幕区，循环结束前多停一拍。审片看原始 60 fps 的连续画面。

## 图上的数从哪里来

| 来源 | 在程序里如何使用 |
| --- | --- |
| [L01 词频图与基因图](L01/acts/c-data.json) | `lsa` 存 20×20 格的投影灰度，`gene` 存示意热图的相对色阶。二者只复现图上可读的结构，不能当作未经处理的词频或基因表达数据。 |
| [L05 两类散点](L05/acts/a-points.json) · [L06 三次抽样](L06/acts/a-points.json) | 是原图上读出的位置。后续幕沿用同一批点，改变判别边界或拟合曲线时不重新抽样。 |
| [L09 K 均值](L09/acts/kmeans.json) | 课堂示意图的纵横单位不同。用 $d^2=(\Delta x)^2+(1.43\,\Delta y)^2$ 核对画面。六个点按文件顺序的分组从 `001011` 变为 `000111`。再次求中心、分配，分组保持。比例 1.43 只属于这张图。[检查代码](check.cjs)独立计算分组和距离平方和。 |
| [L09 EM](L09/acts/em.json) · [L10 PCA](L10/acts/pca.json) | 保留原片秒数、图表位置与点的近似中心。例如 PCA 的汽车散点取自原课 3053 秒，去掉图表左上角偏移后才放到新坐标系。勿把屏幕像素当物理量。 |
| [L11](L11/acts/times.json)、[L13](L13/acts/times.json)、[L14](L14/acts/times.json)、[L16](L16/acts/times.json)、[L17](L17/acts/times.json) | 数组只保留动画用到的起止帧。L13、L14 最后一对给幕末计算提供时间边界，不能拿它延长成片或生成字幕。 |

有原数据时按原值核算，只有图时注明读数精度。老师给的是示意图，就保留相对形状和口述分组。不要反推出一套新实验结果。课堂中实际出现的修正也要保留，例如 [L09 的泰勒展开](L09/acts/i.cjs)先有余项，讨论后再从 3982.90 秒起补上二分之一。

## 局部渲染

先按[目录](README.md#先渲染一条边)装好锁定的依赖。画布使用 [Canvas 1.2.1 和 MathJax 3.2.2](package.json)。保留 [studio/assets/fonts](../studio/assets/fonts/) 和 [studio/MUSIC.md](../studio/MUSIC.md) 的相对位置。从仓库根目录执行以下命令。输出放在仓库外支持硬链接的文件系统，用新文件名。

```sh
mkdir -p ../private
node cs229-s26/frame.cjs L08 @193680 ../private/edge.png
python3 -B cs229-s26/render.py L08 ../private/edge.mp4 --start @193320 --frames 720
```

[render.py](render.py)从课堂时钟取帧，生成无声 H.264，YUV420P、BT.709 有限范围。省略 `--frames` 会从所选起点渲染到讲末。只要 RGBA 时，`node cs229-s26/frame.cjs L08 3222 - 180` 向管道写出 180 帧，每帧 1920×1080×4 字节，没有文件头。请接下游程序，不要直接打印到终端。

[frame.cjs](frame.cjs)跨幕时顺序启动进程，上一幕结束再释放画布和字形缓存。FFmpeg 视频编码使用两个线程。先看一帧，再看跨动作或切口的几秒。整讲逐个处理，控制主机内存与临时文件。不要同时启动一季的渲染。

## 让课堂声带着画面走

[完整参数和命令](audio/README.md) · [L10 原声](L10/voice.json) · [L10 配乐](L10/mix.json)

以同一原片做两层声音。先留住原录音，再以 CPU 降噪，补偿处理延迟。通常回混 40% 的原录音，按真实笔触、远处发言、敲击和话筒摩擦逐处调整。用无配乐轨听一遍，检查粉笔起笔、收笔以及提问后老师重新开口的第一个音节。没有的声音不要补造。

17 讲共 222 段、28 首，按讲解和曲子的乐句安排进入、延续、留白和淡出。20 毫秒一格，提前约 0.2 秒回避人声，等句间再缓慢恢复。常规避让最多 7.5 dB，另有 2,169 段现场声保护。原片中间有 6 处短暂的录音空白，分布在 [L10](L10/mix.json)、[L12](L12/mix.json)、[L16](L16/mix.json)。配乐可以沿着乐句走过空白，不跟着录音断掉。

例如在 L10，59:11 的学生接话很轻，Quantum Blue 到 59:16 才淡入。67:23.39 原录音有一处短空白，Fragments 仍在继续。两轨对听，区分原声中断、音乐留白和长时间等待。两轨严格等长，统一施加整讲增益，避免切换时人声忽然变大。

### 用自己的素材生成一讲

下面用 L01 展示文件之间的关系。先备好 [L01 原课](L01/lecture.json)所对应、可在本地处理的 `../private/L01/class.mp4`、校过的 `../private/L01/pages.json` 和有权使用的本地曲库。自备素材的时间与版本必须一致。净画面可单独渲染。只需要课堂干声时，运行到 `voice.py` 即可。所需的本地字体、XeLaTeX、pdftocairo、FFmpeg、NumPy、deep-filter 和曲目格式见[字幕](captions/README.md)与[声音](audio/README.md)。

```sh
work=../private/L01
lib=../private/library/L01
mkdir -p "$lib"
python3 -B cs229-s26/render.py L01 "$work/clean.mp4"
python3 -B cs229-s26/audio/voice.py L01 "$work/class.mp4" "$work/voice.wav"
python3 -B cs229-s26/audio/mix.py L01 "$work/voice.wav" ../private/tracks \
  "$work/pair.m4a" --dynamics "$work/dynamics.csv"
python3 -B cs229-s26/captions/export.py "$work/pages.json" "$lib/lecture"
python3 -B cs229-s26/captions/burn.py "$work/clean.mp4" "$work/pages.json" "$work/hard.mp4"
```

[字幕](captions/README.md)按整讲帧号排印，中文在上、英文在下。英文保持口语里的运算和字母读法。中文行内数学用 TeX 排版，烧录用排版稿，检索和切换用纯文本。先检查复杂分式、长下标、长英文行与最后一行板书。截取片段时，整讲字幕仍须传同一个 `--start`。

### 保留两份整讲母版

[封装工具](delivery.py)要求整讲时间线，按提交的字幕对数验证。配乐和干声分别为第一、第二音轨。内嵌版把排好版的双语字幕放进画面，可切换版从同一份净画面搭配中英、中文和英文三条文本轨。两版的章节和声音必须相同。下例继续使用刚才的 `work` 和 `lib`。

```sh
ln "$lib/lecture.zh-en.srt" "$lib/zh-en.srt"
python3 -B cs229-s26/delivery.py L01 "$lib/movie.mp4" \
  --picture "$work/hard.mp4" --pair "$work/pair.m4a"
python3 -B cs229-s26/delivery.py L01 "$lib/switchable.mp4" \
  --picture "$work/clean.mp4" --pair "$work/pair.m4a" --subtitles "$lib/zh-en.srt"
python3 -B cs229-s26/delivery.py L01 "$lib/movie.mp4"
python3 -B cs229-s26/delivery.py L01 "$lib/switchable.mp4" --subtitles "$lib/zh-en.srt"
```

省略 `--picture` 和 `--pair` 时只检查。视频时钟为每秒 60,000 刻度，章节点按每秒 240,000 刻度保留，音轨为每秒 48,000 个采样。字幕回读须与输入一致。同一版音源和编码环境可加 `--exact-audio` 对照两条 AAC 码流的摘要。字幕数、章节点或内容改动时，先按实际改动复核并同步时间线。

### 读课和听两个版本

把课堂录音所在的原片和未施加整讲增益的干声放在同一讲目录。以下命令适用于示例中的同一文件系统，用硬链接保留一份媒体数据。需要修改时另存新文件。要只看成片和字幕，可跳过两条 `ln` 命令。

```sh
ln "$work/class.mp4" "$lib/class.mp4"
ln "$work/voice.wav" "$lib/voice.wav"
python3 -B cs229-s26/reader/build.py ../private/library
```

用 Firefox 打开生成的 `reader.html`。按 `B` 在同一秒查看原片，按 `D` 对听无配乐版本。字幕、书签、L14 精确定位和离线测试详见[阅读器说明](reader/README.md)。阅读器会把所选字幕写入本地页面。请勿上传生成的页面。

## 复核

先用数据检查和抽样渲染找异常，再按课堂动作连看。录音、字幕与音乐都不需要随代码提供。最后一条测试需要 Python 3.11+、NumPy 和 FFmpeg。

```sh
node cs229-s26/check.cjs --data
python3 -B cs229-s26/index.py --check
npm test --prefix cs229-s26
python3 -B cs229-s26/test_tools.py
python3 -B -m unittest discover -s cs229-s26/reader
python3 -B -m unittest discover -s cs229-s26/audio
```

[抽查程序](check.cjs)每幕取首帧、中帧、末帧，另取回看点和容易出错的帧，去重后共 567 帧。它检查尺寸、字幕净空、各幕可见内容、矩阵与连线的颜色、三列序列在交接时是否同时可见。要保留 PNG，用 `node cs229-s26/check.cjs ../private/check-frames` 代替 `npm test`，选一个新目录。

| 回看位置 | 画面、声音和依据 |
| --- | --- |
| [L02 35:16.4](L02/board.tsv) | 教授擦掉挤在一起的内容，在下行重写。核对原来的函数值和导数仍在。 |
| [L07 46:47](L07/voice.json) | 对听擦板声。检查窄带尖声退下后还有真实的擦写纹理。 |
| [L08 57:00 左右](L08/board.tsv) | 两列推导有一段无字幕的静写。看笔声、两列出现的次序和最后加上的偏导。 |
| [L10 67:23.39](L10/mix.json) | 切换两轨确认原片的短暂空白，听音乐是否沿原乐句延续。 |
| [L11 67:41.63](L11/board.tsv) | 左括号写到一半时老师翻笔记。画面停在写到的位置，后续项不能提前出现。 |
| [L17 60:56.6](L17/acts/j.cjs) | `@219395`、`@219396`、`@219397` 三帧各看一次。三列序列在交接帧只画一次，不应闪黑或重复加粗。 |

先用正常速度检查画面与课堂，难辨的笔触再逐帧回看。实听低声、呼吸、重新开口、原课空白与音乐结尾。检查中英文分行、公式、长句、切换字幕、两条音轨和章节跳转。每次改动写清原课位置、改动理由、可复核的文件，以及还有哪些没有实听或实看。

## 公开范围

开源目录只放自写绘制与制作代码、时间表、必要的图表读数、设置和无声数学演示。讲者录音、课堂录像、完整讲稿与字幕、讲义 PDF、学生声音、曲库、渲染缓存、机器配置和授权材料留在本地。分别核实课堂、图文和音乐的许可范围。配乐适用范围与逐片署名见[音乐规范](../studio/MUSIC.md)。
