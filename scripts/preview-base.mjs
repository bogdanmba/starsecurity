// Pentru GitHub Pages (https://bogdanmba.github.io/starsecurity) site-ul stă într-un subfolder,
// așa că adăugăm prefixul /starsecurity la linkurile și imaginile care încep cu "/".
// Pe domeniul propriu (starsecurity.ro) scriptul nu face nimic.
import fs from 'node:fs';
import path from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (!base) process.exit(0);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

for (const file of walk('dist')) {
  if (!file.endsWith('.html')) continue;
  let s = fs.readFileSync(file, 'utf8');
  s = s.replace(/(\s(?:href|src|action|poster)=")\/(?!\/)/g, `$1${base}/`);
  s = s.replace(new RegExp(`(\\s(?:href|src|action|poster)=")${base}${base}/`, 'g'), `$1${base}/`);
  fs.writeFileSync(file, s);
}
console.log(`Linkuri ajustate pentru ${base}`);
