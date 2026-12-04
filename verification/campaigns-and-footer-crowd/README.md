# Campaigns and footer crowd — 2026-12-03

Implemented the latest 15 browser annotations. Local preview: http://127.0.0.1:5173/.

- ROARINGWILD, Rarely Alike, SQUARE CIRCLE and Medium Well now use the supplied desktop campaign images. Rarely Alike was resynced after the desktop original was updated during verification (final size 2458×1652, also checked at 771px). All four images and the supplied pattern are byte-identical copies; original paths, dimensions and SHA-256 hashes are in `public/assets/campaigns/provenance.json`.
- All five chapter logos doubled from maximum 90×24px to 180×48px. The art direction appears at the right of the same row; the independent-label text is removed. Dark chapters render their logos in white.
- ROARINGWILD is #6A5750; Rarely Alike is #002132. Medium Well is white with the transparent supplied pattern repeating at 350px wide with its original aspect ratio. Backgrounds continue behind both rails.
- The three specified endings (ROARINGWILD, Rarely Alike, SQUARE CIRCLE) contain only their centered, filled Step inside buttons. Rarely Alike's decorative flower and large signoff are removed. CDOU's opening and the unmarked store endings remain as before.
- SQUARE CIRCLE's supplied 1178×1520 portrait renders centered at 620×800px in the 1280px viewport: zero aspect-ratio error and less than .004px center error. Campaigns have no crop or scroll zoom.
- Eight independently authored, colorful pixel outfits appear below the footer paragraph. Existing aligned garment atlases are reused; these illustrations do not read or write the user's outfit, bag or try-on history. Different delays and offsets give each person a gentle walk/idle rhythm.
- The user stays within the right rail. At the footer, an original SVG pixel profile turns the head left and holds that pose while idle. Reverse scroll restores the normal gaze; no horizontal movement or footer pacing is applied to the user.

Validation: TypeScript, 52 tests across nine files, and production build passed. Browser checks covered 1280×720 and the annotated 795×852 width: all four campaigns loaded, all five header rows aligned, three endings centered, eight footer visitors separated from text and one another, user contained in the rail, and no horizontal overflow. Idle left gaze and reverse scroll were checked. The temporary production reduced-motion preview showed no crowd or sprite animation and retained the left gaze. Both preview sessions had no browser warnings/errors. The production build retains the existing nonfatal Vite chunk-size notice.

Screenshots: `roaringwild.png`, `rarely-alike.png`, `square-circle.png`, `medium-well.png`, `footer.png`, `footer-795.png`, `footer-reduced.png`. Measured evidence is in `results.json`. The temporary 5174 preview was stopped; the everyday 5173 page was refreshed and retained. Original Master Brief remains byte-identical; the legacy `sidewalk-demo` was not modified.
