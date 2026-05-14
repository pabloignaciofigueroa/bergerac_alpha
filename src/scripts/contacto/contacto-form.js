/*
  src/scripts/home/final-cta.js
*/
import { gsap, ScrollTrigger, EASE, mm } from "../global/gsap-setup.js";

const section = document.querySelector(".final-cta");
if (section) {
  const text = section.querySelector(".final-cta__text");
  const form = section.querySelector(".final-cta__form");
  const pieces = section.querySelectorAll('[data-creative-section="contacto"] .creative-piece, [data-creative-section="contacto"] .creative-panel');

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(text.children, {
      opacity: 0, y: 30,
      stagger: 0.1,
      duration: 0.7,
      ease: EASE.outPower3,
      scrollTrigger: { trigger: text, start: "top 80%", toggleActions: "play none none reverse" },
    });

    gsap.from(form, {
      opacity: 0, y: 80,
      duration: 0.9,
      ease: EASE.outPower3,
      scrollTrigger: { trigger: form, start: "top 85%", toggleActions: "play none none reverse" },
    });

    gsap.to(pieces, {
      y: -80,
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.4,
      },
    });
  });
}
