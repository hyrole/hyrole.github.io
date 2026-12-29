// Builds the PDF CV from content/content.json.
// Run from the repository root:  node tools/cv/build-cv.js
// Output: the path in content.json -> cv.file (default profile/Hairul-Othman-CV.pdf)
// Runs automatically on GitHub (.github/workflows/build-cv.yml) when content.json changes.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'content.json'), 'utf8'));
const CV = C.cv || {};
const OUT = path.join(ROOT, CV.file || 'profile/Hairul-Othman-CV.pdf');
const SITE = CV.siteUrl || 'https://hyrole.github.io/';

// --- helpers ---------------------------------------------------------------
const t = (v) => (v && typeof v === 'object' && !Array.isArray(v)) ? (v.en ?? '') : (v ?? '');
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const e = (v) => esc(t(v));
// Latest year in a value such as "2021", "2020–2024" or "2024 – Present" (Present counts as now).
const yearNum = (y) => {
  const s = String(t(y) || '');
  if (/present|kini|sekarang/i.test(s)) return 9999;
  const ys = (s.match(/\d{4}/g) || []).map(Number);
  return ys.length ? Math.max(...ys) : 0;
};
// Newest first; items without a year go last; equal years keep their content.json order.
const newestFirst = (arr, get = (x) => x.year) => (arr || [])
  .map((x, i) => [x, i]).sort((a, b) => (yearNum(get(b[0])) - yearNum(get(a[0]))) || (a[1] - b[1])).map(p => p[0]);

const P = C.profile || {}, K = C.contact || {}, A = C.about || {}, E = C.education || {},
      R = C.career || {}, I = C.ideas || {}, CO = C.contributions || {};

const ICON = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>'
};
const ic = (n) => `<svg viewBox="0 0 24 24">${ICON[n]}</svg>`;
const ylist = (rows) => `<ul class="ylist">${rows.map(r =>
  `<li><span class="y">${esc(r.y)}</span><span><b>${esc(r.title)}</b>${r.tag ? '<span class="tag">In progress</span>' : ''}${r.sub ? `<small>${esc(r.sub)}</small>` : ''}</span></li>`).join('')}</ul>`;

