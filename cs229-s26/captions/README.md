# 把自己的中英字幕烧进净画面

以 [L08](../L08/lecture.json) 的矩阵推导为例，从 53:42 起取 12 秒。使用 Node.js 22.18+，首次在仓库根目录执行 `npm --prefix cs229-s26 ci --ignore-scripts --no-audit --no-fund` 安装[课程依赖](../package.json)。另备 Python 3.10+、FFmpeg（含 libx264 和 signalstats）、ffprobe、XeLaTeX（含 fix-cm、geometry、xeCJK、amsmath、amssymb）、pdftocairo、Arial 和 Noto Sans CJK SC 的常规与粗体。字幕和字体由使用者在本地提供。

把有权使用、已对齐整讲播放时钟的双语字幕放到 `../private/L08.zh-en.srt`。在仓库根目录执行以下命令。

```bash
python3 cs229-s26/render.py L08 ../private/edge.mp4 --start @193320 --frames 720
python3 cs229-s26/captions/burn.py ../private/edge.mp4 ../private/L08.zh-en.srt ../private/edge-hard.mp4 --start @193320
```

`--start` 是净画面首帧在字幕时间线上的位置。这里也可写 `3222` 秒。如果字幕已单独裁好并归零，就省略烧录命令的 `--start`。输出是新的无声 MP4，只有一条视频流。程序检查每帧的时间戳和底部净空，保留输入，拒绝覆盖。输出目录须支持硬链接。

## 烧录时选一份字幕

- **双语 SRT** 用 UTF-8，每条依次四行，从 1 开始的编号、`HH:MM:SS,mmm --> HH:MM:SS,mmm`、中文、英文。条间空一行。支持常用 Unicode 数学符号和上下标。纯文本里的斜线、括号和根号保留原样。
- **工程排版稿** 把烧录命令中第二个文件换成 `../private/pages.json`。顶层是数组，每条为 `[起帧, 止帧, 英文, 中文]`，起止帧是 60 fps 下的整数。中文里用 `$W_{ij}$` 这样的行内式，分式、根式和上下界以校过的排版稿为准。英文保留实际口播。只接受 [layout.py](layout.py) 列出的数学命令，禁用 shell escape。
- 两种格式均须按时间排列、无重叠。程序把绝对端点分别就近取整，恰好半帧时向后取。起帧显示，止帧撤下。中英两行同时切换，空档留黑。超长句请按原声意群拆成对齐的两条。

## 从排版稿导出三套外挂字幕

有自己校过的工程稿时，可以先导出播放器和检索页需要的纯文本。此步骤只用 Python 3.10+ 标准库，输出路径的最后一段是文件名前缀。

```bash
python3 cs229-s26/captions/export.py ../private/pages.json ../private/L08
```

输出为 `../private/L08.zh-en.srt`、`../private/L08.zh.srt` 和 `../private/L08.en.srt`。若已有其中一份，请换前缀。起止时间由绝对帧分别换算到毫秒，英文保持原文。中文数学按[转写规则](export.py)保留 Unicode 上下标，复杂索引用方括号，较长的根号内容和含加减的分母用圆括号标明范围。导出后对读上下标、根号和分母。烧录时直接给 `pages.json`，能保留完整的公式排版。

## 核对画面

[合成程序](burn.py)要求净画面为 1920×1080、H.264、YUV420P、BT.709 有限范围、60 fps，每秒 60,000 个时间刻度。`y ≥ 890` 留空，下方 180 px 换成字幕图。中文用 Noto Sans CJK SC Bold 54 px、白字和约 3.5 px 深蓝描边，英文用 Arial 常规 39 px。长行最低缩至 48 / 35 px。[排印程序](place.cjs)在两倍分辨率测量字形，给分式留出空间。两行墨迹之间至少 9 px，左右各留 80 px。

用同一版锁稿核对上述样片时，片内第 0 帧已有字幕。第 90–121 帧和第 418–421 帧留白，第 230、512 帧直接换到下一对。自行分句时以自己的起止帧为准。
