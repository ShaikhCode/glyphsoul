<div align="center">
  <img src="assets/favicon.svg" alt="GlyphSoul icon" width="76" height="76" />
  <h1>GlyphSoul</h1>
  <p><strong>Bring pixels to life.</strong></p>
  <p>A lightweight interactive ASCII portrait studio, built for the browser.</p>
  <p>
    <img src="https://img.shields.io/badge/version-1.4.0-cdeca0?style=flat-square" alt="Version 1.4.0" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Canvas-2D-263b2b?style=flat-square" alt="Canvas 2D" />
    <img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT license" />
  </p>
  <p><a href="#quick-start">Quick start</a> · <a href="#features">Features</a> · <a href="#how-it-works">Mechanism</a> · <a href="#deployment">Deployment</a> · <a href="#developer">Developer</a></p>
</div>

---

![GlyphSoul desktop studio with the built-in Observer portrait](assets/preview.webp)

## Overview

GlyphSoul takes a photograph and reconstructs it as a field of coloured ASCII characters. Instead of treating the result as a static image, it uses procedural animation to add subtle breathing, blinking, gaze movement, hair sway and pointer-driven ripples.

It is a static web application: no backend, API keys, package installation, cloud image processing or model downloads. The illustrated demo loads immediately, and photos remain in browser memory. The project is adapted from Animated ASCII Portrait; see [credits](#credits--license) for the original implementation and the changes made here.

## Features

| Studio | Rendering & export |
| :--- | :--- |
| Local image picker and drag-and-drop | Adaptive glyph grid and local contrast enhancement |
| Natural, Cinema and Terminal presets | Procedural breathing, blinking and hair movement |
| Detail, contrast and motion controls | Pointer gaze, ripples and cinematic reveal |
| Original, monochrome and matrix colours | High-resolution PNG (2048 px long edge) |
| Dark and paper canvas tones | GIF89a export (60 frames, 4.8 s, 600 px long edge) |
| Manual eye/chin calibration | Native face detector when usable landmarks exist |
| Immersive canvas and playback controls | Settings JSON export/import without photo data |

<details>
<summary><strong>Mobile layout and technical About panel</strong></summary>
<br />
<table>
<tr><td width="35%"><img src="assets/mobile.webp" alt="Mobile studio layout" width="300" /></td><td><img src="assets/mechanism.webp" alt="Technical About panel explaining image processing" /></td></tr>
</table>
</details>

## Quick start

### Option 1 — Open directly

Download or clone the repository and open `index.html` in a modern browser. All runtime assets are local. No build step is needed.

### Option 2 — Local development

```bash
git clone https://github.com/ShaikhCode/glyphsoul.git
cd glyphsoul
python -m http.server 8000
```

Open **http://localhost:8000**. Alternatively, use the Live Server extension in VS Code. The clone command assumes the repository has been published at that URL.

### Use the studio

1. Open the demo or upload a photograph (PNG, JPEG or WebP recommended; maximum 25 MB).
2. For a face photo, select **Set eye positions** and mark the left eye, right eye and bottom of the chin in that order. Apply. Automatic detection is attempted only if the browser exposes a usable native detector.
3. Choose a preset or adjust detail, contrast, motion, colour and canvas tone.
4. Move or tap the pointer over the portrait. Replay the reveal, pause, or enter immersive mode.
5. Export **PNG** for a still or **GIF** for a short looping animation. The GIF exporter shows progress and can be cancelled. Motion settings are respected; at zero motion the GIF is effectively a still.
6. Save settings as JSON if you want to reuse them on the same photograph. The settings file contains landmarks and visual options, not image pixels.

> [!TIP]
> A front-facing portrait on a plain light or transparent background produces the best results. Turn off background cleanup if it removes part of your subject.

### Keyboard shortcuts

| Key | Action |
| :--- | :--- |
| `Space` | Play / pause |
| `R` | Replay cinematic reveal |
| `C` | Manual facial calibration |
| `S` | Export PNG |
| `Esc` | Close dialog / exit immersive mode |

## How it works

```mermaid
flowchart TD
    A[Local photo or embedded demo] --> B[Decode and normalize image]
    B --> C[Sample an aspect-correct pixel grid]
    C --> D[Border flood fill and luminance analysis]
    D --> E[Local contrast and glyph mapping]
    F[Manual or native facial landmarks] --> G[Normalized eye and face regions]
    E --> H[Procedural animation]
    G --> H
    I[Time and pointer input] --> H
    H --> J[Canvas 2D renderer]
    J --> K[Live preview]
    H --> L[Offscreen export canvas]
    L --> M[PNG]
    L --> N[Palette quantization and LZW]
    N --> O[Animated GIF]
```

<details open>
<summary><strong>1. Image sampling and background mask</strong></summary>

The decoded photo is normalized to a working canvas whose longest edge is capped at 2048 pixels. The glyph grid accounts for the approximate 0.6 width-to-height ratio of a monospace character. Flood fill starts at image borders and marks connected transparent or near-white, low-saturation pixels. A fallback prevents almost entirely pale photos from disappearing. This is heuristic background cleanup, not AI segmentation.
</details>

<details open>
<summary><strong>2. Luminance and glyph mapping</strong></summary>

Brightness is computed as:

```math
L = 0.299R + 0.587G + 0.114B
```

A separable rolling box filter estimates the local mean luminance. Local differences enhance edges; percentile stretching and the contrast control adjust the tones. Each cell receives a character from the density ramp, a colour, and edge opacity. The grid is capped to limit rendering cost.

```text
  . : - ~ = + * ? ! 7 % 8 @ 0
```

The paper theme reverses the tone mapping. Colour modes preserve source colours or substitute neutral or green tones.
</details>

<details>
<summary><strong>3. Facial regions and animation</strong></summary>

Manual calibration stores normalized image coordinates for two eyes and a chin. These define elliptical eye regions and a face region. The optional experimental browser `FaceDetector` API is accepted only if it supplies two usable eye landmarks and a face bounding box. No face recognition or identity matching occurs.

Shoulder movement is driven by sine functions. Hair-like dark cells above the lower face get phase-dependent displacement; eye cells follow smoothed gaze offsets and a timed blink envelope. Pointer effects use distance attenuation and expanding rings. The reveal uses per-cell delays and a camera pull-back. This is procedural animation, not 3D facial rigging.
</details>

<details>
<summary><strong>4. Rendering and export</strong></summary>

`requestAnimationFrame` schedules the live renderer. Drawing is limited to roughly 30 FPS, or about 24 FPS for denser portraits, and skipped when paused or hidden except for invalidated frames. Preview device pixel ratio is capped. PNG export redraws the scene into a 2048-pixel-long-edge canvas rather than scaling a screenshot. GIF export redraws 60 frames with fixed 80 ms intervals at a 600-pixel long edge. A local GIF89a writer quantizes each frame to a 256-colour global palette and uses LZW compression. The GIF loops continuously; the procedural movement is not guaranteed to be seamless at the loop boundary.
</details>

## Project structure

```text
glyphsoul/
├── index.html             # Studio and accessible dialogs
├── css/
│   └── style.css          # Responsive styling
├── js/
│   ├── engine.js         # Image sampling and procedural Canvas renderer
│   ├── gif.js            # Local GIF89a encoder
│   └── app.js            # UI, uploads, calibration and exports
├── assets/
│   ├── demo.svg          # Illustrated Observer portrait
│   ├── favicon.svg       # Brand icon
│   ├── preview.webp      # Desktop screenshot
│   ├── mechanism.webp    # Technical About screenshot
│   └── mobile.webp       # Mobile screenshot
├── .gitignore
├── .nojekyll
├── LICENSE
├── CHANGELOG.md
├── CONTRIBUTING.md
├── TESTING.md
└── README.md
```

## Deployment

### GitHub Pages

1. Create the repository `glyphsoul` on GitHub.
2. Extract the release ZIP, and push its contents to the repository root (including dotfiles).
3. In **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`.
4. Once the deployment succeeds, open the URL shown by GitHub Pages. For the intended owner and repository, it would be `https://shaikhcode.github.io/glyphsoul/`.

<details>
<summary>Git commands for a new repository</summary>

```bash
git init
git add .
git commit -m "Release GlyphSoul v1.4.0"
git branch -M main
git remote add origin https://github.com/ShaikhCode/glyphsoul.git
git push -u origin main
```

If the repository already exists locally, use the existing remote and branch instead of reinitializing it.
</details>

## Privacy, compatibility and limitations

- Photo files are decoded locally; no upload, analytics or external runtime scripts are used. The social links open third-party websites only when selected. README badges are external images on GitHub, not runtime app dependencies.
- The optional `FaceDetector` API is experimental and may be absent or return no landmarks. Manual calibration remains the supported cross-browser fallback.
- Animated source GIFs are sampled as still images. Complex backgrounds and non-frontal faces may need preparation or manual setup.
- GIF has a limited palette, can take time to encode, and may be several megabytes. PNG is the best choice for high-quality still images. Lower detail improves performance on slower hardware.
- The interface respects reduced-motion preferences when choosing initial settings and applying presets. Desktop Chromium and a mobile-emulated viewport were tested; see [TESTING.md](TESTING.md).

## Roadmap

- [x] Browser-based portrait studio
- [x] Responsive web design and manual calibration
- [x] High-resolution PNG and animated GIF exports
- [x] Technical documentation and developer profile
- [ ] Public GitHub Pages deployment and real-device feedback
- [ ] Android packaging and native file/gallery integration

The Android edition is a future project. The static browser architecture can be reused in a WebView or Capacitor wrapper after device testing.

## Contributing

Bug reports and focused improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes. See [CHANGELOG.md](CHANGELOG.md) for release history.

## Developer

**Hussain Shaikh** — Computer Science & Engineering (AI & ML)

[![GitHub](https://img.shields.io/badge/GitHub-ShaikhCode-181717?style=flat-square&logo=github)](https://github.com/ShaikhCode)
[![Instagram](https://img.shields.io/badge/Instagram-hussain.shaikh.17-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/hussain.shaikh.17/)

## Credits & license

GlyphSoul builds on **Animated ASCII Portrait**, copyright (c) 2026 Animated ASCII Portrait contributors. The supplied upstream README links to [@aiwithaarzoo](https://www.instagram.com/aiwithaarzoo/). The original renderer includes the reveal, breathing, hair, blinking, gaze, drifting backdrop, glow and ripple effects. GlyphSoul adds a new studio interface, guided calibration, file loading, presets, optimized sampling, export controls, a local GIF encoder and technical documentation.

The original MIT copyright and permission notice are preserved in [LICENSE](LICENSE). GlyphSoul is distributed under MIT; retain the notice in copies or substantial portions of the software.

<div align="center"><sub>Where engineering meets digital art.</sub></div>
