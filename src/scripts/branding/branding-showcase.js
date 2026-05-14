/*
  src/scripts/home/component-system.js
*/
import { gsap, ScrollTrigger, EASE, mm } from "../global/gsap-setup.js";

const section = document.querySelector(".cs");
if (section) {
  const groups = section.querySelectorAll("[data-cs-group]");

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    groups.forEach((group) => {
      const items = group.querySelectorAll("[data-cs-item]");
      gsap.from(items, {
        opacity: 0,
        y: 24,
        scale: 0.92,
        stagger: 0.05,
        duration: 0.55,
        ease: EASE.outBack,
        scrollTrigger: {
          trigger: group,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  });
}
