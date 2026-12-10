import fs from 'node:fs';
import path from 'node:path';
import raw from './articles.json';

// Imaginea principală a fiecărui articol: /images/articles/<slug>/hero.(jpg|png)
const heroFor = (slug) => {
  for (const ext of ['jpg', 'png', 'jpeg']) {
    const rel = `/images/articles/${slug}/hero.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), 'public', rel))) return rel;
  }
  return '/og-image.jpg';
};

const strip = (html) => (html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// Curățăm HTML-ul vechi: un singur <h1> pe pagină, fără <br> duble, YouTube fără cookie-uri, greșeli corectate.
const clean = (html) =>
  (html || '')
    .replace(/<h1([^>]*)>/g, '<h2$1>').replace(/<\/h1>/g, '</h2>')
    .replace(/(\s*<br\s*\/?>\s*)+/g, ' ')
    .replace(/https:\/\/www\.youtube\.com\/embed\//g, 'https://www.youtube-nocookie.com/embed/')
    .replace(/ class="[^"]*"/g, '')
    .replace(/reuțit/g, 'reușit').replace(/domeniul sau /g, 'domeniul său ');

export const articles = raw.map((a) => {
  const text = strip(a.content);
  return {
    ...a,
    html: clean(a.content),
    image: heroFor(a.slug),
    summary: (a.seo_description || text).slice(0, 155).replace(/\s\S*$/, '') + '…',
  };
});
