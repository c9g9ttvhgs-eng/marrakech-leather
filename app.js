/* How the page works: language, currency, booking, basket and WhatsApp.
   Prices, hours, days and pictures are in data.js. Words are in texts.js. */
(() => {
  'use strict';
  const D = window.SHOP, T = window.TEXTS;
  const LOCALE = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES' };
  const SIGN = { EUR: '€', USD: '$', GBP: '£', MAD: 'MAD' };
  const LIST = { trip: D.trips, pack: D.packages, ride: D.rides, bag: D.bags };
  const NB = '\u00a0';
  const calm = matchMedia('(prefers-reduced-motion:reduce)');

  const $ = id => document.getElementById(id);
  const all = q => [...document.querySelectorAll(q)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const oneOf = (ok, ...tries) => tries.find(x => ok.includes(x));
  const find = (kind, id) => (LIST[kind] || []).find(x => x.id === id);

  // Kept in the visitor's own browser. The page works without it.
  const memory = (where, key, value) => {
    try {
      if (value === undefined) return JSON.parse(window[where].getItem(key));
      window[where].setItem(key, JSON.stringify(value));
    } catch (e) { /* private window, or storage switched off */ }
    return null;
  };

  /* Days are plain text, 2027-01-14, so no time zone can move them. */
  const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  const dayOf = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = new Date();
  const first = iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + D.daysAhead));
  const isFull = (s, x) => D.fullDays.includes(s) || (x.fullDays || []).includes(s);

  /* What the visitor has chosen */
  const asked = new URLSearchParams(location.search);
  let lang = oneOf(Object.keys(T), asked.get('lang'), memory('localStorage', 'ml-lang'),
    ...(navigator.languages || []).map(l => l.slice(0, 2))) || 'en';
  let picked = oneOf(Object.keys(SIGN), asked.get('cur'), memory('localStorage', 'ml-cur'));
  let now = { kind: 'trip', id: D.trips[0].id, day: '', hour: '', n: 2, place: '' };
  let month = dayOf(first.slice(0, 8) + '01');
  let basket = [].concat(memory('localStorage', 'ml-basket') || [])
    .filter(l => l && find(l.kind, l.id) && l.n > 0 && (l.kind === 'bag' || l.day >= first));
  const shown = {}; // the photo on view for each bag

  /* Words, days and money in the visitor's language */
  const t = (key, put = {}) => (T[lang][key] ?? T.en[key] ?? key).replace(/\{(\w+)\}/g, (m, k) => put[k] ?? m);
  const say = x => typeof x === 'string' ? x : x?.[lang] ?? x?.en ?? '';
  const cur = () => picked || D.firstCurrency[lang];
  const number = n => n.toLocaleString(LOCALE[lang], { maximumFractionDigits: 0 }).replace(/\u202f/g, NB);
  const money = n => cur() === 'MAD' ? number(n) + NB + 'MAD'
    : lang === 'en' ? SIGN[cur()] + number(n) : number(n) + NB + SIGN[cur()];
  const big = n => money(n).replace(`${NB}MAD`, `<small>${NB}MAD</small>`);
  const longDay = (s, year) => cap(dayOf(s).toLocaleDateString(LOCALE[lang],
    { weekday: 'long', day: 'numeric', month: 'long', ...(year && { year: 'numeric' }) }));
  const people = n => n === 1 ? t('person1') : t('personN', { n });
  const cost = l => find(l.kind, l.id).price[cur()] * (l.kind === 'ride' ? 1 : l.n);
  const total = () => basket.reduce((sum, l) => sum + cost(l), 0);
  const pieces = () => basket.reduce((sum, l) => sum + (l.kind === 'bag' ? l.n : 1), 0);
  const whatsapp = text => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(text)}`;

  /* The order, as it arrives in WhatsApp */
  const message = () => {
    const parts = basket.map((l, i) => {
      const x = find(l.kind, l.id), one = money(x.price[cur()]);
      if (l.kind === 'bag') return [
        `*${i + 1}. ${say(x.name)}* (${t('msgBag')})`,
        `${t('msgQuantity')}: ${l.n}`,
        `${t('msgPrice')}: ${l.n > 1 ? `${l.n} x ${one} = ` : ''}${money(cost(l))}`
      ];
      return [
        `*${i + 1}. ${say(x.name)}*${l.kind === 'pack' ? ` (${t('msgPackage')})` : ''}`,
        `${t(x.trips ? 'msgFirstDay' : 'msgDay')}: ${longDay(l.day, true)}`,
        `${t('msgHour')}: ${l.hour}`,
        `${t('msgPeople')}: ${l.n}`,
        `${t(x.place === 'to' ? 'msgDropoff' : 'msgPickup')}: ${l.place || t('msgLater')}`,
        `${t('msgPrice')}: ${l.kind === 'ride' ? `${one} ${t('perCar')}` : `${l.n > 1 ? `${l.n} x ${one} = ` : ''}${money(cost(l))}`}`
      ];
    });
    const bags = basket.some(l => l.kind === 'bag');
    return [
      t('msgOrder'),
      ...parts.map(p => p.join('\n')),
      `*${t('total')}: ${money(total())}*` + (bags ? `\n${t('msgShipping')}` : ''),
      `${t('msgName')}: ${$('who').value.trim()}` + (bags ? `\n${t('msgAddress')}: ${$('address').value.trim()}` : '')
    ].join('\n\n').replace(/\u00a0/g, ' ');
  };

  /* Drawing the page */
  const cross = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const bookButton = (key, name) => `<button type="button" class="pill" data-book="${key}" aria-label="${esc(`${t('book')}: ${name}`)}">${t('book')}</button>`;

  // Draws again without losing the keyboard's place.
  const redraw = draw => {
    const key = document.activeElement?.dataset?.key;
    draw();
    if (key) document.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
  };

  const drawWords = () => {
    document.documentElement.lang = lang;
    document.title = t('title');
    all('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    all('[data-al]').forEach(e => e.setAttribute('aria-label', t(e.dataset.al)));
    all('[data-alt]').forEach(e => { e.alt = t(e.dataset.alt); });
    all('[data-lang]').forEach(e => e.setAttribute('aria-pressed', e.dataset.lang === lang));
    all('[data-cur]').forEach(e => e.setAttribute('aria-pressed', e.dataset.cur === cur()));
    $('custom').href = whatsapp(t('msgCustom'));
    $('hello').href = $('phone').href = whatsapp(t('msgHello'));
    $('phone').textContent = `WhatsApp ${D.phone}`;
    $('map').href = D.map;
  };

  const drawOffers = () => {
    $('tripList').innerHTML = D.trips.map(x => `<article>
      <img src="${x.photo}" alt="${esc(say(x.alt))}" width="840" height="700">
      <h3>${say(x.name)}</h3>
      <p>${say(x.line)}</p>
      <p class="mut small">${t(x.length)}, ${x.km}${NB}km</p>
      <p class="price">${big(x.price[cur()])}</p>
      <p class="mut small per">${t('perPerson')}</p>
      ${bookButton(`trip:${x.id}`, say(x.name))}</article>`).join('');

    $('packList').innerHTML = D.packages.map(x => {
      const apart = (x.trips || []).reduce((sum, id) => sum + find('trip', id).price[cur()], 0);
      return `<li><div><h3>${say(x.name)}</h3><p>${say(x.line)}</p>${apart > x.price[cur()]
        ? `<p class="mut small">${t('apart', { p: money(apart) })}</p>` : ''}</div>
        <div class="cost"><p class="price">${big(x.price[cur()])}</p><p class="mut small">${t('perPerson')}</p></div>
        ${bookButton(`pack:${x.id}`, say(x.name))}</li>`;
    }).join('');

    $('rideList').innerHTML = D.rides.map(x => `<li><span>${say(x.name)}</span>
      <span class="num">${big(x.price[cur()])}</span>${bookButton(`ride:${x.id}`, say(x.name))}</li>`).join('');
  };

  const drawBags = () => {
    $('bagList').innerHTML = D.bags.map(x => {
      const i = shown[x.id] || 0, name = say(x.name), p = x.photos[i];
      return `<article><div class="shot"><img src="${p.src}" alt="${esc(t('photoOf', { name, n: i + 1 }))}"${p.cut ? ' class="cut"' : ''}></div>
        <div class="thumbs">${x.photos.map((q, n) => `<button type="button" data-shot="${x.id}:${n}" data-key="shot${x.id}${n}" aria-pressed="${n === i}" aria-label="${esc(t('photoOf', { name, n: n + 1 }))}"><img src="${q.src}" alt=""></button>`).join('')}</div>
        <h3>${name}</h3><p>${say(x.line)}</p><p class="price">${big(x.price[cur()])}</p>
        <button type="button" class="pill" data-bag="${x.id}" data-key="bag${x.id}">${t('add')}</button></article>`;
    }).join('');
  };

  const drawDays = x => {
    const y = month.getFullYear(), m = month.getMonth();
    $('monthName').textContent = cap(month.toLocaleDateString(LOCALE[lang], { month: 'long', year: 'numeric' }));
    document.querySelector('[data-month="-1"]').disabled = iso(month) <= first;
    document.querySelector('[data-month="1"]').disabled = month > new Date(today.getFullYear() + 1, today.getMonth() - 1, 1);
    let html = '';
    for (let i = 1; i < 8; i++) { // 1 January 2024 was a Monday
      html += `<span aria-hidden="true">${cap(new Date(2024, 0, i).toLocaleDateString(LOCALE[lang], { weekday: 'short' }).slice(0, 2))}</span>`;
    }
    html += '<span></span>'.repeat((month.getDay() + 6) % 7);
    for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
      const s = iso(new Date(y, m, d)), past = s < first, full = !past && isFull(s, x);
      html += `<button type="button" data-day="${s}" data-key="${s}"${full ? ' class="full"' : ''}${past || full ? ' disabled' : ''}
        aria-pressed="${s === now.day}" aria-label="${esc(longDay(s) + (full ? `, ${t('fullDay')}` : ''))}">${d}</button>`;
    }
    $('days').innerHTML = html;
    $('fullNote').hidden = !D.fullDays.length && !(x.fullDays || []).length;
  };

  const drawBooking = () => {
    const x = find(now.kind, now.id), ride = now.kind === 'ride';
    $('bookName').textContent = say(x.name);
    $('bookNote').textContent = say(x.note);
    $('bookNote').hidden = !x.note;
    drawDays(x);
    $('hours').hidden = ride;
    $('clock').hidden = !ride;
    if (ride) {
      let list = '<option value="">--:--</option>';
      for (let i = 0; i < 48; i++) {
        const h = `${String(i >> 1).padStart(2, '0')}:${i % 2 ? '30' : '00'}`;
        list += `<option${h === now.hour ? ' selected' : ''}>${h}</option>`;
      }
      $('clock').innerHTML = list;
    } else {
      $('hours').innerHTML = x.hours.map(h => `<button type="button" class="pill" data-hour="${h}" data-key="h${h}" aria-pressed="${h === now.hour}">${h}</button>`).join('');
    }
    $('people').textContent = now.n;
    document.querySelector('[data-people="-1"]').disabled = now.n <= 1;
    document.querySelector('[data-people="1"]').disabled = now.n >= (ride ? D.maxPeopleInCar : 20);
    $('placeLabel').textContent = t(x.place === 'to' ? 'dropoff' : 'pickup');
    $('place').placeholder = t(x.place === 'to' ? 'placeHintAir' : 'placeHint');
    const missing = !now.day && !now.hour ? 'needBoth' : !now.day ? 'needDay' : !now.hour ? 'needHour' : '';
    $('bookWhen').textContent = missing ? t(missing) : `${longDay(now.day)}, ${now.hour}`;
    $('bookWhen').classList.remove('warn');
    $('bookTotal').innerHTML = big(cost(now));
  };

  const drawBasket = () => {
    $('lines').innerHTML = basket.map((l, i) => {
      const x = find(l.kind, l.id), name = say(x.name);
      const about = l.kind === 'bag'
        ? `<span class="few"><button type="button" class="round" data-few="${i}:-1" data-key="few${i}-" aria-label="${esc(t('less'))}">−</button>${l.n}<button type="button" class="round" data-few="${i}:1" data-key="few${i}+" aria-label="${esc(t('more'))}">+</button></span>`
        : `<br><span class="mut small">${longDay(l.day)}, ${l.hour}<br>${people(l.n)}${l.place ? `<br>${esc(l.place)}` : ''}</span>`;
      return `<li><div>${name}${about}</div><span class="num">${big(cost(l))}</span><button type="button" class="round" data-remove="${i}" aria-label="${esc(t('remove', { name }))}">${cross}</button></li>`;
    }).join('');
    const bags = basket.some(l => l.kind === 'bag'), n = pieces();
    $('lines').hidden = $('checkout').hidden = !basket.length;
    $('empty').hidden = basket.length > 0;
    $('shipping').hidden = $('addressLine').hidden = !bags;
    $('total').innerHTML = big(total());
    $('order').href = whatsapp(message());
    $('count').lastElementChild.textContent = n || '';
    $('count').setAttribute('aria-label', t('basketCount', { n }));
    $('barText').textContent = n ? `${n === 1 ? t('inBasket1') : t('inBasketN', { n })}, ${money(total())}` : '';
    showBar();
  };

  const drawPictures = () => {
    $('strip').innerHTML = D.gallery.map((g, i) => `<figure><button type="button" data-open="${i}" aria-label="${esc(g.video ? t('play') : t('open', { name: say(g.text) }))}">
      <img src="${g.src}" width="${g.w}" height="${g.h}" alt="${esc(say(g.text))}" loading="lazy" style="aspect-ratio:${g.w}/${g.h}">${g.video
        ? '<span class="go"><svg aria-hidden="true" viewBox="0 0 72 72" fill="currentColor"><path d="M29 23v26l21-13z"/></svg></span>' : ''}</button>
      <figcaption>${esc(say(g.text))}</figcaption></figure>`).join('');
    $('credits').innerHTML = D.credits.map(([name, link]) => `<a href="${link}" target="_blank" rel="noopener">${esc(name)}</a>`).join(', ');
  };

  const drawTalk = () => {
    const open = all('#faq details').map(d => d.open);
    $('faq').innerHTML = T[lang].faq.map(([q, a], i) => `<details name="faq"${open[i] ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('');
    $('reviewList').innerHTML = D.reviews.length
      ? D.reviews.map(r => `<blockquote><p aria-label="${esc(t('starN', { n: r.stars }))}">${'★'.repeat(r.stars)}</p><p>${esc(r.text)}</p><p class="mut small">${esc([r.name, r.from].filter(Boolean).join(', '))}</p></blockquote>`).join('')
      : `<p class="mut">${t('noReviews')}</p>`;
    all('#stars input').forEach(i => i.setAttribute('aria-label', t('starN', { n: i.value })));
  };

  const drawAll = () => { drawWords(); drawOffers(); drawBooking(); drawBags(); drawBasket(); drawPictures(); drawTalk(); };

  // A short fade when every word or price on the page changes at once.
  const change = () => {
    const run = () => redraw(drawAll);
    if (document.startViewTransition && !calm.matches) document.startViewTransition(run); else run();
  };

  /* Moving around */
  const go = (to, focus) => {
    to.scrollIntoView({ block: 'start' });
    focus?.focus({ preventScroll: true });
  };
  const again = (el, name) => { el.classList.remove(name); void el.offsetWidth; el.classList.add(name); };

  let basketInView = false;
  const showBar = () => {
    const on = basket.length > 0 && !basketInView;
    $('bar').classList.toggle('on', on);
    $('bar').inert = !on;
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(seen => { basketInView = seen[seen.length - 1].isIntersecting; showBar(); }, { rootMargin: '0px 0px -90px' }).observe($('basket'));
  }

  const choose = key => {
    const [kind, id] = key.split(':'), x = find(kind, id), sameKind = kind === 'ride' && now.kind === 'ride';
    now = { ...now, kind, id };
    if (now.day && isFull(now.day, x)) now.day = '';
    if (kind === 'ride') {
      if (!sameKind) now.hour = '';
      now.n = Math.min(now.n, D.maxPeopleInCar);
    } else if (!x.hours.includes(now.hour)) now.hour = x.hours.length === 1 ? x.hours[0] : '';
    drawBooking();
    again($('bookName'), 'moved');
    go($('book'), $('bookName'));
  };

  const saved = () => {
    memory('localStorage', 'ml-basket', basket);
    $('sent').hidden = true;
    redraw(drawBasket);
    again($('count'), 'bump');
  };

  const tellAdded = button => {
    button.textContent = `${t('added')} ✓`;
    button.classList.add('done');
    button.scrollIntoView({ block: 'nearest' });
    clearTimeout(button.timer);
    button.timer = setTimeout(() => { button.textContent = t('add'); button.classList.remove('done'); }, 1600);
  };

  const addBooking = () => {
    if (!now.day || !now.hour) {
      $('bookWhen').classList.add('warn');
      const next = !now.day ? document.querySelector('#days button:not([disabled])')
        : now.kind === 'ride' ? $('clock') : document.querySelector('#hours button');
      next?.focus({ preventScroll: true });
      (now.day ? $('hourLabel') : $('book')).scrollIntoView({ block: 'nearest' });
      return;
    }
    const line = { ...now, place: now.place.trim() };
    const same = basket.findIndex(l => ['kind', 'id', 'day', 'hour'].every(k => l[k] === line[k]));
    if (same < 0) basket.push(line); else basket[same] = line; // the same trip twice is a correction
    saved();
    tellAdded($('bookAdd'));
  };

  const addBag = button => {
    const line = basket.find(l => l.kind === 'bag' && l.id === button.dataset.bag);
    if (line) line.n++; else basket.push({ kind: 'bag', id: button.dataset.bag, n: 1 });
    saved();
    tellAdded(button);
  };

  /* The row of pictures, and one picture large */
  const slide = way => $('strip').scrollBy({ left: way * $('strip').clientWidth * .7, behavior: calm.matches ? 'auto' : 'smooth' });
  let at = 0;
  const showPicture = i => {
    const n = D.gallery.length, step = i < at ? -1 : 1;
    at = (i + n) % n;
    while (D.gallery[at].video) at = (at + step + n) % n;
    $('viewImg').src = D.gallery[at].src;
    $('viewImg').alt = $('viewText').textContent = say(D.gallery[at].text);
  };
  const openPicture = button => {
    const i = Number(button.dataset.open), g = D.gallery[i];
    if (g.video) {
      const v = document.createElement('video');
      Object.assign(v, { src: g.video, poster: g.src, controls: true, muted: true, playsInline: true, loop: true });
      v.setAttribute('aria-label', say(g.text));
      v.style.aspectRatio = `${g.w}/${g.h}`;
      button.replaceWith(v);
      v.play().catch(() => {});
      return;
    }
    at = i;
    showPicture(i);
    $('view').showModal();
  };

  /* Every press on the page */
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a');
    if (!b) return;
    const d = b.dataset;
    if (d.lang) { lang = d.lang; memory('localStorage', 'ml-lang', lang); change(); }
    else if (d.cur) { picked = d.cur; memory('localStorage', 'ml-cur', picked); change(); }
    else if (d.book) choose(d.book);
    else if (d.day) { now.day = d.day; redraw(drawBooking); }
    else if (d.hour) { now.hour = d.hour; redraw(drawBooking); }
    else if (d.month) { month = new Date(month.getFullYear(), month.getMonth() + Number(d.month), 1); drawDays(find(now.kind, now.id)); }
    else if (d.people) { now.n += Number(d.people); drawBooking(); }
    else if (d.bag) addBag(b);
    else if (d.shot) { const [id, n] = d.shot.split(':'); shown[id] = Number(n); redraw(drawBags); }
    else if (d.few) { const [i, n] = d.few.split(':').map(Number); basket[i].n += n; basket = basket.filter(l => l.n > 0); saved(); }
    else if (d.remove) { basket.splice(Number(d.remove), 1); saved(); $('basketTitle').focus({ preventScroll: true }); }
    else if (d.strip) slide(Number(d.strip));
    else if (d.open) openPicture(b);
    else if (d.view) showPicture(at + Number(d.view));
    else if (b.id === 'viewClose') $('view').close();
    else if (b.id === 'bookAdd') addBooking();
    else if (b.id === 'clear') { basket = []; saved(); }
  });

  $('clock').addEventListener('change', e => { now.hour = e.target.value; drawBooking(); });
  $('place').addEventListener('input', e => { now.place = e.target.value; });

  /* Name and address: kept until the tab is closed */
  const kept = memory('sessionStorage', 'ml-you') || {};
  for (const id of ['who', 'address']) {
    $(id).value = kept[id] || '';
    $(id).addEventListener('input', () => {
      memory('sessionStorage', 'ml-you', { who: $('who').value, address: $('address').value });
      $('order').href = whatsapp(message());
      $('warn').textContent = '';
    });
  }
  $('order').addEventListener('click', e => {
    const lost = !$('who').value.trim() ? ['who', 'needName']
      : !$('addressLine').hidden && !$('address').value.trim() ? ['address', 'needAddress'] : null;
    if (lost) {
      e.preventDefault();
      $('warn').textContent = t(lost[1]);
      $(lost[0]).focus();
      return;
    }
    $('warn').textContent = '';
    $('order').href = whatsapp(message());
    setTimeout(() => { $('sent').hidden = false; }, 700);
  });

  /* A review goes to WhatsApp too. The shop then writes it in data.js. */
  $('stars').insertAdjacentHTML('beforeend', [1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9L12 2.6Z"/></svg></label>`).join(''));
  $('reviewSend').addEventListener('click', e => {
    const stars = document.querySelector('#stars input:checked')?.value, text = $('reviewText').value.trim();
    if (!stars || !text) { e.preventDefault(); $('reviewWarn').textContent = t('needReview'); return; }
    $('reviewSend').href = whatsapp([t('msgReview'), `${t('msgStars')}: ${stars}/5`, text, $('reviewName').value.trim()].filter(Boolean).join('\n\n'));
  });

  $('reviews').addEventListener('input', () => { $('reviewWarn').textContent = ''; });

  /* Pictures also answer to the arrow keys, and the large one to a swipe */
  const arrows = (el, act) => el.addEventListener('keydown', e => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (way) { e.preventDefault(); act(way); }
  });
  arrows($('strip'), slide);
  arrows($('view'), way => showPicture(at + way));
  let from = null;
  $('view').addEventListener('pointerdown', e => { from = e.clientX; });
  $('view').addEventListener('pointerup', e => {
    if (from !== null && Math.abs(e.clientX - from) > 45) showPicture(at + (e.clientX < from ? 1 : -1));
    from = null;
  });

  // Safari shows a button as pressed only when the page listens for touches.
  document.addEventListener('touchstart', () => {}, { passive: true });

  drawAll();
})();
