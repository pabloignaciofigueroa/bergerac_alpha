# 🎨 Bergerac — Landing Page con Animaciones GSAP

## Contexto del Proyecto

**Bergerac** es un estudio creativo digital. Su identidad de marca es vibrante, modular y basada en un sistema de 4 formas geométricas que juntas forman una "B".

El objetivo es construir una **landing page de alta calidad**, con animaciones fluidas usando **GSAP + ScrollTrigger**, que transforme el diseño estático de Illustrator en una experiencia digital viva.

---

## Identidad Visual (Brand Tokens)

### Paleta de colores
```css
:root {
  --color-purple:  #7B22D4;
  --color-magenta: #E8197A;
  --color-amber:   #F5A623;
  --color-blue:    #00AAFF;
  --color-black:   #1A1A1A;
  --color-white:   #FFFFFF;
  --color-gray:    #F5F5F5;
}
```

### Tipografía
- **Display / Títulos:** Recoleta Bold o similar (redondeada, geométrica)
- **Wordmark:** "bergerac" — todo minúsculas, peso Black
- **Body:** Inter o equivalente limpio

### El isotipo (las 4 formas de la "B")
Construido en SVG puro. Son 4 piezas modulares:
| Pieza | Forma | Color |
|-------|-------|-------|
| Superior izquierda | Cuadrado redondeado | Púrpura |
| Superior derecha | Pentágono/flecha | Magenta |
| Inferior izquierda | Triángulo | Ámbar |
| Inferior derecha | Semicírculo (D) | Azul |

---

## Stack Técnico

```
HTML5 + CSS3 + JavaScript
GSAP (GreenSock) + ScrollTrigger + Flip
Sin frameworks pesados (o React si se prefiere)
```

### Dependencias CDN
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/Flip.min.js"></script>
<!-- Opcional para texto -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/SplitText.min.js"></script>
```

---

## Estructura de Secciones

### 1. `<header>` — Navbar
- Logo horizontal (isotipo + wordmark) a la izquierda
- Navegación: Work · Services · Studio · Insights · Contact
- CTA pill negro: "Let's talk →"
- **Animación:** fade-in desde arriba al cargar (GSAP timeline)

### 2. `#hero` — Hero Section
- Supertítulo small caps en magenta: "A DIGITAL STUDIO WITH PURPOSE"
- Titular H1 gigante: *"Ideas en movimiento. Marcas con impacto."*
- Subtítulo: "Diseñamos sistemas digitales que impulsan marcas..."
- 2 botones: [Ver proyectos →] [Hablemos ☁]
- Isotipo 3D / flotante a la derecha (formas CSS 3D o SVG animado)
- Puntos de scroll a la izquierda (indicador vertical)
- **Animaciones GSAP:**
  - `SplitText` en H1: letras entran en cascada desde abajo
  - Formas geométricas: `gsap.to()` con `y`, `rotation`, `scale` en loop
  - Parallax suave en scroll con `ScrollTrigger`

### 3. `#services` — Un sistema para impulsar marcas
- Fondo dividido: mitad púrpura / mitad magenta
- 4 pilares con icono + título + descripción:
  - 🧭 Estrategia
  - 🎨 Diseño
  - 💻 Tecnología
  - 📈 Crecimiento
- Titular derecho: "Un sistema para impulsar marcas."
- **Animaciones:**
  - Cards entran desde izquierda con `stagger` al hacer scroll
  - Título derecho: reveal con clip-path de abajo hacia arriba

### 4. `#work` — Casos Destacados
- Título: "Cada creativo + orden estratégico."
- Slider horizontal de proyectos con flechas prev/next
- Cada card: imagen de fondo, nombre del proyecto, categoría, flecha →
- Proyectos placeholder: Nebula · Vértice · Aura · Aria
- **Animaciones:**
  - Slider con `gsap.to(x)` + drag (Draggable plugin o IntersectionObserver)
  - Cards: hover lift con `gsap.to(scale: 1.03, y: -8)`

