/* =========================================================
   Renders the whole page from content/content.json
   You normally don't need to edit this file. Edit the JSON.
   ========================================================= */
(function () {
  'use strict';

  const CONTENT_URL = 'content/content.json';
  let C = null;                       // content
  let lang = 'en';
  let ideaFilter = 'all';

  /* ---------- Icons (Lucide-style, inline SVG) ---------- */
  const ICONS = {
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    map: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    language: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    spark: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
    academic: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    landmark: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    cabinet: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    article: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"/>',
    badge: '<path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1 3 1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1L2.7 15.5l1-3-1-3 2.8-1.6.9-3.1 3.2.3z"/><path d="m9 12 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    policy: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5-2.6-.5-5.4-.5-8 0C6 2 5 2 5 2c-.3 1.1-.3 2.3 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1-.8 1.6-.2.6-.3 1.2-.2 1.9v4M9 18c-4.5 2-5-2-7-2"/>',
    scholar: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    x: '<path d="M4 4l16 16M20 4 4 20"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
    whatsapp: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M9.5 9.5c0 3 2 5 5 5l1-1.2-1.6-.8-.7.7c-.9-.4-1.6-1.1-2-2l.7-.7-.8-1.6z"/>'
  };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Translate: accepts {en, ms} objects, arrays-by-language, or plain strings
  const t = (v) => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.en ?? '') : (v ?? '');
  const path = (obj, p) => p.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 1800);
  }

  /* ---------- Render ---------- */
  function renderStatic() {
    document.documentElement.lang = lang === 'ms' ? 'ms' : 'en';
    document.title = t(C.site.title);
    $('meta[name="description"]').setAttribute('content', t(C.site.description));

    $$('[data-ui]').forEach((el) => { el.textContent = t(path(C.ui, el.dataset.ui)); });
    $$('[data-icon]').forEach((el) => { if (!el.dataset.iconDone) { el.innerHTML = icon(el.dataset.icon); el.dataset.iconDone = 1; } });

    const P = C.profile;
    const bind = { honorific: P.honorific || '', name: P.name, callname: P.callname, fullName: P.fullName, initials: P.initials, greeting: t(P.greeting), title: t(P.title), organisation: t(P.organisation), tagline: t(P.tagline) };
    $$('[data-bind]').forEach((el) => { el.textContent = bind[el.dataset.bind] ?? ''; });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }

  function renderHero() {
    const P = C.profile;
    const img = $('#profilePhoto'); img.src = P.photo; img.alt = P.fullName;
    $('#heroBadges').innerHTML = (P.badges || []).map((b) => `<span>${esc(t(b))}</span>`).join('');
    $('#stats').innerHTML = (P.stats || []).map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(t(s.label))}</dd></div>`).join('');
    $('#heroSocial').innerHTML = socialLinks().map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}" title="${esc(s.label)}">${icon(s.type)}</a>`).join('');
  }

  function socialLinks() {
    return (C.contact.socials || []).filter((s) => s.url);
  }

  function renderAbout() {
    const A = C.about;
    $('#aboutText').innerHTML = (t(A.paragraphs) || []).map((p) => `<p>${esc(p)}</p>`).join('');
    $('#facts').innerHTML = (A.quickFacts || []).map((f) =>
      `<li><span class="ico">${icon(f.icon)}</span><div><small>${esc(t(f.label))}</small><strong>${esc(t(f.value))}</strong></div></li>`).join('');
    $('#expertise').innerHTML = (A.expertise || []).map((e) => `<li>${esc(t(e))}</li>`).join('');
    $('#techTitle').textContent = t(A.techStackTitle);
    $('#techStack').innerHTML = (A.techStack || []).map((e) => `<li>${esc(t(e))}</li>`).join('');
    $('#techWrap').hidden = !(A.techStack || []).length;
    setImg('#aboutImage', A.image, '');
  }

  function renderEducation() {
    const E = C.education;
    setImg('#eduImage', E.image, '');
    $('#eduList').innerHTML = (E.items || []).map((e) => `
      <li>
        <div class="tl__period">${esc(t(e.period))}</div>
        <div class="tl__title">${esc(t(e.degree))}</div>
        <div class="tl__org">${esc(t(e.institution))}</div>
        ${e.note ? `<p class="tl__note">${esc(t(e.note))}</p>` : ''}
      </li>`).join('');
    $('#certs').innerHTML = (E.certifications || []).map((c) => `<li>${icon('check')}<span>${esc(t(c))}</span></li>`).join('');
  }

  function renderCareer() {
    const K = C.career;
    const visit = t(C.ui.sections.career.visit);
    $('#projects').innerHTML = (K.initiatives || []).map((p) => {
      const role = t(p.role);
      const founder = /founder|pengasas/i.test(role);
      return `
      <article class="project reveal">
        <div class="project__img">
          <img src="${esc(p.image)}" alt="" loading="lazy">
          <span class="project__role ${founder ? 'project__role--founder' : ''}">${esc(role)}</span>
          ${p.year ? `<span class="project__year">${esc(p.year)}</span>` : ''}
        </div>
        <div class="project__body">
          <h4>${esc(t(p.name))}</h4>
          <p>${esc(t(p.description))}</p>
          <div class="tags">${(p.tags || []).map((g) => `<span>${esc(g)}</span>`).join('')}</div>
          ${p.link ? `<a class="project__link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(visit)} ${icon('arrow')}</a>` : ''}
        </div>
      </article>`;
    }).join('');
    $('#positions').innerHTML = (K.positions || []).map((p) => `
      <li>
        <div class="tl__period">${esc(t(p.period))}</div>
        <div class="tl__title">${esc(t(p.title))}</div>
        <div class="tl__org">${esc(t(p.organisation))}</div>
        ${p.summary ? `<p class="tl__note">${esc(t(p.summary))}</p>` : ''}
      </li>`).join('');
    $('#responsibilities').innerHTML = (K.responsibilities || []).map((r) => `<li>${icon('check')}<span>${esc(t(r))}</span></li>`).join('');
  }

  function renderAchievements() {
    $('#awards').innerHTML = (C.achievements || []).map((a, i) => `
      <article class="award reveal">
        <button type="button" class="award__img" data-lightbox="${i}" aria-label="${esc(t(a.title))}">
          <img src="${esc(a.image)}" alt="${esc(t(a.title))}" loading="lazy">
        </button>
        <div class="award__body">
          ${a.year ? `<span class="award__year">${icon('award')} ${esc(t(a.year))}</span>` : ''}
          <h4>${esc(t(a.title))}</h4>
          <p class="award__by">${esc(t(a.by))}</p>
          <p>${esc(t(a.description))}</p>
        </div>
      </article>`).join('');
    const more = C.achievementsMore || [];
    $('#awardsMoreWrap').hidden = !more.length;
    $('#awardsMore').innerHTML = more.map((m) => `<li><span class="yr">${esc(m.year)}</span><span>${esc(t(m.text))}</span></li>`).join('');
  }

  function renderContributions() {
    const K = C.contributions;
    setImg('#contribImage', K.image, '');
    $('#contrib').innerHTML = (K.items || []).map((c) => `
      <article class="card contrib__item reveal">
        <div class="ico">${icon(c.icon)}</div>
        <h3>${esc(t(c.title))}</h3>
        <p>${esc(t(c.description))}</p>
        <ul>${(c.points || []).map((p) => `<li>${p.year ? `<span class="yr">${esc(p.year)}</span>` : ''}<span>${esc(t(p))}</span></li>`).join('')}</ul>
      </article>`).join('');
  }

  function renderIdeas() {
    const I = C.ideas;
    const items = I.items || [];
    const labelOf = (id) => t((I.categories.find((c) => c.id === id) || {}).label) || id;
    $('#ideaTabs').innerHTML = I.categories.map((c) => {
      const n = c.id === 'all' ? items.length : items.filter((x) => x.type === c.id).length;
      return `<button type="button" role="tab" data-filter="${esc(c.id)}" aria-selected="${c.id === ideaFilter}">${esc(t(c.label))}<span class="count">${n}</span></button>`;
    }).join('');
    const S = C.ui.sections.ideas;
    const list = items.filter((x) => ideaFilter === 'all' || x.type === ideaFilter)
      ;  // already newest first (sortContent)
    $('#ideaList').innerHTML = list.map((x) => `
      <li class="idea idea--${esc(x.type)}">
        <span class="idea__ico">${icon(x.type)}</span>
        <div>
          <div class="idea__meta">
            <span class="idea__type">${esc(labelOf(x.type))}</span><span>·</span><span>${esc(x.year)}</span>
            ${x.type === 'cabinet' ? `<span class="idea__lock">${icon('lock')} ${esc(t(S.restricted))}</span>` : ''}
            ${x.status === 'progress' ? `<span class="idea__progress">${esc(t(S.progress))}</span>` : ''}
          </div>
          <h4>${esc(t(x.title))}</h4>
          <p class="idea__venue">${esc(t(x.venue))}</p>
          ${x.link ? `<a class="idea__link" href="${esc(x.link)}" target="_blank" rel="noopener">${esc(t(S.read))} ${icon('arrow')}</a>` : ''}
        </div>
      </li>`).join('');
  }

  function renderContact() {
    const K = C.contact, U = C.ui.contact;
    const tel = K.phone.replace(/[^\d+]/g, '');
    const rows = [
      { ic: 'mail', label: t(U.email), html: `<a href="mailto:${esc(K.email)}">${esc(K.email)}</a>`, copy: K.email },
      K.emailPersonal && { ic: 'mail', label: t(U.emailPersonal), html: `<a href="mailto:${esc(K.emailPersonal)}">${esc(K.emailPersonal)}</a>`, copy: K.emailPersonal },
      { ic: 'phone', label: t(U.phone), html: `<a href="tel:${esc(tel)}">${esc(K.phone)}</a>`, copy: K.phone },
      K.whatsapp && { ic: 'whatsapp', label: t(U.whatsapp), html: `<a href="https://wa.me/${esc(K.whatsapp)}" target="_blank" rel="noopener">+${esc(K.whatsapp)}</a>` },
      K.office && { ic: 'building', label: t(U.office), html: `<span class="val">${esc(t(K.office))}</span>` }
    ].filter(Boolean);
    $('#contactList').innerHTML = rows.map((r) => `
      <li><span class="ico">${icon(r.ic)}</span><div><small>${esc(r.label)}</small>${r.html}</div>
      ${r.copy ? `<button type="button" class="copy" data-copy="${esc(r.copy)}" aria-label="Copy">${icon('copy')}</button>` : ''}</li>`).join('')
      + `<li class="contact__social">${socialLinks().map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${icon(s.type)} ${esc(s.label)}</a>`).join('')}</li>`;

    const F = C.ui.form;
    const sel = $('#topicSelect'); const prev = sel.selectedIndex;
    sel.innerHTML = (F.topics || []).map((x, i) => `<option value="${i}">${esc(t(x))}</option>`).join('');
    if (prev >= 0) sel.selectedIndex = prev;
  }

  function setImg(sel, src, alt) { const el = $(sel); if (!el) return; if (src) { el.src = src; el.alt = alt; el.parentElement.hidden = false; } else el.parentElement.hidden = true; }

  /* ---------- vCard & QR (English details) ---------- */
  function vcard() {
    const P = C.profile, K = C.contact;
    const e = (s) => String(s || '').replace(/([,;\\])/g, '\\$1');
    const name = P.fullName || P.name;
    let N;
    if (P.vcardName) N = `${e(P.vcardName.last)};${e(P.vcardName.first)};;${e(P.vcardName.prefix || '')};`;
    else { const parts = name.trim().split(/\s+/); const last = parts.length > 1 ? parts.pop() : ''; N = `${e(last)};${e(parts.join(' '))};;;`; }
    const lines = [
      'BEGIN:VCARD', 'VERSION:3.0',
      `N:${N}`,
      `FN:${e(name)}`,
      `ORG:${e(P.organisation.en)}`,
      `TITLE:${e(P.title.en)}`,
      `TEL;TYPE=CELL:${K.phone.replace(/[^\d+]/g, '')}`,
      `EMAIL;TYPE=INTERNET,WORK:${K.email}`
    ];
    if (K.emailPersonal) lines.push(`EMAIL;TYPE=INTERNET,HOME:${K.emailPersonal}`);
    const site = K.website || (location.protocol.startsWith('http') ? location.origin + location.pathname : '');
    if (site) lines.push(`URL:${site}`);
    if (K.office) lines.push(`ADR;TYPE=WORK:;;${e(K.office.en)};;;;`);
    lines.push('END:VCARD');
    return lines.join('\r\n');
  }

  function downloadVcf() {
    const blob = new Blob([vcard()], { type: 'text/vcard;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = C.profile.name.replace(/\s+/g, '_') + '.vcf';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function renderQR() {
    const box = $('#qrcode'); box.innerHTML = '';
    if (typeof QRCode === 'undefined') return;
    new QRCode(box, { text: vcard(), width: 264, height: 264, colorDark: '#18181B', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
  }

  function downloadQR() {
    const canvas = $('#qrcode canvas');
    if (!canvas) return;
    const pad = 24, out = document.createElement('canvas');
    out.width = canvas.width + pad * 2; out.height = canvas.height + pad * 2;
    const ctx = out.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, out.width, out.height); ctx.drawImage(canvas, pad, pad);
    const a = document.createElement('a'); a.href = out.toDataURL('image/png');
    a.download = C.profile.name.replace(/\s+/g, '_') + '_QR.png'; a.click();
  }

  /* ---------- Ask-me form → WhatsApp ---------- */
  function onAsk(ev) {
    ev.preventDefault();
    const f = ev.target, F = C.ui.form, err = $('#askError');
    const name = f.name.value.trim(), org = f.org.value.trim(), msg = f.message.value.trim();
    f.name.classList.toggle('invalid', !name); f.message.classList.toggle('invalid', !msg);
    if (!name || !msg) { err.textContent = t(F.required); err.hidden = false; return; }
    err.hidden = true;
    const topic = t(F.topics[f.topic.value]);
    const W = F.waLabels || {};
    const text = `${t(F.waIntro)}\n\n*${t(W.name)}:* ${name}` + (org ? `\n*${t(W.organisation)}:* ${org}` : '') + `\n*${t(W.topic)}:* ${topic}\n\n${msg}`;
    window.open(`https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }

  /* ---------- Interactions ---------- */
  function setLang(l) {
    lang = l === 'ms' ? 'ms' : 'en'; store.set('lang', lang);
    renderAll();
  }

  function setTheme(next) {
    if (next) { document.documentElement.dataset.theme = next; store.set('theme', next); }
    const dark = document.documentElement.dataset.theme
      ? document.documentElement.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    $('#themeToggle').innerHTML = icon(dark ? 'sun' : 'moon');
    return dark;
  }

  let revealObs;
  function observeReveal() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach((el) => el.classList.add('in')); return; }
    revealObs = revealObs || new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } }), { rootMargin: '0px 0px -60px 0px', threshold: 0.05 });
    $$('.reveal:not(.in)').forEach((el) => revealObs.observe(el));
  }

  function activeNav() {
    const links = $$('.nav__links a');
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { links.forEach((a) => a.classList.remove('active')); map.get(e.target.id)?.classList.add('active'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => obs.observe(s));
  }

  function bindEvents() {
    $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
    $('#themeToggle').addEventListener('click', () => {
      const dark = setTheme(); setTheme(dark ? 'light' : 'dark');
    });
    const burger = $('#burger'), links = $('#navLinks');
    burger.innerHTML = icon('menu');
    const close = () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.innerHTML = icon('menu'); };
    burger.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open)); burger.innerHTML = icon(open ? 'close' : 'menu');
    });
    links.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); closeLightbox(); } });

    document.addEventListener('click', (e) => {
      if (e.target.closest('.js-vcf')) downloadVcf();
      const tab = e.target.closest('[data-filter]');
      if (tab) { ideaFilter = tab.dataset.filter; renderIdeas(); }
      const cp = e.target.closest('[data-copy]');
      if (cp) navigator.clipboard?.writeText(cp.dataset.copy).then(() => toast(t(C.ui.contact.copied)));
      const lb = e.target.closest('[data-lightbox]');
      if (lb) openLightbox(C.achievements[+lb.dataset.lightbox]);
    });
    $('#qrDownload').addEventListener('click', downloadQR);
    $('#ask').addEventListener('submit', onAsk);

    const box = $('#lightbox');
    box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.lightbox__close')) closeLightbox(); });
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => setTheme());
  }

  function openLightbox(a) {
    const box = $('#lightbox');
    $('img', box).src = a.image; $('img', box).alt = t(a.title);
    $('figcaption', box).textContent = `${t(a.title)} (${t(a.year)})`;
    box.hidden = false; $('.lightbox__close', box).focus();
  }
  function closeLightbox() { $('#lightbox').hidden = true; }

  function renderAll() {
    renderStatic(); renderHero(); renderAbout(); renderEducation(); renderCareer();
    renderAchievements(); renderContributions(); renderIdeas(); renderContact();
    observeReveal();
  }

  /* ---------- Newest first ----------
     Lists are shown latest year at the top, whatever order they have in
     content.json. For a range ("2020–2024") the later year counts and
     "Present" counts as now. Same year keeps the JSON order; no year goes last. */
  function yearOf(v) {
    const s = String((v && typeof v === 'object') ? (v.en ?? '') : (v ?? ''));
    if (/present|kini|sekarang/i.test(s)) return 9999;
    const ys = (s.match(/\d{4}/g) || []).map(Number);
    return ys.length ? Math.max(...ys) : 0;
  }
  function newestFirst(arr, get) {
    if (!Array.isArray(arr)) return arr;
    return arr.map((x, i) => [x, i])
      .sort((a, b) => (yearOf(get(b[0])) - yearOf(get(a[0]))) || (a[1] - b[1]))
      .map((p) => p[0]);
  }
  function sortContent() {
    const yr = (x) => x.year;
    const certYear = (c) => { const s = String((c && typeof c === 'object') ? (c.en ?? '') : c); const k = s.lastIndexOf(' · '); return k > -1 ? s.slice(k + 3, k + 7) : ''; };
    if (C.career) {
      C.career.positions = newestFirst(C.career.positions, (x) => x.period);
      C.career.initiatives = newestFirst(C.career.initiatives, yr);
    }
    if (C.education) {
      C.education.items = newestFirst(C.education.items, (x) => x.period);
      C.education.certifications = newestFirst(C.education.certifications, certYear);
    }
    C.achievements = newestFirst(C.achievements, yr);
    C.achievementsMore = newestFirst(C.achievementsMore, yr);
    if (C.ideas) C.ideas.items = newestFirst(C.ideas.items, yr);
  }

  /* ---------- Boot ---------- */
  async function init() {
    try {
      const res = await fetch(CONTENT_URL, { cache: 'no-cache' });
      if (!res.ok) throw new Error(res.status);
      C = await res.json();
      sortContent();
    } catch (err) {
      $('#main').innerHTML = `<div class="load-error"><h2>Content could not be loaded</h2>
        <p>Make sure <code>${CONTENT_URL}</code> exists and is valid JSON (check for a missing comma or quote).</p>
        <p>If you opened <code>index.html</code> directly from your computer, run a local server instead, for example: <code>python3 -m http.server</code>, then visit <code>http://localhost:8000</code>.</p></div>`;
      console.error(err); return;
    }
    const saved = store.get('lang');
    lang = saved || C.site.defaultLanguage || ((navigator.language || '').startsWith('ms') ? 'ms' : 'en');
    $('#year').textContent = new Date().getFullYear();
    bindEvents(); setTheme(); renderAll(); renderQR(); activeNav();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
