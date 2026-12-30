"""Rebuild the seek table of this edition's L14 classroom copy. Never edit in place."""

import argparse
import hashlib
import os
import struct
import subprocess
from pathlib import Path
from tempfile import NamedTemporaryFile

# This patch applies to one specific MP4, not to other recordings or encodes.
SIZE = 743_362_449
ORIGINAL = "6137718be445d265493d3bbe787062beea59fef0d904a6bd849c5394a25ad4e8"
CORRECTED = "5a5a02a623e8899704a024d35bac7751de538422d7e700472486df526bab6737"


def digest(path):
    sha = hashlib.sha256()
    with path.open("rb") as f:
        while chunk := f.read(1 << 20):
            sha.update(chunk)
    return sha.hexdigest()


def is_idr(packet):
    # This AVC stream has four-byte NAL unit lengths. Only type 5 starts an IDR.
    offset = 0
    while offset < len(packet):
        size, kind = struct.unpack_from(">IB", packet, offset)
        offset += 4 + size
        if not size or offset > len(packet):
            raise ValueError("Invalid AVC packet")
        if kind & 31 == 5:
            return True
    return False


def index_bytes(path, old):
    # Recompute the random access points from the local packets, in decode order.
    packets = subprocess.check_output([
        "ffprobe", "-v", "error", "-protocol_whitelist", "file", "-f", "mov",
        "-select_streams", "v:0", "-show_entries", "packet=size,pos,flags",
        "-of", "csv=p=0", path,
    ])
    marked = []
    closed = []
    with path.open("rb") as src:
        for i, row in enumerate(packets.splitlines(), 1):
            size, pos, flags = row.split(b",")[:3]
            if b"K" not in flags:
                continue
            marked.append(i)
            src.seek(int(pos))
            if is_idr(src.read(int(size))):
                closed.append(i)
    if (len(marked), len(closed)) != (908, 859) or marked != [
        n for n, in struct.iter_unpack(">I", old[16:])
    ]:
        raise ValueError("The demuxer and original MP4 seek table disagree")

    length = 16 + 4 * len(closed)
    new = struct.pack(">I4sII", length, b"stss", 0, len(closed))
    new += b"".join(struct.pack(">I", n) for n in closed)
    # Fill the space so all later box sizes, sample offsets and media stay intact.
    gap = len(old) - len(new)
    return new + struct.pack(">I4s", gap, b"free") + bytes(gap - 8)


def repair(source, output):
    if os.path.lexists(output):
        raise FileExistsError(output)
    if source.stat().st_size != SIZE or digest(source) != ORIGINAL:
        raise ValueError("Expected the exact original CS229 L14 classroom MP4")
    # Fixed offset and length are safe only after the whole-file hash check.
    offset, length = 679, 3648
    with source.open("rb") as src, NamedTemporaryFile(dir=output.parent) as tmp:
        tmp.write(src.read(offset))
        tmp.write(index_bytes(source, src.read(length)))
        while chunk := src.read(1 << 20):
            tmp.write(chunk)
        tmp.flush()
        if digest(Path(tmp.name)) != CORRECTED:
            raise ValueError("Output differs from the reviewed copy")
        os.link(tmp.name, output)  # Publish only the complete file, without replacing anything.


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source", type=Path)
    cli.add_argument("output", type=Path)
    args = cli.parse_args()
    try:
        repair(args.source.resolve(), args.output)
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        cli.error(str(error))
    print(args.output, "908 → 859 access points, copy verified")
