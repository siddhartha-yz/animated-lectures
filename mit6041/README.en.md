# MIT 6.041 · Probabilistic Systems Analysis and Applied Probability

**[Watch all 25 MIT 6.041 lectures on Bilibili (recommended)](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=2)** · [Trailer](https://www.bilibili.com/video/BV1PVS7zwEgJ) · [Watch on YouTube](https://www.youtube.com/playlist?list=PLXd2g7wCj67I)

[简体中文](README.md) · [Animated Lectures](../README.md) · [YouTube trailer](https://youtu.be/Q1uZLG6lWgg)

The videos pair John Tsitsiklis’s classroom recordings with new animations. You can render the visuals for any of the 25 lectures without the recordings.

## Render a frame or a clip

Run the [setup commands](../README.md#render-the-experiment) first. From the repository root, pass a lecture ID, a timestamp in seconds and an output path to the renderer. For example, at **05:50** in Lecture 10, the board compares discrete and continuous posterior distributions.

```sh
node mit6041/frame.cjs L10 350 board.png
```

For motion, replace the output path with `-` and specify the number of frames. This example pipes the first paper clip toss to FFmpeg as three seconds of silent 1080p video at 60 fps:

```sh
node mit6041/frame.cjs L09 1765 - 180 | ffmpeg -v error -f rawvideo -pixel_format rgba -video_size 1920x1080 -framerate 60 -i - -c:v libx264 -pix_fmt yuv420p -threads 2 clip.mp4
```

## Find the code behind a scene

- **[Paper clips, Lecture 9](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=10&t=1765).** In [part34.ts](L09/part34.ts), `clip` draws the classroom throws. The separate `sim` array uses seed 604109. Compare the running estimate with the [throw log](L09/throws.csv).
- **Board work, Lecture 10.** [map.json](L10/map.json) ties the recording to the drawing. [board.cjs](L10/board.cjs) interpolates between those points and [chalk.cjs](L10/chalk.cjs) reveals the writing.
- **Timing.** Each [lecture manifest](L09/lecture.json) lists the recording offset and six chapter ranges. [frame.cjs](frame.cjs) handles cuts before looking up the scene. Use the animated edition’s clock, not the time on the original video.
- **Trailer.** [L00](L00/) is an edit of the lectures. Its [timeline](L00/timeline.json) identifies shots, audio excerpts and captions. Use [cut.py](L00/cut.py) with your own renders instead of passing L00 to the frame renderer.

Run `node mit6041/check.cjs` to sample the lectures and check the trailer cuts.

## Lecture index

Select a lecture number to watch on Bilibili or a title to browse the animation code. The last column links to the original lecture on MIT OpenCourseWare.

| Bilibili | Animation source | Original |
| --- | --- | --- |
| [L01](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=2) | [Probability Models and Axioms](L01/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-1-video/) |
| [L02](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=3) | [Conditioning and Bayes’ Rule](L02/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-2-video/) |
| [L03](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=4) | [Independence](L03/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-3-video/) |
| [L04](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=5) | [Counting](L04/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-4-video/) |
| [L05](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=6) | [Discrete Random Variables, PMFs and Expectations](L05/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-5-video/) |
| [L06](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=7) | [Discrete Random Variable Examples and Joint PMFs](L06/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-6-video/) |
| [L07](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=8) | [Multiple Discrete Random Variables](L07/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-7-video/) |
| [L08](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=9) | [Continuous Random Variables](L08/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-8-video/) |
| [L09](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=10) | [Multiple Continuous Random Variables](L09/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-9-video/) |
| [L10](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=11) | [Continuous Bayes’ Rule and Derived Distributions](L10/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-10-video/) |
| [L11](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=12) | [Derived Distributions, Convolution, Covariance and Correlation](L11/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-11-video/) |
| [L12](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=13) | [Iterated Expectations and Sums of a Random Number of Variables](L12/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-12-video/) |
| [L13](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=14) | [The Bernoulli Process](L13/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-13-video/) |
| [L14](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=15) | [The Poisson Process, Part 1](L14/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-14-video/) |
| [L15](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=16) | [The Poisson Process, Part 2](L15/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-15-video/) |
| [L16](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=17) | [Markov Chains, Part 1](L16/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-16-video/) |
| [L17](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=18) | [Markov Chains, Part 2](L17/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-17-video/) |
| [L18](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=19) | [Markov Chains, Part 3](L18/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-18-video/) |
| [L19](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=20) | [The Weak Law of Large Numbers](L19/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-19-video/) |
| [L20](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=21) | [The Central Limit Theorem](L20/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-20-video/) |
| [L21](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=22) | [Bayesian Statistical Inference, Part 1](L21/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-21-video/) |
| [L22](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=23) | [Bayesian Statistical Inference, Part 2](L22/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-22-video/) |
| [L23](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=24) | [Classical Statistical Inference, Part 1](L23/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-23-video/) |
| [L24](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=25) | [Classical Statistical Inference, Part 2](L24/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-24-video/) |
| [L25](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=26) | [Classical Statistical Inference, Part 3](L25/) | [MIT OCW](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/resources/lecture-25-video/) |

## Credits and reuse

John Tsitsiklis, MIT OpenCourseWare, [6.041SC, Fall 2013](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/). This unofficial adaptation edits the recordings and adds animations, simulations and captions. AI tools assisted with animation code and captions. The voice is the professor’s own.

The original videos are marked [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/). The course pages and my adaptation of the course material use [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Credit the source, identify changes and follow the [MIT OCW terms](https://ocw.mit.edu/pages/privacy-and-terms-of-use/). The engine and third-party dependencies have separate terms.

This directory includes animation code and sample trailer captions, not the recordings, full subtitle tracks, finished videos or music. Vincent Rubinetti’s [music permission](../studio/MUSIC.md) applies to the specified channels and uses only. For your own videos, obtain permission or choose other music.
