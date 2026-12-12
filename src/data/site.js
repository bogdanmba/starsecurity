// Toate datele firmei într-un singur loc.
// Valorile marcate TODO trebuie confirmate de Star Systems Security înainte de publicare.

export const company = {
  brand: 'Star Systems Security',
  legalName: 'SC Star Sistems Security SRL',
  cui: '17810427',
  founded: 2005,
  url: 'https://starsecurity.ro',
  address: {
    street: 'Șoseaua Chitilei nr. 385, Sector 1',
    city: 'București',
    postalCode: '', // TODO: cod poștal
    region: 'București',
  },
  phone: '021 224 24 44',
  phoneHref: '+40212242444',
  mobile: '0721 224 727',
  mobileHref: '+40721224727',
  whatsapp: '40721224727', // TODO: confirmați că numărul are WhatsApp
  email: 'office@starsecurity.ro', // TODO: adresa reală de email
  facebook: 'https://www.facebook.com/ServiciiSecuritateStarSistems/',
  youtube: 'https://www.youtube-nocookie.com/embed/7m5MwIl_k_g',
};

// Rețele sociale din subsol. `pending: true` = contul nu există încă: adresa e cea propusă,
// de creat cu exact acest nume (sau înlocuiți cu linkul real). Conturile „pending” nu intră în schema.org.
export const social = [
  { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/ServiciiSecuritateStarSistems/' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/starsystemssecurity/', pending: true },
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@starsystemssecurity', pending: true },
  { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@starsystemssecurity', pending: true },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/star-systems-security/', pending: true },
  { id: 'whatsapp', name: 'WhatsApp', url: 'https://wa.me/40721224727' },
];

export const nav = [
  { href: '/', label: 'Acasă' },
  { href: '/servicii', label: 'Servicii' },
  { href: '/zone', label: 'Zone' },
  { href: '/preturi', label: 'Prețuri' },
  { href: '/parteneri', label: 'Parteneri' },
  { href: '/noutati', label: 'Activități' },
  { href: '/despre-noi', label: 'Despre' },
  { href: '/contact', label: 'Contact' },
];

