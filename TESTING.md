# V1.4.0 verification

The release was checked using Chromium automation against the standalone HTML, built by embedding the same source scripts and styles. PNG and GIF were decoded with Pillow, including every GIF frame. These are checks of the delivered build, not a claim of comprehensive compatibility.

| Check | Result |
| --- | --- |
| JavaScript syntax (engine, GIF writer, UI) | Passed |
| Demo rendering; pixel changes over time; pause stability | Passed |
| Terminal preset, contrast control and reset | Passed |
| About tabs and developer link targets | Passed |
| Real JPEG upload and manual calibration | Passed |
| PNG export | Passed; 2048 × 1410 test output |
| GIF export | Passed; 600 × 413, 60 decodable frames, loop flag 0, distinct frame pixels |
| GIF cancellation | Passed |
| Settings v2 export/import | Passed |
| Invalid file recovery | Passed |
| Immersive mode | Passed |
| Mobile-emulated viewport; upload; touch | Passed |
| JavaScript runtime errors during above checks | None observed |

Native `FaceDetector` support was not available in the test browser; real automatic detection is unverified. Manual calibration was exercised. Physical Android/iOS devices, Firefox, Safari, GitHub Pages deployment, and performance on low-end hardware were not tested. The GIF loop is repeating, not guaranteed seamless. The GIF uses a fixed palette and can be several MB. No claim is made that the rendering source is entirely original: the upstream renderer is adapted under MIT.

Direct `file://` navigation was blocked by the test environment's administrator policy, so the multi-file entry point was not exercised through real navigation. The equivalent standalone HTML was exercised with the exact same application code. GitHub Pages deployment is not verified.
