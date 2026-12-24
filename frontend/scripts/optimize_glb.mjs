/**
 * Reusable glTF Transform + Meshoptimizer CLI for BrightPath 3D Models.
 * Usage: node scripts/optimize_glb.mjs <input.glb> [output.glb]
 */
import fs from 'node:fs';
import path from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, quantize, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';

async function optimizeFile(inputPath, outputPath) {
  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({
      'meshopt.decoder': MeshoptDecoder,
      'meshopt.encoder': MeshoptEncoder,
    });

  const beforeSize = fs.statSync(inputPath).size;
  const doc = await io.read(inputPath);
  await doc.transform(
    dedup(),
    prune(),
    weld({ tolerance: 0.0001 }),
    quantize(),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' })
  );
  await io.write(outputPath, doc);
  const afterSize = fs.statSync(outputPath).size;
  console.log(`Optimized ${path.basename(inputPath)}: ${beforeSize} B -> ${afterSize} B`);
}

const [, , inputArg, outputArg] = process.argv;
if (!inputArg) {
  console.log('Usage: node scripts/optimize_glb.mjs <input.glb> [output.glb]');
  process.exit(0);
}

const resolvedIn = path.resolve(inputArg);
const resolvedOut = outputArg ? path.resolve(outputArg) : resolvedIn;
optimizeFile(resolvedIn, resolvedOut).catch((err) => {
  console.error(err);
  process.exit(1);
});
