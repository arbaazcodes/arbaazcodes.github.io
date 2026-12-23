"""Copy the artwork the film needs from the site into public/.

Only the portrait cutout and film.mp4 (four seconds of the Greece film in full
HD) live in public/ for good. Everything else comes from the logo-free files the
website uses, so the two can never drift apart. Needs ffmpeg.

    python prepare.py
"""

import os
import shutil
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "..", "src", "assets")
OUT = os.path.join(HERE, "public")

PHONES = "62c70309b2084d79b43f1bde5e0e7c34 96b6d7c6da044e5e8020b3851cb9ed32 85f6f09987fa469ab6e7728662f9eb41 c067b70bc9d54813ba0f1483bd495c89 29cd3ceb2de540099ec98ff8669acbd3 2a2a933d6cb146748289c3c7cfd0496c e97d8c214ec346d799428ddb6e0a8ba8".split()

for i, name in enumerate(PHONES):
    shutil.copyfile(f"{SRC}/portfolio/89f4f8_{name}~mv2.webp", f"{OUT}/phone_{i}.webp")
for folder, prefix in (("campaigns", "campaign"), ("words", "word"), ("social", "social")):
    for f in os.listdir(f"{SRC}/{folder}"):
        shutil.copyfile(f"{SRC}/{folder}/{f}", f"{OUT}/{prefix}_{f}")

# (piece, start in seconds, length, slow-down): the moment of each clip the film shows.
CUTS = [
    ("reel-1", 18, 6.6), ("teaser-godrej", 4, 3.1, 2.1), ("reel-3", 3, 6.6), ("teaser-lnt", 22, 6.6),
    ("reel-2", 4.6, 6.6), ("teaser-dlf", 21.9, 3.7, 1.8), ("teaser-lodha", 21.6, 6.6),
    ("ny-dial", 2.5, 2.6), ("xmas-kinetic", 1, 2.6), ("ny-motion", 2.1, 2.6), ("xmas-card", 1.6, 2.6),
    ("ny-clock", 2.4, 2.6), ("xmas-neon", 2.6, 2.6), ("xmas-santa", 2.1, 2.6),
]  # fmt: skip


def frames(src, name, before="", chain="fps=30"):
    """Clips become numbered images: frame-exact, whichever order they are rendered in."""
    shutil.rmtree(f"{OUT}/{name}", ignore_errors=True)
    os.makedirs(f"{OUT}/{name}")
    return subprocess.Popen(
        f'ffmpeg -y -loglevel error {before} -i "{src}" -an -vf "{chain}" -q:v 2 -start_number 0 "{OUT}/{name}/%04d.jpg"',
        shell=True,
    )


jobs = [frames(f"{OUT}/film.mp4", "film")]
for name, at, length, *slow in CUTS:
    chain = f"setpts={slow[0]}*PTS,minterpolate=fps=30:mi_mode=blend" if slow else "fps=30"
    jobs.append(frames(f"{SRC}/motion/{name}.mp4", name, f"-ss {at} -t {length}", chain))
assert not any([j.wait() for j in jobs]), "ffmpeg failed"
for d in ["film"] + [c[0] for c in CUTS]:
    print(d, len(os.listdir(f"{OUT}/{d}")))
