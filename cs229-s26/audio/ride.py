"""Music fader. All arrays here use a 20 ms clock and linear mean-square power."""

from itertools import pairwise

import numpy as np
from audio_io import region, span


def db(power):
    return 10 * np.log10(np.maximum(power, 1e-12))


def smooth(x, n):
    w = np.hanning(2 * n + 1)
    return np.convolve(np.pad(x, n, "edge"), w / w.sum(), "valid")


def voice_curve(t, levels, room_rules):
    """Lower music before each phrase. Keep short breaths and long waits distinct."""
    v = db(levels)
    presence = np.clip((smooth(v, 10) + 36) / 19, 0, 1)
    lead = np.lib.stride_tricks.sliding_window_view(np.pad(presence, (0, 9)), 10).mean(
        1
    )
    state = 0
    hist = []
    for x in lead:
        state += (x - state) * (0.29 if x > state else 0.044)
        hist.append(state)
    duck = 7.5 * smooth(np.array(hist), 9)
    duck = 0.7 * duck + 0.3 * smooth(duck, 33)
    quiet = 2.5 * np.clip((smooth((v < -52) * 1.0, 125) - 0.65) / 0.35, 0, 1)

    # Preserve board work and distant answers. Overlaps take the deeper cut.
    room = np.zeros_like(t)

    def lower(start, end, depth, pre, post):
        idx = span(t, start, end, pre, post)
        cut = depth * region(t[idx], start, end, pre, post)
        room[idx] = np.maximum(room[idx], cut)

    active = np.flatnonzero(v > -36)
    for i, j in pairwise(active):
        if j - i >= 76:
            lower(t[i], t[j], 8, 1.4, 1.8)
    for a, b, depth, *timing in room_rules:
        lower(a, b, depth, *(timing or (1.8, 2.35)))
    return duck, quiet, smooth(room, 16)


def adjust(cue, t, voice, duck, quiet, room, music):
    """Normalize on active voice windows, then restrain local swells."""
    a, b = cue["start"], cue["end"]
    ramp = np.minimum((t - a) / cue["up"], (b - t) / cue["down"])
    fade = np.sin(np.pi * 0.5 * np.clip(ramp, 0, 1)) ** 2
    avg = db(smooth(music, 150))
    loud = 0.68 * np.maximum(0, avg - np.median(avg))
    g = -duck - quiet - room - loud

    on = db(voice) > -30
    if not np.any(on) or not np.any(music[on] > 0):
        raise ValueError(f"Missing voice or music in {cue['song']}")
    mean = voice[on].mean()
    target = cue["target"]
    g += db(mean) - db((music[on] * 10 ** (g[on] / 10) * fade[on] ** 2).mean()) - target
    initial = music * 10 ** (g / 10) * fade**2
    swell = 0.78 * np.maximum(0, db(smooth(initial, 60)) - (db(mean) - target + 2))
    g -= smooth(swell, 35)
    gain = 10 ** (g / 20) * fade
    bed = music * gain**2
    measured = -db(bed[on].mean() / mean)
    if not np.isfinite(measured) or abs(measured - cue["measured"]) > 0.1:
        raise ValueError(f"Check the recording and source offset for {cue['song']}")
    return gain, bed, measured
