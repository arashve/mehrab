# Material shape geometry

`material-shapes.generated.ts` contains exported cubic curves and Morph correspondence,
not hand-drawn approximations. Shapes: Sunny, Cookie4Sided, Oval, SoftBurst,
Cookie9Sided, Pentagon and Pill. This is the official indeterminate LoadingIndicator
cycle, with Sunny chosen as its starting shape to match the supplied video.

Original sources, Copyright The Android Open Source Project, Apache-2.0:

- [MaterialShapes.kt](https://github.com/androidx/androidx/blob/fca39ab6921fd7ee6911c74e58d431202f0d239d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt)
- [LoadingIndicator.kt](https://github.com/androidx/androidx/blob/fca39ab6921fd7ee6911c74e58d431202f0d239d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt)
- [ExpressiveMotionTokens.kt](https://github.com/androidx/androidx/blob/fca39ab6921fd7ee6911c74e58d431202f0d239d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ExpressiveMotionTokens.kt)
- [AndroidX graphics-shapes 1.0.1](https://dl.google.com/android/maven2/androidx/graphics/graphics-shapes/1.0.1/graphics-shapes-1.0.1-sources.jar)

Export adapter: `@kyralabs/m3e-shapes@1.8.0`, Copyright 2026 Kyra Labs,
Apache-2.0, a TypeScript port of MaterialShapes and AndroidX graphics-shapes.
Its seven shape definitions were compared with the original MaterialShapes source.
The adapter is used only to generate the data; it is not shipped as a web component
or added as a runtime dependency. The React renderer is a local web adaptation.

Adapter tarball: https://registry.npmjs.org/@kyralabs/m3e-shapes/-/m3e-shapes-1.8.0.tgz
SHA-1: `901d2ae65fc7fc9fe0099fa3d40393f409591dec`

To regenerate, extract that version and run:

```sh
node scripts/generate-material-shapes.mjs /path/to/package/dist/index.js
```

The renderer follows the official 650ms morph interval, 4666ms rotation period,
90-degree turn per morph, spring stiffness 200 and damping ratio 0.6. The spring
endpoint is normalized at the cycle boundary to avoid a discontinuity. The logo
stays upright. Animation is paused when offscreen, hidden, or reduced motion is requested.

See `material-shapes.LICENSE` for the Apache-2.0 license.
