/*
 * Shared renderer for one workshop edition.
 * Each edition folder (e.g. 2027/) has index.html + data.js.
 * You normally only edit data.js. See README.md.
 */
function __render() {
  const W = window.WORKSHOP;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '');
  const hasItems = (a) => Array.isArray(a) && a.length > 0;
  const tba = (msg) => '<div class="tba-box">' + (msg || 'To be announced') + '</div>';
  const stagger = (i) => 'stagger-' + ((i % 4) + 1);
  // file paths in data.js are relative to the edition folder (e.g. 2027/)
  const P = (s) => /^(https?:|\/|data:|\.\.\/)/.test(s) ? s : (window.EDITION_BASE || '') + s;
  // never print a raw e-mail address (anti-crawling)
  const hideMail = (s) => String(s ?? '').replace(/@/g, ' [at] ');

  document.title = W.pageTitle || (W.year + ' ' + W.seriesName);
  $('navLogo').textContent = W.shortName;

  $('heroSubtitle').textContent = W.heroSubtitle;
  $('heroTitle').textContent = W.heroTitle;
  $('heroDescription').innerHTML = esc(W.heroDescription);
  $('heroDates').textContent = W.dates;
  $('heroLocation').textContent = W.location;

  $('overviewText').innerHTML = esc(W.overview);
  if (W.poster) $('overviewText').insertAdjacentHTML('afterend', '<div style="margin-top:2rem;"><a href="' + P(W.poster) + '" target="_blank" rel="noopener"><img src="' + P(W.poster) + '" alt="Poster" style="max-width:420px;width:100%;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.12);"></a></div>');

  if ($('timeline')) $('timeline').innerHTML = hasItems(W.importantDates) ? W.importantDates.map(d =>
    '<div class="timeline-item animate-on-scroll"><div class="timeline-date">' +
    '<div class="timeline-date-day">' + esc(d.day) + '</div><div class="timeline-date-month">' + esc(d.year) + '</div></div>' +
    '<div class="timeline-content"><h3>' + esc(d.title) + '</h3><p>' + esc(d.text) + '</p></div></div>').join('') : tba();

  const speakers = W.speakers || [];
  if (hasItems(speakers)) {
    $('speakersGrid').innerHTML = speakers.map((s, i) =>
      '<div class="speaker-card animate-on-scroll ' + stagger(i) + '">' +
      '<div class="speaker-name">' + esc(s.nameKo || s.nameEn) + '</div>' +
      (s.nameKo ? '<div class="speaker-name-en">' + esc(s.nameEn) + '</div>' : '') +
      '<div class="speaker-affiliation">' + esc(s.affiliation) + '</div>' +
      '<div class="speaker-title">' + esc(s.title || 'TBA') + '</div>' +
      (s.abstract ? '<button class="btn-abstract" onclick="openModal(\'modal-' + i + '\')">View Abstract</button>' : '') +
      '</div>').join('');
  } else {
    $('speakersGrid').outerHTML = tba('Invited speakers will be announced soon.');
  }
  $('modals').innerHTML = speakers.map((s, i) => !s.abstract ? '' :
    '<div class="modal-overlay" id="modal-' + i + '" onclick="closeModal(event)"><div class="modal-content" onclick="event.stopPropagation()">' +
    '<button class="modal-close" onclick="closeModalById(\'modal-' + i + '\')">&times;</button>' +
    '<div class="modal-speaker-name">' + esc(s.nameKo || s.nameEn) + '</div>' +
    (s.nameKo ? '<div class="modal-speaker-name-en">' + esc(s.nameEn) + '</div>' : '') +
    '<div class="modal-speaker-affiliation">' + esc(s.affiliation) + '</div>' +
    '<div class="modal-title">' + esc(s.title) + '</div>' +
    '<div class="modal-abstract">' + esc(s.abstract) + '</div></div></div>').join('');

  if (W.programBook) {
    $('programBook').innerHTML = '<a href="' + P(W.programBook) + '" download class="btn-primary" style="display:inline-flex;align-items:center;gap:0.5rem;text-decoration:none;">Download Program Book</a>';
  }
  if (W.programNote) $('programNote').textContent = W.programNote;
  const chairIdx = {};
  const chairClass = (c) => { if (!(c in chairIdx)) chairIdx[c] = Object.keys(chairIdx).length; return 'chair-c' + (chairIdx[c] % 6); };
  // Talk rows are clickable: a pop-up shows the title and abstract.
  // Info comes from the program item itself, or from the matching entry in "speakers" (same nameEn or nameKo).
  const talks = [];
  const findSpeaker = (name) => speakers.find(s => name && (s.nameEn === name || s.nameKo === name || (s.nameKo || '').replace(/\s*(교수님|박사님)$/, '') === name)) || {};
  const eventCell = (it) => {
    if (!it.speaker) return '<td class="schedule-event special">' + esc(it.event) + '</td>';
    const sp = findSpeaker(it.speaker);
    const id = talks.length;
    talks.push({ speaker: it.speaker, affiliation: it.affiliation || sp.affiliation, title: it.title || sp.title, abstract: it.abstract || sp.abstract, time: it.time, day: it.__day });
    return '<td class="schedule-event talk-cell" onclick="openModal(\'talk-' + id + '\')" title="Click for title and abstract"><strong>' + esc(it.speaker) + '</strong>' +
      (it.affiliation ? ' (' + esc(it.affiliation) + ')' : '') +
      ((it.title || sp.title) ? '<br>' + esc(it.title || sp.title) : '') +
      (it.tag ? '<br><span class="schedule-tag">' + esc(it.tag) + '</span>' : '') + '</td>';
  };
  $('programDays').innerHTML = hasItems(W.program) ? W.program.map(day => {
    let rows = '';
    day.blocks.forEach(b => {
      if (b.chair !== undefined && hasItems(b.items)) {
        const cls = chairClass(b.chair);
        b.items.forEach((it, j) => {
          it.__day = day.heading;
          rows += '<tr class="' + cls + '"><td class="schedule-time">' + esc(it.time) + '</td>' +
            (j === 0 ? '<td class="schedule-chair" rowspan="' + b.items.length + '">' + esc(b.chair) + '</td>' : '') + eventCell(it) + '</tr>';
        });
      } else {
        b.__day = day.heading;
        rows += '<tr><td class="schedule-time">' + esc(b.time) + '</td><td></td>' + eventCell(b) + '</tr>';
      }
    });
    return '<div style="margin-bottom:3rem;"><h3 class="day-heading">' + esc(day.heading) + '</h3>' +
      '<table class="schedule-table"><thead><tr class="schedule-header"><th>Time</th><th>Chair</th><th>Program</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }).join('') : tba('The program will be posted soon.');
  $('modals').insertAdjacentHTML('beforeend', talks.map((t, i) =>
    '<div class="modal-overlay" id="talk-' + i + '" onclick="closeModal(event)"><div class="modal-content" onclick="event.stopPropagation()">' +
    '<button class="modal-close" onclick="closeModalById(\'talk-' + i + '\')">&times;</button>' +
    '<div class="modal-speaker-name">' + esc(t.speaker) + '</div>' +
    (t.affiliation ? '<div class="modal-speaker-affiliation">' + esc(t.affiliation) + '</div>' : '') +
    '<div class="modal-speaker-name-en">' + esc(t.day) + ' &middot; ' + esc(t.time) + '</div>' +
    '<div class="modal-title">' + esc(t.title || 'Title: TBA') + '</div>' +
    '<div class="modal-abstract">' + esc(t.abstract || 'The abstract will be announced soon.') + '</div></div></div>').join(''));

  const photos = W.photos || [];
  window.__photos = photos.map(p => ({ src: P(p.src), caption: p.caption }));
  if (hasItems(photos)) {
    $('photoGallery').innerHTML = photos.map((p, i) =>
      '<div class="photo-item" onclick="openLightbox(' + i + ')"><img loading="lazy" src="' + P(p.src) + '" alt="' + esc(p.caption) + '">' +
      '<div class="photo-overlay"><div class="photo-caption">' + esc(p.caption) + '</div></div></div>').join('');
  } else {
    $('photos').style.display = 'none';
    document.querySelectorAll('a[href="#photos"]').forEach(a => (a.parentElement.tagName === 'LI' ? a.parentElement : a).remove());
  }

  const v = W.venue || {};
  $('venueContent').innerHTML = (v.nameKo ? '<div class="venue-name">' + esc(v.nameKo) + '</div>' : '') +
    (v.nameEn ? '<div class="venue-name" style="font-size:1.5rem;color:var(--text-secondary);margin-top:0.5rem;">' + esc(v.nameEn) + '</div>' : '') +
    (v.details || []).map(d => '<div class="venue-detail">' + esc(d) + '</div>').join('') +
    (v.mapEmbed ? '<div class="venue-map"><iframe src="' + v.mapEmbed + '" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe></div>' : '') +
    (v.mapUrl ? '<div class="venue-detail"><a href="' + v.mapUrl + '" target="_blank" rel="noopener" style="color:var(--color-accent);">Map</a></div>' : '') +
    (!v.nameKo && !v.nameEn ? '<div class="venue-detail">To be announced</div>' : '');

  const orgMail = (o) => o.email || ((W.contacts || []).find(c => c.name === o.nameKo || c.name === o.nameEn) || {}).email || '';
  $('organizersGrid').innerHTML = (W.organizers || []).map((o, i) =>
    '<div class="organizer-card animate-on-scroll ' + stagger(i) + '"><div class="organizer-name">' + esc(o.nameKo || o.nameEn) + '</div>' +
    (o.nameKo ? '<div class="organizer-name-en">' + esc(o.nameEn) + '</div>' : '') +
    '<div class="organizer-affiliation">' + esc(o.affiliation) + '</div>' +
    (orgMail(o) ? '<div class="organizer-email">' + hideMail(orgMail(o)) + '</div>' : '') + '</div>').join('');
  if (hasItems(W.attendants)) {
    $('organizersGrid').insertAdjacentHTML('afterend', '<div class="section-header" style="margin-top:3rem;"><h3 class="day-heading">Participants</h3>' +
      '<p class="section-subtitle">' + W.attendants.map(esc).join('<br>') + '</p></div>');
  }

  $('footerLogos').innerHTML = (W.logos || []).map(l => '<div class="footer-logo-item"><img src="' + P(l.src) + '" alt="' + esc(l.alt) + '"></div>').join('');
  if (W.sponsorText) $('footerSponsor').innerHTML = '<span class="sponsor-label">후원</span><span class="sponsor-list">' + esc(W.sponsorText) + '</span>';
  else $('footerSponsor').remove();
  $('footerCopyright').textContent = '© ' + W.year + ' ' + W.seriesName + '.';
  // Registration tab: attendance registration + abstract submission (two Google Forms)
  const R = W.registration || {};
  if ($('registrationContent')) {
    const forms = [
      R.form && { id: 'reg', label: '참석 신청 (Registration)', url: R.form,
        text: '강연자와 일반 참가자 모두 참석 신청을 해 주세요.<br>Speakers and participants, please register here.' },
      R.abstractForm && { id: 'abs', label: '초록 제출 (Abstract submission)', url: R.abstractForm,
        text: '강연자는 발표 제목과 초록을 여기에서 제출해 주세요. 수정이 필요하면 다시 제출하시면 됩니다.<br>Speakers, please submit your title and abstract here. To make changes, simply submit again.' }
    ].filter(Boolean);
    if (!forms.length) { $('registrationContent').innerHTML = tba('Registration will open soon.'); }
    else {
      $('registrationContent').innerHTML =
        (R.note ? '<p class="section-subtitle" style="text-align:center;margin-bottom:1.5rem;">' + esc(R.note) + '</p>' : '') +
        '<div class="reg-buttons" style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-bottom:1.25rem;">' +
        forms.map(f => '<button type="button" class="btn reg-btn" data-reg="' + f.id + '">' + f.label + '</button>').join('') + '</div>' +
        '<div id="regFrameWrap"></div>';
      const show = id => {
        const f = forms.find(x => x.id === id) || forms[0];
        document.querySelectorAll('.reg-btn').forEach(b => {
          const on = b.dataset.reg === f.id;
          b.classList.toggle('active', on);
          b.style.opacity = on ? '1' : '0.55';
        });
        $('regFrameWrap').innerHTML =
          '<p class="section-subtitle" style="text-align:center;margin-bottom:1rem;">' + f.text + '<br>' +
          '<a href="' + f.url + '" target="_blank" rel="noopener" style="color:var(--color-accent);font-size:0.9rem;">양식이 보이지 않으면 여기를 눌러 주세요 (Open the form)</a></p>' +
          '<iframe class="reg-frame" loading="lazy" src="' + f.url + (f.url.includes('?') ? '&' : '?') + 'embedded=true">Loading…</iframe>';
      };
      document.querySelectorAll('.reg-btn').forEach(b => b.addEventListener('click', () => show(b.dataset.reg)));
      show(forms[0].id);
    }
  }
}

/* ---------- approved talks from Google Sheet (published "Public" tab, CSV) ---------- */
function __csvParse(t) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
// submitted text is untrusted: escape HTML, keep line breaks (LaTeX $...$ still works)
function __h(s) { return String(s || '').trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\r?\n/g, '<br>'); }
(async function () {
  const W = window.WORKSHOP, R = W.registration || {};
  if (R.approvedCsv) {
    try {
      const text = await (await fetch(R.approvedCsv + (R.approvedCsv.includes('?') ? '&' : '?') + '_=' + Date.now())).text();
      const rows = __csvParse(text).slice(1);
      const slotMap = {};
      (W.program || []).forEach(d => d.blocks.forEach(b => (b.items || [b]).forEach(it => { if (it.slot) slotMap[it.slot] = it; })));
      W.speakers = W.speakers || [];
      rows.forEach(r => {
        const [en, ko, aff, title, abs, slot] = r;
        if (!en || !en.trim()) return;
        const sp = { nameEn: __h(en), nameKo: __h(ko), affiliation: __h(aff), title: __h(title), abstract: __h(abs) };
        const norm = x => String(x || '').toLowerCase().replace(/[\s.\-]+/g, '');
        const ex = W.speakers.find(s => norm(s.nameEn) === norm(sp.nameEn) || (sp.nameKo && s.nameKo && norm(s.nameKo) === norm(sp.nameKo)));
        if (ex) { ex.title = sp.title || ex.title; ex.abstract = sp.abstract || ex.abstract; ex.affiliation = ex.affiliation || sp.affiliation; ex.nameKo = ex.nameKo || sp.nameKo; sp.nameEn = ex.nameEn; }
        else W.speakers.push(sp);
        const it = slotMap[(slot || '').trim()];
        if (it) { it.speaker = sp.nameEn; it.affiliation = sp.affiliation; it.title = sp.title; it.abstract = sp.abstract; }
      });
    } catch (e) { console.warn('Could not load approved talks', e); }
  }
  __render();
  if (typeof showView === 'function') showView();
  // typeset LaTeX in titles (schedule, speaker cards) once MathJax is ready
  for (let i = 0; i < 40 && !(window.MathJax && MathJax.typesetPromise); i++) await new Promise(r => setTimeout(r, 250));
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise(['#programDays', '#speakersGrid'].map(s => document.querySelector(s)).filter(Boolean)).catch(() => {});
})();

