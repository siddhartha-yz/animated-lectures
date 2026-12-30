# Animated Lectures

**[Watch all 25 MIT 6.041 lectures on Bilibili (recommended)](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=2)** · [Trailer](https://www.bilibili.com/video/BV1PVS7zwEgJ) · [YouTube playlist](https://www.youtube.com/playlist?list=PLXd2g7wCj67I)

[简体中文](README.zh-CN.md) · [MIT 6.041 source](mit6041/README.en.md) · [MacKay source](mackay2012/README.en.md) · [CS229 source](cs229-s26/README.en.md) · [YouTube trailer](https://youtu.be/Q1uZLG6lWgg)

I started animating lectures for my own study. I wanted to hear the professor explain a proof and still see the previous line when I needed it.

In [Lecture 9 of MIT 6.041](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=10&t=1765), John Tsitsiklis tosses eight paper clips to estimate π. Four cross a line. His estimate is **2**.

[![Eight paper clips land, four turn yellow, then a simulation traces the estimate of pi over 10,000 throws.](docs/buffon.gif)](https://www.bilibili.com/video/BV1PVS7zwEgJ?p=10&t=1765)

The eight throws happened in class. The next 10,000 are a [simulation](mit6041/L09/part34.ts) with the same spacing. This run had [3,229 crossings](mit6041/L09/throws.csv), giving **10,000 / 3,229 ≈ 3.097**.

[Watch the same scene on YouTube](https://youtu.be/RtQZ2srATu8?t=1765)

## Why we animate lectures

We want to preserve the depth and rigor of classic lectures. With animation, we can make faded chalk marks legible, give abstract ideas a visible form, and hold a student’s interest through a long course.

We believe there’s beauty in mathematics and computer science, and we want more people to see it.

**Make it less daunting to start learning while keeping the intellectual challenge intact.**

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
| [David MacKay · Information Theory, Pattern Recognition, and Neural Networks](mackay2012/README.en.md) | Animation source for all 16 lectures, board timings and a searchable local player. [Watch a random walk become a histogram.](mackay2012/examples/walk.gif) |
| [Stanford CS336 · Language Modeling from Scratch](lectures/README.md) | All 17 projects, source notes and reviews. The [earlier L12 film](archive/cs336-l12/) is a separate edit. |
| [Stanford CS229 · Machine Learning, Spring 2026](cs229-s26/README.en.md) | Animation source for 17 lectures. [Follow one edge from a network to its weight matrix](cs229-s26/examples/edge.gif) or [find a scene by timestamp](cs229-s26/SCENES.md). Earlier projects for [Lecture 1](lectures/cs229-l01/) and [Lecture 2](lectures/cs229-l02/) remain separate. |

For the drawing engine and production notes, see [Studio](studio/) and the [repository guide](docs/).

These are independent study projects. Thanks to John Tsitsiklis, [MIT OpenCourseWare](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/), [David MacKay](https://www.inference.org.uk/itprnn_lectures/), Stanford Online, Tengyu Ma and Chris Ré for making the lectures available. Thanks to Vincent Rubinetti for the music. The recordings and music are not included. See the credits and reuse notes for [MIT 6.041](mit6041/README.en.md#credits-and-reuse), [MacKay](mackay2012/README.en.md#credits-and-reuse) and [CS229](cs229-s26/README.en.md#credits-and-reuse).
