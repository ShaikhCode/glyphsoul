# Contributing to GlyphSoul

The goal is a small, private, responsive portrait studio. Prefer a focused improvement over new controls or dependencies.

1. Fork and clone the repository; create a descriptive branch.
2. Run `python -m http.server 8000` in the project root.
3. Keep rendering changes in `js/engine.js`, GIF encoding in `js/gif.js`, UI behavior in `js/app.js`, and visual styling in `css/style.css`.
4. Check the demo, your own local photo, calibration, pause/replay, keyboard access, narrow viewport layout and both export types. Avoid committing personal photos or settings files.
5. Run `node --check js/engine.js`, `node --check js/gif.js`, and `node --check js/app.js` if Node is available.
6. Open a pull request explaining the behavior change, test results and known limitations. Include a non-personal example or screenshot for visual changes.

For bug reports, share your browser/version, OS, steps to reproduce and expected versus actual behavior. Do not attach identifiable photos unless you want them to be public. Preserve the original MIT notice and keep contributions compatible with the project license.