/* ---------- interactions (same behavior as the 2026 site) ---------- */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 50);
});
function toggleMobileMenu() { document.getElementById('navLinks').classList.toggle('mobile-open'); }
const __observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.animation = 'fadeInUp 0.8s ease forwards'; } });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
document.querySelectorAll('.animate-on-scroll').forEach(el => __observer.observe(el));
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => document.getElementById('navLinks').classList.remove('mobile-open')));
/* ---------- tabs: Home (hero + about + organizers) / Dates / Speakers / Program / Photos / Venue ---------- */
const __views = ['home', 'speakers', 'program', 'registration', 'participants', 'photos', 'venue'];
function showView() {
  let v = (location.hash || '#home').slice(1);
  if (v === 'hero' || v === 'overview' || v === 'organizers') v = 'home';
  if (!__views.includes(v)) v = 'home';
  document.querySelectorAll('[data-views]').forEach(s => {
    const on = s.dataset.views.split(' ').includes(v);
    s.classList.toggle('view-hidden', !on);
    if (on) s.querySelectorAll('.animate-on-scroll').forEach(el => { el.style.opacity = '1'; });
  });
  document.body.classList.toggle('tab-view', v !== 'home');
  document.querySelectorAll('#navLinks a[data-view]').forEach(a => a.classList.toggle('active', a.dataset.view === v));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showView);
