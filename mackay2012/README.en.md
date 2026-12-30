# Information Theory, Pattern Recognition, and Neural Networks

David J. C. MacKay · Cambridge, 2012 · [中文](README.md) · [Lecture index](#lecture-index) · [Original lectures](https://www.inference.org.uk/itprnn_lectures/) · [Textbook](https://www.inference.org.uk/mackay/itila/) · [Home](../README.md)

In Lecture 13, MacKay prints the positions of a random walk down the screen. How often did the walk visit each position?

[![The first 40 points fall into a histogram. Each group of 40 adds another layer to the same columns.](examples/walk.gif)](L13/acts/b-hist.cjs)

Keep each dot in its own column and let it fall. The vertical axis used to count **steps**. Now it counts **visits**. Every second another 40 points join the histogram, all the way to 1,200.

The [1,200 positions](L13/acts/b-observed.cjs) come from the classroom projection. The program printed `Bonk!` on all 102 visits to a boundary. Only 52 were rejected moves where the walker stayed put. Follow the [trajectory](L13/acts/b-run.cjs), see [how the dots stack](L13/acts/b-hist.cjs), or [recount every step](check.cjs).

## Render the walk

Use Git, Node.js 22.18 or later, and npm. The course code and two fonts suffice for the animation. Choose new output filenames.

```sh
git clone --depth 1 --filter=blob:none --sparse --branch main https://github.com/siddhartha-yz/animated-lectures.git
cd animated-lectures
git sparse-checkout set studio/assets/fonts mackay2012
npm ci --prefix mackay2012 --no-audit --no-fund
node mackay2012/frame.cjs L13 1546 walk.png
node mackay2012/frame.cjs L13 1546 --where
```

Time is in **seconds from the start of the animated edition**. You can also give a zero-based frame number such as `@92760`. Use `--where` to find the original recording time, chapter, scene entry point, board action and music cue. For a 12-second clip, pipe the frames into FFmpeg with libx264.

```sh
node mackay2012/frame.cjs L13 1540 - 720 |
  ffmpeg -v error -n -f rawvideo -pixel_format rgba -video_size 1920x1080 \
    -framerate 60 -i - -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1' \
    -c:v libx264 -threads 2 -colorspace bt709 -x264-params colorprim=bt709:transfer=bt709 walk.mp4
```

This produces a silent **1920×1080, 60 fps** clip with space for subtitles. The [preview script](examples/preview.sh) crops the empty subtitle area for the two smaller GIFs on this page.

## Lecture index

The edition follows the original 16 lectures and runs **17 h 35 min 36.3 s**. Lecture 0, a separate bonus on the original site, is outside this edition. Click the number for drawing code or the topic for the full lecture title, time offset and bilingual chapter list. The last column links to the original site.

| Code | Topic and chapters | Runtime | Original |
| --- | --- | ---: | --- |
| [L01](L01/acts/) | [Introduction to information theory](L01/lecture.json) | 1:01:44.5 | [Video](https://www.inference.org.uk/itprnn_lectures/01_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/01_mackay.pdf) |
| [L02](L02/acts/) | [Compression, information and entropy](L02/lecture.json) | 0:50:58.9 | [Video](https://www.inference.org.uk/itprnn_lectures/02_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/02_mackay.pdf) |
| [L03](L03/acts/) | [Source coding and the bent coin lottery](L03/lecture.json) | 0:50:56 | [Video](https://www.inference.org.uk/itprnn_lectures/03_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/03_mackay.pdf) |
| [L04](L04/acts/) | [Source coding and symbol codes](L04/lecture.json) | 0:56:49.85 | [Video](https://www.inference.org.uk/itprnn_lectures/04_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/04_mackay.pdf) |
| [L05](L05/acts/) | [Symbol codes and arithmetic coding](L05/lecture.json) | 1:02:37.95 | [Video](https://www.inference.org.uk/itprnn_lectures/05_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/05_mackay.pdf) |
| [L06](L06/acts/) | [Inference on noisy channels](L06/lecture.json) | 0:54:34.95 | [Video](https://www.inference.org.uk/itprnn_lectures/06_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/06_mackay.pdf) |
| [L07](L07/acts/) | [Channel capacity](L07/lecture.json) | 0:46:47.5 | [Video](https://www.inference.org.uk/itprnn_lectures/07_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/07_mackay.pdf) |
| [L08](L08/acts/) | [The noisy-channel coding theorem](L08/lecture.json) | 1:08:45.85 | [Video](https://www.inference.org.uk/itprnn_lectures/08_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/08_mackay.pdf) |
| [L09](L09/acts/) | [Channel coding and Bayesian inference](L09/lecture.json) | 0:48:20 | [Video](https://www.inference.org.uk/itprnn_lectures/09_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/09_mackay.pdf) |
| [L10](L10/acts/) | [Inferring parameters and comparing models](L10/lecture.json) | 1:15:41.2 | [Video](https://www.inference.org.uk/itprnn_lectures/10_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/10_mackay.pdf) |
| [L11](L11/acts/) | [Clustering as inference](L11/lecture.json) | 0:56:49.15 | [Video](https://www.inference.org.uk/itprnn_lectures/11_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/11_mackay.pdf) |
| [L12](L12/acts/) | [Monte Carlo methods I](L12/lecture.json) | 1:23:42 | [Video](https://www.inference.org.uk/itprnn_lectures/12_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/12_mackay.pdf) |
| [L13](L13/acts/) | [Monte Carlo methods II](L13/lecture.json) | 1:47:47.2 | [Video](https://www.inference.org.uk/itprnn_lectures/13_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/13_mackay.pdf) |
| [L14](L14/acts/) | [Variational methods](L14/lecture.json) | 0:46:25.1 | [Video](https://www.inference.org.uk/itprnn_lectures/14_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/14_mackay.pdf) |
| [L15](L15/acts/) | [Feedforward networks and learning as inference](L15/lecture.json) | 1:27:04.65 | [Video](https://www.inference.org.uk/itprnn_lectures/15_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/15_mackay.pdf) |
| [L16](L16/acts/) | [Associative memory and error-correcting codes](L16/lecture.json) | 1:36:31.5 | [Video](https://www.inference.org.uk/itprnn_lectures/16_mackay.mp4) · [Boards](https://www.inference.org.uk/itprnn_lectures/16_mackay.pdf) |

## Find a stroke in the code

[![Lecture 1 opens with a branching tree in a disc. The text is written as the nodes and edges grow.](examples/opening.gif)](L01/acts/a-intro.cjs)

- **The opening tree.** Start from [one edge in the Poincaré disc](L01/acts/a-intro.cjs). A node closes as the arc reaches it, then two more arcs grow out of it. [Letters](core/letters.cjs) and [equations](core/write.cjs) trace their own contours.
- **A dotted line.** Run `node mackay2012/frame.cjs L16 412 --where`. MacKay is drawing upwards from J to X. Compare the [board log](L16/board.tsv), the [individual dashes](L16/acts/a-circuit.cjs) and the [music adjustment](L16/mix.json) that leaves the taps audible.
- **Two fives.** Compare `L16 5020` with `L16 5036`. A student points out the duplicated label. The [diagram](L16/acts/g-factor.cjs) keeps it until MacKay erases it and writes a six. The [subtitle example](captions/example.py) includes the student's remark.

## Production and checks

The [production guide in Chinese](PRODUCTION.md) covers both clocks, measured data, voice restoration, the music fader, typesetting and the local searchable player. Run `node mackay2012/check.cjs --data` to check the data with Node alone. After installation, `node mackay2012/check.cjs` also draws samples from every act. Supply a new directory as the last argument to save them.

## Credits and reuse

David J. C. MacKay, University of Cambridge, [Information Theory, Pattern Recognition, and Neural Networks](https://www.inference.org.uk/itprnn_lectures/), 2012. This independent study edition uses AI assistance for programming, data preparation and bilingual subtitles.

This directory contains drawing code, readings from projections, timelines, processing parameters and two short subtitle examples. Recordings, board PDFs, the book, full transcripts, music and finished films stay outside the repository. Check permissions for the original audio, text, illustrations and demonstration data separately. Permission to publish a film adaptation of the lectures has yet to be confirmed.

Music by Vincent Rubinetti. The project's [music correspondence and credit requirements](../studio/MUSIC.md) concern the specified channels and uses only. Obtain your own permission before using the tracks.
