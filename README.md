# starsecurity.ro – site nou

Site static generat cu [Astro](https://astro.build). Fiecare pagină iese ca fișier HTML gata indexat de Google, cu titlu, descriere, imagine de previzualizare și date structurate (Schema.org).

## Comenzi

```bash
npm install        # o singură dată
npm run dev        # previzualizare locală: http://localhost:4321
npm run build      # generează site-ul în dist/
```

## Unde se modifică ce

| Ce | Unde |
|---|---|
| Telefoane, adrese, email, prețuri, zone, servicii, parteneri, întrebări frecvente | `src/data/site.js` |
| Articolele (Activități) | `src/data/articles.json` |
| Aspectul (culori, fonturi, butoane) | `src/styles/global.css` |
| Antet, subsol, bara de apel de pe mobil, SEO comun | `src/layouts/Base.astro` |
| Paginile | `src/pages/` (`zone/[slug].astro` generează câte o pagină pentru fiecare zonă) |
| Imagini | `public/images/` (aceleași căi ca pe site-ul vechi) |
| Formularele (email) | `public/api/trimite.php` |
| Redirecționări de pe adresele vechi, HTTPS, cache | `public/.htaccess` |

Pentru o zonă nouă: se adaugă un obiect în lista `zones` din `src/data/site.js`. Pagina `/zone/<slug>` apare automat, cu meniul, subsolul și sitemap-ul.

## Publicare (găzduire Apache cu PHP, ca site-ul actual)

1. `npm run build`
2. Se urcă **conținutul** folderului `dist/` în rădăcina site-ului (inclusiv `.htaccess` și `api/`).
3. Se verifică: `/zone/pitesti`, `/servicii/sisteme-de-alarma`, o adresă veche (ex. `/contact-paza-protectie` → `/contact`) și trimiterea unui formular.
4. În Google Search Console: se trimite `https://starsecurity.ro/sitemap-index.xml`.

## Înainte de publicare (TODO)

Caută `TODO` în cod. Lipsesc de la firmă:

- adresa de email care primește cererile (`src/data/site.js` și `public/api/trimite.php`);
- adresele punctelor de lucru din Ilfov, Târgoviște, Pitești, Călărași și localitățile deservite;
- unde există echipaje de intervenție (acum: București și Pitești, după textele site-ului vechi);
- prețul abonamentului de monitorizare și confirmarea prețurilor kiturilor;
- dacă 0721.224.727 are WhatsApp;
- revizuirea politicii de confidențialitate.

## GitHub Pages

La fiecare push pe `main`, workflow-ul `.github/workflows/pages.yml` construiește site-ul și îl publică în ramura `gh-pages`:
https://bogdanmba.github.io/starsecurity

Pe GitHub Pages site-ul stă în subfolderul `/starsecurity`, așa că `scripts/preview-base.mjs` adaugă prefixul la linkuri. Formularele nu trimit email acolo, pentru că GitHub Pages nu rulează PHP.
