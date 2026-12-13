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
const gallery = (html, title = '') =>
  html.replace(/(?:<img[^>]*>\s*){2,}/g, (run) => {
    const items = [...run.matchAll(/<img[^>]*src="([^"]+)"[^>]*>/g)]
      .map(([, src], i) => `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${title ? `${title} – fotografia ${i + 1}` : `Fotografia ${i + 1}`}" loading="lazy" sizes="(max-width: 760px) 100vw, 320px" /></a>`);
    return `<div class="gallery">${items.join('')}</div>`;
  });

// Primul titlu din conținut care repetă titlul articolului se elimină (pagina îl are deja ca H1).
const dropDuplicateHeading = (html, title) =>
  html.replace(/^\s*(?:<div[^>]*>\s*)?<h2[^>]*>([\s\S]*?)<\/h2>/, (m, inner) => (norm(inner) === norm(title) ? m.replace(/<h2[^>]*>[\s\S]*?<\/h2>/, '') : m));

const fixText = (html) =>
  html
    .replace(/<h2><strong><a href="(https:\/\/www\.facebook\.com\/[^"]+)">[^<]+<\/a><\/strong><\/h2>/g, '<p><a href="$1" target="_blank" rel="noopener">Urmăriți-ne pe Facebook</a></p>')
    .replace(/Noi te protejam 24\/24; 7\/7 ! Asteptam telefonul si vom fi in cel mai scurt timp la obiectiv, pentru a intra si tu in familia noastra ! ?/, 'Noi te protejăm 24/24, 7/7! Așteptăm telefonul tău și vom fi în cel mai scurt timp la obiectiv, ca să intri și tu în familia noastră!');

// Descrieri scrise de mână pentru Google (120–155 de caractere); textul articolelor vine din site-ul vechi.
const descriptions = {
  'star-systems-security-sarbatoreste-20-de-ani-pe-piata-solutiilor-de-securitate-din-romania': 'Pe 1 septembrie 2025, Star Systems Security a împlinit 20 de ani de activitate în pază, monitorizare și sisteme de securitate în România.',
  'star-systems-security-20-de-ani-de-siguranta-ta-conteaza': 'Două decenii de „Siguranța ta contează!”: cum a crescut Star Systems Security din 2005 până azi și ce rămâne neschimbat pentru clienții noștri.',
  'confruntarea-titanilor-road-to-dfs-un-eveniment-epic-protejat-de-star-systems-security': 'Star Systems Security este sponsorul oficial și asigură paza la Confruntarea Titanilor – Road to DFS, gala de sporturi de contact din 2025.',
  'confruntarea-titanilor': 'Clip video de la Confruntarea Titanilor: Star Systems Security susține sportivii și asigură securitatea galelor de sporturi de contact.',
  'star-sistems-security-firma-de-incredere': 'Camera de Comerț București a clasat Star Systems Security pe locul 6 în Topul Firmelor din București, ediția 2021, din peste 150.000 de firme.',
  'gala-mma-targoviste-2024': 'Imagini de la Gala MMA Târgoviște 2024, eveniment susținut de Star Systems Security, firma de pază care asigură securitatea galelor regionale.',
  'gardare-evenimente-sportive': 'Agenții Star Systems Security asigură gardarea la evenimente sportive, inclusiv meciuri de fotbal ale AFC Rapid. Pază și control acces pentru public.',
  'prezentare-video': 'Prezentarea video a firmei Star Systems Security: pază și protecție, dispecerat de monitorizare 24/7, intervenție rapidă și sisteme de securitate.',
  'gala-mma-targoviste': 'Star Systems Security susține sportul de contact: galele de kickboxing și MMA din Târgoviște, inclusiv Cupa Star Security. Galerie foto.',
  'siguranta-ta-conteaza': 'Siguranța ta contează! Star Systems Security te protejează 24/7: dispecerat nonstop, intervenție rapidă la alarmă și agenți de pază atestați.',
};

// Titluri mai scurte pentru Google (sub 65 de caractere), unde titlul articolului e prea lung.
const seoTitles = {
  'star-systems-security-sarbatoreste-20-de-ani-pe-piata-solutiilor-de-securitate-din-romania': 'Star Systems Security: 20 de ani pe piața securității din România',
  'confruntarea-titanilor-road-to-dfs-un-eveniment-epic-protejat-de-star-systems-security': 'Confruntarea Titanilor – Road to DFS, cu Star Systems Security',
};

export const articles = raw.map((a) => {
  const text = strip(a.content);
  const title = titleFix[a.slug] || a.title;
  return {
    ...a,
    title,
    seo_title: seoTitles[a.slug] || a.seo_title,
    html: gallery(fixText(dropDuplicateHeading(clean(a.content), a.title)), title).replace(/<video\b(?![^>]*poster=)/g, `<video poster="${heroFor(a.slug)}"`),
    image: heroFor(a.slug),
    summary: descriptions[a.slug] || (a.seo_description || text).slice(0, 155).replace(/\s\S*$/, '') + '…',
  };
});
