/*
  src/scripts/arquitectura/arquitectura-gallery.js
  Carrusel Swiper de los caminos de evolución de marca.
  Reveal de cabecera con GSAP/ScrollTrigger, como antes.
*/
import Swiper from "swiper";
import { Navigation, Pagination, A11y, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { gsap, ScrollTrigger, EASE, mm, prefersReducedMotion } from "../global/gsap-setup.js";

const section = document.querySelector(".work");

if (section) {
  const swiperEl = section.querySelector("[data-arquitectura-gallery]");
  if (swiperEl) {
    new Swiper(swiperEl, {
      modules: [Navigation, Pagination, A11y, Keyboard],
      slidesPerView: 1.05,
      spaceBetween: 18,
      grabCursor: true,
      keyboard: { enabled: true },
      breakpoints: {
        640:  { slidesPerView: 1.6, spaceBetween: 22 },
        900:  { slidesPerView: 2.1, spaceBetween: 28 },
        1180: { slidesPerView: 2.4, spaceBetween: 32 },
      },
      pagination: {
        el: swiperEl.querySelector(".work__swiper-pagination"),
        clickable: true,
      },
      navigation: {
        prevEl: swiperEl.querySelector(".work__swiper-btn--prev"),
        nextEl: swiperEl.querySelector(".work__swiper-btn--next"),
      },
      a11y: {
        prevSlideMessage: "Anterior camino de evolución",
        nextSlideMessage: "Siguiente camino de evolución",
      },
    });
  }

  // Reveal header (compatible con [data-animate] pero con un poco de polish via GSAP)
  if (!prefersReducedMotion()) {
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const header = section.querySelector(".work__header");
      if (!header) return;
      gsap.from(header.children, {
        opacity: 0,
        y: 24,
        stagger: 0.08,
        duration: 0.6,
        ease: EASE.outPower3,
        scrollTrigger: { trigger: header, start: "top 85%", toggleActions: "play none none reverse" },
      });
    });
  }
}
