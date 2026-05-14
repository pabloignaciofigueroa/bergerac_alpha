/*
  src/scripts/home/hero-bergerac.js
  - SplitText simple sobre H1
  - Timeline page-load (espera bergerac:intro-done)
  - Loop yoyo en piezas decorativas
  - Parallax scroll en isotipo y piezas
*/
import { gsap, ScrollTrigger, EASE, DUR, splitChars, prefersReducedMotion, mm } from "../global/gsap-setup.js";

function start() {
  const hero = document.querySelector(".hero-bergerac");
  if (!hero) return;

  const eyebrow  = hero.querySelector('[data-anim="eyebrow"]');
  const subtitle = hero.querySelector('[data-anim="subtitle"]');
  const ctas     = hero.querySelector('[data-anim="ctas"]');
  const isotipoWrap = hero.querySelector('[data-anim="isotipo"]');
  const titleSpans = hero.querySelectorAll('[data-split-chars]');
  const pieces = hero.querySelectorAll('[data-creative-section="home"] .creative-piece');

  const allChars = [];
  titleSpans.forEach((s) => {
    allChars.push(...splitChars(s));
  });

  if (prefersReducedMotion()) {
    gsap.set([eyebrow, ...allChars, subtitle, ctas, isotipoWrap, ...pieces], { opacity: 1, y: 0, scale: 1, rotation: 0 });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: EASE.outPower3 } });

  tl.from(eyebrow, {
      opacity: 0, y: 16, duration: DUR.short,
    }, 0)
    .from(allChars, {
      yPercent: 110, opacity: 0,
      stagger: 0.025,
      duration: DUR.long,
    }, 0.1)
    .from(subtitle, {
      opacity: 0, y: 24, duration: DUR.short,
    }, 0.5)
    .from(ctas.children, {
      opacity: 0, y: 18, stagger: 0.08, duration: DUR.short,
    }, 0.65)
    .from(isotipoWrap, {
      opacity: 0, scale: 0.7, rotation: -8, duration: DUR.long, ease: EASE.outBack,
    }, 0.2)
    .from(pieces, {
      scale: 0, opacity: 0, rotation: (i) => [-40, 40, -30, 30][i],
      stagger: 0.08, duration: 0.9, ease: EASE.outBack,
    }, 0.15);

  /* loop yoyo per piece (solo desktop/tablet) */
  mm.add("(min-width: 720px) and (prefers-reduced-motion: no-preference)", () => {
    const loops = [
      { sel: '[data-piece="purple"]',  y: -20, rot:  5,  dur: 3.0, delay: 0.0 },
      { sel: '[data-piece="magenta"]', y: 15,  rot: -8,  dur: 2.5, delay: 0.5 },
      { sel: '[data-piece="amber"]',   y: -12, rot: 10,  dur: 3.5, delay: 1.0 },
      { sel: '[data-piece="blue"]',    y: 18,  rot: -5,  dur: 2.8, delay: 0.3 },
    ];
    loops.forEach((l) => {
      gsap.to(l.sel, {
        y: l.y, rotation: l.rot,
        duration: l.dur, delay: l.delay,
        ease: EASE.inOutSine,
        yoyo: true, repeat: -1,
      });
    });

    /* parallax sutil sobre isotipo */
    gsap.to(isotipoWrap, {
      y: -80,
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
    gsap.to(pieces, {
      y: -120,
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });
  });
}

if (document.documentElement.classList.contains("intro-done")) {
  start();
} else {
  document.addEventListener("bergerac:intro-done", start, { once: true });
  /* fallback si la intro no dispara nunca */
  window.setTimeout(() => {
    if (!document.documentElement.classList.contains("intro-done")) start();
  }, 4500);
}