export const services = [
  {
    slug: 'paza-si-protectie',
    name: 'Pază și protecție',
    short: 'Agenți de pază pentru firme, depozite, șantiere și evenimente. Patrulare, control acces, gardă de corp.',
    image: '/images/services/paza_si_protectie_hero.jpg',
    title: 'Pază și protecție – firmă de pază cu agenți atestați',
    description: 'Servicii de pază și protecție pentru firme, locuințe și evenimente: agenți de pază, patrulare, control acces, gardă de corp. Star Systems Security, din 2005.',
    tagline: 'Dumneavoastră alegeți ora și locul. Noi vă garantăm liniștea, discreția și securitatea!',
    body: [
      'Doriți ca liniștea căminului sau a business-ului dumneavoastră să nu fie deranjată? Noi suntem soluția! Vă asigurăm servicii integrate pentru protecția dumneavoastră completă.',
      'Serviciile de pază sau patrulare și serviciile de control acces pentru clienți sau personal au fost gândite special pentru a vă putea bucura de liniște.',
      'Aveți un eveniment special – botez, nuntă, petrecere corporate – unde aveți nevoie de intimitate, liniște și discreție? Serviciile VIP integrate sunt personalizate în funcție de cerințele pe care le aveți.',
      'Aveți nevoie de protecție individuală? Serviciile noastre de escortă și gardă de corp vă asigură libertatea și securitatea integrală.',
    ],
    bullets: ['Pază cu agent la obiectiv', 'Patrulare și control acces', 'Pază la evenimente private și corporate', 'Pază la evenimente sportive', 'Escortă și gardă de corp'],
  },
  {
    slug: 'monitorizare-si-interventie',
    name: 'Monitorizare și intervenție',
    short: 'Dispecerat propriu 24/7 și echipaje de câte doi agenți care pleacă imediat la alarmă.',
    image: '/images/services/monitorizare_si_interventie_hero.jpg',
    title: 'Monitorizare alarme și intervenție rapidă 24/7',
    description: 'Monitorizare sisteme de alarmă din dispecerat propriu, 24/7, și intervenție rapidă cu echipaje de câte doi agenți. București, Ilfov, Dâmbovița, Argeș, Călărași.',
    tagline: 'Star Systems Security vă oferă servicii de monitorizare a alarmelor din dispecerat propriu.',
    body: [
      'Obiectul nostru de activitate este monitorizarea sistemelor de alarmare la efracție și incendiu, la emanații de gaze, și intervenția rapidă la evenimentele primite în dispecerat.',
      'Prin dispeceratul propriu asigurăm monitorizarea sistemelor de alarmă 24 de ore din 24, 7 zile pe săptămână. Folosim atât transmisia prin frecvență radio, cât și pe linie telefonică, în funcție de solicitările clienților.',
      'Pentru intervenție folosim echipaje auto formate din câte doi agenți operativi, special selecționați, instruiți, antrenați și dotați, capabile să acționeze rapid, eficient și în limitele legii pentru îndepărtarea cauzelor care au produs alarma.',
      'În momentul recepționării semnalului de alarmă în dispecerat, dispecerul mobilizează echipajul situat cel mai aproape de locație și anunță beneficiarul. În caz de nevoie se alertează Poliția, Salvarea sau Pompierii. Chiar dacă sunteți în afara localității, vă puteți baza pe intervenția și protecția Star Security.',
    ],
    bullets: [
      'Monitorizarea permanentă a alarmei la efracție și hold-up',
      'Monitorizarea de la dispecerat la închis / deschis',
      'Testarea periodică a sistemelor de alarmă',
      'Supravegherea evenimentului „baterie scăzută”',
      'Supravegherea emanațiilor de gaze',
      'Supravegherea căderii de tensiune',
      'Alertarea Salvării sau a Pompierilor',
    ],
  },
  {
    slug: 'sisteme-de-alarma',
    name: 'Sisteme de alarmă',
    short: 'Kituri Paradox și Hikvision, cablate sau wireless, montate și configurate de tehnicienii noștri.',
    image: '/images/services/sisteme_de_alarma_hero.jpg',
    title: 'Sisteme de alarmă Paradox și Hikvision – montaj și conectare la dispecerat',
    description: 'Sisteme de alarmă pentru casă și firmă, kituri Paradox și Hikvision cablate sau wireless, de la 690 lei + TVA. Montaj și conectare la dispecerat 24/7.',
    tagline: 'Alarma bună trece primejdia rea!',
    body: [
      'Zeci de mii de furturi din locuințe și gospodării se întâmplă an de an în România. Sistemele noastre de alarmă vă pot proteja locuința de răufăcători.',
      'Configurările personalizate ne permit să găsim cea mai bună soluție pentru protejarea spațiului dumneavoastră. Suntem la un telefon distanță!',
    ],
    bullets: ['Centrala de alarmă', 'Tastatura', 'Senzori de mișcare PIR', 'Contacte magnetice', 'Sirenă de exterior autoprotejată, cu flash', 'Doi acumulatori de 4 Ah'],
    specs: [
      { title: 'Centrala antiefracție – 10 zone', items: ['4 intrări de zonă (8 cu ATZ) + 2 zone de tastatură', 'zonele în alarmă sunt afișate până la dezarmare', '1 ieșire PGM, sursă în comutație de 1,1 A', 'intrare pentru detector de fum pe 2 fire', 'ieșire de sirenă, ieșire auxiliară și linie telefonică supervizate', 'cutie metalică 20 × 25 × 8 cm'] },
      { title: 'Tastatură LED pentru 24 de zone', items: ['zone de clopoțel setabile independent', '4 butoane cu activare rapidă', '3 alarme de panică activabile de la tastatură', 'luminozitate ajustabilă', 'compatibilă cu centralele Esprit 728ULT și 738ULT'] },
      { title: 'Detector analogic de mișcare', items: ['imunitate foarte ridicată la EMI și RFI', 'componente SMD, releu electronic', 'acoperire 11 × 11 m, unghi de detecție 110°'] },
      { title: 'Sirene', items: ['sirenă exterioară optoacustică, autoprotejată, cu flash', 'sirenă interioară cu flash, 12 Vcc, 250 mA, 110 ± 5 dB la 30 cm'] },
    ],
  },
  {
    slug: 'supraveghere-video',
    name: 'Supraveghere video CCTV',
    short: 'Camere și DVR cu acces de pe telefon. Firmă autorizată MAI pentru instalarea sistemelor video.',
    image: '/images/services/supraveghere_video_hero.jpg',
    title: 'Supraveghere video CCTV – instalare camere, firmă autorizată MAI',
    description: 'Sisteme de supraveghere video CCTV cu acces de pe telefon: DVR Hikvision și camere de interior și exterior, de la 2.490 lei + TVA. Firmă autorizată MAI.',
    tagline: 'Te lăsăm pe tine să vezi cu ochii tăi de ce suntem în stare!',
    body: [
      'Vrei să ai tot timpul în fața ochilor locuința sau sediul firmei? Sistemele moderne de supraveghere video vă permit să vedeți în timp real, de pe calculator, laptop, tabletă sau telefon, locurile pe care doriți să le protejați.',
      'Supravegherea este și un mijloc de probă: cu ajutorul imaginilor video puteți rezolva ulterior eventuale litigii, reclamații sau dispute și puteți identifica infractori.',
      'Star Systems Security este autorizată MAI pentru a implementa sisteme de supraveghere video. Legea prevede ca instalarea sistemelor de supraveghere video în locații publice sau la persoane juridice să se facă numai de firme autorizate.',
      'Oferta noastră cuprinde DVR-uri stand-alone cu 4, 8 sau 16 canale și o gamă variată de camere de interior sau exterior, cu lentilă fixă sau varifocală, camere PTZ și IP. Consultanții noștri vă propun soluția potrivită după ce văd locația.',
    ],
    bullets: ['Acces la imagini de pe telefon, tabletă sau calculator', 'DVR-uri stand-alone cu 4, 8 sau 16 canale', 'Camere de interior și exterior, fixe, varifocale, PTZ sau IP', 'Instalare de firmă autorizată MAI'],
  },
  {
    slug: 'service-si-mentenanta',
    name: 'Service și întreținere',
    short: 'Revizii periodice, înlocuire acumulatori și reparații pentru sistemele tehnice de securitate.',
    image: '/images/services/service_si_intretinere_hero.jpg',
    title: 'Service și întreținere sisteme de alarmă și supraveghere video',
    description: 'Service, revizii periodice și reparații pentru sisteme de alarmă și supraveghere video. Tehnicieni Star Systems Security în București, Ilfov, Dâmbovița, Argeș și Călărași.',
    tagline: 'Un sistem de securitate e la fel de bun ca ultima lui revizie.',
    body: [
      'Ne ocupăm de service-ul și întreținerea sistemelor tehnice de securitate: sisteme de alarmă la efracție și incendiu, sisteme de supraveghere video și control acces.',
      'Facem revizii periodice, verificăm senzorii și transmisia către dispecerat, înlocuim acumulatorii uzați și remediem defecțiunile, inclusiv la sistemele montate de alte firme.',
    ],
    bullets: ['Revizii periodice programate', 'Verificarea transmisiei către dispecerat', 'Înlocuirea acumulatorilor și a senzorilor defecți', 'Reparații pentru sisteme montate de alte firme'],
  },
  {
    slug: 'consultanta-gratuita',
    name: 'Consultanță gratuită',
    short: 'Venim la fața locului, evaluăm riscurile și vă propunem soluția potrivită.',
    image: '/images/services/consultanta_gratuita_hero.jpg',
    title: 'Consultanță gratuită și evaluarea riscurilor de securitate',
    description: 'Consultanță gratuită la fața locului și evaluarea riscurilor de securitate pentru locuințe și firme. Star Systems Security, din 2005.',
    tagline: 'Înainte de orice ofertă, venim să vedem locul.',
    body: [
      'Fiecare obiectiv este diferit. Un consultant Star Systems Security vine la fața locului, analizează punctele vulnerabile și vă propune combinația potrivită de pază, alarmă, supraveghere video și monitorizare.',
      'Consultanța și evaluarea riscurilor sunt gratuite și nu vă obligă la nimic.',
    ],
    bullets: ['Vizită la fața locului', 'Evaluarea riscurilor', 'Ofertă personalizată', 'Fără obligații'],
  },
];

