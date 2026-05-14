/*
  src/scripts/global/intro.js
  Timeline GSAP: 4 piezas vuelan desde los bordes y ensamblan la B Bergerac.
  Al terminar, oculta el overlay y dispara evento 'bergerac:intro-done'.
*/
import { gsap, EASE, DUR, prefersReducedMotion } from "./gsap-setup.js";

const overlay = document.querySelector("#intro-bergerac");

function finish() {
  if (!overlay) return;
  overlay.classList.add("is-hidden");
  document.documentElement.classList.add("intro-done");
  document.dispatchEvent(new CustomEvent("bergerac:intro-done"));
}

if (overlay) {
  const pieces = overlay.querySelectorAll(".intro-bergerac__iso .iso-piece");

  if (prefersReducedMotion()) {
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.3,
      onComplete: finish,
    });
  } else {
    const tl = gsap.timeline({ onComplete: finish, defaults: { overwrite: "auto" } });
    tl.set(overlay, { opacity: 1 })
      .from(pieces, {
        x: (i) => [-window.innerWidth, window.innerWidth, -window.innerWidth, window.innerWidth][i],
        y: (i) => [-window.innerHeight, -window.innerHeight, window.innerHeight, window.innerHeight][i],
        scale: 0.4,
        rotation: (i) => [-90, 90, -180, 180][i],
        opacity: 0,
        duration: DUR.long,
        stagger: 0.06,
        ease: EASE.outBack,
      })
      .to({}, { duration: 0.25 })
      .to(overlay, {
        opacity: 0,
        duration: DUR.short,
        ease: EASE.outPower3,
      });
  }

  /* Fallback de seguridad: si algo se atora, sacar el overlay tras 4s. */
  window.setTimeout(finish, 4000);
}
