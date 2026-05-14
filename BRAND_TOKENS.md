# BRAND_TOKENS — Bergerac

Referencia rápida. Cualquier color, fuente o easing usado en el código debe salir de aquí. Si no está acá, no se usa.

---

## 1. Paleta

| Token CSS | Hex | Uso |
|-----------|-----|-----|
| `--color-purple` | `#7B22D4` | Pieza superior izquierda del isotipo. Acento principal. |
| `--color-magenta` | `#E8197A` | Pieza superior derecha. Acento de eyebrow / supertítulos small caps. |
| `--color-amber` | `#F5A623` | Pieza inferior izquierda. Acento de cards y badges. |
| `--color-blue` | `#00AAFF` | Pieza inferior derecha. Acento de links y secundarios. |
| `--color-black` | `#1A1A1A` | Tipografía principal, botones primarios, footer. |
| `--color-white` | `#FFFFFF` | Fondo base de la web. |
| `--color-gray` | `#F5F5F5` | Surface secundaria, cards neutras. |
| `--color-dark-bg` | `#0D0D0D` | Fondo Escena 4 (Motion Lab) — ÚNICO uso de dark. |

**Regla:** los colores nunca se mezclan ni se generan variaciones. Si necesitas hover, usa opacidad o capa (`rgba(--color-x, 0.85)`), no un nuevo hex.

---

## 2. Tipografías

| Token | Familia | Peso | Uso |
|-------|---------|------|-----|
| `--font-display` | Recoleta Bold (fallback: Fraunces / serif) | 900 | H1, H2 hero, titulares grandes. |
| `--font-wordmark` | Recoleta Black (idem) | 900 | Wordmark "bergerac", todo minúsculas. |
| `--font-body` | Inter (fallback: system-ui) | 400 / 600 | Body, subtítulos, navegación. |
| `--font-mono` | JetBrains Mono (fallback: ui-monospace) | 400 | Code snippets en Motion Lab. |

Self-host en `public/fonts/`. `@font-face` se declara en `src/styles/tokens.css`. Carga con `font-display: swap`.

### Tamaños tipográficos (clamp, no fixed)

```css
--text-h1: clamp(48px, 9vw, 128px);   /* hero */
--text-h2: clamp(36px, 6vw, 80px);    /* sección */
--text-h3: clamp(24px, 3vw, 40px);    /* card title */
--text-body: clamp(16px, 1.6vw, 20px);
--text-small: clamp(13px, 1.2vw, 15px);
--text-eyebrow: clamp(11px, 1vw, 13px); /* small caps */
```

### Tracking

- Display (h1/h2): `letter-spacing: -0.04em` (negativo, justo).
- Body: `letter-spacing: 0`.
- Eyebrow / small caps: `letter-spacing: 0.12em`, `text-transform: uppercase`.

---

## 3. Spacing / Layout

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 48px;
--space-8: 64px;
--space-9: 96px;
--space-10: 128px;

--radius-sm: 8px;
--radius-md: 18px;
--radius-lg: 32px;
--radius-pill: 999px;

--container-max: 1440px;
--container-pad: clamp(20px, 4vw, 64px);
```

---

## 4. Easings GSAP

```js
// Importables desde src/scripts/global/gsap-setup.js como `EASE`
export const EASE = {
  outPower3: "power3.out",     // entrada general
  outBack: "back.out(1.7)",    // piezas que entran (intro, hero shapes)
  inOutSine: "sine.inOut",     // loops yoyo (flotación)
  inOutExpo: "expo.inOut",     // transiciones grandes
  outQuint: "quint.out",       // hover sutil
};

