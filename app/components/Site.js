'use client';

import { useEffect } from 'react';

/*
  Behaviour for every public page, as plain DOM code keyed on data attributes, so
  the pages stay server components. Each block runs only if its markup exists.
  GSAP, ScrollTrigger and Lenis load on the homepage only, for the opening scene, and
  never when the visitor asks for reduced motion.
*/
export default function Site() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const off = [];
    const on = (el, ev, fn, opt) => {
      if (!el) return;
      el.addEventListener(ev, fn, opt);
      off.push(() => el.removeEventListener(ev, fn, opt));
    };
    const timers = [];
    let lenis = null;

    /* ---------- Header ---------- */
    const header = $('[data-header]');
    const menuBtn = $('[data-menu]');
    const setMenu = (open) => {
      header.toggleAttribute('data-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
      document.documentElement.classList.toggle('is-locked', open);
      if (open) lenis?.stop(); else lenis?.start();
    };
    on(menuBtn, 'click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
    on(document, 'keydown', (e) => {
      if (e.key !== 'Escape' || !header.hasAttribute('data-open')) return;
      setMenu(false);
      menuBtn.focus();
    });
    $$('nav a, .head-cta', header).forEach((a) => on(a, 'click', () => setMenu(false)));

    // Reading down hides the header; any move up brings it back.
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      header.classList.toggle('is-solid', y > 30);
      if (Math.abs(y - lastY) > 6) {
        header.classList.toggle('is-away', y > lastY && y > 300 && !header.contains(document.activeElement));
        lastY = y;
      }
    };
    on(window, 'scroll', onScroll, { passive: true });
    on(header, 'focusin', () => header.classList.remove('is-away'));
    onScroll();

    /* ---------- Artwork: fetched well before it is reached, so a fast scroll never meets a gap ---------- */
    const early = $$('img[data-early]');
    if (early.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.loading = 'eager'; io.unobserve(en.target); } });
      }, { rootMargin: '3500px 0px' });
      early.forEach((img) => io.observe(img));
      off.push(() => io.disconnect());
    }

    /* ---------- Homepage opening: a website is made behind the words ---------- */
    let alive = true;
    const hero = $('[data-hero]');
    if (hero && !reduce) startBuild();

    async function startBuild() {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]);
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);
      lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.13 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      hero.classList.add('is-live');
      const tall = matchMedia('(max-aspect-ratio: 1/1)').matches;
      hero.classList.toggle('is-tall', tall);
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });

      // The scene: its layout draws itself on arrival, then the scroll sets each real part in
      // place, brings up the colour and pulls the camera back. Everything is a plain transform.
      const cam = $('[data-cam]', hero);
      const draw = gsap.fromTo('[data-draw]', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2.2, ease: 'power2.inOut' });
      const near = (at) => () => innerHeight * (at + 0.015) - cam.offsetTop; // puts the middle screen at this height
      const full = 0.625; // hero.css lays the scene out 1.6 times larger
      const back = tall ? 0.96 : 0.955;
      tl.fromTo(cam, { scale: full * (tall ? 3 : 2.55), y: near(tall ? 0.74 : 0.61), rotationX: 14, rotationY: -10, rotation: -2, transformPerspective: 2600 }, { scale: full * (tall ? 2.5 : 2.15), y: near(0.5), rotationX: 5, rotationY: 9, rotation: 1.5, duration: 3.4, ease: 'sine.inOut' }, 0)
        .to(cam, { scale: full * back, y: 0, rotationX: 0, rotationY: 0, rotation: 0, duration: 2.8, ease: 'power2.inOut' }, 3.4)
        .to(cam, { scale: full, duration: 2, ease: 'sine.out' }, 6.2)
        .fromTo('[data-lines]', { scale: back }, { scale: 1, duration: 2, ease: 'sine.out' }, 6.2)
        .fromTo('[data-photo]', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power1.inOut' }, 0.9)
        .fromTo('[data-veil]', { opacity: 0 }, { opacity: 0.7, duration: 0.9 }, 0.9)
        .to('[data-veil]', { opacity: 0, duration: 1.2, ease: 'power1.inOut' }, 3.6)
        .fromTo('[data-shell]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 3.4);
      $$('[data-fill]', hero).forEach((el, i) => tl.fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power1.inOut' }, 4.7 + i * 0.25));
      $$('[data-phone]', hero).forEach((el, i) => tl.fromTo(el, { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: 'power3.out' }, 5.7 + i * 0.2));
      Object.entries({ bar: 1.6, logo: 2, nav: 2.2, call: 2.6, title: 3.8, sub: 4.05 }).forEach(([part, at]) => {
        tl.fromTo(`[data-part="${part}"]`, { autoAlpha: 0, y: part === 'bar' ? -70 : 60, scale: part === 'bar' ? 1 : 1.3 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' }, at);
      });

      // The view leans slightly with the pointer.
      const view = $('[data-view]', hero);
      const lean = { duration: 0.9, ease: 'power3.out' };
      const leanX = gsap.quickTo(view, 'x', lean);
      const leanY = gsap.quickTo(view, 'y', lean);
      on(window, 'pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        leanX((0.5 - e.clientX / innerWidth) * innerWidth * 0.024);
        leanY((0.5 - e.clientY / innerHeight) * innerHeight * 0.024);
      }, { passive: true });

      // Words: each statement leaves through its own edge before the next one rises.
      const lines = (n) => `[data-say="${n}"] .rise > span`;
      const last = $('[data-say="2"]', hero);
      const size = (s) => parseFloat(getComputedStyle($(s, hero)).fontSize);
      const late = tall ? 4.7 : 5.6;
      const rise = { yPercent: 0, rotate: 0, duration: 0.8, stagger: 0.18, ease: 'power3.out' };
      const leave = { yPercent: -130, duration: 0.7, stagger: 0.12, ease: 'power2.in' };
      gsap.set('.say .rise > span', { yPercent: 130, rotate: 3 });
      gsap.set('[data-finale] .rise > span', { yPercent: 130 });
      off.push(() => gsap.set('.says .rise > span', { clearProps: 'all' }));
      // Its own entrance may still be running here, so the resting state is stated, not measured.
      tl.fromTo('[data-open-more]', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -50, duration: 0.6, ease: 'power1.in' }, 0.1)
        .to('.open .rise', { yPercent: -60, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power2.in' }, 0.3)
        .to(lines(1), rise, 1.4)
        .to('[data-calm]', { autoAlpha: 0, duration: 0.9 }, 0.2)
        .to(lines(1), leave, 3)
        // The last line waits until the camera has pulled back and left room above the screens.
        .fromTo(last, { y: () => innerHeight * 0.3 - last.offsetTop - last.offsetHeight / 2, scale: () => size('[data-say="1"]') / size('[data-say="2"]') }, { y: 0, scale: 1, duration: 2, ease: 'power2.out' }, late)
        .to(lines(2), rise, late)
        // As the camera settles, the lines appear behind the screens and the rest of the closing
        // message arrives around the heading.
        .fromTo('[data-lines]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, ease: 'power1.inOut' }, 7.3)
        .to('[data-finale] .rise > span', { yPercent: 0, duration: 0.7, stagger: 0.16, ease: 'power3.out' }, 7)
        .fromTo('[data-finale-cta]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 7.35)
        .to({}, { duration: 0.7 }, 8.2);
      ScrollTrigger.refresh();
      off.push(() => { draw.revert(); tl.scrollTrigger?.kill(); tl.revert(); hero.classList.remove('is-live', 'is-tall'); gsap.ticker.remove(tick); lenis.destroy(); lenis = null; gsap.set(view, { clearProps: 'transform' }); });
    }

    /* ---------- Services list: a click shows a service, a click on the one showing opens its page ---------- */
    const index = $('[data-index]');
    if (index) {
      const wide = matchMedia('(min-width: 901px)'); // on smaller screens every picture is already visible
      on(index, 'click', (e) => {
        const item = e.target.closest('li');
        if (!item || !wide.matches || e.ctrlKey || e.metaKey || e.shiftKey || item.classList.contains('is-on')) return;
        e.preventDefault();
        $$('li', index).forEach((li) => li.classList.toggle('is-on', li === item));
      });
    }

    /* ---------- Capability map: parts connect as each service is read ---------- */
    const system = $('[data-system]');
    if (system && !reduce && 'IntersectionObserver' in window) {
      const steps = $$('[data-step]', system);
      const pieces = $$('[data-piece]', system);
      const small = innerWidth <= 900;
      system.classList.add('is-live');
      const io = new IntersectionObserver(() => {
        const line = innerHeight * (small ? 0.74 : 0.62);
        let last = 0;
        steps.forEach((m, i) => { if (m.getBoundingClientRect().top < line) last = i; });
        steps.forEach((m, i) => m.classList.toggle('is-now', i === last));
        pieces.forEach((s) => { const n = Number(s.dataset.piece); s.classList.toggle('is-in', n <= last); s.classList.toggle('is-now', n === last); });
      }, { rootMargin: small ? '0px 0px -26% 0px' : '0px 0px -38% 0px', threshold: [0, 0.01] });
      steps.forEach((m) => io.observe(m));
      off.push(() => io.disconnect());
    }

    /* ---------- The build line: finishes itself once, then belongs to the visitor ---------- */
    const builds = $$('[data-build]');
    builds.forEach((b) => {
      const input = $('input', b);
      on(input, 'pointerdown', () => b.classList.add('is-held'));
      on(input, 'keydown', () => b.classList.add('is-held'));
      on(input, 'input', () => b.style.setProperty('--at', `${input.value}%`));
    });
    if (builds.length && !reduce && 'IntersectionObserver' in window) {
      builds.forEach((b) => b.classList.add('is-apart'));
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.remove('is-apart'); io.unobserve(en.target); } });
      }, { threshold: 0.4 });
      builds.forEach((b) => io.observe(b));
      off.push(() => io.disconnect());
    }

    /* ---------- Service detail: build a brief that carries into the contact form ---------- */
    const scope = $('[data-scope]');
    if (scope) {
      const boxes = $$('input[type="checkbox"]', scope);
      const link = $('[data-brief-link]');
      const count = $('[data-brief-count]');
      const update = () => {
        const picked = boxes.filter((b) => b.checked).map((b) => b.value);
        const q = new URLSearchParams({ service: scope.dataset.scope });
        if (picked.length) q.set('scope', picked.join(', '));
        link.href = `/contact?${q}`;
        count.textContent = picked.length ? `${picked.length} selected` : '';
      };
      boxes.forEach((b) => on(b, 'change', update));
      update();
    }

    /* ---------- AI: retrieve versus create ---------- */
    const gen = $('[data-gen]');
    if (gen) {
      const modes = $$('[data-mode]', gen);
      const out = $('[data-gen-out]', gen);
      modes.forEach((b) =>
        on(b, 'click', () => {
          modes.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
          gen.dataset.state = b.dataset.mode;
          // Restart the word sequence each time a mode is chosen.
          out.classList.remove('is-run');
          void out.offsetWidth;
          out.classList.add('is-run');
        })
      );
    }

    /* ---------- Testimonials filter ---------- */
    const filters = $$('[data-filter]');
    if (filters.length) {
      const items = $$('[data-tags]');
      const count = $('[data-filter-count]');
      filters.forEach((b) =>
        on(b, 'click', () => {
          const id = b.dataset.filter;
          filters.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
          let n = 0;
          items.forEach((it) => {
            const show = id === 'all' || it.dataset.tags.split(' ').includes(id);
            it.hidden = !show;
            if (show) n += 1;
          });
          count.textContent = `${n} ${n === 1 ? 'review' : 'reviews'} shown`;
        })
      );
    }

    /* ---------- Contact form ---------- */
    const form = $('[data-form]');
    if (form) {
      const status = $('[data-status]', form);
      const q = new URLSearchParams(location.search);
      const pick = [...form.querySelectorAll('select option[data-id]')].find((o) => o.dataset.id === q.get('service'));
      if (pick) pick.selected = true;
      if (q.get('scope') && form.elements.message) form.elements.message.value = `I am interested in: ${q.get('scope').slice(0, 300)}.\n\n`;
      if (q.get('contact') === 'sent') {
        status.dataset.tone = 'ok';
        status.textContent = 'Thanks, your enquiry has been received.';
      } else if (q.get('contact') === 'error') {
        status.dataset.tone = 'error';
        status.textContent = 'The enquiry was not sent. Check your name, email and message, or email info@amirait.com.';
      }
      on(form, 'submit', async (e) => {
        e.preventDefault();
        $$('[aria-invalid]', form).forEach((f) => f.removeAttribute('aria-invalid'));
        const bad = $$('input[required], textarea[required]', form).filter((f) => !f.checkValidity());
        if (bad.length) {
          bad.forEach((f) => f.setAttribute('aria-invalid', 'true'));
          status.dataset.tone = 'error';
          status.textContent = 'Add your name, a valid email and a few words about the project.';
          bad[0].focus();
          return;
        }
        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        status.dataset.tone = '';
        status.textContent = 'Sending…';
        try {
          const res = await fetch('/api/contact', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
          const data = await res.json();
          status.dataset.tone = res.ok ? 'ok' : 'error';
          status.textContent = data.message;
          if (res.ok) form.reset();
        } catch {
          status.dataset.tone = 'error';
          status.textContent = 'The message could not be sent. Check your connection, or email info@amirait.com.';
        } finally {
          btn.disabled = false;
        }
      });
    }

    /* ---------- Contact details: is the studio open right now, in Dehradun time ---------- */
    const openNow = $('[data-open-now]');
    if (openNow) {
      const tick = () => {
        const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', weekday: 'short', hourCycle: 'h23' }).formatToParts(new Date());
        const get = (t) => p.find((x) => x.type === t)?.value;
        const h = Number(get('hour'));
        openNow.textContent = get('weekday') !== 'Sun' && h >= 9 && h < 22 ? 'We are open right now' : 'We are closed right now, but you can still write';
      };
      tick();
      timers.push(setInterval(tick, 60000));
    }

    /* ---------- Policies: highlight the section being read ---------- */
    const toc = $('[data-toc]');
    if (toc && 'IntersectionObserver' in window) {
      const links = $$('a', toc);
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            links.forEach((a) => (a.hash === `#${en.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
          });
        },
        { rootMargin: '-20% 0px -70% 0px' }
      );
      $$('[data-section]').forEach((s) => io.observe(s));
      off.push(() => io.disconnect());
    }

    return () => {
      alive = false;
      off.forEach((f) => f());
      timers.forEach(clearInterval);
      document.documentElement.classList.remove('is-locked');
    };
  }, []);

  return null;
}
