// Copy the Boulder Climber widget build into public/boulder-climber/.
// Build it first in the climbingvisualiser repo:  cd web && npm run build:lib
// Usage: npm run sync:climber [-- path/to/climbingvisualiser/web/dist-lib]
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const src = resolve(process.argv[2] ?? '../climbingvisualiser/web/dist-lib');
const dest = resolve('public/boulder-climber');
const files = ['boulder-climber.js', 'style.css'];

for (const f of files) {
  if (!existsSync(join(src, f))) {
    console.error(`missing ${join(src, f)}: run "npm run build:lib" in climbingvisualiser/web first`);
    process.exit(1);
  }
}
mkdirSync(dest, { recursive: true });
for (const f of files) copyFileSync(join(src, f), join(dest, f));
console.log(`copied ${files.join(', ')} from ${src} to ${dest}`);