// --- header ------------------------------------------------------------------
const honor = P.honorific || '';
const fullName = (P.fullName || P.name || '').replace(new RegExp('^' + honor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*'), '');
const current = (R.positions || [])[0] || {};
const role = [t(current.title), t(current.organisation)].filter(Boolean).join(' · ') || [t(P.title), t(P.organisation)].filter(Boolean).join(' · ');
const linkedin = (K.socials || []).find(s => s.type === 'linkedin');
const liHandle = linkedin ? linkedin.url.replace(/\/$/, '').split('/').pop().replace(/-\d+$/, '') : '';
const siteLabel = SITE.replace(/^https?:\/\//, '').replace(/\/$/, '');
const contact = [
  K.email && `<a href="mailto:${esc(K.email)}">${ic('mail')}${esc(K.email)}</a>`,
  K.emailPersonal && `<a href="mailto:${esc(K.emailPersonal)}">${ic('mail')}${esc(K.emailPersonal)}</a>`,
  K.phone && `<a href="tel:${esc(K.phone.replace(/[^\d+]/g, ''))}">${ic('phone')}${esc(K.phone)}</a>`,
  t(P.location) && `<span>${ic('pin')}${e(P.location)}</span>`,
  linkedin && `<a href="${esc(linkedin.url)}">${ic('linkedin')}LinkedIn: ${esc(liHandle)}</a>`,
  `<a href="${esc(SITE)}">${ic('globe')}<b class="site">${esc(siteLabel)}</b></a>`
].filter(Boolean).join('');

const photoPath = path.join(ROOT, CV.photo || P.photo || 'assets/img/profile.jpg');
const photo = fs.existsSync(photoPath) ? `data:image/jpeg;base64,${fs.readFileSync(photoPath).toString('base64')}` : '';

// --- sections ----------------------------------------------------------------
const stats = (P.stats || []).map(s => `<div class="stat"><b>${esc(s.value)}</b><span>${e(s.label)}</span></div>`).join('');
const expertise = (A.expertise || []).map(x => `<span class="chip">${e(x)}</span>`).join('');

const jobs = newestFirst(R.positions, x => x.period).map((p, i) => {
  let per = esc(t(p.period)).replace(/\s*[–-]\s*/, '–');
  if (per.length > 9) per = per.replace('–', '–<br>');
  const resp = i === 0 && (R.responsibilities || []).length
    ? `<ul class="bul">${R.responsibilities.map(r => `<li>${e(r)}</li>`).join('')}</ul>` : '';
  return `<div class="job${i === 0 ? ' job--now' : ''}"><div class="job__date">${per}</div><div class="job__body">
    <div class="job__title">${e(p.title)}</div><div class="job__org">${e(p.organisation)}</div>
    ${t(p.summary) ? `<p>${e(p.summary)}</p>` : ''}${resp}</div></div>`;
}).join('');

const inits = newestFirst(R.initiatives).map(x => {
  const r = t(x.role);
  return `<div class="init"><div class="init__top"><div class="init__name">${e(x.name)}</div><div class="init__yr">${esc(x.year || '')}</div></div>
    <span class="role${/founder|pengasas/i.test(r) ? ' role--founder' : ''}">${esc(r)}</span>${t(x.description) ? `<p>${e(x.description)}</p>` : ''}</div>`;
}).join('');

const edu = newestFirst(E.items, x => x.period).map(x => `<div class="edu"><div class="edu__yr">${esc(t(x.period))}</div><div><div class="edu__deg">${e(x.degree)}</div><div class="edu__inst">${e(x.institution)}</div></div>${t(x.note) ? `<div class="edu__note">${e(x.note)}</div>` : ''}</div>`).join('');

const certs = ylist(newestFirst((E.certifications || []).map(c => {
  const s = t(c); const k = s.lastIndexOf(' · ');
  const name = k > -1 ? s.slice(0, k) : s, yr = k > -1 ? s.slice(k + 3) : '';
  return { y: yr.slice(0, 4), title: name, sub: yr.length > 4 ? yr : '', year: yr.slice(0, 4) };
})));

const awardsAll0 = [
  ...(C.achievements || []).map(a => ({ year: a.year, title: t(a.title), sub: t(a.by) })),
  ...(C.achievementsMore || []).map(a => ({ year: a.year, title: t(a.text), sub: '' }))
];
const awardsAll = newestFirst(awardsAll0).map(a => ({ y: a.year || '', title: a.title, sub: a.sub }));
const awards = ylist(awardsAll).replace('<ul class="ylist">', '<ul class="ylist ylist--2col">');

const catLabel = Object.fromEntries((I.categories || []).map(c => [c.id, t(c.label)]));
const pubGroup = (type) => {
  const items = newestFirst((I.items || []).filter(x => x.type === type));
  if (!items.length) return '';
  return `<div class="pubgroup"><div class="pubhead">${esc(catLabel[type] || type)}</div>${ylist(items.map(x => ({ y: x.year || '', title: t(x.title), sub: t(x.venue), tag: x.status === 'progress' })))}</div>`;
};
const pubs = `<div class="cols"><div>${['cabinet', 'policy', 'book'].map(pubGroup).join('')}</div><div>${['academic', 'article'].map(pubGroup).join('')}</div></div>`;

const contribItems = (CO.items || []).map(c => `<div class="contrib"><h3>${e(c.title)}</h3><ul class="bul">${(c.points || []).map(p => `<li>${e(typeof p === 'object' && p.text ? p.text : p)}</li>`).join('')}</ul></div>`);
const ch = Math.ceil(contribItems.length / 2);
const contrib = `<div class="cols"><div>${contribItems.slice(0, ch).join('')}</div><div>${contribItems.slice(ch).join('')}</div></div>`;

const langs = (A.quickFacts || []).find(q => /language/i.test(t(q.label)));
const tech = (A.techStack || []).map(x => `<span class="chip chip--mono">${e(x)}</span>`).join('') + (langs ? `<span class="chip">Languages: ${e(langs.value)}</span>` : '');

// --- page --------------------------------------------------------------------
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${esc(honor)} ${esc(fullName)} – Curriculum Vitae</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
<style>${fs.readFileSync(path.join(__dirname, 'cv.css'), 'utf8')}</style></head><body>
<header class="hdr">
  ${photo ? `<img class="hdr__photo" src="${photo}" alt="">` : ''}
  <div class="hdr__main"><div class="hdr__honor">${esc(honor)}</div><h1>${esc(fullName)}</h1><div class="hdr__role">${esc(role)}</div><div class="contact">${contact}</div></div>
  <a class="qr" href="${esc(SITE)}"><span class="qr__box" id="qr"></span></a>
</header>
${t(CV.summary) || stats ? `<section><h2>Profile</h2>${t(CV.summary) ? `<p class="summary">${e(CV.summary)}</p>` : ''}${stats ? `<div class="stats">${stats}</div>` : ''}</section>` : ''}
${expertise ? `<section class="keep"><h2>Core expertise</h2><div class="chips">${expertise}</div></section>` : ''}
${jobs ? `<section><h2>Career</h2><div class="career">${jobs}</div></section>` : ''}
${inits ? `<section><h2>Key national initiatives</h2><div class="grid2">${inits}</div></section>` : ''}
<div class="cols"><section><h2>Education</h2>${edu}</section><section><h2>Certifications</h2>${certs}</section></div>
${awardsAll.length ? `<section><h2>Awards &amp; recognition</h2>${awards}</section>` : ''}
${(I.items || []).length ? `<section><h2>Publications &amp; policy papers</h2>${pubs}</section>` : ''}
${contribItems.length ? `<section><h2>Contributions</h2>${contrib}</section>` : ''}
${tech ? `<section class="keep"><h2>Technical skills &amp; languages</h2><div class="chips">${tech}</div></section>` : ''}
<script>${fs.readFileSync(path.join(ROOT, 'assets', 'vendor', 'qrcode.min.js'), 'utf8')}</script>
<script>new QRCode(document.getElementById('qr'), { text: ${JSON.stringify(SITE)}, width: 240, height: 240, colorDark: '#18181B', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });</script>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  await page.pdf({
    path: OUT, format: 'A4', printBackground: true, displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="width:100%;font-family:Inter,sans-serif;font-size:8px;color:#71717A;padding:0 22mm;display:flex;justify-content:space-between;align-items:center"><span>${esc(honor)} ${esc(fullName)} · Curriculum Vitae · <a href="${esc(SITE)}" style="color:#1D4ED8;text-decoration:none">${esc(siteLabel)}</a></span><span style="font-weight:600;color:#3F3F46">Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
    margin: { top: '16mm', bottom: '18mm', left: '22mm', right: '22mm' }
  });
  await browser.close();
  console.log('CV written to', path.relative(ROOT, OUT));
})().catch(err => { console.error(err); process.exit(1); });
