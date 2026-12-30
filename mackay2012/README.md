# David MacKay｜信息论、模式识别与神经网络

[English](README.en.md) · [逐讲目录](#逐讲目录) · [制作规范](PRODUCTION.md) · [剑桥原课](https://www.inference.org.uk/itprnn_lectures/) · [配套教材](https://www.inference.org.uk/mackay/itila/) · [中文首页](../README.zh-CN.md)

第十三讲，MacKay 把一条随机游走的轨迹打印在屏幕上。走完以后，每个位置到底去了几次？

[![第十三讲。前四十步沿原来的横坐标落下，叠成直方图。新的一批样本在原有的柱上累加。](examples/walk.gif)](L13/acts/b-hist.cjs)

动画把前 40 步的纵坐标从“第几步”换成“在这里出现了几次”。每个点都留在原来的那一列。接着每 40 步加一层，直到课堂上的 1,200 步全部落下。

[这 1,200 个位置](L13/acts/b-observed.cjs)来自课堂投影。程序每到边界就显示一次 `Bonk!`，一共 102 次。其中 52 步试图越界，结果留在原地。可以对照[轨迹](L13/acts/b-run.cjs)、[落点和柱高](L13/acts/b-hist.cjs)与[逐步核算](check.cjs)。

## 渲染这个片段

需要 Git、Node.js 22.18 或更新版本和 npm。取帧只需课程代码和两款字体，无需课堂录像、音乐或模型。已经有完整仓库时，从仓库根目录执行安装和取帧命令即可。输出文件用新名字。

```sh
git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/siddhartha-yz/animated-lectures.git
cd animated-lectures
git sparse-checkout set studio/assets/fonts mackay2012
npm ci --prefix mackay2012 --no-audit --no-fund
node mackay2012/frame.cjs L13 1546 walk.png
node mackay2012/frame.cjs L13 1546 --where
```

第二个参数是**从动画版开头算起的秒数**，也可以写成帧号 `@92760`，第一帧为 `@0`。`--where` 给出原课时间、当前章节、分幕代码、停笔或书写记录和此时的曲名。要看上面的 12 秒动画，装好带 libx264 的 FFmpeg，再运行

```sh
node mackay2012/frame.cjs L13 1540 - 720 |
  ffmpeg -v error -n -f rawvideo -pixel_format rgba -video_size 1920x1080 \
    -framerate 60 -i - -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1' \
    -c:v libx264 -threads 2 -colorspace bt709 -x264-params colorprim=bt709:transfer=bt709 walk.mp4
```

输出是 **1920×1080、60 fps 的无声动画**，底部为双语字幕留空。本页两张动图由[预览脚本](examples/preview.sh)生成，缩略图裁去了空白字幕区。

## 逐讲目录

2012 年正课 L01–L16 共 **17 小时 35 分 36.3 秒**。保留原来的讲次，官网另列的第 0 讲加餐未收录。点讲号查看动画，点讲题查看完整课名、原课时间偏移和中英章节。右栏链接指向原课站点。

| 动画 | 讲题与章节 | 动画版时长 | 原课 |
| --- | --- | ---: | --- |
| [L01](L01/acts/) | [信息论导论](L01/lecture.json) | 1:01:44.5 | [录像](https://www.inference.org.uk/itprnn_lectures/01_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/01_mackay.pdf) |
| [L02](L02/acts/) | [压缩、信息与熵](L02/lecture.json) | 0:50:58.9 | [录像](https://www.inference.org.uk/itprnn_lectures/02_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/02_mackay.pdf) |
| [L03](L03/acts/) | [信源编码与有偏硬币彩票](L03/lecture.json) | 0:50:56 | [录像](https://www.inference.org.uk/itprnn_lectures/03_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/03_mackay.pdf) |
| [L04](L04/acts/) | [信源编码与符号码](L04/lecture.json) | 0:56:49.85 | [录像](https://www.inference.org.uk/itprnn_lectures/04_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/04_mackay.pdf) |
| [L05](L05/acts/) | [符号码与算术编码](L05/lecture.json) | 1:02:37.95 | [录像](https://www.inference.org.uk/itprnn_lectures/05_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/05_mackay.pdf) |
| [L06](L06/acts/) | [有噪信道中的推断与信息量](L06/lecture.json) | 0:54:34.95 | [录像](https://www.inference.org.uk/itprnn_lectures/06_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/06_mackay.pdf) |
| [L07](L07/acts/) | [信道容量](L07/lecture.json) | 0:46:47.5 | [录像](https://www.inference.org.uk/itprnn_lectures/07_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/07_mackay.pdf) |
| [L08](L08/acts/) | [有噪信道编码定理](L08/lecture.json) | 1:08:45.85 | [录像](https://www.inference.org.uk/itprnn_lectures/08_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/08_mackay.pdf) |
| [L09](L09/acts/) | [信道编码与贝叶斯推断入门](L09/lecture.json) | 0:48:20 | [录像](https://www.inference.org.uk/itprnn_lectures/09_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/09_mackay.pdf) |
| [L10](L10/acts/) | [参数推断与模型比较](L10/lecture.json) | 1:15:41.2 | [录像](https://www.inference.org.uk/itprnn_lectures/10_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/10_mackay.pdf) |
| [L11](L11/acts/) | [从推断看聚类](L11/lecture.json) | 0:56:49.15 | [录像](https://www.inference.org.uk/itprnn_lectures/11_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/11_mackay.pdf) |
| [L12](L12/acts/) | [蒙特卡洛方法（一）](L12/lecture.json) | 1:23:42 | [录像](https://www.inference.org.uk/itprnn_lectures/12_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/12_mackay.pdf) |
| [L13](L13/acts/) | [蒙特卡洛方法（二）](L13/lecture.json) | 1:47:47.2 | [录像](https://www.inference.org.uk/itprnn_lectures/13_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/13_mackay.pdf) |
| [L14](L14/acts/) | [变分法](L14/lecture.json) | 0:46:25.1 | [录像](https://www.inference.org.uk/itprnn_lectures/14_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/14_mackay.pdf) |
| [L15](L15/acts/) | [前馈神经网络与学习](L15/lecture.json) | 1:27:04.65 | [录像](https://www.inference.org.uk/itprnn_lectures/15_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/15_mackay.pdf) |
| [L16](L16/acts/) | [联想记忆与纠错码](L16/lecture.json) | 1:36:31.5 | [录像](https://www.inference.org.uk/itprnn_lectures/16_mackay.mp4) · [板书](https://www.inference.org.uk/itprnn_lectures/16_mackay.pdf) |

## 顺着一笔找到代码

[![第一讲。沿圆盘中的弧线依次画出两类节点，右侧课程名同步逐字写出。](examples/opening.gif)](L01/acts/a-intro.cjs)

- **第一讲的开场**从[一条边](L01/acts/a-intro.cjs)出发。弧线到达，节点才闭合，下一对分支从这里长出去。[英文](core/letters.cjs)与[公式](core/write.cjs)按各自的轮廓写出。
- **第十六讲的粉笔声**可以从 `node mackay2012/frame.cjs L16 412 --where` 找到。这一秒，教授正从 J 向 X 连一条虚线。把[板书记录](L16/board.tsv)、[画线的代码](L16/acts/a-circuit.cjs)和[这一笔的配乐音量](L16/mix.json)放在一起读。
- **学生提醒教授写了两个 5**。分别看 `L16 5020` 和 `L16 5036`。学生说话时保留板上的笔误，等教授擦掉才[写上 6](L16/acts/g-factor.cjs)。[字幕示例](captions/example.py)保留了这句话。

## 制作与检查

[制作规范](PRODUCTION.md)讲解时间换算、投影数据、原声降噪、动态配乐、字幕排版和本地随课阅读器。`node mackay2012/check.cjs --data` 可直接检查数据。安装依赖后运行 `node mackay2012/check.cjs` 会逐幕抽帧，末尾加一个新目录名可以保存检查图。

## 来源与使用范围

David J. C. MacKay，剑桥大学，[Information Theory, Pattern Recognition, and Neural Networks](https://www.inference.org.uk/itprnn_lectures/)，2012 年。这是非官方的个人学习改编。动画编程、数据整理和双语字幕制作有 AI 辅助。

这里提供重绘程序、投影读数、时间表、处理参数和两句字幕示例。原课音视频、板书 PDF、教材、全套字幕、配乐文件和成片均留在本地。引用或发布前，请分别核对原课录音、教材、图文与演示数据的使用条件。本项目没有确认原课改编和成片的公开发布许可。

音乐由 Vincent Rubinetti 创作。[申请记录与署名](../studio/MUSIC.md)只适用于申请中说明的频道和用途，复用者须自行取得相应许可。
