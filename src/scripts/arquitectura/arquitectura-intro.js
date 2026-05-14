/*
  src/scripts/home/services-disassemble.js
  - El isotipo central se "desarma": cada pieza vuela hacia su card de servicio.
  - Las cards entran desde abajo con stagger.
  - Mobile: sin pin, fade-in simple.
*/
import { gsap, ScrollTrigger, EASE, mm } from "../global/gsap-setup.js";

const section = document.querySelector(".services");
if (section) {
  const cards = section.querySelectorAll(".services__card");
  const bigIso = section.querySelector(".services__big-iso");
  const pieces = section.querySelectorAll(".services__big-iso .iso-piece");

  mm.add("(min-width: 720px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.set(cards, { opacity: 0, y: 60 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 60%",
        end: "bottom 30%",
        toggleActions: "play none none reverse",
      },
      defaults: { ease: EASE.outPower3 },
    });

    /* Desarmar el isotipo: cada pieza vuela a su esquina */
    tl.to(pieces[0], { x: -180, y: -40, rotation: -8,  duration: 0.9 }, 0)
      .to(pieces[1], { x:  180, y: -40, rotation:  8,  duration: 0.9 }, 0)
      .to(pieces[2], { x: -180, y:  60, rotation: -12, duration: 0.9 }, 0)
      .to(pieces[3], { x:  180, y:  60, rotation:  12, duration: 0.9 }, 0)
      .to(bigIso,    { scale: 0.85, opacity: 0.5, duration: 0.6 }, 0)
      .to(cards, {
        opacity: 1, y: 0,
        stagger: 0.1,
        duration: 0.7,
      }, 0.2);
  });

  mm.add("(max-width: 719px), (prefers-reduced-motion: reduce)", () => {
    gsap.set(cards, { opacity: 0, y: 30 });
    gsap.to(cards, {
      opacity: 1, y: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: EASE.outPower3,
      scrollTrigger: {
        trigger: ".services__cards",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  });
}