showView();

function openModal(id) {
  const m = document.getElementById(id); m.classList.add('active'); document.body.style.overflow = 'hidden';
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([m]);
}
function closeModal(event) { if (event.target.classList.contains('modal-overlay')) { event.target.classList.remove('active'); document.body.style.overflow = ''; } }
function closeModalById(id) { document.getElementById(id).classList.remove('active'); document.body.style.overflow = ''; }
let __photoIdx = 0;
function openLightbox(i) { __photoIdx = i; updateLightboxImage(); document.getElementById('photoLightbox').classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeLightbox(e) { if (e.target.classList.contains('lightbox')) closeLightboxForce(); }
function closeLightboxForce() { document.getElementById('photoLightbox').classList.remove('active'); document.body.style.overflow = ''; }
function changePhoto(d) { const n = window.__photos.length; __photoIdx = (__photoIdx + d + n) % n; updateLightboxImage(); }
function updateLightboxImage() { const p = window.__photos[__photoIdx]; document.getElementById('lightboxImage').src = p.src; document.getElementById('lightboxCaption').textContent = p.caption; }
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active')); closeLightboxForce(); document.body.style.overflow = ''; }
  if (document.getElementById('photoLightbox').classList.contains('active')) { if (e.key === 'ArrowLeft') changePhoto(-1); if (e.key === 'ArrowRight') changePhoto(1); }
});