### 5. `#tech` — Interfaces que inspiran
- Fondo oscuro (#0D0D0D)
- Título: "Interfaces que inspiran. Sistemas que funcionan."
- Grid de mockups: código, dashboard, apps
- Badges de tecnología: React, Next.js, Node
- **Animaciones:**
  - Mockups entran con `rotateX` 3D desde abajo (perspectiva)
  - Contador animado: 24.8K usuarios, +42% rendimiento

### 6. `#design-system` — Diseñado para escalar
- Fondo blanco, lado izquierdo: preview del design system
  - Colores, tipografías, componentes, navegación
- Lado derecho: texto grande + CTA
- **Animaciones:**
  - Preview del DS se construye elemento a elemento (stagger)
  - Texto: SplitText line by line reveal

### 7. `#contact` — Formulario de contacto
- Fondo oscuro con formas de color
- Título: "Tu próxima gran idea merece el mejor movimiento."
- Card blanca flotante con formulario:
  - Nombre · Email · Empresa · Mensaje
  - Botón: [Enviar mensaje →]
- Avatares de equipo + "Más de 40 marcas confían en nosotros"
- **Animaciones:**
  - Card del formulario: entrada con `gsap.fromTo(y: 80, opacity: 0)`
  - Formas de fondo: parallax lento con `ScrollTrigger`

### 8. `<footer>`
- Logo + links de navegación
- Copyright © 2024 Bergerac
- Links sociales: Instagram · LinkedIn · Dribbble
- **Animaciones:** fade-in al llegar al bottom

---

## Animaciones Globales (Mapa GSAP)

### Al cargar la página (PageLoad Timeline)
```javascript
const tl = gsap.timeline();
tl.from("nav", { y: -40, opacity: 0, duration: 0.6 })
  .from(".hero-eyebrow", { opacity: 0, y: 20, duration: 0.5 }, "-=0.2")
  .from(".hero-title .char", { 
    y: 100, opacity: 0, stagger: 0.03, duration: 0.8, ease: "power3.out" 
  }, "-=0.3")
  .from(".hero-subtitle", { opacity: 0, y: 30, duration: 0.5 }, "-=0.4")
  .from(".hero-ctas", { opacity: 0, y: 20, duration: 0.4 }, "-=0.3")
  .from(".hero-shapes .shape", { 
    scale: 0, rotation: -30, stagger: 0.1, duration: 0.8, ease: "back.out(1.7)" 
  }, "-=0.6");
```

### Formas flotantes (loop infinito)
```javascript
gsap.to(".shape-purple", {
  y: -20, rotation: 5, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1
});
gsap.to(".shape-magenta", {
  y: 15, rotation: -8, duration: 2.5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.5
});
gsap.to(".shape-amber", {
  y: -12, rotation: 10, duration: 3.5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1
});
gsap.to(".shape-blue", {
  y: 18, rotation: -5, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.3
});
```

### ScrollTrigger — Secciones
```javascript
// Reveal de secciones al hacer scroll
gsap.utils.toArray(".section-reveal").forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none none" },
    y: 60, opacity: 0, duration: 0.9, ease: "power2.out"
  });
});

// Parallax en shapes de fondo
gsap.to(".bg-shape", {
  scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1.5 },
  y: -150
});
```

### Hover en cards de proyectos
```javascript
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, { scale: 1.03, y: -8, duration: 0.3, ease: "power2.out" });
  });
  card.addEventListener("mouseleave", () => {
    gsap.to(card, { scale: 1, y: 0, duration: 0.3, ease: "power2.out" });
  });
});
```

### Contador animado (sección tech)
```javascript
gsap.from(".counter", {
  scrollTrigger: { trigger: ".counter", start: "top 85%" },
  textContent: 0,
  duration: 2,
  ease: "power1.out",
  snap: { textContent: 1 },
  stagger: 0.3
});
```

---

## Cómo pasar imágenes de referencia a Claude Code

Cuando trabajes en Claude Code, puedes pasar imágenes así:

### Flujo recomendado:
1. **Arrastra la imagen** directamente al chat de Claude Code
2. Escribe: *"Lleva esta sección de diseño a código. Usa GSAP para las animaciones. Mantén los colores y proporciones exactos."*
3. Si es una pantalla completa: *"Esta es la referencia visual del hero. Constrúyelo fielmente en HTML/CSS con GSAP."*
4. Si es un componente específico: *"Este es el botón/card/navbar. Recréalo como componente reutilizable."*

### Prompts útiles para Claude Code con imágenes:
```
"Analiza esta imagen y extrae: colores exactos, tipografía, espaciados, y constrúyelo en código."

"Convierte esta pantalla de Illustrator/Figma a HTML+CSS+GSAP. 
Prioriza: fidelidad visual, animaciones de entrada, hover states."

"Basándote en esta imagen de referencia, crea el componente [NOMBRE].
Stack: HTML, Tailwind, GSAP. Sin librerías adicionales."
```

---

## Estructura de Archivos Sugerida

```
bergerac/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css       ← tokens de color y tipografía
│   ├── layout.css
│   └── components.css
├── js/
│   ├── main.js             ← GSAP timeline de carga
│   ├── animations.js       ← ScrollTrigger + hover
│   └── slider.js           ← lógica del carousel
├── assets/
│   ├── logo/
│   │   ├── bergerac-color.svg
│   │   ├── bergerac-black.svg
│   │   └── isotipo.svg
│   └── images/
│       └── projects/
└── fonts/
```

---

## Notas Finales para Claude Code

- El isotipo debe construirse en **SVG puro** (no imagen), para poder animarlo con GSAP
- Las 4 formas del logo pueden animarse individualmente (cada una con su propia clase CSS)
- Usar `will-change: transform` en elementos animados para performance
- El slider de proyectos debe funcionar en mobile con touch events
- Respetar el sistema de colores sin mezclar ni crear variaciones no aprobadas
- El formulario de contacto puede ser estático (sin backend) con validación JS simple

---

*Documento generado para uso en Claude Code — Proyecto Bergerac Landing Page*
*Referencia visual: 20 imágenes del brand kit completo*
