/*
  src/scripts/home/motion-lab.js
  - Cards entran con rotateX 3D
  - Stats: contadores animados a su valor final
  - Badges: stagger pop
*/
import { gsap, ScrollTrigger, EASE, mm } from "../global/gsap-setup.js";

const section = document.querySelector(".motion-lab");
if (section) {
  const cards = section.querySelectorAll(".motion-lab__card");
  const stats = section.querySelectorAll("[data-stat]");
  const badges = section.querySelectorAll(".motion-lab__badge");

  function formatNum(value, format) {
    if (format === "k") {
      if (value >= 1000) return (value / 1000).toFixed(1).replace(/\.0$/, "") + "K";
      return Math.round(value).toString();
    }
    return Math.round(value).toString();
  }

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(cards, {
      opacity: 0,
      y: 60,
      rotationX: -22,
      transformOrigin: "center top",
      stagger: 0.12,
      duration: 0.9,
      ease: EASE.outPower3,
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    stats.forEach((el) => {
      const value = Number(el.dataset.statValue);
      const prefix = el.dataset.statPrefix || "";
      const suffix = el.dataset.statSuffix || "";
      const format = el.dataset.statFormat || "";
      const obj = { n: 0 };
      gsap.to(obj, {
        n: value,
        duration: 1.8,
        ease: EASE.outQuint,
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
        onUpdate: () => {
          el.textContent = prefix + formatNum(obj.n, format) + suffix;
        },
      });
    });

    gsap.from(badges, {
      opacity: 0,
      scale: 0.7,
      stagger: 0.04,
      duration: 0.5,
      ease: EASE.outBack,
      scrollTrigger: { trigger: ".motion-lab__badges", start: "top 90%", toggleActions: "play none none reverse" },
    });
  });
}