// Zonele: fiecare are pagina ei, /zone/<slug>.
export const zones = [
  {
    slug: 'bucuresti',
    name: 'București',
    county: 'Municipiul București',
    inName: 'în București',
    phone: '0721 224 727',
    phoneHref: '+40721224727',
    address: 'Șoseaua Chitilei nr. 385, Sector 1, București',
    intervention: true,
    areas: ['Sectorul 1', 'Sectorul 2', 'Sectorul 3', 'Sectorul 4', 'Sectorul 5', 'Sectorul 6'],
    intro: 'Sediul central și dispeceratul Star Systems Security sunt în București. Echipajele noastre de intervenție formează o rețea strategică pe toată suprafața municipiului, ca să ajungă rapid la orice obiectiv monitorizat.',
    clients: ['biblioteca-metropolitana-buc', 'leroy-merlin', 'honda', 'brenntag', 'cnadnr', 'qualicaps'],
  },
  {
    slug: 'ilfov',
    name: 'Ilfov',
    county: 'Județul Ilfov',
    inName: 'în Ilfov',
    phone: '0720 176 143',
    phoneHref: '+40720176143',
    address: '', // TODO: adresa punctului de lucru Ilfov
    intervention: null, // TODO: confirmați acoperirea cu echipaje de intervenție
    areas: [], // TODO: localitățile deservite (ex. Chitila, Voluntari, Otopeni)
    intro: 'Deservim firmele și locuințele din județul Ilfov din dispeceratul central de la București, aflat în imediata vecinătate a județului, pe Șoseaua Chitilei.',
    clients: ['leroy-merlin', 'brenntag', 'qualicaps'],
  },
  {
    slug: 'targoviste',
    name: 'Târgoviște',
    county: 'Județul Dâmbovița',
    inName: 'în Târgoviște și Dâmbovița',
    phone: '0743 010 063',
    phoneHref: '+40743010063',
    address: '', // TODO: adresa punctului de lucru Dâmbovița
    intervention: null, // TODO
    areas: ['Târgoviște', 'Crevedia', 'Lungulețu', 'Mătăsaru', 'Brănești', 'Petrești'],
    intro: 'Punctul de lucru din Dâmbovița deservește Târgoviște și localitățile din județ. Protejăm primării, școli, firme și evenimente sportive, printre care Gala MMA Târgoviște.',
    clients: ['federal-coop-dambovita', 'primaria-crevedia', 'primaria-lunguletu', 'primaria-matasaru', 'primaria-branresti', 'primaria-petresti'],
  },
  {
    slug: 'pitesti',
    name: 'Pitești',
    county: 'Județul Argeș',
    inName: 'în Pitești și Argeș',
    phone: '0742 022 711',
    phoneHref: '+40742022711',
    address: '', // TODO: adresa punctului de lucru Argeș
    intervention: true,
    areas: ['Pitești', 'Bascov', 'Călinești', 'Micești'],
    intro: 'În Pitești avem echipaje de intervenție proprii, organizate într-o rețea strategică pe toată suprafața municipiului. Protejăm instituții publice, școli, spitale și firme din județul Argeș.',
    clients: ['muzeul-judetean-arges', 'casa-de-asigurari-de-sanatate-arges', 'primaria-bascov', 'liceul-tehnologic-astra-pitesti', 'spitalul-de-boli-cronice-calinesti', 'scoala-micesti'],
  },
  {
    slug: 'calarasi',
    name: 'Călărași',
    county: 'Județul Călărași',
    inName: 'în Călărași',
    phone: '0720 176 142',
    phoneHref: '+40720176142',
    address: '', // TODO: adresa punctului de lucru Călărași
    intervention: null, // TODO
    areas: [], // TODO
    intro: 'Punctul de lucru din Călărași oferă servicii de pază, sisteme de alarmă, supraveghere video și monitorizare pentru firmele și locuințele din județ.',
    clients: [],
  },
];

