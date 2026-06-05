#!/usr/bin/env python3
"""Download stock photos from Unsplash into images/ (needs internet)."""
import os
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "images")

FILES = {
    "hero.jpg": "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=80",
    "about-interior.jpg": "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80",
    "about-beard.jpg": "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80",
    "service-haircut.jpg": "https://images.unsplash.com/photo-1622286342621-4bd786c2447a?w=600&q=80",
    "service-combo.jpg": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80",
    "service-beard.jpg": "https://images.unsplash.com/photo-1623336415872-582b3d7f2ce3?w=600&q=80",
    "service-kids.jpg": "https://images.unsplash.com/photo-1532710096499-5d96686b5e6c?w=600&q=80",
    "service-color.jpg": "https://images.unsplash.com/photo-1593702275687-f2a027d0c57c?w=600&q=80",
    "service-face.jpg": "https://images.unsplash.com/photo-1605497788044-5b32be35ad6c?w=600&q=80",
    "master-alexey.jpg": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80",
    "master-dmitry.jpg": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80",
    "master-maxim.jpg": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80",
    "gallery-barbershop.jpg": "https://images.unsplash.com/photo-1582095133179-b2e9ed8cd6e1?w=1200&q=80",
    "booking.jpg": "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=700&q=80",
    "map-bg.jpg": "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=80",
}


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, url in FILES.items():
        path = os.path.join(OUT, name)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=120) as r:
                data = r.read()
            with open(path, "wb") as f:
                f.write(data)
            print(f"OK  {name} ({len(data)} bytes)")
        except Exception as e:
            print(f"ERR {name}: {e}")


if __name__ == "__main__":
    main()
