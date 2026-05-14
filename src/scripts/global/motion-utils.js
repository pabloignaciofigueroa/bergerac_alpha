/*
  src/scripts/global/motion-utils.js
  Activa el sistema [data-animate]: añade .is-visible cuando el elemento
  entra en viewport, respetando prefers-reduced-motion.

  Uso:
    <div data-animate="fade-up">…</div>
    <div data-animate-stagger>
      <div data-animate="fade-up">1</div>
      <div data-animate="fade-up">2</div>
    </div>
*/
import { prefersReducedMotion } from "./gsap-setup.js";

export function initDataAnimate({ root = document, threshold = 0.18, rootMargin = "0px 0px -8% 0px" } = {}) {
  const targets = root.querySelectorAll("[data-animate]");
  if (!targets.length) return;

  if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  // Stagger index (--i) por grupo
  root.querySelectorAll("[data-animate-stagger]").forEach((group) => {
    const children = group.querySelectorAll(":scope > [data-animate]");
    children.forEach((child, i) => child.style.setProperty("--i", String(i % 12)));
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold, rootMargin },
  );

  targets.forEach((el) => io.observe(el));
}

// Auto-init en DOMContentLoaded para que cualquier página lo herede sin esfuerzo.
if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initDataAnimate());
  } else {
    initDataAnimate();
  }
}