// Prețuri preluate de pe site-ul actual (fără TVA). TODO: confirmați că sunt actuale.
export const prices = {
  alarme: [
    { name: 'Kit complet Paradox Canada SP – interior', price: 690 },
    { name: 'Kit complet Paradox Canada SP – exterior', price: 790 },
    { name: 'Kit complet Hikvision – interior', price: 890 },
    { name: 'Kit complet Paradox Canada MG – wireless', price: 1450 },
    { name: 'Kit complet Hikvision – exterior', note: 'include sirenă de exterior', price: 1490 },
    { name: 'Kit complet Hikvision – wireless', price: 1550 },
  ],
  cctv: [{ name: 'Sistem complet DVR Hikvision + 4 camere de interior', note: '1 DVR cu 4 canale și 4 camere Hikvision', price: 2490 }],
  monitorizare: null, // TODO: prețul abonamentului de monitorizare (lei/lună)
};

export const fmtPrice = (n) => n.toLocaleString('ro-RO');

// Parteneri: fișier logo din /images/partners/<slug>.jpg

// Site-urile oficiale ale partenerilor, verificate pe 12.12.2026. Partenerii fără site găsit nu au link.
const partnerUrls = {
  cocorico: 'https://cocorico.ro/', 'aaylex-one': 'https://cocorico.ro/', 'rer-rebu-sa': 'https://rebu.ro/',
  'leroy-merlin': 'https://www.leroymerlin.ro/', angst: 'https://www.angst.ro/', 'agora-plast': 'https://www.produsecasnice.ro/',
  afir: 'https://www.afir.ro/', 'mercur-retail': 'https://www.mercurretail.ro/',
  'centrul-de-diagnostic-si-tratament-bratianu': 'https://cdtbratianu.ro/', 'primaria-crevedia': 'https://www.primariacrevedia.ro/',
  'primaria-petresti': 'https://www.primariapetresti.ro/', 'primaria-bascov': 'https://primariabascov.ro/',
  'unican-production': 'https://www.unican.ro/', 'spitalul-de-boli-cronice-calinesti': 'https://spitaluldebolicronicecalinesti.ro/',
  'muzeul-judetean-arges': 'https://muzeul-judetean-arges.ro/', proedus: 'https://www.proedus.ro/',
  'biblioteca-metropolitana-buc': 'https://www.bibliotecametropolitana.ro/', 'nn-contab': 'https://www.nn.ro/',
  'niucrom-prod': 'https://www.niucrom.com/', 'sdee-transilvania-sud': 'https://www.distributie-energie.ro/',
  gevecom: 'https://www.gevekom.com/', 'alian-prosper': 'https://alian.ro/', 'magnum-bet': 'https://magnumbet.ro/',
  'max-bet': 'https://www.maxbet.ro/', 'get-bet': 'https://www.getsbet.ro/', 'deco-meuble': 'https://decomeuble.ro/',
  ascendi: 'https://ascendi.pt/', 'tabita-tour': 'https://www.tabitatour.ro/', honda: 'https://www.honda.ro/',
  '3r-green': 'https://3rgreen.ro/', cnadnr: 'https://www.cnadnr.ro/', brenntag: 'https://www.brenntag.com/en-ro/',
  qualicaps: 'https://www.qualicaps.com/', aspa: 'https://aspa.ro/', 'autostick-design': 'https://autostick.ro/',
};

