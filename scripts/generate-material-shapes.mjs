// Export the official MaterialShapes geometry and AndroidX Morph correspondence.
// Adapter: @kyralabs/m3e-shapes 1.8.0 (Apache-2.0); see the adjacent data NOTICE.
// Usage: node scripts/generate-material-shapes.mjs /path/to/package/dist/index.js
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

if (!process.argv[2]) throw new Error('Pass the path to @kyralabs/m3e-shapes 1.8.0/dist/index.js');
const { materialShape, Morph, calculateScaleFactor } = await import(pathToFileURL(process.argv[2]).href);

// The official LoadingIndicator sequence, starting at Sunny to match the reference video.
const names = ['Sunny', 'Cookie4Sided', 'Oval', 'SoftBurst', 'Cookie9Sided', 'Pentagon', 'Pill'];
const polygons = names.map(materialShape);
const round = (n) => Number(n.toFixed(7));
const morphs = polygons.map((polygon, index) => {
  const next = (index + 1) % polygons.length;
  const match = new Morph(polygon, polygons[next]).morphMatch;
  return {
    from: names[index],
    to: names[next],
    start: match.flatMap(([start]) => Array.from(start.points, round)),
    end: match.flatMap(([, end]) => Array.from(end.points, round)),
  };
});

await writeFile(new URL('../src/data/material-shapes.generated.ts', import.meta.url),
  '// Generated from MaterialShapes + AndroidX Morph. Do not draw or edit these coordinates.\n' +
  '// Copyright The Android Open Source Project; TypeScript port Copyright 2026 Kyra Labs.\n' +
  '// Apache-2.0. See material-shapes.NOTICE.md and material-shapes.LICENSE.\n' +
  'export const materialShapeScale = ' + round(calculateScaleFactor(polygons)) + ';\n' +
  'export const materialShapeMorphs = ' + JSON.stringify(morphs) + ';\n');
console.log(`Exported ${morphs.length} official shape transitions.`);
