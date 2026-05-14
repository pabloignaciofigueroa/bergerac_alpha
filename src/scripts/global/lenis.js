/*
  src/scripts/global/lenis.js
  Scroll suave global con Lenis. Respeta prefers-reduced-motion y se sincroniza
  con ScrollTrigger para no romper las animaciones GSAP existentes.
*/
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap-setup.js";

if (!prefersReducedMotion()) {
  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    smoothTouch: false,
  });

  // Sincronizar Lenis con GSAP + ScrollTrigger
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Exponer para debug y para integraciones puntuales (anclas, etc.)
  window.__lenis = lenis;

  // Soportar links de ancla nativos vía Lenis
  document.addEventListener("click", (e) => {
    const anchor = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80 });
    }
  });
}