export const partners = [
  ['cocorico', 'Cocorico'], ['aaylex-one', 'Aaylex One'], ['rer-rebu-sa', 'RER Rebu SA'], ['leroy-merlin', 'Leroy Merlin'],
  ['angst', 'Angst'], ['agora-plast', 'Agora Plast'], ['filip-and-family', 'Filip and Family'], ['afir', 'AFIR'],
  ['mercur-retail', 'Mercur Retail'], ['centrul-de-diagnostic-si-tratament-bratianu', 'Centrul de Diagnostic și Tratament Brătianu'],
  ['primaria-crevedia', 'Primăria Crevedia'], ['primaria-lunguletu', 'Primăria Lungulețu'], ['primaria-matasaru', 'Primăria Mătăsaru'],
  ['primaria-branresti', 'Primăria Brănești'], ['primaria-petresti', 'Primăria Petrești'], ['primaria-bascov', 'Primăria Bascov'],
  ['liceul-tehnologic-astra-pitesti', 'Liceul Tehnologic Astra Pitești'], ['colegiul-tehnic-costin-nenitescu', 'Colegiul Tehnic Costin Nenițescu'],
  ['scoala-micesti', 'Școala Micești'], ['unican-production', 'Unican Production'], ['ndc-arhitectural', 'NDC Arhitectural'],
  ['psv-multiline', 'PSV Multiline'], ['federal-coop-dambovita', 'Federal Coop Dâmbovița'], ['express-oil', 'Express Oil'],
  ['ace-protection', 'Ace Protection'], ['spitalul-de-boli-cronice-calinesti', 'Spitalul de Boli Cronice Călinești'],
  ['muzeul-judetean-arges', 'Muzeul Județean Argeș'], ['masina-engineering', 'Masina Engineering'],
  ['casa-de-asigurari-de-sanatate-arges', 'Casa de Asigurări de Sănătate Argeș'], ['autostick-design', 'Autostick Design'],
  ['alfa-medica-stem-clinic', 'Alfa Medica Stem Clinic'], ['proedus', 'Proedus'], ['biblioteca-metropolitana-buc', 'Biblioteca Metropolitană București'],
  ['nn-contab', 'NN Contab'], ['niucrom-prod', 'Niucrom Prod'], ['sdee-transilvania-sud', 'SDEE Transilvania Sud'], ['adal-egal', 'Adal Egal'],
  ['aandb-activ', 'A&B Activ'], ['gevecom', 'Gevecom'], ['centrul-medical-clarisse', 'Centrul Medical Clarisse'], ['aidico', 'Aidico'],
  ['alian-prosper', 'Alian Prosper'], ['bet-cafe-arena', 'Bet Cafe Arena'], ['magnum-bet', 'Magnum Bet'], ['max-bet', 'Max Bet'],
  ['get-bet', 'Get Bet'], ['heidi', 'Heidi'], ['deco-meuble', 'Deco Meuble'], ['ascendi', 'Ascendi'], ['expert-conection', 'Expert Conection'],
  ['tabita-tour', 'Tabita Tour'], ['honda', 'Honda'], ['ecofix', 'ECOFiX'], ['3r-green', '3R Green'], ['cnadnr', 'CNADNR'],
  ['brenntag', 'Brenntag'], ['qualicaps', 'Qualicaps'], ['aspa', 'ASPA'], ['ronerra-rubber', 'Ronerra Rubber'],
].map(([slug, name]) => ({ slug, name, logo: `/images/partners/${slug}.jpg`, url: partnerUrls[slug] || null }));