/* ---------- participant list: organizers + invited speakers + everyone who registered (Google Sheet, Participants tab) ---------- */
(async function () {
  const el = document.getElementById('participantsContent');
  if (!el) return;
  const W = window.WORKSHOP || {}, R = W.registration || {};
  const norm = x => String(x || '').toLowerCase().replace(/<[^>]*>/g, '').replace(/[\s.\-]+/g, '');
  const engAff = a => { const parts = String(a || '').split(/<br\s*\/?>/i); return parts[parts.length - 1].trim(); };
  const ROLE = { org: '조직위 (Organizer)', spk: '강연자 (Speaker)', par: '참가자 (Participant)' };
  const list = [];
  const add = (en, ko, aff, role) => {
    en = String(en || '').trim(); ko = String(ko || '').trim();
    if (!en && !ko) return;
    if (list.some(p => (en && norm(p.en) === norm(en)) || (ko && p.ko && norm(p.ko) === norm(ko)))) return;
    list.push({ en, ko, aff: String(aff || '').trim(), role });
  };
  (W.organizers || []).forEach(o => add(o.nameEn, o.nameKo, engAff(o.affiliation), 'org'));
  const staticSpeakers = (W.speakers || []).slice();
  let rows = [];
  if (R.participantsCsv) {
    try {
      const text = await (await fetch(R.participantsCsv + (R.participantsCsv.includes('?') ? '&' : '?') + '_=' + Date.now())).text();
      rows = __csvParse(text).slice(1);
    } catch (e) { console.warn('Could not load participants', e); }
  }
  const isSpk = r => /강연자|speaker/i.test(r[3] || '');
  staticSpeakers.forEach(s => add(s.nameEn, s.nameKo, engAff(s.affiliation), 'spk'));
  rows.filter(isSpk).forEach(r => add(r[0], r[1], r[2], 'spk'));
  rows.filter(r => !isSpk(r)).forEach(r => add(r[0], r[1], r[2], 'par'));
  if (!list.length) { el.innerHTML = '<p class="section-subtitle" style="text-align:center;">아직 등록된 참가자가 없습니다.<br>No participants registered yet.</p>'; return; }
  el.innerHTML = '<p class="section-subtitle" style="text-align:center;margin-bottom:1.5rem;">참석자 ' + list.length + '명 (Participants: ' + list.length + ')</p>' +
    '<table class="participants-table"><thead><tr><th>#</th><th>Name</th><th>Affiliation</th><th>Role</th></tr></thead><tbody>' +
    list.map((p, i) => '<tr><td>' + (i + 1) + '</td><td>' + __h(p.ko ? p.ko + ' (' + p.en + ')' : p.en) + '</td><td>' + __h(p.aff) + '</td><td>' + ROLE[p.role] + '</td></tr>').join('') +
    '</tbody></table>';
})();
