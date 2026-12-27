# Animated Lectures

[简体中文](README.zh-CN.md) · [Watch the trailer](https://youtu.be/Q1uZLG6lWgg) · [YouTube playlist](https://www.youtube.com/playlist?list=PLXd2g7wCj67I) · [All 25 lectures in code](mit6041/README.en.md)

I started animating lectures for my own study. I wanted to hear the professor explain a proof and still see the previous line when I needed it.

In [Lecture 9 of MIT 6.041](https://youtu.be/RtQZ2srATu8?t=1765), John Tsitsiklis tosses eight paper clips to estimate π. Four cross a line. His estimate is **2**.

[![Eight paper clips land, four turn yellow, then a simulation traces the estimate of pi over 10,000 throws.](docs/buffon.gif)](https://youtu.be/RtQZ2srATu8?t=1765)

The eight throws happened in class. The next 10,000 are a [simulation](mit6041/L09/part34.ts) with the same spacing. This run had [3,229 crossings](mit6041/L09/throws.csv), giving **10,000 / 3,229 ≈ 3.097**.

## Render the experiment

With Git, Node.js 22 and npm, you can draw either frame without downloading any recordings. This sparse checkout skips the other courses.

```sh
git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/siddhartha-yz/animated-lectures.git
cd animated-lectures
git sparse-checkout set studio mit6041
npm ci --prefix studio --no-audit --no-fund
node mit6041/frame.cjs L09 1799 classroom.png
node mit6041/frame.cjs L09 1881 simulation.png
```

The number after `L09` is the time in seconds. [Render a moving clip or find a scene by timestamp →](mit6041/README.en.md)

## Courses

| Course | What's here |
| --- | --- |
| [MIT 6.041 · Probabilistic Systems Analysis and Applied Probability](mit6041/README.en.md) | Animation source for all 25 lectures and the trailer. The videos keep the original classroom audio, down to the sound of chalk. |
| [Stanford CS336 · Language Modeling from Scratch](lectures/README.md) | All 17 projects, source notes and reviews. The [earlier L12 film](archive/cs336-l12/) is a separate edit. |
| Stanford CS229 · Machine Learning | Earlier versions of [Lecture 1](lectures/cs229-l01/) and [Lecture 2](lectures/cs229-l02/). |

For the drawing engine and production notes, see [Studio](studio/) and the [repository guide](docs/).

These are independent study projects. Thanks to John Tsitsiklis and [MIT OpenCourseWare](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/) for the lectures, and to Vincent Rubinetti for the music. The recordings and music are not included. [Credits and reuse](mit6041/README.en.md#credits-and-reuse)
