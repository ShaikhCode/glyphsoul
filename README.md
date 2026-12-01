# GlyphSoul

**Bring pixels to life.** A lightweight, interactive ASCII portrait studio. Turn a photograph into animated character art entirely in your browser.

## Run locally

Use a static server for the repository version (recommended, including demo PNG export):

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. No npm install, build step, API key, backend, or internet connection is required after the files are downloaded. A separate single-file edition, if provided alongside the ZIP, can be opened directly in your browser.

## Use the studio

1. Try the built-in original illustrated demo, or choose/drop your own photo (up to 25 MB).
2. Select **Set eye positions**. Tap the left eye, right eye, then chin on the original image. Apply to enable eye tracking and blinking.
3. Adjust detail, motion, colours, canvas tone and plain-white background cleanup.
4. Move your pointer or tap the art for ripples. Pause, replay, or enter immersive mode.
5. Export the current canvas as a PNG. Save settings as JSON to reuse on the same source photo; settings contain no image data.

Best results: a front-facing portrait with a clean light or transparent background. Background cleanup is edge-connected near-white detection, not AI segmentation. Uploaded photographs are held in browser memory only. The app does not send data to a server or persist photos. Saving the PNG or settings creates a local file only. An animated GIF/video exporter is intentionally not included.

## Publish to GitHub Pages

1. Create a GitHub repository, e.g. `glyphsoul`.
2. Upload the **contents** of this folder to the root of the repository (include `index.html`, `assets/`, `css/`, `js/`, `LICENSE`, `.nojekyll`).
3. Open repository **Settings → Pages**. Under Build and deployment select **Deploy from a branch**; choose `main` and `/ (root)`, then Save.
4. Open the URL GitHub Pages displays. All asset paths are relative, so repository subpaths work.

Or from this directory:

```sh
git init
git add .
git commit -m "Launch GlyphSoul"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/glyphsoul.git
git push -u origin main
```

## Project structure

```text
index.html            Studio interface and accessible dialogs
css/style.css         Responsive visual design
js/engine.js          Canvas renderer (adapted from original)
js/app.js             File loading, controls, calibration and export
assets/demo.svg       Original illustrated demo (The Observer)
assets/favicon.svg    App icon
LICENSE              Original MIT license and copyright
```

## Design decisions

- Vanilla HTML/CSS/JavaScript; rendering and UI are separated.
- 30 FPS target rendering, capped pixel ratio and grid size, debounced detail rebuilds, paused rendering when inactive/hidden.
- Supports reduced-motion preferences. Eye calibration is manual rather than an extra model download.
- Static hosting now; later the same assets can be packaged into a native Android WebView or a Capacitor shell. Native export, file pickers and app lifecycle should be tested during that conversion. This is not an APK or installable PWA yet.

## Credits and license

GlyphSoul is a modified version of **Animated ASCII Portrait**, copyright (c) 2026 Animated ASCII Portrait contributors. Original MIT license is preserved in `LICENSE`. The original renderer supplies the cinematic reveal, breathing, hair, blink, gaze, ASCII backdrop, bloom, grain and ripple effects. GlyphSoul adds a redesigned interface, local image handling, controls, guided calibration, rendering bounds and settings export. The bundled demo and icon are original SVG artwork created for this project. MIT licensed.
