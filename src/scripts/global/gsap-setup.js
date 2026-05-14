/*
  src/scripts/global/gsap-setup.js
  Registra plugins GSAP una sola vez y expone constantes/helpers.
*/
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

export const EASE = {
  outPower3:    "power3.out",
  outBack:      "back.out(1.7)",
  inOutSine:    "sine.inOut",
  inOutExpo:    "expo.inOut",
  outQuint:     "quint.out",
  outElastic:   "elastic.out(1, 0.3)",
};

export const DUR = {
  micro: 0.2,
  short: 0.4,
  base:  0.6,
  long:  0.9,
  hero:  1.2,
};

export const mm = gsap.matchMedia();

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Split simple por caracteres manteniendo cada palabra como unidad responsive. */
export function splitChars(el) {
  if (!el) return [];
  const raw = el.textContent.trim();
  el.textContent = "";
  const frag = document.createDocumentFragment();
  const chars = [];

  raw.split(/\s+/).forEach((word, wordIndex, words) => {
    const wordWrap = document.createElement("span");
    wordWrap.className = "word-char-wrap";
    wordWrap.style.display = "inline-block";
    wordWrap.style.whiteSpace = "nowrap";

    for (const ch of word) {
      const span = document.createElement("span");
      span.className = "char";
      span.style.display = "inline-block";
      span.style.willChange = "transform, opacity";
      span.textContent = ch;
      wordWrap.appendChild(span);
      chars.push(span);
    }

    frag.appendChild(wordWrap);
    if (wordIndex < words.length - 1) frag.appendChild(document.createTextNode(" "));
  });

  el.appendChild(frag);
  return chars;
}

function splitCharsLegacy(el) {
  if (!el) return [];
  const raw = el.textContent;
  el.textContent = "";
  const frag = document.createDocumentFragment();
  const chars = [];
  for (const ch of raw) {
    const span = document.createElement("span");
    span.className = "char";
    span.style.display = "inline-block";
    span.style.willChange = "transform, opacity";
    span.textContent = ch === " " ? " " : ch;
    frag.appendChild(span);
    chars.push(span);
  }
  el.appendChild(frag);
  return chars;
}

/* Split por palabras manteniendo el wrap natural. */
export function splitWords(el) {
  if (!el) return [];
  const raw = el.textContent.trim();
  el.textContent = "";
  const frag = document.createDocumentFragment();
  const words = [];
  const parts = raw.split(/\s+/);
  parts.forEach((word, i) => {
    const wrap = document.createElement("span");
    wrap.className = "word-wrap";
    wrap.style.display = "inline-block";
    wrap.style.overflow = "hidden";
    wrap.style.verticalAlign = "top";

    const inner = document.createElement("span");
    inner.className = "word";
    inner.style.display = "inline-block";
    inner.style.willChange = "transform, opacity";
    inner.textContent = word;
    wrap.appendChild(inner);
    frag.appendChild(wrap);
    if (i < parts.length - 1) frag.appendChild(document.createTextNode(" "));
    words.push(inner);
  });
  el.appendChild(frag);
  return words;
}

export { gsap, ScrollTrigger, Flip };