export const partnerBySlug = Object.fromEntries(partners.map((p) => [p.slug, p]));

export const homeCards = [
  { color: 'blue', title: 'Alegeți siguranța, alegeți serviciile de pază și protecție complete de la Star Systems Security.', text: 'Când siguranța casei și a familiei dumneavoastră sau a firmei este încredințată companiei noastre, puteți sta liniștiți: una dintre cele mai capabile companii din domeniul securității se ocupă 24 de ore pe zi, 7 zile pe săptămână, de protecția celor dragi și a bunurilor dumneavoastră.' },
  { color: 'yellow', title: 'Serviciul monitorizare alarme 24/24. Tehnologie avansată, protecție 24 de ore.', text: 'Departamentul de monitorizare vă ajută să protejați persoanele și bunurile pe care le prețuiți. Suntem organizați pe mai multe departamente, iar punctele de staționare ale echipajelor formează o rețea strategică, cu capacitatea de a interveni eficient și rapid.' },
  { color: 'yellow', title: 'Cum funcționează serviciul de monitorizare Star Security?', text: 'Când semnalul de alarmă ajunge în dispecerat, dispecerul mobilizează echipajul de intervenție cel mai apropiat și anunță beneficiarul. În caz de nevoie alertăm Poliția, Salvarea și Pompierii, chiar dacă sunteți în afara localității.' },
  { color: 'red', title: 'Când spunem că intervenim RAPID – chiar așa este!', text: 'Operăm la un nivel optim în orice condiții. Profesioniștii noștri lucrează cu echipamente și sisteme de comunicații de ultimă generație. Vă puteți baza oricând pe Star Security în caz de urgență!' },
];

export const faq = [
  { q: 'În ce zone oferiți servicii?', a: 'Avem puncte de lucru în București, Ilfov, Dâmbovița (Târgoviște), Argeș (Pitești) și Călărași. Dispeceratul central din București funcționează nonstop.' },
  { q: 'Cum funcționează intervenția la alarmă?', a: 'Semnalul ajunge în dispecerat, dispecerul trimite echipajul cel mai apropiat (doi agenți operativi) și vă anunță. În caz de nevoie alertăm Poliția, Salvarea sau Pompierii.' },
  { q: 'Pot conecta la dispecerat alarma pe care o am deja?', a: 'În cele mai multe cazuri, da. Un tehnician verifică centrala existentă și o conectăm la dispeceratul nostru. Sunați-ne sau cereți o ofertă.' },
  { q: 'Cât costă un sistem de alarmă?', a: 'Kiturile complete pornesc de la 690 lei fără TVA (Paradox, interior). Prețul final depinde de numărul de camere și de senzorii necesari, după o consultanță gratuită.' },
  { q: 'Sunteți autorizați pentru supraveghere video?', a: 'Da. Star Systems Security este autorizată MAI pentru a implementa sisteme de supraveghere video, inclusiv în locații publice și la persoane juridice.' },
  { q: 'Asigurați pază la evenimente?', a: 'Da: nunți, botezuri, evenimente corporate și sportive. Am asigurat, printre altele, paza la Gala MMA Târgoviște și la Confruntarea Titanilor – Road to DFS.' },
];
