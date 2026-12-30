# Stanford CS229 · Machine Learning, Spring 2026

[中文](README.md) · [Lecture index](#lecture-index) · [Scene index](SCENES.md) · [Production notes](PRODUCTION.md) · [Course](https://cs229.stanford.edu/index.html-spr26) · [Lecture notes](https://cs229.stanford.edu/main_notes.pdf) · [Home](../README.md)

In [Lecture 8 at 53:28](https://www.youtube.com/watch?v=ne2ngVAoMG8&t=3208s), Tengyu Ma picks out one connection in a neural network. Which entry of the weight matrix is it?

[![A single entry in row i, column j turns yellow together with the edge from z_j to u_i.](examples/edge.gif)](L08/acts/h.cjs)

Read $z_j$ at the tail of the arrow and the incoming gradient $\partial J/\partial u_i$ at its head. Their product gives the gradient for that one weight. Repeating this operation across rows and columns gives the outer product for a single example.

[Drawing code](L08/acts/h.cjs) · [Classroom cues](L08/board.tsv) · [Lecture notes §7.4](https://cs229.stanford.edu/main_notes.pdf#page=100)

## Render the connection

Use Git, Node.js 22.18 or later and npm. The canvas needs no recordings, transcripts or music. With an existing full checkout, start at the first `node` command in the repository root.

```sh
git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/siddhartha-yz/animated-lectures.git
cd animated-lectures
git sparse-checkout set cs229-s26 studio/assets/fonts
node cs229-s26/frame.cjs L08 3228 --where
npm ci --prefix cs229-s26 --ignore-scripts --no-audit --no-fund
node cs229-s26/frame.cjs L08 @193680 edge.png
```

The two commands refer to the same instant, 53:48 or 3,228 seconds from the start. At 60 fps that is frame `@193680`, counting from zero. The `--where` lookup works before installation. It returns the recording link, chapter, scene file, lecture notes, any board cue at that moment and the active track, if any. At this frame both $W_{ij}$ and the edge $z_j \to u_i$ are yellow.

With Python 3.10+, FFmpeg with libx264 and ffprobe, render the 12 seconds in the GIF or watch the two endpoints of the connection starting at 53:42. Both clips are silent. Use fresh output paths.

```sh
python3 -B cs229-s26/render.py L08 selection.mp4 --start 3207 --frames 720
python3 -B cs229-s26/render.py L08 edge.mp4 --start @193320 --frames 720
```

## Lecture index

Each of the 17 public recordings keeps its own running time. The full set spans **20:36:10.917** at 60 fps, with 4,450,255 frames and 1,000 chapters. The scene links include English topics, frame intervals, links to individual files and time-coded links to Stanford Online. Durations are rounded to milliseconds. The total uses the unrounded frame count.

| Scenes | Topic and source code | Instructor | Stanford recording | Duration |
| --- | --- | --- | --- | ---: |
| [L01](SCENES.md#l01) | [Introduction to machine learning](L01/acts/) | Tengyu Ma | [Lecture 1](https://www.youtube.com/watch?v=DATnpGoGhM8) | 00:36:58.450 |
| [L02](SCENES.md#l02) | [Linear regression, gradient descent and the normal equations](L02/acts/) | Chris Ré | [Lecture 2](https://www.youtube.com/watch?v=cmNIMjPYdgM) | 01:18:09.867 |
| [L03](SCENES.md#l03) | [A probabilistic view of least squares, logistic regression and Newton’s method](L03/acts/) | Chris Ré | [Lecture 3](https://www.youtube.com/watch?v=uJF_gL3jhxI) | 01:02:13.650 |
| [L04](SCENES.md#l04) | [Exponential families, generalized linear models and multiclass classification](L04/acts/) | Chris Ré | [Lecture 4](https://www.youtube.com/watch?v=8gVi4Rk21Eg) | 01:14:11.900 |
| [L05](SCENES.md#l05) | [Gaussian discriminant analysis and naive Bayes](L05/acts/) | Chris Ré | [Lecture 5](https://www.youtube.com/watch?v=zRdE8A4UZes) | 01:21:37.417 |
| [L06](SCENES.md#l06) | [Bias, variance, regularization and model selection](L06/acts/) | Chris Ré | [Lecture 6](https://www.youtube.com/watch?v=llnEgyyuYkQ) | 01:18:26.150 |
| [L07](SCENES.md#l07) | [Neural networks, residual connections and normalization](L07/acts/) | Tengyu Ma | [Lecture 7](https://www.youtube.com/watch?v=fRM41w9jzQo) | 01:20:27.367 |
| [L08](SCENES.md#l08) | [Computation graphs, the chain rule and backpropagation](L08/acts/) | Tengyu Ma | [Lecture 8](https://www.youtube.com/watch?v=ne2ngVAoMG8) | 01:02:12.833 |
| [L09](SCENES.md#l09) | [K-means, Gaussian mixtures and an introduction to EM](L09/acts/) | Chris Ré | [Lecture 9](https://www.youtube.com/watch?v=bSmIGBCoffA) | 01:16:29.800 |
| [L10](SCENES.md#l10) | [The EM lower bound and principal component analysis](L10/acts/) | Chris Ré | [Lecture 10](https://www.youtube.com/watch?v=sUS-eTa0l6s) | 01:20:05.200 |
| [L11](SCENES.md#l11) | [Forward diffusion, reverse sampling and the evidence lower bound](L11/acts/) | Tengyu Ma | [Lecture 11](https://www.youtube.com/watch?v=dqUMCzWjZSI) | 01:22:30.200 |
| [L12](SCENES.md#l12) | [Training and sampling diffusion models, pretraining and fine-tuning](L12/acts/) | Tengyu Ma | [Lecture 12](https://www.youtube.com/watch?v=_kREM2UAiJ8) | 01:15:56.567 |
| [L13](SCENES.md#l13) | [Representation learning, contrastive learning and semantic retrieval](L13/acts/) | Tengyu Ma | [Lecture 13](https://www.youtube.com/watch?v=lNTajqxxOn4) | 01:00:41.833 |
| [L14](SCENES.md#l14) | [Tokenization, autoregressive prediction and transformers](L14/acts/) | Tengyu Ma | [Lecture 14](https://www.youtube.com/watch?v=pwQ0l4hFCVI) | 01:17:31.167 |
| [L15](SCENES.md#l15) | [Attention variants, mixture of experts and in-context learning](L15/acts/) | Tengyu Ma | [Lecture 16](https://www.youtube.com/watch?v=hHC-SF3utxg) | 01:13:18.517 |
| [L16](SCENES.md#l16) | [Reinforcement learning, Markov decision processes and policy gradients](L16/acts/) | Tengyu Ma | [Lecture 18](https://www.youtube.com/watch?v=xveNBYVTrqw) | 01:16:24.500 |
| [L17](SCENES.md#l17) | [Policy gradients, PPO and reasoning in large language models](L17/acts/) | Tengyu Ma | [Lecture 20](https://www.youtube.com/watch?v=J7CossjMvEg) | 01:18:55.500 |

The final three folders map to Stanford lectures 16, 18 and 20. Each [lecture record](L16/lecture.json) keeps both numbers. To identify the last two lectures, listen to the openings of [Lecture 18](https://www.youtube.com/watch?v=xveNBYVTrqw&t=5s) and [Lecture 20](https://www.youtube.com/watch?v=J7CossjMvEg&t=6s). They cover reinforcement learning. Gaussian mixtures, EM and PCA are in [L09](SCENES.md#l09) and [L10](SCENES.md#l10).

## Follow the board

- In [PCA](examples/projection.gif), the camera turns to reveal the projection. In [reverse diffusion](examples/pen.gif), a pause in the writing keeps a term unfinished until the lecturer resumes. The [production notes](PRODUCTION.md) give the exact times.
- The [audio tools](audio/README.md) preserve classroom questions and the sound of writing. The [caption tools](captions/README.md) set Chinese inline mathematics above the spoken English. The [local reader](reader/README.md) searches captions and switches between your own video and the classroom recording at the same instant. These guides are in Chinese.
- Run `node cs229-s26/check.cjs --data` to check the course data. With the dependencies installed, `npm test --prefix cs229-s26` also renders samples across all 167 scenes. The [earlier visual study](examples/e08-motion/) has its own edit. Look up full lecture timestamps in the [scene index](SCENES.md#l08).

## Credits and reuse

Thanks to Stanford Online, Tengyu Ma and Chris Ré for making the lectures available. The [CS229 Lecture Notes](https://cs229.stanford.edu/main_notes.pdf) are by Tengyu Ma and Andrew Ng. This is an independent study project.

This directory contains animation code, timing data, tools and silent examples. Classroom recordings, full captions, slides, books, music and finished videos with sound stay outside the repository. Vincent Rubinetti’s music was licensed separately for the project. See the [music credits](../studio/MUSIC.md). Access to this code grants no rights to distribute course recordings or music. Check the permissions for each source you use.

The earlier [Lecture 1](../lectures/cs229-l01/) and [Lecture 2](../lectures/cs229-l02/) projects retain their own clocks and instructions.
