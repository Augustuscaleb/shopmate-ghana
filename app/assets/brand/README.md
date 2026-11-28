# ShopMate brand artwork (source of truth)

**Status:** ShopMate's **initial product identity**, approved by the owner on 26 Nov 2026 (decisions LG-1, LG-1a, VI-1, LG-2, BI-1 in [the Stage 1C-3 plan](../../../docs/stages/STAGE-1C-3-PLAN.md) §1 and §5.4.1). It may be refined before public launch; a change replaces these SVGs and regenerates every PNG below.

The **SVG files here are the source of truth.** The PNGs in `app/assets/` are exports of them and must not be edited by hand.

## Colours
- Market Gold `#F4B400` (tile, icon background, launch disc)
- Deep Green `#084C38` (bag)
- Launch-screen background (set in the app configuration, not in the image): Warm White `#FAF8F3`

No gradients, shadows, effects or text.

## Geometry (1024 canvas; approved LG-1a)
- Handle line width 9 % (92.16); handle outer 32 % × 21 % (327.68 × 215.04) with a semicircular top; opening 14 % (143.36).
- Bag body 56 % × 40 % (573.44 × 409.6), corner radius 96; the handle overlaps the body by half its line width; handle and body centred together.
- In-app tile: the full square with corner radius 28 % (286.72).

## Files
| SVG | What it is | Exported to |
|---|---|---|
| `shopmate-mark.svg` | Master: bag on the rounded gold tile (the in-app mark) | (reference for the in-app `BrandMark`) |
| `shopmate-bag.svg` | Master: bag only, transparent | (reference for single-colour and adaptive uses) |
| `app-icon.svg` | Full-bleed gold square, bag scaled 1.0714 (body at 60 % of the width); no rounded corners | `../icon.png` (1024 × 1024, opaque RGB) |
| `android-adaptive-foreground.svg` | Bag only, scaled 0.8002, inside the 66/108 safe-zone circle | `../android-icon-foreground.png` (1024 × 1024 RGBA) |
| `android-adaptive-background.svg` | Solid Market Gold | `../android-icon-background.png` (1024 × 1024, opaque RGB) |
| `android-adaptive-monochrome.svg` | Single-colour bag silhouette, same scale as the foreground (Android uses only its shape) | `../android-icon-monochrome.png` (1024 × 1024 RGBA) |
| `splash.svg` | Gold disc (62.5 % of the canvas) with the bag scaled 0.6965, transparent, inside the central two-thirds that Android 12+ shows | `../splash-icon.png` (1024 × 1024 RGBA) |

`../favicon.png` (web, 48 × 48) is still the Expo placeholder; it is replaced with the browser milestone (PW-1) or on request.

## Exporting
Each SVG is rendered at exactly 1024 × 1024 with Chromium (headless, device scale 1, transparent background), then the opaque ones (`icon.png`, `android-icon-background.png`) are saved without an alpha channel. No package is required beyond the browser already used for development. After exporting, check: sizes; full opacity and square gold corners on `icon.png`; alpha 0 at the corners of the transparent files; the foreground and monochrome bag within 30.56 % of the canvas from the centre; the splash artwork within one-third of the canvas from the centre; and that the handle opening still reads as gold at 24 px.
