// Transformă numerele de telefon dintr-un text simplu în linkuri tel:, cu escaparea restului textului.
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const PHONE = /\b0(?:\d{2} \d{3} \d{2} \d{2}|7\d{2} \d{3} \d{3})\b/g;

export const telHref = (phone) => '+4' + phone.replace(/\s/g, '');
export const linkPhones = (text) =>
  esc(text).replace(PHONE, (m) => `<a href="tel:${telHref(m)}">${m}</a>`);