// Durations canónicas
export const DUR = {
  micro: 0.2,    // hover, focus
  short: 0.4,    // botones, microinteracciones
  base: 0.6,     // reveal estándar
  long: 0.9,     // entrada de sección
  hero: 1.2,     // intro de página
};
```

---

## 5. Sombras

```css
--shadow-sm: 0 2px 8px rgba(26, 26, 26, 0.06);
--shadow-md: 0 8px 32px rgba(26, 26, 26, 0.12);
--shadow-lg: 0 24px 64px rgba(26, 26, 26, 0.18);
--shadow-pop: 6px 6px 0 var(--color-black); /* botón estilo neo-brutal */
```

---

## 6. Copy oficial (cerrado)

| Slot | Texto |
|------|-------|
| Hero eyebrow | `UN LABORATORIO DIGITAL CON PROPÓSITO` |
| Hero H1 | `Ideas en movimiento.\nMarcas con impacto.` |
| Hero subtitle | `Diseñamos sistemas digitales que impulsan marcas. Estrategia, identidad, web y motion construidos como un sistema vivo.` |
| Hero CTA primario | `Ver trabajos →` |
| Hero CTA secundario | `Hablemos` |
| Header CTA | `Hablemos →` |
| Services título | `Un sistema para impulsar marcas.` |
| Services pilares | `Estrategia` / `Identidad` / `Tecnología` / `Motion` |
| Work título | `Caos creativo. Orden estratégico.` |
| Work proyectos placeholder | `Nebula` / `Vértice` / `Aura` / `Aria` |
| Motion Lab título | `Interfaces que inspiran.\nSistemas que funcionan.` |
| Motion Lab stats | `24.8K usuarios` / `+42% rendimiento` / `15+ proyectos` |
| Component System título | `Diseñado para escalar.` |
| Final CTA título | `Construyamos algo que no parezca plantilla.` |
| Final CTA botón | `Agendar conversación →` |
| Footer copyright | `© 2024 Bergerac — Laboratorio digital.` |
| Footer socials | `Instagram` · `LinkedIn` · `Dribbble` |

**Regla:** este copy no se inventa ni se modifica sin pasar por el usuario. Si una sección necesita texto adicional, dejar placeholder `[TBD: descripción]` en el JSON y avisar.

---

## 7. Reglas de uso de las 4 piezas del isotipo

| Pieza | Color | Forma | Animación canónica |
|-------|-------|-------|--------------------|
| Sup. izq. | Purple `#7B22D4` | Cuadrado redondeado | `y: -20, rotation: 5, yoyo` |
| Sup. der. | Magenta `#E8197A` | Pentágono / flecha | `y: 15, rotation: -8, yoyo` |
| Inf. izq. | Amber `#F5A623` | Triángulo | `y: -12, rotation: 10, yoyo` |
| Inf. der. | Blue `#00AAFF` | Semicírculo (D) | `y: 18, rotation: -5, yoyo` |

Cada pieza tiene clase CSS independiente: `.iso-piece`, `.iso-piece--purple`, `.iso-piece--magenta`, `.iso-piece--amber`, `.iso-piece--blue`.

Los `delay` y `duration` de cada pieza están en `BERGERAC_PROJECT_CLAUDE.md` líneas 155-168 — usar idénticos.

---

## 8. Accesibilidad — mínimos no negociables

- Todo botón con `:focus-visible` outline de 3px en `--color-purple`.
- Contraste WCAG AA: tipografía sobre fondo blanco usa `--color-black` (#1A1A1A da AAA).
- `prefers-reduced-motion: reduce` → desactiva loops yoyo, parallax y rotaciones; mantiene fades cortos (< 0.3s).
- Todo SVG decorativo con `aria-hidden="true"`. SVG de logo con `<title>Bergerac</title>`.
- Form: labels visibles, errores en texto + color, no solo color.

---

## 9. Tokens Tailwind v4 (espejo para islas React)

Cuando se integra cult-ui (Fase 6 — ver `PLAN.md §12`), Tailwind v4 necesita los mismos tokens disponibles como utilities. El archivo `src/styles/tailwind.css` los expone vía `@theme`. **No es una nueva fuente de verdad** — solo refleja los CSS variables que ya viven en `tokens.css`.

```css
/* src/styles/tailwind.css */
@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities);
/* NO importar preflight — usamos nuestro reset */

@theme {
  --color-purple: #7B22D4;
  --color-magenta: #E8197A;
  --color-amber: #F5A623;
  --color-blue: #00AAFF;
  --color-black: #1A1A1A;
  --color-white: #FFFFFF;
  --color-gray: #F5F5F5;
  --color-dark: #0D0D0D;

  --font-display: 'Recoleta', 'Fraunces', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;

  --radius-sm: 8px;
  --radius-md: 18px;
  --radius-lg: 32px;
}
```

### Clases Tailwind disponibles dentro de islas

| Token | Clase Tailwind |
|-------|----------------|
| `--color-purple` | `bg-purple`, `text-purple`, `border-purple` |
| `--color-magenta` | `bg-magenta`, `text-magenta` |
| `--color-amber` | `bg-amber`, `text-amber` |
| `--color-blue` | `bg-blue`, `text-blue` |
| `--color-dark` | `bg-dark` (Motion Lab) |
| `--font-display` | `font-display` |
| `--font-body` | `font-body` |
| `--radius-md` | `rounded-md` |

### Reglas

- **Cualquier color usado en una isla cult-ui debe salir de estos tokens.** No usar las paletas default de Tailwind (`bg-zinc-900`, etc.) excepto para grises técnicos en MotionLab.
- **No re-definir tipografías en componentes cult-ui.** Heredan de `body { font-family: var(--font-body) }`.
- **Si añades un nuevo token visual**, agregarlo en TRES sitios sincronizados:
  1. Sección §1-§5 de este archivo.
  2. `src/styles/tokens.css` como `--token-name`.
  3. `src/styles/tailwind.css` `@theme {}` block.
  Si los tres no concuerdan, el código rompe.
