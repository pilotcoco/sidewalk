# Chapter surfaces and selected CDOU capture — 2026-12-03

Local preview retained at http://127.0.0.1:5173/. No publication, merge or permission changes. Temporary production preview on 5174 was stopped.

## Background ownership

Homepage `.storefront::before` spans the 7:86:7 street tracks, including both rails, but only its own vertical interval. Adjacent panels keep separate colors and patterns simultaneously. The homepage viewport no longer follows the active-store background. Hero and footer remain neutral; the footer has no pattern. Standalone store pages use their brand background and pattern across the page. The category page remains neutral. The header keeps a neutral light background with dark controls and the unchanged black announcement strip.

Verified all four adjoining boundaries at approximately y=404 in a 1280×720 viewport: brown/navy, navy/white twill, white twill/ivory, ivory/Medium Well repeat. Screenshots `boundary-01-02.png` through `boundary-04-05.png` show the edges continuing behind both rails. The two different patterns are not shared. `footer-no-pattern-leak.png` shows the neutral footer and retained eight visitors.

Fixed navigation labels and the user's rail text contrast with the actual chapter behind each marker, not with a single global active-store color. Navigation is uppercase Arial, one line and uniformly sized within each viewport. The common 2.5% chapter gutter gives long labels extra room without changing track widths or overlapping the nearest content edge. At 640×852, labels are 6.7px and remain within x=58.55; at 795×852 they are 8.4px and remain within x=72.73. No horizontal page overflow. All five CTA links were clicked and returned successfully; each label reads “Step inside the store.” Original centering and routes were retained.

## CDOU capture and compatibility

The active collection uses exactly the ten records from `data/cdou-capture/products.json` in supplied order: A4 first, A7 tenth. Every main image and all gallery images map to that same record. All 76 files, including the brand avatar, match the source SHA-256; the capture and original desktop files were not changed. The 10 street images decoded as squares (nine 1080×1080 and one 1021×1021) in the actual browser, with zero old `/assets/brands/cdou/` references inside the CDOU chapter or store page. The unmodified Hero intentionally retains its accepted collage.

A4 has nine gallery images and A7 eight. Last-image controls loaded the correct selected-package product photos; both details retain square, contained images. Both showed ¥590 with valid size/length selections enabling Add to bag. Each retains exactly twelve observed combinations and null merchant SKU/variant IDs. Eight editorial records show their demo designation and disabled purchase buttons. Bottoms shows the eight selected CDOU bottom records, with the same nine-image A4 detail; categories retain their own avatar and neutral background.

Only the isolated 5174 production origin was used to add a real A4 selection. It showed Bag (1), CNY 590 subtotal and the A4 outfit layer. The added line was removed; Bag (0) and the original default outfit were restored. No 5173 shopping or wardrobe actions were performed. Compatibility tests retain retired CDOU lines, wishlist/try-on records and clothes without reintroducing them to the active grid or allowing new purchases. A previously miscategorized trouser is moved to its corrected slot on hydration while keeping other clothes and action order; migration performs no storage writes.

The new catalog has 130 records (92 captured / 38 previews) and 582 captured combinations. Other brands keep 30 records each; CDOU has ten. The import is byte-idempotent. `src/data/hero.json` and `docs/MASTER_BRIEF.md` remain byte-identical, and Rarely Alike's displayed 2458×1652 image still matches its latest desktop original.

## Missing source material

No clearly CDOU-owned pattern was found in the selected capture, supplied desktop materials or earlier explicit image assignments. `public/assets/campaigns/cdou-denim-placeholder.svg` is a **temporary original neutral denim-twill illustration**, not an official CDOU asset. It repeats at 96px on #FFFFFF. Medium Well's supplied pattern is unchanged and remains exclusive. Replace `cdou.backgroundPattern` / optional `backgroundPatternSize` in `src/data/storefrontPresentation.json` when the dedicated image arrives, then rerun `python3 scripts/import-brand-capture.py`. Details are also in the adjacent provenance JSON and ASSET_GUIDE.

## Validation

TypeScript, 55 tests across nine files, and production build passed. The existing Vite chunk-size advisory remains nonfatal. Actual browser validation covered normal and production reduced-motion boundaries, five CTA routes, 640/795px labels, 1280px chapter painting, CDOU galleries/options/category images, the latest Rarely Alike source, and isolated commerce. Browser warning/error logs were empty. `results.json` contains measured observations; screenshots include the four boundaries, ten-item CDOU grid, A4/A7 details, category, isolated bag, narrow navigation and reduced-motion boundary.
