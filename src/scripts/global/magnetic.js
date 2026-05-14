/*
  src/scripts/global/magnetic.js
  Efecto magnético para .btn--magnetic — el botón sigue al cursor.
  Desactivado bajo prefers-reduced-motion y en touch devices.
*/
import { gsap, EASE } from "./gsap-setup.js";

function isTouch() {
  return window.matchMedia("(hover: none), (pointer: coarse)").matches;
}

function bind() {
  if (isTouch()) return;
  const buttons = document.querySelectorAll(".btn--magnetic");
  buttons.forEach((btn) => {
    if (btn.dataset.magneticBound === "1") return;
    btn.dataset.magneticBound = "1";

    const strength = 0.32;
    let rect = null;
    const measure = () => { rect = btn.getBoundingClientRect(); };

    btn.addEventListener("mouseenter", measure);
    btn.addEventListener("mousemove", (e) => {
      if (!rect) measure();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      gsap.to(btn, {
        x: dx * strength,
        y: dy * strength,
        duration: 0.4,
        ease: EASE.outPower3,
      });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: EASE.outElastic,
      });
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bind);
} else {
  bind();
}
