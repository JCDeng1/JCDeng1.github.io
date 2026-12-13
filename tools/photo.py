#!/usr/bin/env python3
"""Add, replace, remove or reorder photos on the site.

Needs Python 3 and Pillow + NumPy:   pip install pillow numpy

  python tools/photo.py list
  python tools/photo.py add  PATH.jpg --zh 中文標題 --en "English title" [--slug name] [--at 3] [--no-grade]
  python tools/photo.py replace SLUG PATH.jpg [--zh 新標題] [--en "New title"] [--no-grade]
  python tools/photo.py remove SLUG
  python tools/photo.py move SLUG --at 1

Every photo is rotated upright, stripped of EXIF/GPS, lightly graded
(the same look as the rest of the site; skip with --no-grade), saved at two sizes,
and given an accent colour for the page. Run from the repo root, then commit.
"""
import argparse, json, os, re, sys, colorsys

try:
    import numpy as np
    from PIL import Image, ImageEnhance, ImageOps
except ImportError:
    sys.exit("Install first:  pip install pillow numpy")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = os.path.join(ROOT, "photos.js")
FULL = os.path.join(ROOT, "assets", "photos", "full")
RING = os.path.join(ROOT, "assets", "photos", "ring")


def load():
    txt = open(JS, encoding="utf-8").read()
    return json.loads(re.search(r"=\s*(\[.*\])", txt, re.S).group(1))


def save(photos):
    with open(JS, "w", encoding="utf-8") as f:
        f.write("window.PHOTOS = " + json.dumps(photos, ensure_ascii=False, indent=1) + ";\n")


def grade(im):
    a = np.asarray(im).astype(np.float32) / 255
    lum = (a @ np.array([0.299, 0.587, 0.114], dtype=np.float32))[..., None]
    a = a * 0.97 + 0.02                                    # soft matte blacks
    a += (lum - 0.5) * np.array([0.025, 0.008, -0.02])     # cool shadows, warm highlights
    out = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))
    return ImageEnhance.Color(out).enhance(1.06)


def accent(im):
    """Saturation-weighted average colour, lifted so it reads on a dark page."""
    small = np.asarray(im.resize((80, 80))).reshape(-1, 3).astype(np.float32) / 255
    mx, mn = small.max(1), small.min(1)
    w = (mx - mn) * mx + 1e-4
    r, g, b = (small * w[:, None]).sum(0) / w.sum()
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    r, g, b = colorsys.hls_to_rgb(h, 0.62, min(1, max(0.55, s * 1.6)))
    return "#%02x%02x%02x" % (round(r * 255), round(g * 255), round(b * 255))


def process(path, slug, do_grade):
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")  # drops EXIF/GPS
    if do_grade:
        im = grade(im)
    os.makedirs(FULL, exist_ok=True)
    os.makedirs(RING, exist_ok=True)
    big = im.copy()
    big.thumbnail((2200, 2200), Image.LANCZOS)
    big.save(os.path.join(FULL, slug + ".jpg"), quality=86, progressive=True, optimize=True)
    sm = im.copy()
    sm.thumbnail((1400, 1000), Image.LANCZOS)
    sm.save(os.path.join(RING, slug + ".jpg"), quality=82, progressive=True, optimize=True)
    return dict(src=slug, w=big.width, h=big.height, c=accent(big))


def find(photos, slug):
    for i, p in enumerate(photos):
        if p["src"] == slug:
            return i
    sys.exit(f"No photo called '{slug}'. Run:  python tools/photo.py list")


def slugify(name):
    s = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    return s or "photo"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list")
    a = sub.add_parser("add")
    a.add_argument("path"); a.add_argument("--zh", required=True); a.add_argument("--en", required=True)
    a.add_argument("--slug"); a.add_argument("--at", type=int, help="position, 1 = first")
    a.add_argument("--no-grade", action="store_true")
    r = sub.add_parser("replace")
    r.add_argument("slug"); r.add_argument("path"); r.add_argument("--zh"); r.add_argument("--en")
    r.add_argument("--no-grade", action="store_true")
    d = sub.add_parser("remove"); d.add_argument("slug")
    m = sub.add_parser("move"); m.add_argument("slug"); m.add_argument("--at", type=int, required=True)
    o = ap.parse_args()
    photos = load()

    if o.cmd == "list":
        for i, p in enumerate(photos, 1):
            print(f"{i:>2}. {p['src']:<20} {p['zh']} / {p['en']}")
        return

    if o.cmd == "add":
        slug = o.slug or slugify(o.en)
        base, n = slug, 2
        while any(p["src"] == slug for p in photos):
            slug, n = f"{base}-{n}", n + 1
        info = process(o.path, slug, not o.no_grade)
        entry = dict(src=slug, w=info["w"], h=info["h"], zh=o.zh, en=o.en, c=info["c"])
        pos = len(photos) if o.at is None else max(0, min(len(photos), o.at - 1))
        photos.insert(pos, entry)
        print(f"Added '{slug}' at position {pos + 1} (accent {info['c']}).")

    elif o.cmd == "replace":
        i = find(photos, o.slug)
        info = process(o.path, o.slug, not o.no_grade)
        photos[i].update(w=info["w"], h=info["h"], c=info["c"])
        if o.zh: photos[i]["zh"] = o.zh
        if o.en: photos[i]["en"] = o.en
        print(f"Replaced '{o.slug}' (accent {info['c']}).")

    elif o.cmd == "remove":
        i = find(photos, o.slug)
        photos.pop(i)
        for d in (FULL, RING):
            f = os.path.join(d, o.slug + ".jpg")
            if os.path.exists(f):
                os.remove(f)
        print(f"Removed '{o.slug}'.")

    elif o.cmd == "move":
        i = find(photos, o.slug)
        p = photos.pop(i)
        pos = max(0, min(len(photos), o.at - 1))
        photos.insert(pos, p)
        print(f"Moved '{o.slug}' to position {pos + 1}.")

    save(photos)


if __name__ == "__main__":
    main()
