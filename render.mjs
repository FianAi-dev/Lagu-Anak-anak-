import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';

const entryPoint = path.resolve('./src/index.ts');

const targets = [
  {id: 'KupuKupuMenari16x9', out: './out/kupu-kupu-menari-16x9.mp4'},
  {id: 'KupuKupuMenari9x16', out: './out/kupu-kupu-menari-9x16.mp4'},
];

console.log('1. Membundle proyek Remotion...');
const bundleLocation = await bundle({entryPoint});

for (const target of targets) {
  const outputLocation = path.resolve(target.out);
  console.log(`\n2. Memilih komposisi ${target.id}...`);
  const composition = await selectComposition({
    serveUrl: bundleLocation,
    id: target.id,
  });

  console.log(`3. Merender ${target.id} ke ${outputLocation}...`);
  await renderMedia({
    composition,
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation,
    onProgress: ({progress}) => {
      process.stdout.write(`\rProgress (${target.id}): ${Math.round(progress * 100)}%`);
    },
  });
  console.log(`\nSelesai: ${outputLocation}`);
}
