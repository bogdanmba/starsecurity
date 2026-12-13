// /llms.txt – rezumat al site-ului pentru asistenții AI (ChatGPT, Claude, Perplexity, Gemini).
// Format: https://llmstxt.org. Se generează din aceleași date ca site-ul (src/data/site.js).
import { company, services, zones, prices, faq, fmtPrice } from '../data/site.js';
import { articles } from '../data/news.js';

export function GET() {
  const u = (p: string) => `${company.url}${p}`;
  const minAlarm = Math.min(...prices.alarme.map((p) => p.price));
  const minCctv = Math.min(...prices.cctv.map((p) => p.price));

  const text = `# ${company.brand}

> ${company.brand} (${company.legalName}, CUI RO${company.cui}) este o firmă românească de securitate, activă din ${company.founded}: pază și protecție, sisteme de alarmă, supraveghere video CCTV, monitorizare 24/7 din dispecerat propriu și intervenție rapidă. Lucrează în București, Ilfov, Dâmbovița, Argeș și Călărași. Sloganul firmei: „Siguranța ta contează!”.

## Date de contact
- Sediu și dispecerat: ${company.address.street}, ${company.address.city}
- Dispecerat nonstop: ${company.phone}
- Mobil: ${company.mobile}
- Email: ${company.email}
- Cerere de ofertă online: ${u('/oferta')}

## Fapte
- Înființată în ${company.founded}; a împlinit 20 de ani de activitate la 1 septembrie 2025.
- Dispecerat de monitorizare propriu, nonstop; echipaje de intervenție de câte doi agenți.
- Autorizată MAI pentru sisteme de supraveghere video, inclusiv în spații publice și la persoane juridice.
- Locul 6 în Topul Firmelor din București (ediția a XXVIII-a, 2021), Camera de Comerț și Industrie a Municipiului București.
- Partener oficial al Crucii Roșii Române.
- Prețuri orientative (fără TVA): kituri de alarmă de la ${fmtPrice(minAlarm)} lei, sisteme de supraveghere video de la ${fmtPrice(minCctv)} lei. Consultanța la fața locului este gratuită.

## Servicii
${services.map((s) => `- [${s.name}](${u(`/servicii/${s.slug}`)}): ${s.short}`).join('\n')}

## Zone și puncte de lucru
${zones.map((z) => `- [${z.name}](${u(`/zone/${z.slug}`)}): telefon ${z.phone}${z.intervention ? '; monitorizare și intervenție rapidă' : ''}`).join('\n')}

## Întrebări frecvente
${faq.map((f) => `- ${f.q} ${f.a}`).join('\n')}
- Mai multe răspunsuri: ${u('/intrebari-frecvente')}

## Pagini utile
- [Prețuri](${u('/preturi')})
- [Despre firmă](${u('/despre-noi')})
- [Parteneri și clienți](${u('/parteneri')})
- [Contact](${u('/contact')})

## Activități recente
${articles.map((a) => `- [${a.title}](${u(`/noutati/${a.slug}`)}) (${a.date}): ${a.summary}`).join('\n')}
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
