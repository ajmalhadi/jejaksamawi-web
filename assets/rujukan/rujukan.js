// Rujukan tab: one picture door per group of sources. Used by index.html, which builds the list of
// works (REFS) from the live data and hands it over here; this file only draws it and reacts to taps.
// Classes start with "rj-". After any change here or in rujukan.css, raise ?v= in index.html.
// gambar.json holds the pictures inside the doors (files in karya/), keyed by the work's own text: one for every
// surah and Bible book, and for the most cited works. After any change to it, raise PICS_AT below.
window.RujukanPintu = ctx => {
  const { esc, outLink, citer, regions, kinds, books } = ctx;
  const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
  const NEW_TESTAMENT = books.indexOf('Matius'), DEUTERO = books.indexOf('Tobit');
  // unit = what one item is called; pic = title of the picture; by = corner credit; src = page of the picture.
  // Every picture is public domain or CC0, except the scan for "muzium" (CC BY-SA 4.0, cropped).
  const ART = {
    quran: { unit: 'surah', pic: 'Folio Quran Biru, abad ke-9 hingga ke-10', by: 'Folio Quran Biru, abad ke-9–10 · The Met', src: 'https://www.metmuseum.org/art/collection/search/454662' },
    hadis: { pic: 'Masjid Nabawi di Madinah, cetakan pelukis India, 1900-an', by: 'Cetakan India, 1900-an · Wellcome Collection', src: 'https://wellcomecollection.org/works/hnvhvyp9' },
    bible: { unit: 'kitab', pic: 'St. Jerome, penterjemah Bible, di bilik kerjanya, 1514', by: 'Albrecht Dürer, 1514 · Cleveland Museum of Art', src: 'https://www.clevelandart.org/art/1972.29' },
    yahudi: { pic: 'Bahagian dalam Segog Portugis di Amsterdam, 1680', by: 'Emanuel de Witte, 1680 · Rijksmuseum', src: 'https://www.rijksmuseum.nl/en/collection/object/Interior-of-the-Portuguese-Synagogue-in-Amsterdam--7b93187abf920f79ed68677006c0d042' },
    klasik: { pic: 'Para ilmuwan di perpustakaan, Maqamat al-Hariri, 1237', by: 'Yahya al-Wasiti, 1237 · BnF', src: COMMONS + 'Maqamat_hariri.jpg' },
    kuno: { pic: 'Serambi Kuil Philae yang dipenuhi ukiran hieroglif, 1847', by: 'L. Haghe / David Roberts, 1847 · Cleveland Museum of Art', src: 'https://www.clevelandart.org/art/2012.177' },
    kronik: { pic: 'Penangkapan Pangeran Diponegoro, 1857', by: 'Raden Saleh, 1857 · Gedung Agung, Yogyakarta', src: COMMONS + 'Raden_Saleh_-_Diponegoro_arrest.jpg' },
    muzium: { pic: 'Menurunkan patung lembu bersayap di Nimrud, buku Layard, 1849 (imbasan dipotong)', by: 'Buku Layard, 1849 · imbasan Alemazzi, CC BY-SA 4.0', src: COMMONS + 'Lamassu_Nimrud_Layard_1849_(2).jpg' },
    akademik: { pic: 'Ahli geografi, 1669', by: 'Johannes Vermeer, 1669 · Städel Museum', src: COMMONS + 'J._VERMEER_-_El_ge%C3%B3grafo_(Museo_St%C3%A4del,_Fr%C3%A1ncfort_del_Meno,_1669).jpg' },
    sains: { pic: 'Louis Pasteur di makmalnya, 1885', by: 'Albert Edelfelt, 1885 · Musée d’Orsay', src: COMMONS + 'Albert_Edelfelt_-_Louis_Pasteur_-_1885.jpg' },
    am: { pic: 'Bilik koleksi alam semula jadi Ferrante Imperato di Naples, 1599', by: 'Ferrante Imperato, 1599 · Wellcome Collection', src: 'https://wellcomecollection.org/works/nrpscjus' },
    rasmi: { pic: 'Pengesahan Perjanjian Münster, 1648', by: 'Gerard ter Borch, 1648 · National Gallery, London', src: COMMONS + 'Westfaelischer_Friede_in_Muenster_(Gerard_Terborch_1648).jpg' },
    lain: { pic: 'Buku-buku di atas meja, 1628', by: 'Jan Davidsz. de Heem, 1628 · Mauritshuis', src: COMMONS + 'Jan_Davidszoon_de_Heem_-_Still-Life_of_Books.JPG' }
  };
  const PICS_AT = '/assets/rujukan/gambar.json?v=1';
  const TOP = 6, PAGE = 24, HITS = 6, CITES = 12, CITES_MORE = 60;
  const KIND_ORDER = Object.keys(kinds), OTHER_TABS = ['bahasa', 'bangsa'];

  const $ = id => document.getElementById(id);
  const tab = $('tab-rujukan'), view = $('refgroups'), head = $('refhead'), query = $('refq'), region = $('refreg');
  const num = n => n.toLocaleString('en-US');
  // door = open group; open = the open work; focus = the card a "Lihat dalam Rujukan" link came from;
  // back = where the list of doors was scrolled to; at = where the reader was before opening a card.
  const S = { door: '', q: '', reg: '', sort: 'banyak', shown: PAGE, open: null, cites: CITES, focus: null, full: '', back: 0, at: 0 };
  let groups = [], works = [];
  // k = file; ctx = the part of the surah or book it shows; pic = title of the picture; by = corner credit; lic = licence.
  let pics = null, asked = false;
  // Verse numbers stay on one line: "ayat 7–12" never breaks in the middle.
  const whole = s => s.replace(/ayat (?=\d)/, 'ayat\u00a0').replace(/–/g, '\u2060–\u2060');
  const picOf = w => pics && Object.hasOwn(pics, w.text) ? pics[w.text] : null;

  const group = k => groups.find(g => g.k === k);
  const unit = k => (ART[k] || ART.lain).unit || 'karya';
  const hl = s => { const e = esc(s), q = S.q && esc(S.q); if (!q) return e; const i = e.toLowerCase().indexOf(q); return i < 0 ? e : e.slice(0, i) + '<mark>' + e.slice(i, i + q.length) + '</mark>' + e.slice(i + q.length); };
  const match = w => (!S.reg || w.regs.has(S.reg)) && (!S.q || w.hay.includes(S.q));
  const inDoor = k => { const g = group(k); return g ? g.items.filter(match) : []; };
  const byUse = (a, b) => b.ids.size - a.ids.size || a.no - b.no;
  const cite = (src, pic, by) => `<a class="kb-credit" href="${esc(src)}" target="_blank" rel="noopener" title="${esc(pic)}">${esc(by)}</a>`;
  const credit = k => { const a = ART[k] || ART.lain; return cite(a.src, a.pic, a.by); };
  const picture = (k, big) => { const f = '/assets/rujukan/' + (ART[k] ? k : 'lain'); return `<img src="${f}${big ? '' : '-s'}.webp" alt="" loading="lazy" decoding="async">`; };

  function whoCites(w) {
    const n = {}; w.ids.forEach(i => { const k = citer(i).kind; n[k] = (n[k] || 0) + 1; });
    return KIND_ORDER.filter(k => n[k]).map(k => num(n[k]) + ' ' + kinds[k]).join(', ');
  }
  // Cards that cite a work: the card a link came from first, then search hits, then figures, languages and peoples by name.
  function citers(w) {
    const hit = i => S.q && (citer(i).n.toLowerCase().includes(S.q) || [...w.by.get(i)].some(l => l.toLowerCase().includes(S.q)));
    const rank = i => i === S.focus ? 0 : hit(i) ? 1 : 2, kind = i => KIND_ORDER.indexOf(citer(i).kind);
    return [...w.ids].map(i => [rank(i), kind(i), citer(i).n, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2].localeCompare(b[2])).map(x => x[3]);
  }
  const safe = u => /^https?:\/\//.test(u || '') ? u : '';
  function citeItem(w, i) {
    // A locator with an address opens that exact place; a citation without a locator gets a link of its own.
    const c = citer(i), locs = [...w.by.get(i)], at = l => w.urls && safe(w.urls.get(i + '\n' + l));
    const place = l => at(l) ? outLink(at(l), hl(l)) : hl(l), entry = at('') ? outLink(at(''), 'Buka sumber') : '';
    return `<li${i === S.focus ? ' class="rj-hit"' : ''}><button type="button" class="rj-card${c.kind === 't' ? '' : ' rj-ext'}" data-card="${esc(i)}">${hl(c.n)}</button>${locs.length || entry ? ` <span>— ${[...locs.map(place), entry].filter(Boolean).join(' · ')}</span>` : ''}</li>`;
  }
  const year = w => w.year ? ` <span class="rj-wy">(${hl(w.year)})</span>` : '';
  function panel(w) {
    const all = citers(w), left = all.length - S.cites;
    return `<li class="rj-pan" id="rj-pan${w.no}"><h4>${hl(w.text)}${year(w)}</h4>
      <p class="rj-pn">R${w.no} · Dipetik dalam ${whoCites(w)}${safe(w.url) ? ` · ${outLink(w.url, w.cat ? 'Lihat katalog' : 'Buka sumber')}` : ''}</p>
      <ul class="rj-cites">${all.slice(0, S.cites).map(i => citeItem(w, i)).join('')}</ul>
      ${left > 0 ? `<button type="button" class="rj-more" data-cites>Tunjuk ${num(Math.min(left, CITES_MORE))} lagi${left > CITES_MORE ? ` daripada ${num(left)}` : ''}</button>` : ''}</li>`;
  }
  function work(w, cls) {
    const open = S.open === w, tile = cls === 'tiles', p = cls === 'list' ? null : picOf(w); let name = hl(w.text), order = '';
    if (tile && w.type === 'quran') { const m = w.text.match(/^QS (.*) \((\d+)\)$/); if (m) { name = hl(m[1]); order = `Surah ${m[2]}`; } }
    const use = `${num(w.ids.size)} kad`, img = p && `<img src="/assets/rujukan/karya/${p.k}.webp" alt="" loading="lazy" decoding="async">`;
    const foot = p && tile ? `<span class="rj-wn">${use}${order && `<span class="rj-wo"> · ${order}</span>`}</span><span class="rj-wc">${esc(whole(p.ctx))}</span>`
      : `${order && `<span class="rj-wo">${order}</span>`}<span class="rj-wn">${use}</span>`;
    return `<li${p ? ' class="rj-wp"' : ''}><button type="button" class="rj-wk" data-no="${w.no}" aria-expanded="${open}"${open ? ` aria-controls="rj-pan${w.no}"` : ''}>${p ? img + '<span class="rj-wb">' : ''}<span class="rj-wr">R${w.no}</span><span class="rj-wt">${name}${year(w)}</span>${foot}${p ? '</span>' : ''}</button>${p ? cite(p.src, `${p.pic} (${p.lic})`, p.by) : ''}</li>${open ? panel(w) : ''}`;
  }
  const list = (items, cls) => `<ul class="rj-${cls}${pics && cls === 'tiles' ? ' rj-pics' : ''}">${items.map(w => work(w, cls)).join('')}</ul>`;

  function viewDoors() {
    return `<div class="rj-doors">${groups.map(g => { const n = inDoor(g.k).length;
      return `<div class="rj-dw rj-k-${g.k}${n ? '' : ' rj-none'}"><button type="button" class="rj-door" data-door="${g.k}"${n ? '' : ' disabled'}>${picture(g.k)}<span class="rj-dt"><span class="rj-dn">${n ? `${num(n)} ${unit(g.k)}` : 'Tiada dalam tapisan ini'}</span><b>${esc(g.t)}</b><span class="rj-dd">${esc(g.d)}</span></span></button>${credit(g.k)}</div>`; }).join('')}</div>`;
  }
  function viewDoor(k) {
    const items = inDoor(k);
    if (!items.length) return '<p class="rj-note">Tiada sumber dalam tapisan ini. Pilih “Semua tamadun” untuk melihat semula semuanya.</p>';
    if (k === 'quran') return list(items, 'tiles');
    if (k === 'bible') {
      const extra = w => w.order >= DEUTERO && w.order < NEW_TESTAMENT;
      return [['Perjanjian Lama', w => w.order < DEUTERO], ['Kitab deuterokanonika', extra], ['Perjanjian Baru', w => w.order >= NEW_TESTAMENT]]
        .map(([t, f]) => [t, items.filter(f)]).filter(x => x[1].length).map(([t, l]) => `<h3 class="rj-lsub">${t}</h3>${list(l, 'tiles')}`).join('');
    }
    // The most cited works stand on top as cards: those with a picture, the others stay in the list.
    const most = S.sort === 'banyak', sorted = most ? [...items].sort(byUse) : items, first = most ? sorted.slice(0, TOP) : [];
    const top = pics ? first.filter(picOf) : items.length > TOP + 3 ? first : [], split = top.length > 0;
    const rest = sorted.filter(w => !top.includes(w)), cut = rest.slice(0, S.shown), left = rest.length - cut.length;
    const sort = `<select class="rsort" id="rj-sort" aria-label="Susunan"><option value="banyak"${most ? ' selected' : ''}>Susun: paling banyak dipetik</option><option value="abjad"${most ? '' : ' selected'}>Susun: abjad</option></select>`;
    return `<div class="rj-ltop"><h3>${split ? 'Paling banyak dipetik' : 'Semua karya'}</h3>${sort}</div>${split ? list(top, 'top') + '<h3 class="rj-lsub">Karya lain</h3>' : ''}${list(cut, 'list')}
      ${left ? `<button type="button" class="rj-more" data-more>Tunjuk ${Math.min(left, PAGE)} lagi daripada ${num(left)}</button>` : ''}`;
  }
  // Inside a door its own heading takes the place of the tab banner.
  function doorHead(k) {
    const g = group(k);
    return `<button type="button" class="rj-back" data-back><span aria-hidden="true">←</span> Semua pintu</button>
      <header class="rj-ghead rj-g-${k}">${picture(k, true)}<div class="rj-gt"><h2 tabindex="-1">${esc(g.t)}</h2><p>${num(inDoor(k).length)} ${unit(k)}. ${esc(g.d)}.</p></div>${credit(k)}</header>`;
  }
  function viewSearch() {
    return groups.map(g => { const items = inDoor(g.k).sort(byUse); if (!items.length) return '';
      const cut = S.full === g.k ? items : items.slice(0, HITS), left = items.length - cut.length;
      return `<div class="rj-rs"><button type="button" class="rj-strip rj-s-${g.k}" data-door="${g.k}">${picture(g.k)}<b>${esc(g.t)}</b><span>${num(items.length)}</span></button>${list(cut, 'list')}
        ${left ? `<button type="button" class="rj-more" data-full="${g.k}">Tunjuk ${num(left)} lagi</button>` : ''}</div>`; }).join('')
      || '<p class="rj-note">Tiada sumber yang sepadan. Cuba ejaan lain, atau pilih “Semua tamadun” pada tapisan.</p>';
  }

  function render() {
    const inside = !S.q && !!S.door;
    view.innerHTML = S.q ? viewSearch() : S.door ? viewDoor(S.door) : viewDoors();
    head.innerHTML = inside ? doorHead(S.door) : '';
    tab.querySelector('.kb-banner').hidden = inside;
    const n = (inside ? inDoor(S.door) : works.filter(match)).length;
    $('refcount').textContent = S.q || (S.reg && !inside) ? `${num(n)} padanan` : `${num(n)} rujukan`;
  }
  // The civilisation filter: one menu, civilisations first, then the sources of the two other tabs.
  function menu() {
    const rows = regions.map(r => ({ ...r, c: works.filter(w => w.regs.has(r.k)).length })).filter(r => r.c), other = r => OTHER_TABS.includes(r.k);
    const opt = r => `<option value="${r.k}"${S.reg === r.k ? ' selected' : ''}>${esc(r.t)} (${num(r.c)})</option>`;
    const part = (t, l) => l.length ? `<optgroup label="${t}">${l.map(opt).join('')}</optgroup>` : '';
    region.innerHTML = '<option value="">Semua tamadun</option>' + part('Tamadun', rows.filter(r => !other(r))) + part('Tab lain', rows.filter(other));
    region.classList.toggle('on', !!S.reg);
  }

  const closeWork = () => { S.open = null; S.cites = CITES; S.focus = null; };
  const into = (el, block) => { if (el && el.scrollIntoView) el.scrollIntoView({ block }); };
  const focus = el => { if (el) el.focus({ preventScroll: true }); };
  const button = w => view.querySelector(`.rj-wk[data-no="${w.no}"]`);
  // Each door has its own address (#rujukan-kuno), so Back returns to all doors and a door can be shared.
  const setAddress = (how, state) => { try { history[how](state, '', '#rujukan' + (S.door ? '-' + S.door : '')); } catch (e) { /* the tab works without it */ } };
  function setDoor(k) { closeWork(); S.door = k; S.q = ''; query.value = ''; S.shown = PAGE; S.full = ''; render(); }
  function openDoor(k, push) {
    if (!S.door && !S.q) S.back = window.scrollY;
    setDoor(k); if (push) setAddress('pushState', { rj: 1 });
    focus(head.querySelector('h2')); into(head.querySelector('.rj-back'), 'start');
  }
  function closeDoor() {
    const k = S.door; setDoor('');
    window.scrollTo(0, S.back); focus(view.querySelector(`[data-door="${k}"]`));
  }
  function goBack() {
    if (history.state && history.state.rj) { history.back(); return; }   // index.html then calls show('')
    closeDoor(); setAddress('replaceState', null);
  }

  tab.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !tab.contains(b)) return; const d = b.dataset;
    if (d.door) openDoor(d.door, true);
    else if ('back' in d) goBack();
    else if (d.no) {
      const w = works.find(x => x.no === +d.no), same = S.open === w; closeWork(); if (!same) S.open = w; render();
      focus(button(w)); if (!same) into(button(w), 'nearest');
    }
    else if (d.card) { S.at = window.scrollY; api.leave(); ctx.open(d.card); }
    else if ('cites' in d) { const from = S.cites; S.cites += CITES_MORE; render(); focus(view.querySelectorAll('.rj-card')[from]); }
    else if ('more' in d) { const from = S.shown; S.shown += PAGE; render(); focus(view.querySelectorAll('.rj-list .rj-wk')[from]); }
    else if (d.full) { S.full = d.full; render(); }
  });
  query.addEventListener('input', () => { S.q = query.value.trim().toLowerCase(); S.full = ''; closeWork(); render(); });
  tab.addEventListener('change', e => {
    if (e.target === region) { S.reg = region.value; closeWork(); S.shown = PAGE; region.classList.toggle('on', !!S.reg); render(); }
    if (e.target.id === 'rj-sort') { S.sort = e.target.value; S.shown = PAGE; closeWork(); render(); focus($('rj-sort')); }
  });

  // The pictures come after the list. If a door is already open, draw it again and keep the reader's place.
  function loadPics() {
    if (asked) return; asked = true;
    fetch(PICS_AT).then(r => r.ok ? r.json() : null).then(p => {
      if (!p) return;
      pics = p; if (!S.door || S.q) return;
      const a = document.activeElement, no = view.contains(a) && a.dataset.no, title = head.contains(a);
      render(); focus(no ? view.querySelector(`.rj-wk[data-no="${no}"]`) : title ? head.querySelector('h2') : null);
      if (S.open) into($('rj-pan' + S.open.no), 'nearest');
    }).catch(() => { /* the tab works without them */ });
  }

  const api = {
    // New data: draw again and keep the reader's place (work numbers may have changed).
    refresh(list) {
      groups = list; works = list.flatMap(g => g.items);
      works.forEach(w => { w.hay = (w.text + ' ' + (w.year || '') + ' ' + w.locstr + ' ' + w.names).toLowerCase(); });
      const o = S.open; if (o) S.open = works.find(w => w.type === o.type && w.text === o.text && w.sid === o.sid) || null;
      if (S.door && !group(S.door)) S.door = '';
      menu(); render(); loadPics();
    },
    // Called for #rujukan and #rujukan-<door>, and by Back and Forward.
    show(k) {
      if (!group(k)) k = '';
      if (k === S.door) { window.scrollTo(0, S.at); return; }
      if (k) openDoor(k, false); else closeDoor();
    },
    // The tab was chosen from the menu: a second press on it returns to all doors.
    arrive(already) { if (already && S.door) { S.back = 0; closeDoor(); } if (S.door) setAddress('replaceState', null); },
    // From this tab to a card, or from a card to this tab: keep an entry for Back to return to.
    leave() { try { history.pushState(history.state, '', location.href); } catch (e) { /* Back then skips one step */ } },
    // From a card's "Lihat dalam Rujukan" link: open the right door and the work, with that card marked.
    jump(w, card, text) {
      S.reg = ''; S.sort = 'banyak'; menu();
      if (!w) { setDoor(''); query.value = text; S.q = text.trim().toLowerCase(); render(); setAddress('replaceState', null); return; }
      setDoor(w.type); setAddress('replaceState', null); S.back = 0; S.open = w; S.focus = card || null;
      S.shown = Math.max(PAGE, Math.ceil((inDoor(w.type).sort(byUse).indexOf(w) + 1) / PAGE) * PAGE); render();
      focus(button(w)); into($('rj-pan' + w.no), 'center');
    }
  };
  return api;
};
