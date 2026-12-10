// Pregătește copia de test pentru GitHub Pages (https://bogdanmba.github.io/starsecurity):
// - adaugă prefixul /starsecurity la toate linkurile și imaginile care încep cu "/";
// - marchează paginile noindex, ca Google să indexeze doar starsecurity.ro;
// - afișează o bandă „Versiune de test”.
import fs from 'node:fs';
import path from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
if (!base) process.exit(0);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

const banner = '<div style="background:#CE1126;color:#fff;text-align:center;font:600 13px/1.4 sans-serif;padding:6px">Versiune de test – site-ul oficial este starsecurity.ro</div>';

for (const file of walk('dist')) {
  if (file.endsWith('.html')) {
    let s = fs.readFileSync(file, 'utf8');
    s = s.replace(/(\s(?:href|src|action|poster)=")\/(?!\/)/g, `$1${base}/`);
    s = s.replace(new RegExp(`(\\s(?:href|src|action|poster)=")${base}${base}/`, 'g'), `$1${base}/`);
    s = s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
    s = s.replace(/<body([^>]*)>/, `<body$1>${banner}`);
    fs.writeFileSync(file, s);
  }
}
fs.writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
fs.rmSync('dist/.htaccess', { force: true });
console.log(`Copie de test pregătită cu prefixul ${base}`);
