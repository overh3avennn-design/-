#!/usr/bin/env python3
"""Generate local placeholder PNGs for the barbershop site (stdlib only)."""
import os
import struct
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "images")

# (filename, width, height, base_rgb, accent_rgb)
IMAGES = [
    ("hero.jpg", 1920, 1080, (18, 18, 20), (90, 90, 98)),
    ("about-interior.jpg", 800, 600, (22, 22, 26), (70, 70, 78)),
    ("about-beard.jpg", 600, 800, (20, 20, 24), (110, 100, 90)),
    ("service-haircut.jpg", 600, 400, (16, 16, 18), (80, 80, 88)),
    ("service-combo.jpg", 600, 400, (24, 22, 20), (120, 110, 100)),
    ("service-beard.jpg", 600, 400, (18, 18, 22), (95, 85, 75)),
    ("service-kids.jpg", 600, 400, (20, 22, 26), (100, 110, 120)),
    ("service-color.jpg", 600, 400, (22, 20, 24), (100, 90, 110)),
    ("service-face.jpg", 600, 400, (18, 20, 22), (85, 95, 100)),
    ("master-alexey.jpg", 500, 500, (25, 25, 28), (140, 130, 120)),
    ("master-dmitry.jpg", 500, 500, (22, 24, 26), (130, 125, 115)),
    ("master-maxim.jpg", 500, 500, (24, 22, 26), (135, 120, 125)),
    ("gallery-barbershop.jpg", 1200, 600, (14, 14, 16), (75, 75, 82)),
    ("booking.jpg", 700, 500, (20, 20, 22), (100, 95, 88)),
    ("map-bg.jpg", 900, 500, (12, 14, 18), (60, 70, 85)),
]


def _chunk(tag: bytes, data: bytes) -> bytes:
    crc = zlib.crc32(tag + data) & 0xFFFFFFFF
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)


def write_png(path: str, w: int, h: int, base, accent) -> None:
    rows = []
    for y in range(h):
        row = bytearray([0])  # filter byte
        t = y / max(h - 1, 1)
        for x in range(w):
            u = x / max(w - 1, 1)
            # vignette + diagonal silver band
            v = 1.0 - 0.55 * ((u - 0.5) ** 2 + (t - 0.4) ** 2)
            band = max(0, 1 - abs((u * 0.7 + t * 0.3) - 0.55) * 8) * 0.35
            r = int(base[0] + (accent[0] - base[0]) * (band + 0.15 * v))
            g = int(base[1] + (accent[1] - base[1]) * (band + 0.15 * v))
            b = int(base[2] + (accent[2] - base[2]) * (band + 0.15 * v))
            row.extend((max(0, min(255, r)), max(0, min(255, g)), max(0, min(255, b))))
        rows.append(bytes(row))
    raw = b"".join(rows)
    compressed = zlib.compress(raw, 9)
    ihdr = struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n"
    png += _chunk(b"IHDR", ihdr)
    png += _chunk(b"IDAT", compressed)
    png += _chunk(b"IEND", b"")
    # Save as .jpg path but PNG content works in all browsers
    with open(path, "wb") as f:
        f.write(png)


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, w, h, base, accent in IMAGES:
        path = os.path.join(OUT, name)
        write_png(path, w, h, base, accent)
        print(f"created {name}")
    print(f"\nDone: {len(IMAGES)} files in {OUT}")


if __name__ == "__main__":
    main()
