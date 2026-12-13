// Optimizare după build (rulează automat din `npm run build`):
//  1. pentru fiecare JPG/PNG din dist/images generează variante WebP la mai multe lățimi
//     și recomprimă JPG-urile mari (originalul rămâne pentru lightbox, OG și browsere vechi);
//  2. în HTML adaugă srcset/sizes WebP, width/height, decoding și loading pe <img>;
//  3. <video> primește preload="none", iar clipurile YouTube devin „facade” (se încarcă la click).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIST = path.resolve('dist');
const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');
const WIDTHS = [480, 960, 1440, 1920];
const RASTER = /\.(jpe?g|png)$/i;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

// ---------- 1. imagini ----------
const meta = new Map(); // '/images/x.jpg' -> { w, h, variants: [[w, url]] }
let saved = 0;
const files = walk(path.join(DIST, 'images')).filter((f) => RASTER.test(f));
await Promise.all(
  files.map(async (file) => {
    const rel = '/' + path.relative(DIST, file).split(path.sep).join('/');
    const buf = fs.readFileSync(file);
    const img = sharp(buf, { failOn: 'none' });
    const { width: w, height: h } = await img.metadata();
    const widths = [...new Set([...WIDTHS.filter((x) => x < w), Math.min(w, 1920)])].sort((a, b) => a - b);
    const variants = [];
    for (const vw of widths) {
      const out = file.replace(RASTER, `-${vw}w.webp`);
      await sharp(buf).resize({ width: vw, withoutEnlargement: true }).webp({ quality: 76, effort: 4 }).toFile(out);
      variants.push([vw, rel.replace(RASTER, `-${vw}w.webp`)]);
    }
    // JPG-urile originale: recomprimare (mozjpeg), maxim 2000 px lățime
    if (/\.jpe?g$/i.test(file) && buf.length > 120_000) {
      const smaller = await sharp(buf).rotate().resize({ width: 2000, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true, progressive: true }).toBuffer();
      if (smaller.length < buf.length * 0.9) {
        saved += buf.length - smaller.length;
        fs.writeFileSync(file, smaller);
      }
    }
    meta.set(rel, { w, h, variants });
  }),
);

// ---------- 2. HTML ----------
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const setAttr = (tag, name, value) => (attr(tag, name) !== undefined ? tag : tag.replace(/\s*\/?>$/, ` ${name}="${value}">`));

function sizesFor(tag, src, m) {
  const cls = attr(tag, 'class') || '';
  const style = attr(tag, 'style') || '';
  if (/\bbanner\b/.test(cls)) return '100vw';
  if (/\barticle-hero\b/.test(cls)) return `(max-width: 900px) 100vw, ${Math.min(m.w, 900)}px`;
  if (src.includes('/images/services/')) return '(max-width: 760px) 100vw, 600px';
  if (/width:\s*100%/.test(style)) return '(max-width: 760px) 100vw, 400px';
  // implicit: imaginea se afișează la mărimea ei naturală, limitată de container
  return `(max-width: ${m.w}px) 100vw, ${m.w}px`;
}

let imgCount = 0;
let ytCount = 0;
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  let html = fs.readFileSync(file, 'utf8');
  const before = html;

  html = html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = attr(tag, 'src');
    if (!src) return tag;
    const key = BASE && src.startsWith(BASE + '/') ? src.slice(BASE.length) : src;
    const m = meta.get(decodeURI(key));
    if (!m) return tag;
    let t = tag;
    if (!attr(t, 'srcset') && m.variants.length) {
      t = setAttr(t, 'srcset', m.variants.map(([vw, u]) => `${BASE}${encodeURI(u)} ${vw}w`).join(', '));
      t = setAttr(t, 'sizes', sizesFor(t, key, m));
    }
    const aw = attr(t, 'width');
    const ah = attr(t, 'height');
    if (aw === undefined && ah === undefined) {
      t = setAttr(t, 'width', m.w);
      t = setAttr(t, 'height', m.h);
    } else if (ah === undefined) {
      t = setAttr(t, 'height', Math.round((Number(aw) * m.h) / m.w));
    } else if (aw === undefined) {
      t = setAttr(t, 'width', Math.round((Number(ah) * m.w) / m.h));
    }
    const priority = attr(t, 'fetchpriority') === 'high';
    if (!priority) t = setAttr(t, 'loading', 'lazy');
    t = setAttr(t, 'decoding', priority ? 'sync' : 'async');
    imgCount++;
    return t;
  });

  html = html.replace(/<video\b(?![^>]*\bpreload=)/g, '<video preload="none"');

  // YouTube: facade în loc de iframe (nu mai încarcă ~1 MB de scripturi YouTube până la click)
  html = html.replace(/<iframe\b[^>]*src="https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})[^"]*"[^>]*>\s*<\/iframe>/g, (tag, id) => {
    const title = attr(tag, 'title') || 'Clip video';
    ytCount++;
    // poza de previzualizare: locală (/images/video/<id>.jpg) dacă există, altfel cea de pe YouTube
    const local = meta.get(`/images/video/${id}.jpg`);
    const poster = local ? `${BASE}${(local.variants.find(([w]) => w >= 960) || local.variants.at(-1))[1]}` : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    return `<button type="button" class="yt-facade" data-yt="${id}" aria-label="Pornește clipul: ${title}" style="background-image:url(${poster})"><span class="yt-play" aria-hidden="true"></span></button>`;
  });

  if (html !== before) fs.writeFileSync(file, html);
}

console.log(`[optimize] ${files.length} imagini → WebP; JPG recomprimate: -${Math.round(saved / 1024)} KB; <img> actualizate: ${imgCount}; YouTube facade: ${ytCount}`);
