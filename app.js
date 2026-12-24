/* How the page works: language, currency, menu, booking, basket and WhatsApp.
   Prices, hours, days and pictures are in data.js. Words are in texts.js. */
(() => {
  'use strict';
  const D = window.SHOP, T = window.TEXTS;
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
  // Excursions and transport are one order, bags another: two buttons, two messages, two numbers.
  const ORDER = { trips: l => l.kind !== 'bag', bags: l => l.kind === 'bag' };
  const NB = '\u00a0';
  const calm = matchMedia('(prefers-reduced-motion:reduce)');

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
    return dayIn(gone(dayIn(n), '23:30') ? n + 1 : n);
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
  const people = n => n === 1 ? t('person1') : t('personN', { n });
  const isRide = l => l.kind === 'ride';
  const cost = l => isRide(l) ? 0 : find(l.kind, l.id).price[cur()] * l.n;
  const total = (lines = basket) => lines.reduce((sum, l) => sum + cost(l), 0);
  const pieces = () => basket.reduce((sum, l) => sum + (l.kind === 'bag' ? l.n : 1), 0);
  const whatsapp = (text, to) => `https://wa.me/${D.whatsapp[to]}?text=${encodeURIComponent(`*${D.messageName}*\n\n${text}`)}`;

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
        line('msgHour', l.hour),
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
    ].filter(Boolean).join('\n\n').replace(/\u00a0/g, ' ');
  };

  /* Drawing the page */
  const cross = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const tick = '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>';
  const bubble = '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></svg>';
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
    all('[data-hello]').forEach(e => { e.href = whatsapp(t('msgHello'), e.dataset.hello); });
    all('[data-phone]').forEach(e => { e.textContent = `WhatsApp ${D.phone[e.dataset.phone]}`; });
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
  const placeOf = s => s.startsWith(MAPS) ? `<a href="${esc(s)}" target="_blank" rel="noopener">${t('spot')}</a>` : esc(s);

  const drawBasket = () => {
    $('lines').innerHTML = basket.map((l, i) => {
      const x = find(l.kind, l.id), name = say(x.name);
      const about = l.kind === 'bag'
        ? `<span class="few"><button type="button" class="round" data-few="${i}:-1" data-key="few${i}-" aria-label="${esc(t('less'))}">−</button>${l.n}<button type="button" class="round" data-few="${i}:1" data-key="few${i}+" aria-label="${esc(t('more'))}">+</button></span>`
        : `<br><span class="mut small">${longDay(l.day)}, ${l.hour}<br>${people(l.n)}<br>${isRide(l)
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

  const drawAll = () => { drawWords(); drawOffers(); Object.values(panels).forEach(p => p.draw()); drawBags(); drawBasket(); drawPictures(); drawTalk(); };

  // A short fade when every word or price on the page changes at once.
  const change = () => {
    const run = () => redraw(drawAll);
    if (document.startViewTransition && !calm.matches) document.startViewTransition(run); else run();
  };

  const again = (el, name) => { el.classList.remove(name); void el.offsetWidth; el.classList.add(name); };

  /* Booking: day, hour, the two things to write, people. The same panel stands
     under the excursions, the packages and the transport. */
  const makePanel = root => {
    const kind = root.dataset.panel, ride = kind === 'ride', asks = ASK[kind];
    const now = { kind, id: ride ? RIDE.id : LIST[kind][0].id, day: '', hour: '', n: 2 };
    let month = dayOf(firstDay(kind).slice(0, 8) + '01'), tried = false;
    let looking = ''; // 'wait' while the phone looks for the visitor, 'fail' when it gives nothing
    root.append($('panel').content.cloneNode(true));
    const q = name => root.querySelector(`[data-p="${name}"]`);
    const x = () => find(kind, now.id);
    if (ride) { // from where to where stands first, then the day, then the hour
      q('ways').append(q('ask0'), q('ask1'));
      root.querySelector('.form').prepend(q('hour'));
    }

    const missing = () => {
      const when = [!now.day && ['day', 'needDay'], (!now.hour || gone(now.day, now.hour)) && ['hour', 'needHour']];
      const what = asks.map((key, i) => !wrote(key) && [`ask${i}`, NEED[key]]);
      return (ride ? [...what, ...when] : [...when, ...what]).filter(Boolean); // in the order they stand on a phone
    };

    // The line above the price: the day and hour, or what is still missing.
    const mark = () => {
      const lost = missing(), when = now.day && now.hour, wrong = tried && lost.length > 0;
      for (const name of ['day', 'hour', 'ask0', 'ask1']) {
        const bad = wrong && lost.some(l => l[0] === name);
        q(name).classList.toggle('lost', bad);
        q(name).querySelector('input')?.setAttribute('aria-invalid', bad);
      }
      q('chosen').textContent = wrong ? t(lost[0][1]) : when ? `${longDay(now.day)}, ${now.hour}`
        : t(now.day ? 'needHour' : now.hour ? 'needDay' : 'needBoth');
      q('chosen').classList.toggle('warn', wrong);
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
          aria-pressed="${s === now.day}" aria-label="${esc(longDay(s) + (full ? `, ${t('fullDay')}` : ''))}">${d}</button>`;
      }
      q('days').innerHTML = html;
      q('full').hidden = !D.fullDays.length && !(x().fullDays || []).length;
    };

    const drawHours = () => {
      q('hours').hidden = ride;
      q('clock').hidden = !ride;
      if (!ride) {
        q('hours').innerHTML = x().hours.map(h => `<button type="button" class="pill" data-hour="${h}" data-key="${kind}${h}" aria-pressed="${h === now.hour}">${h}</button>`).join('');
        return;
      }
      let html = '<option value="">--:--</option>';
      for (let i = 0; i < 48; i++) {
        const h = `${String(i >> 1).padStart(2, '0')}:${i % 2 ? '30' : '00'}`;
        if (!gone(now.day, h)) html += `<option${h === now.hour ? ' selected' : ''}>${h}</option>`;
      }
      q('clock').innerHTML = html;
    };

    /* Where the visitor is: a name they write, or a link to their own place on Google Maps.
       The phone gives that place only when they press the button and allow it. */
    const drawPlace = () => {
      const place = wrote(asks[0]), link = place.startsWith(MAPS), box = q('ask0'), turned = q('here').hidden === link;
      const input = box.querySelector('input'), button = box.querySelector('[data-locate]'), held = box.contains(document.activeElement);
      input.hidden = button.hidden = link;
      q('here').hidden = !link;
      q('see').href = link ? place : '#';
      q('locate').textContent = t(looking === 'wait' ? 'spotWait' : 'spot');
      button.setAttribute('aria-busy', looking === 'wait');
      q('nowhere').textContent = looking === 'fail' && !place ? t('spotFail') : '';
      if (turned && held) (link ? box.querySelector('[data-forget]') : input).focus({ preventScroll: true });
    };
    const locate = () => {
      if (looking === 'wait') return;
      const before = wrote(asks[0]);
      let timer = 0;
      const found = place => {
        clearTimeout(timer);
        const same = wrote(asks[0]) === before; // or have they written it meanwhile?
        looking = same && !place ? 'fail' : '';
        if (same && place) {
          write(asks[0], MAPS + encodeURIComponent([place.latitude, place.longitude].map(n => n.toFixed(5)).join()));
          $('told').textContent = t('spotDone');
        } else drawPlace();
      };
      looking = 'wait';
      drawPlace();
      if (!navigator.geolocation) { found(); return; }
      timer = setTimeout(found, 30000); // some browsers never answer when the question is left open
      navigator.geolocation.getCurrentPosition(p => found(p.coords), () => found(), { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 });
    };

    const draw = () => {
      const { name, note, photo, photos = [photo] } = x(), side = q('photos');
      if (gone(now.day, now.hour)) now.hour = '';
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
      tried = false;
      if (now.day && isFull(now.day, x())) now.day = '';
      if (!x().hours.includes(now.hour)) now.hour = x().hours.length === 1 ? x().hours[0] : '';
      root.parentElement.hidden = false;
      draw();
      again(q('title'), 'moved');
      q('title').scrollIntoView({ block: 'start' });
      q('title').focus({ preventScroll: true });
    };

    const add = button => {
      const lost = missing();
      tried = lost.length > 0;
      if (gone(now.day, now.hour)) draw(); else mark();
      if (tried) {
        const box = q(lost[0][0]);
        box.scrollIntoView({ block: 'nearest' });
        box.querySelector('[data-day]:not([disabled]),[data-hour],select:not([hidden]),input')?.focus({ preventScroll: true });
        return;
      }
      const l = { ...now };
      asks.forEach(key => { if (key !== 'who') l[key] = wrote(key); });
      const same = basket.findIndex(b => ['kind', 'id', 'day', 'hour'].every(k => b[k] === l[k]));
      if (same < 0) basket.push(l); else basket[same] = l; // the same booking twice is a correction
      saved();
      tellAdded(button);
    };

    root.addEventListener('click', e => {
      const b = e.target.closest('button'), d = b?.dataset;
      if (!d) return;
      if (d.day) now.day = d.day;
      else if (d.hour) now.hour = d.hour;
      else if (d.n) now.n += Number(d.n);
      else if (d.month) month = new Date(month.getFullYear(), month.getMonth() + Number(d.month), 1);
      else if ('add' in d) { add(b); return; }
      else if ('locate' in d) { locate(); return; }
      else if ('forget' in d) { write(asks[0], ''); return; }
      else return;
      redraw(draw);
    });
    q('clock').addEventListener('change', e => { now.hour = e.target.value; mark(); });
    return { draw, choose, mark, place: drawPlace };
  };

  const saved = () => {
    memory('localStorage', 'ml-basket', inOrder(basket));
    redraw(drawBasket);
    again($('fab'), 'bump');
  };

  const tellAdded = button => {
    button.textContent = `${t('added')} ✓`;
    button.classList.add('done');
    button.scrollIntoView({ block: 'nearest' });
    clearTimeout(button.timer);
    button.timer = setTimeout(() => { button.textContent = t('add'); button.classList.remove('done'); }, 1600);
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

  const panels = {};
  all('[data-panel]').forEach(root => { panels[root.dataset.panel] = makePanel(root); });

  /* Every press on the page */
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a');
    if (!b) return;
    const d = b.dataset;
    if (d.lang) { lang = d.lang; memory('localStorage', 'ml-lang', lang); change(); }
    else if (d.cur) { picked = d.cur; memory('localStorage', 'ml-cur', picked); change(); }
    else if (d.book) { const [kind, id] = d.book.split(':'); panels[kind].choose(id); }
    else if (d.bag) addBag(b);
    else if (d.shot) { const [id, n] = d.shot.split(':'); shown[id] = Number(n); redraw(drawBags); }
    else if (d.few) { const [i, n] = d.few.split(':').map(Number); basket[i].n += n; basket = basket.filter(l => l.n > 0); saved(); }
    else if (d.remove) { basket.splice(Number(d.remove), 1); saved(); $('basketTitle').focus({ preventScroll: true }); }
    else if (d.strip) slide(Number(d.strip));
    else if (d.open) openPicture(b);
    else if (d.view) showPicture(at + Number(d.view));
    else if ('close' in d) b.closest('dialog').close();
    else if (b.id === 'fab') $('basket').showModal();
    else if (b.id === 'burger') $('menu').showModal();
    else if (b.id === 'clear') { basket = []; opened = {}; memory('sessionStorage', 'ml-opened', opened); saved(); }
  });

  // A press beside the basket or the menu closes it.
  all('.drawer').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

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
  arrows($('strip'), slide);
  arrows($('view'), way => showPicture(at + way));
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

  drawAll();
})();
