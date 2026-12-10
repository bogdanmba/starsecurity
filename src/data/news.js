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

// Titluri cu diacritice și fără spații greșite.
const titleFix = {
  'siguranta-ta-conteaza': 'Siguranța ta contează!',
  'gala-mma-targoviste-2024': 'Gala MMA Târgoviște 2024',
  'star-sistems-security-firma-de-incredere': 'Star Systems Security – firma de încredere',
};

const norm = (t) => strip(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// Pozele puse una sub alta devin o galerie; fiecare se deschide la mărime întreagă.
const gallery = (html) =>
  html.replace(/(?:<img[^>]*>\s*){2,}/g, (run) => {
    const items = [...run.matchAll(/<img[^>]*src="([^"]+)"[^>]*>/g)]
      .map(([, src]) => `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="" loading="lazy" /></a>`);
    return `<div class="gallery">${items.join('')}</div>`;
  });

// Primul titlu din conținut care repetă titlul articolului se elimină (pagina îl are deja ca H1).
const dropDuplicateHeading = (html, title) =>
  html.replace(/^\s*(?:<div[^>]*>\s*)?<h2[^>]*>([\s\S]*?)<\/h2>/, (m, inner) => (norm(inner) === norm(title) ? m.replace(/<h2[^>]*>[\s\S]*?<\/h2>/, '') : m));

const fixText = (html) =>
  html
    .replace(/<h2><strong><a href="(https:\/\/www\.facebook\.com\/[^"]+)">[^<]+<\/a><\/strong><\/h2>/g, '<p><a href="$1" target="_blank" rel="noopener">Urmăriți-ne pe Facebook</a></p>')
    .replace(/Noi te protejam 24\/24; 7\/7 ! Asteptam telefonul si vom fi in cel mai scurt timp la obiectiv, pentru a intra si tu in familia noastra ! ?/, 'Noi te protejăm 24/24, 7/7! Așteptăm telefonul tău și vom fi în cel mai scurt timp la obiectiv, ca să intri și tu în familia noastră!');

export const articles = raw.map((a) => {
  const text = strip(a.content);
  const title = titleFix[a.slug] || a.title;
  return {
    ...a,
    title,
    html: gallery(fixText(dropDuplicateHeading(clean(a.content), a.title))),
    image: heroFor(a.slug),
    summary: (a.seo_description || text).slice(0, 155).replace(/\s\S*$/, '') + '…',
  };
});
