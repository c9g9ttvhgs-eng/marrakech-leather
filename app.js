/* How the page works: language, currency, menu, booking, basket and WhatsApp.
   Prices, hours, days and pictures are in data.js, the page of each excursion in
   details.js, the words in texts.js. What moves is in motion.js. */
(() => {
  'use strict';
  const D = window.SHOP, T = window.TEXTS, MORE = window.DETAILS, PICS = window.PICTURES, MOVE = window.MOTION;
  const LOCALE = { en: 'en-GB', fr: 'fr-FR', es: 'es-ES' };
  const SIGN = { EUR: '€', USD: '$', GBP: '£', MAD: 'MAD' };
  const LIST = { trip: D.trips, pack: D.packages, bag: D.bags };
  // Transport is one thing, from where to where. Its price is agreed on WhatsApp.
  const RIDE = { id: 'ride', name: Object.fromEntries(Object.keys(T).map(l => [l, T[l].rides])) };
  // What the visitor must write before a booking goes in the basket.
  const ASK = { trip: ['place', 'who'], pack: ['place', 'who'], ride: ['from', 'to'] };
  const NEED = { place: 'needPlace', who: 'needWho', from: 'needFrom', to: 'needTo' };
  // Where the visitor is can also be a link to that place on Google Maps.
  const MAPS = 'https://www.google.com/maps/search/?api=1&query=';
  // That link, or one to a place on Google Maps that the visitor pastes.
  const isMap = s => /^https?:\/\/(maps\.app\.goo\.gl\/|goo\.gl\/maps\/|maps\.google\.[a-z.]{2,6}\/|(www\.)?google\.[a-z.]{2,6}\/maps[/?])\S{8,}$/i.test(s);
  // Excursions and transport are one order, bags another: two buttons, two messages, two numbers.
  const ORDER = { trips: l => l.kind !== 'bag', bags: l => l.kind === 'bag' };
  const NB = '\u00a0';
  const calm = matchMedia('(prefers-reduced-motion:reduce)');

  // A number keeps its unit on the same line, and in French : ; ? and ! never begin a line.
  const tie = (o, french) => Object.keys(o).forEach(k => {
    const fr = french || k === 'fr';
    if (typeof o[k] === 'object') { if (o[k]) tie(o[k], fr); return; }
    if (typeof o[k] !== 'string') return;
    o[k] = o[k].replace(/(\d) (?=(km|AM|PM)\b)/g, `$1${NB}`);
    if (fr) o[k] = o[k].replace(/ (?=[:;?!»])/g, NB).replace(/« /g, `«${NB}`);
  });
  [T, D, MORE, PICS].forEach(o => tie(o));

  const $ = id => document.getElementById(id);
  const all = q => [...document.querySelectorAll(q)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const oneOf = (ok, ...tries) => tries.find(x => ok.includes(x));
  const find = (kind, id) => kind === 'ride' ? RIDE : (LIST[kind] || []).find(x => x.id === id);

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
  const dayIn = n => { const d = new Date(); return iso(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
  // An hour of today that has already passed.
  const gone = (day, hour) => day === dayIn(0) && hour <= new Date().toTimeString().slice(0, 5);
  const firstDay = kind => {
    const n = kind === 'ride' ? D.daysAhead.rides : D.daysAhead.trips;
    return dayIn(gone(dayIn(n), '23:59') ? n + 1 : n);
  };
  const isFull = (s, x) => D.fullDays.includes(s) || (x.fullDays || []).includes(s);

  /* What the visitor has chosen */
  const asked = new URLSearchParams(location.search);
  let lang = oneOf(Object.keys(T), asked.get('lang'), memory('localStorage', 'ml-lang'),
    ...(navigator.languages || []).map(l => l.slice(0, 2))) || 'en';
  let picked = oneOf(Object.keys(SIGN), asked.get('cur'), memory('localStorage', 'ml-cur'));
  const you = memory('sessionStorage', 'ml-you') || {}; // what they write, kept until the tab is closed
  const wrote = key => (you[key] || '').trim();
  const whole = l => l && find(l.kind, l.id) && l.n > 0
    && (l.kind === 'bag' || (l.day >= firstDay(l.kind) && !gone(l.day, l.hour) && ASK[l.kind].every(k => k === 'who' || l[k])));
  const inOrder = list => list.sort((a, b) => ORDER.bags(a) - ORDER.bags(b)); // bags last
  let basket = inOrder([].concat(memory('localStorage', 'ml-basket') || []).filter(whole));
  let opened = memory('sessionStorage', 'ml-opened') || {}; // the orders already opened in WhatsApp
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
  // Kept as 14:35, shown as 2:35 PM.
  const clock = s => { const [h, m] = s.split(':'); return `${h % 12 || 12}:${m}${NB}${h < 12 ? 'AM' : 'PM'}`; };
  const people = n => n === 1 ? t('person1') : t('personN', { n });
  const isRide = l => l.kind === 'ride';
  const cost = l => isRide(l) ? 0 : find(l.kind, l.id).price[cur()] * l.n;
  const total = (lines = basket) => lines.reduce((sum, l) => sum + cost(l), 0);
  const pieces = () => basket.reduce((sum, l) => sum + (l.kind === 'bag' ? l.n : 1), 0);
  const whatsapp = (text, to) => `https://wa.me/${D.whatsapp[to]}?text=${encodeURIComponent(`*${D.messageName}*\n\n${text}`.replace(/\u00a0/g, ' '))}`;

  /* An order, as it arrives in WhatsApp */
  const line = (key, value) => `${t(key)}${lang === 'fr' ? NB : ''}: ${value}`;
  const linesOf = o => basket.filter(ORDER[o]);
  const message = o => {
    const parts = linesOf(o).map((l, i) => {
      const x = find(l.kind, l.id), sum = x.price && `${l.n > 1 ? `${l.n} x ${money(x.price[cur()])} = ` : ''}${money(cost(l))}`;
      if (l.kind === 'bag') return [`*${i + 1}. ${say(x.name)}* (${t('msgBag')})`, line('msgQuantity', l.n), line('msgPrice', sum)];
      return [
        `*${i + 1}. ${say(x.name)}*${l.kind === 'pack' ? ` (${t('msgPackage')})` : ''}`,
        ...(isRide(l) ? [line('from', l.from), line('to', l.to)] : [line('msgPlace', l.place)]),
        line(x.trips ? 'msgFirstDay' : 'msgDay', longDay(l.day, true)),
        line('msgHour', clock(l.hour)),
        line('msgPeople', l.n),
        ...(sum ? [line('msgPrice', sum)] : [])
      ];
    });
    const bags = o === 'bags', sum = total(linesOf(o));
    return [
      t(bags ? 'msgOrder' : 'msgBook'),
      line('msgName', wrote('who')),
      ...parts.map(p => p.join('\n')),
      sum > 0 && `*${line('total', money(sum))}*` + (bags ? `\n${t('msgShipping')}` : ''),
      linesOf(o).some(isRide) && t('msgRidePrice'),
      bags && line('msgAddress', wrote('address'))
    ].filter(Boolean).join('\n\n');
  };

  /* Drawing the page */
  const way = n => `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4"><path d="${n < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
  const cross = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const tick = '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>';
  const bubble = '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></svg>';
  const moreButton = (key, name) => `<button type="button" class="pill" data-more="${key}" aria-haspopup="dialog" aria-label="${esc(`${t('details')}: ${name}`)}">${t('details')}</button>`;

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
    all('[data-hello]').forEach(e => { e.href = whatsapp(t('msgHello'), e.dataset.hello); });
    all('[data-phone]').forEach(e => { e.textContent = `WhatsApp ${D.phone[e.dataset.phone]}`; });
    $('map').href = D.map;
  };

  // What the same trips cost when they are booked one by one, if that is more.
  const apart = x => {
    const sum = (x.trips || []).reduce((n, id) => n + find('trip', id).price[cur()], 0);
    return sum > x.price[cur()] ? `<p class="mut small">${t('apart', { p: money(sum) })}</p>` : '';
  };
  const drawOffers = () => {
    $('tripList').innerHTML = D.trips.map(x => `<article>
      <img src="${x.photo}" alt="${esc(say(x.alt))}" width="840" height="700" data-more="trip:${x.id}">
      <h3>${say(x.name)}</h3>
      <p>${say(x.line)}</p>
      <p class="mut small">${t(x.length)}, ${x.km}${NB}km</p>
      <p class="price">${big(x.price[cur()])}</p>
      <p class="mut small per">${t('perPerson')}</p>
      ${moreButton(`trip:${x.id}`, say(x.name))}</article>`).join('');

    $('packList').innerHTML = D.packages.map(x => `<li><div><h3>${say(x.name)}</h3><p>${say(x.line)}</p>${apart(x)}</div>
        <div class="cost"><p class="price">${big(x.price[cur()])}</p><p class="mut small">${t('perPerson')}</p></div>
        ${moreButton(`pack:${x.id}`, say(x.name))}</li>`).join('');
  };

  const drawBags = () => {
    const own = `<article><div class="shot own"><img src="hero-poster.jpg" alt=""></div>
      <h3>${t('ownTitle')}</h3><p>${t('customText')}</p>
      <a class="pill" id="custom" href="${whatsapp(t('msgCustom'), 'bags')}" target="_blank" rel="noopener">${t('customButton')}</a></article>`;
    $('bagList').innerHTML = D.bags.map(x => {
      const i = shown[x.id] || 0, name = say(x.name), p = x.photos[i];
      return `<article><div class="shot"><img src="${p.src}" alt="${esc(t('photoOf', { name, n: i + 1 }))}"${p.cut ? ' class="cut"' : ''}></div>
        <div class="thumbs">${x.photos.map((q, n) => `<button type="button" data-shot="${x.id}:${n}" data-key="shot${x.id}${n}" aria-pressed="${n === i}" aria-label="${esc(t('photoOf', { name, n: n + 1 }))}"><img src="${q.src}" alt=""></button>`).join('')}</div>
        <h3>${name}</h3><p>${say(x.line)}</p><p class="price">${big(x.price[cur()])}</p>
        <button type="button" class="pill" data-bag="${x.id}" data-key="bag${x.id}">${t('add')}</button></article>`;
    }).join('') + own;
  };

  // One button for each order in the basket. When there are two, each says what it sends
  // and what it costs, but not with transport in it: that price is still to be agreed.
  // An order that is already open in WhatsApp gets a tick, until something in it changes.
  const written = o => JSON.stringify([linesOf(o), wrote('who'), o === 'bags' && wrote('address')]);
  const drawOrders = () => {
    const list = Object.keys(ORDER).filter(o => linesOf(o).length), two = list.length > 1;
    const done = list.filter(o => opened[o] === written(o));
    $('orders').innerHTML = list.map(o => {
      const lines = linesOf(o), rides = lines.filter(isRide).length, went = done.includes(o), sum = rides ? 0 : total(lines);
      const what = t(o === 'bags' ? 'bags' : !rides ? 'trips' : rides < lines.length ? 'tripsRides' : 'rides');
      return `<a class="pill solid wide tall${went ? ' went' : ''}" data-order="${o}" data-key="order${o}" href="${whatsapp(message(o), o)}" target="_blank" rel="noopener"${two
        ? ` aria-label="${esc(`${t('order')}: ${what}${sum ? ` ${money(sum)}` : ''}`)}"` : ''}>${went ? tick : bubble}<span>${two ? what : t('order')}</span>${two && sum
        ? `<span class="num">${big(sum)}</span>` : ''}</a>`;
    }).join('');
    $('orders').classList.toggle('both', two);
    $('two').hidden = !two;
    $('sent').hidden = !done.length;
    $('next').hidden = done.length === list.length;
    $('clear').hidden = done.length < list.length;
  };

  // A place in the basket: its name, or the link to it.
  const placeOf = s => isMap(s) ? `<a href="${esc(s)}" target="_blank" rel="noopener">${t('spot')}</a>` : esc(s);

  const drawBasket = () => {
    $('lines').innerHTML = basket.map((l, i) => {
      const x = find(l.kind, l.id), name = say(x.name);
      const about = l.kind === 'bag'
        ? `<span class="few"><button type="button" class="round" data-few="${i}:-1" data-key="few${i}-" aria-label="${esc(t('less'))}">−</button>${l.n}<button type="button" class="round" data-few="${i}:1" data-key="few${i}+" aria-label="${esc(t('more'))}">+</button></span>`
        : `<br><span class="mut small">${longDay(l.day)}, ${clock(l.hour)}<br>${people(l.n)}<br>${isRide(l)
          ? `${line('from', placeOf(l.from))}<br>${line('to', esc(l.to))}<br>${t('ridePrice')}` : line('msgPlace', placeOf(l.place))}</span>`;
      return `<li><div>${name}${about}</div>${isRide(l) ? '' : `<span class="num">${big(cost(l))}</span>`}<button type="button" class="round" data-remove="${i}" aria-label="${esc(t('remove', { name }))}">${cross}</button></li>`;
    }).join('');
    const bags = basket.some(ORDER.bags), n = pieces(), sum = total();
    $('lines').hidden = $('checkout').hidden = !basket.length;
    $('empty').hidden = basket.length > 0;
    $('shipping').hidden = $('addressLine').hidden = !bags;
    $('totalWord').hidden = $('total').hidden = !sum;
    $('rideApart').hidden = !sum || !basket.some(isRide);
    $('total').innerHTML = big(sum);
    drawOrders();
    $('count').textContent = n || '';
    $('fab').setAttribute('aria-label', t('basketCount', { n }));
    $('told').textContent = n ? t('basketCount', { n }) : '';
  };

  // A row of pictures. from says which row a picture is opened from: the gallery, or the page of an excursion.
  const figures = (list, from) => list.map((g, i) => `<figure><button type="button" data-open="${from}:${i}" aria-label="${esc(g.video ? t('play') : t('open', { name: say(g.text) }))}">
      <img src="${g.src}" width="${g.w}" height="${g.h}" alt="${esc(say(g.text))}" loading="lazy" style="aspect-ratio:${g.w}/${g.h}">${g.video
        ? '<span class="go"><svg aria-hidden="true" viewBox="0 0 72 72" fill="currentColor"><path d="M29 23v26l21-13z"/></svg></span>' : ''}</button>
      <figcaption>${esc(say(g.text))}</figcaption></figure>`).join('');
  const drawPictures = () => {
    $('strip').innerHTML = figures(D.gallery, 'gallery');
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

  /* The page of one excursion or package: many pictures, the day in its order, what is good to know, then Book. */
  const more = $('more');
  let morePics = [];
  const drawMore = () => {
    const key = more.dataset.key, [kind, id] = key.split(':'), x = find(kind, id), d = MORE[id];
    const w = d ? d[lang] || d.en : { intro: say(x.line), steps: [], know: [] }; // a new one may not have its page yet
    const row = d ? d.pictures.map(p => PICS[p]) : (x.photos || [x.photo]).map(src => ({ src, w: 840, h: 700, text: x.name }));
    const day = d ? d.steps.map(p => PICS[p]) : [];
    const hours = x.hours.map(clock), or = window.Intl?.ListFormat ? new Intl.ListFormat(LOCALE[lang], { type: 'disjunction' }).format(hours) : hours.join(', ');
    morePics = [...row, ...day];
    $('moreTitle').textContent = say(x.name);
    $('moreBody').innerHTML = `<div class="strip" tabindex="0" role="group" aria-label="${esc(`${t('pictures')}: ${say(x.name)}`)}">${figures(row, 'more')}</div>
      <p class="arrows"><button type="button" class="pill" data-strip="-1" aria-label="${esc(t('before'))}">${way(-1)}</button><button type="button" class="pill" data-strip="1" aria-label="${esc(t('after'))}">${way(1)}</button></p>
      <div class="about"><p>${w.intro}</p>
        <div><p class="price">${big(x.price[cur()])}</p><p class="mut small">${t('perPerson')}</p>${apart(x)}
          <p>${x.length ? `${t(x.length)}, ${x.km}${NB}km<br>` : ''}${t('departs', { h: or })}</p></div></div>
      ${w.steps.length ? `<h3>${w.title || t('dayTitle')}</h3><ol class="row steps">${w.steps.map(([name, text], i) => `<li>
        <button type="button" data-open="more:${row.length + i}" aria-label="${esc(t('open', { name: say(day[i].text) }))}"><img src="${day[i].src}" width="900" height="600" alt="${esc(say(day[i].text))}" loading="lazy"></button>
        <h4><b class="no">${i + 1}</b>${name}</h4><p>${text}</p></li>`).join('')}</ol>` : ''}
      ${w.know.length ? `<h3>${t('knowTitle')}</h3><ul class="know">${w.know.map(k => `<li>${k}</li>`).join('')}</ul>` : ''}
      <div class="end"><button type="button" class="pill solid wide tall" data-book="${key}">${t('book')}</button><p class="mut small">${t('bookNext')}</p></div>`;
  };

  /* The "!" beside the name of each part: how that part works, step by step. */
  const openHelp = part => {
    $('helpTitle').textContent = t(part);
    $('helpSteps').innerHTML = T[lang].how[part].map((step, i) => `<li style="--i:${i}"><b class="no">${i + 1}</b><span>${step}</span></li>`).join('');
    $('helpEnd').hidden = !['trips', 'packs', 'rides', 'bags'].includes(part); // the others do not end in the basket
    $('help').style.setProperty('--tint', getComputedStyle($(part)).getPropertyValue('--tint'));
    $('help').showModal();
    $('helpTitle').focus({ preventScroll: true });
  };

  const drawAll = () => { drawWords(); drawOffers(); Object.values(panels).forEach(p => p.draw()); drawBags(); drawBasket(); drawPictures(); drawTalk(); };

  // A short fade when every word or price on the page changes at once.
  const change = () => {
    const run = () => { redraw(drawAll); MOVE.look(true); };
    if (document.startViewTransition && !calm.matches) document.startViewTransition(run); else run();
  };

  // The page never moves under the visitor's finger: whatever they do first stops it.
  let coming = 0;
  ['pointerdown', 'touchmove', 'wheel', 'keydown', 'input'].forEach(name =>
    addEventListener(name, () => clearTimeout(coming), { passive: true, capture: true }));

  /* Booking: day, hour, the two things to write, people. The same panel stands under the
     excursions, the packages and the transport. Its steps have numbers, and a hand shows the next one. */
  const makePanel = root => {
    const kind = root.dataset.panel, ride = kind === 'ride', asks = ASK[kind];
    const now = { kind, id: ride ? RIDE.id : LIST[kind][0].id, day: '', hour: '', n: 2 };
    let month = dayOf(firstDay(kind).slice(0, 8) + '01'), tried = false;
    let looking = ''; // 'wait' while the phone looks for the visitor, 'fail' when it gives nothing
    const time = { h: '', m: '', half: '' }; // transport: any minute of the day, in three parts
    let counted = false, added = false, stands = '', rest = 0; // for the steps: people are settled, all is in the basket, where the hand is
    root.append($('panel').content.cloneNode(true));
    const q = name => root.querySelector(`[data-p="${name}"]`);
    const x = () => find(kind, now.id);
    if (ride) { // from where to where stands first, then the day, then the hour
      q('ways').append(q('ask0'), q('ask1'));
      root.querySelector('.form').prepend(q('hour'));
    }
    const point = MOVE.guide(root.parentElement);
    // In the order in which they stand on a phone.
    const steps = ride ? ['ask0', 'ask1', 'day', 'hour', 'people', 'add'] : ['day', 'hour', 'ask0', 'ask1', 'people', 'add'];
    steps.forEach((name, i) => { q(name).querySelector('.no').textContent = i + 1; });
    const part = name => q('clock').querySelector(`[data-time=${name}]`);
    const late = () => !!now.hour && gone(now.day, now.hour); // a time of today that has passed

    const missing = () => {
      const when = [!now.day && ['day', 'needDay'], (!now.hour || late()) && ['hour', late() ? 'late' : !ride ? 'needHour' : time.h ? 'needHalf' : 'needTime']];
      const what = asks.map((key, i) => !wrote(key) && [`ask${i}`, NEED[key]]);
      return (ride ? [...what, ...when] : [...when, ...what]).filter(Boolean); // in the order they stand on a phone
    };

    // The line above the price: the day and hour, or what is still missing.
    const mark = () => {
      const lost = missing(), when = now.day && now.hour && !late(), wrong = tried && lost.length > 0;
      for (const name of ['day', 'hour', 'ask0', 'ask1']) {
        const bad = wrong && lost.some(l => l[0] === name);
        q(name).classList.toggle('lost', bad);
        q(name).querySelector('input')?.setAttribute('aria-invalid', bad);
      }
      q('late').textContent = late() ? t('late') : '';
      q('chosen').textContent = wrong ? t(lost[0][1]) : when ? `${longDay(now.day)}, ${clock(now.hour)}`
        : t(!now.day ? now.hour || ride ? 'needDay' : 'needBoth' : ride ? 'needTime' : 'needHour');
      q('chosen').classList.toggle('warn', wrong);
      show();
    };

    /* The red number and the hand stand at the first step that is not done, or where the visitor is writing. */
    const spots = {
      ask0: () => [q('ask0').querySelector('input'), q('ask0').querySelector('[data-locate]')],
      ask1: () => [q('ask1').querySelector('input')],
      day: () => [q('days').querySelector('button:not([disabled])') || root.querySelector('[data-month="1"]')],
      hour: () => !ride ? [q('hours').querySelector('button')] : time.h && !time.half ? [part('m'), q('clock').querySelector('[data-half]')] : [part('h')],
      people: () => [root.querySelector('[data-n="1"]')],
      add: () => [q('add')]
    };
    const show = () => {
      const lost = missing().map(l => l[0]), field = document.activeElement;
      const writing = root.contains(field) && field.matches('input') ? field.closest('[data-p]').dataset.p : '';
      const done = name => name === 'people' ? counted : name === 'add' ? added : !lost.includes(name);
      const next = added ? '' : writing || steps.find(name => !done(name)) || '';
      steps.forEach(name => { q(name).classList.toggle('now', name === next); q(name).classList.toggle('ok', name !== next && done(name)); });
      if (next !== stands) {
        stands = next;
        if (next === 'people') settle(6000); // two people is already chosen: after a while the hand goes on
      }
      point(next && !writing ? spots[next]().filter(Boolean) : []);
    };
    const settle = ms => { clearTimeout(rest); rest = setTimeout(() => { counted = true; show(); }, ms); };
    // After a press, the next step comes into view if it is not.
    const bring = (ms = 450) => {
      clearTimeout(coming);
      coming = setTimeout(() => {
        const el = stands ? spots[stands]()[0] : null, r = el?.getBoundingClientRect();
        if (r && (r.top < 80 || r.bottom > innerHeight - 100)) el.scrollIntoView({ block: 'nearest' });
      }, ms);
    };

    const drawDays = () => {
      const y = month.getFullYear(), m = month.getMonth(), first = firstDay(kind), last = dayOf(dayIn(0));
      q('month').textContent = cap(month.toLocaleDateString(LOCALE[lang], { month: 'long', year: 'numeric' }));
      root.querySelector('[data-month="-1"]').disabled = iso(month) <= first;
      root.querySelector('[data-month="1"]').disabled = month > new Date(last.getFullYear() + 1, last.getMonth() - 1, 1);
      let html = '';
      for (let i = 1; i < 8; i++) { // 1 January 2024 was a Monday
        html += `<span aria-hidden="true">${cap(new Date(2024, 0, i).toLocaleDateString(LOCALE[lang], { weekday: 'short' }).slice(0, 2))}</span>`;
      }
      html += '<span></span>'.repeat((month.getDay() + 6) % 7);
      for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
        const s = iso(new Date(y, m, d)), past = s < first, full = !past && isFull(s, x());
        html += `<button type="button" data-day="${s}" data-key="${kind}${s}"${full ? ' class="full"' : ''}${past || full ? ' disabled' : ''}
          style="--i:${d}" aria-pressed="${s === now.day}" aria-label="${esc(longDay(s) + (full ? `, ${t('fullDay')}` : ''))}">${d}</button>`;
      }
      q('days').innerHTML = html;
      q('full').hidden = !D.fullDays.length && !(x().fullDays || []).length;
    };

    const drawHours = () => {
      q('hours').hidden = ride;
      q('clock').hidden = !ride;
      q('hourWord').textContent = t(ride ? 'needTime' : 'needHour');
      if (!ride) {
        q('hours').innerHTML = x().hours.map((h, i) => `<button type="button" class="pill" data-hour="${h}" data-key="${kind}${h}" style="--i:${i}" aria-pressed="${h === now.hour}">${clock(h)}</button>`).join('');
        return;
      }
      const list = (name, word, from, to) => {
        const el = part(name);
        if (el.lang !== lang) { // filled once for each language: it may be open under the visitor's finger
          let html = `<option value="">${t(word)}</option>`;
          for (let i = from; i <= to; i++) { const n = name === 'm' ? String(i).padStart(2, '0') : i; html += `<option value="${n}">${n}</option>`; }
          el.innerHTML = html;
          el.lang = lang;
        }
        if (el.value !== time[name]) el.value = time[name];
        el.classList.toggle('none', !time[name]);
      };
      list('h', 'hourWord', 1, 12);
      list('m', 'minuteShort', 0, 59);
      q('clock').querySelectorAll('[data-half]').forEach(b => b.setAttribute('aria-pressed', b.dataset.half === time.half));
    };
    // The three parts of the time make one, kept as 14:35.
    const setTime = (name, value) => {
      time[name] = value;
      if (time.h && !time.m) time.m = '00';
      now.hour = time.h && time.half ? `${String(time.h % 12 + (time.half === 'PM' ? 12 : 0)).padStart(2, '0')}:${time.m}` : '';
      drawHours();
      mark();
    };

    /* Where the visitor is: a name they write, or a link to the place on Google Maps, which they
       paste or get from the button. The phone gives its place only when they press and allow it. */
    const drawPlace = () => {
      const place = wrote(asks[0]), link = isMap(place), box = q('ask0'), turned = q('here').hidden === link;
      const input = box.querySelector('input'), button = box.querySelector('[data-locate]'), held = box.contains(document.activeElement);
      input.hidden = button.hidden = link;
      q('here').hidden = !link;
      q('see').href = link ? place : '#';
      q('locate').textContent = t(looking === 'wait' ? 'spotWait' : 'spot');
      button.setAttribute('aria-busy', looking === 'wait');
      q('nowhere').textContent = looking === 'fail' && !place ? t('spotFail') : '';
      if (!turned || !held) return;
      if (link) $('told').textContent = t('spotDone');
      (link ? box.querySelector('[data-forget]') : input).focus({ preventScroll: true });
    };
    const locate = () => {
      if (looking === 'wait') return;
      const before = wrote(asks[0]), geo = navigator.geolocation;
      let timer = 0, soon = 0, watch = 0, best = null, over = false;
      const found = () => {
        if (over) return;
        over = true;
        clearTimeout(timer);
        clearTimeout(soon);
        geo?.clearWatch(watch);
        const place = best?.accuracy <= 500 && best; // further off, a driver would go to the wrong place
        const same = wrote(asks[0]) === before; // or have they written it meanwhile?
        looking = same && !place ? 'fail' : '';
        if (same && place) {
          write(asks[0], MAPS + encodeURIComponent([place.latitude, place.longitude].map(n => n.toFixed(5)).join()));
          $('told').textContent = t('spotDone');
        } else drawPlace();
      };
      looking = 'wait';
      drawPlace();
      if (!geo) { found(); return; }
      timer = setTimeout(found, 30000); // some browsers never answer when the question is left open
      // A phone often says at first that it finds nothing, or gives a place that is far off, and then finds the
      // right one. So it may go on looking: only a "no" from the visitor, or the 30 seconds, end it with nothing.
      watch = geo.watchPosition(p => {
        if (!best || p.coords.accuracy < best.accuracy) best = p.coords;
        if (best.accuracy <= 40) found();
        else if (best.accuracy <= 500) soon ||= setTimeout(found, 5000);
      }, e => { if (e.code === 1) found(); }, { enableHighAccuracy: true, timeout: 28000, maximumAge: 30000 });
      if (over) geo.clearWatch(watch); // it answered at once
    };

    const draw = () => {
      const { name, note, photo, photos = [photo] } = x(), side = q('photos');
      if (!ride && late()) now.hour = '';
      q('title').hidden = q('total').hidden = ride;
      q('later').hidden = !ride;
      q('title').textContent = say(name);
      q('note').textContent = say(note);
      q('note').hidden = !note;
      if (side && side.dataset.of !== now.id) {
        side.dataset.of = now.id;
        side.innerHTML = photos.map(src => `<img src="${src}" alt="" loading="lazy">`).join('');
      }
      drawDays();
      drawHours();
      asks.forEach((key, i) => {
        const input = q(`ask${i}`).querySelector('input');
        input.previousElementSibling.textContent = t(ride ? `${key}Ask` : key);
        input.placeholder = key === 'who' ? '' : t(`hint_${key}`);
        input.autocomplete = key === 'who' ? 'name' : 'off';
        input.dataset.you = key;
        input.value = you[key] || '';
      });
      drawPlace();
      q('n').textContent = now.n;
      root.querySelector('[data-n="-1"]').disabled = now.n <= 1;
      root.querySelector('[data-n="1"]').disabled = now.n >= 20;
      q('total').innerHTML = big(cost(now));
      mark();
    };

    const choose = id => {
      now.id = id;
      tried = counted = added = false;
      stands = '';
      if (now.day && isFull(now.day, x())) now.day = '';
      if (!x().hours.includes(now.hour)) now.hour = x().hours.length === 1 ? x().hours[0] : '';
      root.parentElement.hidden = false;
      draw();
      MOVE.again(q('title'), 'moved');
      q('title').scrollIntoView({ block: 'start' });
      q('title').focus({ preventScroll: true });
    };

    const add = button => {
      const lost = missing();
      tried = lost.length > 0;
      if (!ride && late()) draw(); else mark();
      if (tried) {
        const box = q(lost[0][0]);
        box.scrollIntoView({ block: 'nearest' });
        (lost[0][1] === 'needHalf' ? box.querySelector('[data-half]')
          : box.querySelector('[data-day]:not([disabled]),[data-hour],select,input'))?.focus({ preventScroll: true });
        return;
      }
      const l = { ...now };
      asks.forEach(key => { if (key !== 'who') l[key] = wrote(key); });
      const same = basket.findIndex(b => ['kind', 'id', 'day', 'hour'].every(k => b[k] === l[k]));
      if (same < 0) basket.push(l); else basket[same] = l; // the same booking twice is a correction
      saved();
      tellAdded(button);
      added = true;
      show();
      setTimeout(() => MOVE.tap($('fab')), 700); // and now the basket
    };

    root.addEventListener('click', e => {
      const b = e.target.closest('button'), d = b?.dataset;
      if (!d) return;
      if ('add' in d) { add(b); return; }
      added = false;
      if (d.day) now.day = d.day;
      else if (d.hour) now.hour = d.hour;
      else if (d.half) { setTime('half', d.half); bring(); return; }
      else if (d.n) { now.n += Number(d.n); settle(1800); bring(2300); }
      else if (d.month) month = new Date(month.getFullYear(), month.getMonth() + Number(d.month), 1);
      else if ('locate' in d) { locate(); return; }
      else if ('forget' in d) { write(asks[0], ''); return; }
      else return;
      redraw(draw);
      if (d.day || d.hour) bring();
    });
    q('clock').addEventListener('change', e => { added = false; setTime(e.target.dataset.time, e.target.value); });
    root.addEventListener('input', e => { if (e.target.matches('input')) added = false; });
    root.addEventListener('focusin', () => show());
    root.addEventListener('focusout', () => setTimeout(show));
    root.addEventListener('keydown', e => { // the key at the end of a line goes on to the next step
      if (e.key !== 'Enter' || !e.target.matches('input')) return;
      e.preventDefault();
      const second = q('ask1').querySelector('input');
      if (e.target !== second) second.focus(); else { second.blur(); bring(); }
    });
    return { draw, choose, mark, place: drawPlace };
  };

  const saved = () => {
    memory('localStorage', 'ml-basket', inOrder(basket));
    redraw(drawBasket);
    MOVE.again($('fab'), 'bump');
  };

  const tellAdded = button => {
    const word = button.querySelector('span') || button;
    word.textContent = `${t('added')} ✓`;
    button.classList.add('done');
    button.scrollIntoView({ block: 'nearest' });
    clearTimeout(button.timer);
    button.timer = setTimeout(() => { word.textContent = t('add'); button.classList.remove('done'); }, 1600);
  };

  const addBag = button => {
    const line = basket.find(l => l.kind === 'bag' && l.id === button.dataset.bag);
    if (line) line.n++; else basket.push({ kind: 'bag', id: button.dataset.bag, n: 1 });
    saved();
    tellAdded(button);
    setTimeout(() => MOVE.tap($('fab')), 700);
  };

  /* A row of pictures, and one picture large */
  const slide = (row, n) => row.scrollBy({ left: n * row.clientWidth * .7, behavior: calm.matches ? 'auto' : 'smooth' });
  let pics = D.gallery, at = 0;
  const showPicture = i => {
    const n = pics.length, step = i < at ? -1 : 1;
    at = (i + n) % n;
    while (pics[at].video) at = (at + step + n) % n;
    $('viewImg').src = pics[at].src;
    $('viewImg').alt = $('viewText').textContent = say(pics[at].text);
  };
  const openPicture = button => {
    const [from, i] = button.dataset.open.split(':');
    pics = from === 'more' ? morePics : D.gallery;
    const g = pics[i];
    if (g.video) {
      const v = document.createElement('video');
      Object.assign(v, { src: g.video, poster: g.src, controls: true, muted: true, playsInline: true, loop: true });
      v.setAttribute('aria-label', say(g.text));
      v.style.aspectRatio = `${g.w}/${g.h}`;
      button.replaceWith(v);
      v.play().catch(() => {});
      return;
    }
    at = Number(i);
    showPicture(at);
    go({ ...history.state, large: 1 });
    $('view').showModal();
  };

  /* The page of an excursion and a large picture open over the page. The phone's back gesture closes
     them, as it would close a page; closing them with the cross takes the same step back. */
  const go = state => { try { history.pushState(state, ''); } catch (e) { /* not allowed here: the cross still works */ } };
  const openMore = key => {
    if (!find(...key.split(':'))) return;
    more.dataset.key = key;
    drawMore();
    if (!more.open) more.showModal();
    more.scrollTop = 0;
    $('moreTitle').focus({ preventScroll: true });
    MOVE.look();
  };
  addEventListener('popstate', e => {
    const { more: key, large } = e.state || {};
    if (!large && $('view').open) $('view').close();
    if (key && !(more.open && more.dataset.key === key)) openMore(key);
    if (!key && more.open) more.close();
  });
  more.addEventListener('close', () => { if (history.state?.more) history.back(); });
  $('view').addEventListener('close', () => { if (history.state?.large) history.back(); });
  const book = key => {
    const [kind, id] = key.split(':');
    if (more.open) { go({}); more.close(); } // the back gesture then opens the page of the excursion again
    panels[kind].choose(id);
  };

  const panels = {};
  all('[data-panel]').forEach(root => { panels[root.dataset.panel] = makePanel(root); });

  /* Every press on the page */
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a,[data-more]');
    if (!b) return;
    const d = b.dataset;
    if (d.lang) { lang = d.lang; memory('localStorage', 'ml-lang', lang); change(); }
    else if (d.cur) { picked = d.cur; memory('localStorage', 'ml-cur', picked); change(); }
    else if (d.more) { go({ more: d.more }); openMore(d.more); }
    else if (d.book) book(d.book);
    else if (d.help) openHelp(d.help);
    else if (d.bag) addBag(b);
    else if (d.shot) { const [id, n] = d.shot.split(':'); shown[id] = Number(n); redraw(drawBags); MOVE.look(true); }
    else if (d.few) { const [i, n] = d.few.split(':').map(Number); basket[i].n += n; basket = basket.filter(l => l.n > 0); saved(); }
    else if (d.remove) { basket.splice(Number(d.remove), 1); saved(); $('basketTitle').focus({ preventScroll: true }); }
    else if (d.strip) slide(b.closest('.arrows').previousElementSibling, Number(d.strip));
    else if (d.open) openPicture(b);
    else if (d.view) showPicture(at + Number(d.view));
    else if ('close' in d) b.closest('dialog').close();
    else if (b.id === 'fab') $('basket').showModal();
    else if (b.id === 'burger') $('menu').showModal();
    else if (b.id === 'clear') { basket = []; opened = {}; memory('sessionStorage', 'ml-opened', opened); saved(); }
  });

  // A press beside the basket, the menu or the steps closes them.
  all('.drawer,#help').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

  /* What the visitor writes is asked once: the same name or place fills in everywhere */
  all('dialog [data-you]').forEach(i => { i.value = you[i.dataset.you] || ''; });
  const write = (key, value, field) => {
    you[key] = value;
    all(`[data-you="${key}"]`).forEach(i => { if (i !== field) i.value = value; });
    memory('sessionStorage', 'ml-you', you);
    Object.values(panels).forEach(p => { p.mark(); p.place(); });
    drawOrders();
    $('warn').textContent = '';
  };
  document.addEventListener('input', e => { if (e.target.dataset?.you) write(e.target.dataset.you, e.target.value, e.target); });
  $('orders').addEventListener('click', e => {
    const o = e.target.closest('[data-order]')?.dataset.order;
    if (!o) return;
    const lost = !wrote('who') ? ['who', 'needWho'] : o === 'bags' && !wrote('address') ? ['address', 'needAddress'] : null;
    $('warn').textContent = lost ? t(lost[1]) : '';
    if (lost) { e.preventDefault(); $(lost[0]).focus(); return; }
    opened[o] = written(o);
    memory('sessionStorage', 'ml-opened', opened);
    setTimeout(() => redraw(drawOrders), 700); // when WhatsApp is already open
  });

  /* A review goes to WhatsApp too. The shop then writes it in data.js. */
  $('stars').insertAdjacentHTML('beforeend', [1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9L12 2.6Z"/></svg></label>`).join(''));
  $('reviewSend').addEventListener('click', e => {
    const stars = document.querySelector('#stars input:checked')?.value, text = $('reviewText').value.trim();
    if (!stars || !text) { e.preventDefault(); $('reviewWarn').textContent = t('needReview'); return; }
    $('reviewSend').href = whatsapp([t('msgReview'), `${t('msgStars')}: ${stars}/5`, text, $('reviewName').value.trim()].filter(Boolean).join('\n\n'), 'trips');
  });

  $('reviews').addEventListener('input', () => { $('reviewWarn').textContent = ''; });

  /* Pictures also answer to the arrow keys, and the large one to a swipe */
  const arrows = (el, act) => el.addEventListener('keydown', e => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (way) { e.preventDefault(); act(way); }
  });
  arrows($('strip'), n => slide($('strip'), n));
  more.addEventListener('keydown', e => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key], row = e.target.closest('.strip');
    if (n && row) { e.preventDefault(); slide(row, n); }
  });
  arrows($('view'), n => showPicture(at + n));
  let from = null;
  $('view').addEventListener('pointerdown', e => { from = e.clientX; });
  $('view').addEventListener('pointerup', e => {
    if (from !== null && Math.abs(e.clientX - from) > 45) showPicture(at + (e.clientX < from ? 1 : -1));
    from = null;
  });

  /* A page left open would keep its old prices and numbers. When the visitor comes
     back to it, it asks whether the site has changed, and loads again if so. */
  const mine = document.documentElement.dataset.version;
  let asking = Date.now();
  const renew = async () => {
    if (document.hidden || Date.now() - asking < 15000) return;
    asking = Date.now();
    try {
      const page = await (await fetch(location.pathname, { cache: 'no-cache' })).text();
      const theirs = page.match(/<html[^>]* data-version="([^"]+)"/)?.[1];
      if (theirs && theirs !== mine) location.reload();
    } catch (e) { /* no network: the page stays as it is */ }
  };
  document.addEventListener('visibilitychange', renew);
  addEventListener('pageshow', renew);

  // Safari shows a button as pressed only when the page listens for touches.
  document.addEventListener('touchstart', () => {}, { passive: true });

  /* The bar of the phone takes the colour of the part on view. */
  const bar = document.querySelector('meta[name=theme-color]'), parts = all('main>section');
  const paint = new IntersectionObserver(() => {
    const here = parts.filter(p => p.getBoundingClientRect().top <= 40).pop() || parts[0];
    bar.content = getComputedStyle(here).getPropertyValue('--tint').trim() || bar.content;
  }, { rootMargin: '-30px 0px -90% 0px' });
  parts.forEach(p => paint.observe(p));
  drawAll();
  if (history.state?.more) openMore(history.state.more); // the page was loaded again while it was open
  MOVE.hello();
})();
