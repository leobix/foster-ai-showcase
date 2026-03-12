#!/usr/bin/env python3
"""
Capture screenshots of student course project live tools.
Adapted from website-creativity/screenshot_sites.py.

Usage:
  pip install playwright && playwright install chromium
  python scripts/screenshot_live_tools.py
  python scripts/screenshot_live_tools.py --concurrency 3
  python scripts/screenshot_live_tools.py --thumbnail-only
"""

import asyncio
import argparse
import json
import re
import time
from pathlib import Path

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeout

STUDENTS_JSON = Path(__file__).parent.parent / "src" / "data" / "students.json"
OUTPUT_DIR = Path(__file__).parent.parent / "public" / "screenshots" / "live-tools"
THUMBNAIL_DIR = Path(__file__).parent.parent / "public" / "screenshots" / "live-tools-thumbs"

DEFAULT_TIMEOUT = 30_000
SCREENSHOT_TIMEOUT = 60_000
DEFAULT_CONCURRENCY = 3
VIEWPORT_WIDTH = 1280
VIEWPORT_HEIGHT = 720
WAIT_AFTER_LOAD_MS = 3000


def load_live_tools(students_path: Path) -> list[dict]:
    """Load students with valid live tool URLs."""
    with open(students_path, "r", encoding="utf-8") as f:
        students = json.load(f)

    sites = []
    # URLs that are clearly not live tools
    skip_patterns = [
        "w3.org/TR/xhtml",
        "github.com",
        "drive.google.com",
        "docs.google.com",
    ]

    for s in students:
        url = s.get("liveToolUrl")
        if not url or url == "None":
            continue

        # Skip non-tool URLs
        if any(pat in url for pat in skip_patterns):
            continue

        # Ensure https
        if not url.startswith("http"):
            url = "https://" + url

        safe_name = re.sub(r"[^\w\s-]", "", s["name"].lower())
        safe_name = re.sub(r"[\s]+", "_", safe_name).strip("_")

        sites.append({
            "name": s["name"],
            "slug": s["slug"],
            "url": url,
            "safe_name": safe_name,
        })

    return sites


async def screenshot_site(context, site, semaphore, full_page=False):
    """Take a viewport screenshot of a live tool."""
    async with semaphore:
        name = site["name"]
        url = site["url"]

        page = await context.new_page()
        result = {"name": name, "slug": site["slug"], "safe_name": site["safe_name"],
                  "url": url, "screenshot": None, "error": None}

        try:
            print(f"  [{name}] Loading {url}...")
            await page.goto(url, wait_until="networkidle", timeout=DEFAULT_TIMEOUT)
            await page.wait_for_timeout(WAIT_AFTER_LOAD_MS)

            # Full-page screenshot
            full_path = OUTPUT_DIR / f"{site['safe_name']}.png"
            await page.screenshot(
                path=str(full_path),
                full_page=full_page,
                timeout=SCREENSHOT_TIMEOUT,
            )
            result["screenshot"] = str(full_path)
            print(f"  [{name}] Screenshot captured")

        except PlaywrightTimeout:
            result["error"] = f"Timeout loading {url}"
            print(f"  [{name}] ERROR: Timeout")

        except Exception as e:
            result["error"] = f"{type(e).__name__}: {e}"
            print(f"  [{name}] ERROR: {result['error']}")

        finally:
            await page.close()

        return result


async def run(args):
    """Main async entry point."""
    print(f"Loading students from {STUDENTS_JSON}...")
    sites = load_live_tools(STUDENTS_JSON)
    print(f"Found {len(sites)} live tools to screenshot\n")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    THUMBNAIL_DIR.mkdir(parents=True, exist_ok=True)

    semaphore = asyncio.Semaphore(args.concurrency)

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            viewport={"width": VIEWPORT_WIDTH, "height": VIEWPORT_HEIGHT},
        )

        start_time = time.time()
        tasks = [
            screenshot_site(context, site, semaphore, full_page=not args.thumbnail_only)
            for site in sites
        ]
        results = await asyncio.gather(*tasks, return_exceptions=True)
        elapsed = time.time() - start_time

        await context.close()
        await browser.close()

    # Generate thumbnails using PIL if available
    try:
        from PIL import Image
        print("\nGenerating thumbnails...")
        for r in results:
            if isinstance(r, Exception) or not r.get("screenshot"):
                continue
            try:
                img = Image.open(r["screenshot"])
                # Crop to 16:10 aspect ratio from top
                w, h = img.size
                target_h = int(w * 10 / 16)
                if h > target_h:
                    img = img.crop((0, 0, w, target_h))
                img.thumbnail((640, 400), Image.LANCZOS)
                thumb_path = THUMBNAIL_DIR / f"{r['safe_name']}.jpg"
                img.save(str(thumb_path), "JPEG", quality=85)
            except Exception as e:
                print(f"  Thumbnail failed for {r['name']}: {e}")
    except ImportError:
        print("\nPillow not installed, skipping thumbnail generation.")
        print("Install with: pip install Pillow")

    # Summary
    print(f"\n{'=' * 60}")
    print("SCREENSHOT SUMMARY")
    print(f"{'=' * 60}")

    total_ok = sum(1 for r in results if not isinstance(r, Exception) and r.get("screenshot"))
    total_err = sum(1 for r in results if isinstance(r, Exception) or (isinstance(r, dict) and r.get("error")))

    print(f"Sites processed: {len(sites)}")
    print(f"Screenshots taken: {total_ok}")
    print(f"Errors: {total_err}")
    print(f"Time elapsed: {elapsed:.1f}s")
    print(f"Output directory: {OUTPUT_DIR}")
    print(f"Thumbnails: {THUMBNAIL_DIR}")

    # Print failed sites
    failed = [r for r in results if isinstance(r, dict) and r.get("error")]
    if failed:
        print(f"\nFailed sites:")
        for f in failed:
            print(f"  - {f['name']}: {f['error']}")


def main():
    parser = argparse.ArgumentParser(description="Screenshot student live tools")
    parser.add_argument(
        "--concurrency", type=int, default=DEFAULT_CONCURRENCY,
        help=f"Max concurrent browser tabs (default: {DEFAULT_CONCURRENCY})",
    )
    parser.add_argument(
        "--thumbnail-only", action="store_true",
        help="Only capture viewport-sized screenshots (no full-page scroll)",
    )
    args = parser.parse_args()
    asyncio.run(run(args))


if __name__ == "__main__":
    main()
