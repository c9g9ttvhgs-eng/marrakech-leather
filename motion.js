/* What moves on the page, and why:
   hello  as the page opens, a hand goes over the languages and the currencies;
   look   each thing that can be pressed moves when it comes into view;
   guide  in a booking a hand shows the next step, and goes on when a step is done;
   tap    a hand on one thing, for example the basket after something was added.
   How each thing moves is in style.css, under "What moves".
   When the visitor's phone asks for less motion, nothing here moves. */
window.MOTION = (() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const again = (el, name) => { el.classList.remove(name); void el.offsetWidth; el.classList.add(name); };
  const newHand = () => {
    const hand = document.createElement('i');
    hand.className = 'hand';
    hand.setAttribute('aria-hidden', 'true');
    return hand;
  };
  // Puts the finger of a hand on a thing. Both stand in the same box.
  const point = (hand, box, el, across, down) => {
    const a = box.getBoundingClientRect(), b = el.getBoundingClientRect();
    hand.style.translate = `${b.left - a.left + b.width * across - 15}px ${b.top - a.top + b.height * down - 3}px`;
  };

  /* Things that move when they come into view. Those that come together move one after the other,
     and the first of them also gets the hand. There is never more than one hand in view. */
  const THINGS = ['.hero .pill', '.help', '.pill[data-more]', '.thumbs button', '.bags .pill', '.strip figure', '.arrows .pill',
    '#faq summary', '.stars label', '.review .pill', '.write .pill', '.map .pill', '.steps .no', '.pill[data-book]'].join();
  const HANDS = '.pill,.stars label,.thumbs button';
  const known = new WeakSet(), hushed = new WeakSet();
  let held = null; // the thing that has the hand
  const busy = () => { const r = held?.classList.contains('led') && held.getBoundingClientRect(); return !!r && r.bottom > 60 && r.top < innerHeight; };
  const eye = new IntersectionObserver(list => {
    let i = 0, led = busy();
    for (const { target: el, isIntersecting } of list) {
      const hush = hushed.delete(el);
      if (!isIntersecting || hush || calm.matches) continue;
      const first = !led && el.matches(HANDS);
      if (first) { held?.classList.remove('led'); held = el; led = true; }
      clearTimeout(el.moving);
      el.style.setProperty('--i', i++);
      el.classList.toggle('led', first);
      again(el, 'hint');
      el.moving = setTimeout(() => el.classList.remove('hint', 'led'), 2400 + i * 110);
    }
  }, { threshold: .9, rootMargin: '-62px 0px -8px' });
  // Watches the things that are new on the page. hush: those already in view stay still, they were only drawn again.
  const look = hush => document.querySelectorAll(THINGS).forEach(el => {
    if (known.has(el)) return;
    known.add(el);
    if (hush) hushed.add(el);
    eye.observe(el);
  });

  const tap = el => {
    if (calm.matches) return;
    clearTimeout(el.moving);
    held?.classList.remove('led');
    held = el;
    el.style.setProperty('--i', 0);
    el.classList.add('led');
    again(el, 'hint');
    el.moving = setTimeout(() => el.classList.remove('hint', 'led'), 2400);
  };

  /* As the page opens. The first touch, scroll or key ends it, and then the things in view may move. */
  const hello = async () => {
    const box = document.querySelector('.tools'), stops = [...box.querySelectorAll('button')];
    const away = () => scrollY > 80; // less than that is the browser finding its place, not the visitor
    if (calm.matches || away()) { look(); return; }
    // A page opened behind another one waits until it is on view.
    if (document.hidden) await new Promise(done => document.addEventListener('visibilitychange', done, { once: true }));
    const hand = newHand(), ends = ['pointerdown', 'keydown', 'wheel', 'touchmove', 'scroll'];
    let over = false;
    const end = e => {
      if (over || (e?.type === 'scroll' && !away())) return;
      over = true;
      ends.forEach(name => removeEventListener(name, end));
      hand.classList.remove('on');
      setTimeout(() => hand.remove(), 400);
      look();
    };
    ends.forEach(name => addEventListener(name, end, { passive: true }));
    hand.classList.add('quick');
    point(hand, box, stops[0], .5, 2.2);
    box.append(hand);
    await wait(600);
    hand.classList.add('on');
    for (const stop of stops) {
      if (over) return;
      point(hand, box, stop, .5, .66);
      await wait(330);
      if (over) return;
      again(stop, 'tapped');
      setTimeout(() => stop.classList.remove('tapped'), 700);
      await wait(230);
    }
    await wait(500);
    end();
  };

  /* The hand of one booking panel. to([a]) sends it to a; to([a, b]) goes from one to the other and back; to([]) hides it. */
  const guide = box => {
    const hand = newHand();
    let list = [], k = 0, timer = 0;
    const put = () => {
      const el = list[k % list.length];
      if (calm.matches || !el || !el.offsetParent) { hand.classList.remove('on'); return; }
      point(hand, box, el, el.matches('input') ? .82 : el.matches('.wide') ? .8 : .62, .62);
      hand.classList.add('on');
    };
    const to = (next, afresh) => {
      const same = !afresh && next.length === list.length && next.every((el, i) => el === list[i]);
      list = next;
      if (same) { put(); return; }
      k = 0;
      hand.classList.remove('on');
      void hand.offsetWidth;
      put();
      clearInterval(timer);
      timer = list.length > 1 ? setInterval(() => { k++; put(); }, 3200) : 0;
    };
    box.append(hand);
    new ResizeObserver(put).observe(box);
    // It rests after a while. When the visitor comes back to the panel, it shows the step again.
    new IntersectionObserver(([seen]) => { if (seen.isIntersecting) to(list, true); }, { threshold: .1 }).observe(box);
    return to;
  };

  return { hello, look, tap, guide, again };
})();
