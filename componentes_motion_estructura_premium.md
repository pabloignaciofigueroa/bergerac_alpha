````md
# TAREA PRINCIPAL PARA CLAUDE CODE  
## Integrar sistema de componentes, motion y estructura premium en la arquitectura Astro modular de Bergerac

---

# 0. CONTEXTO GENERAL

Estamos trabajando sobre el sitio **Bergerac Arquitectura**, actualmente desarrollado en **Astro**.

El objetivo ya definido es pasar desde una **landing page única** hacia una arquitectura de sitio modular, donde cada botón del menú lleva a una **página independiente**.

Cada sección debe tener sus propios:

- Componentes Astro.
- CSS separado.
- JS separado.
- Archivo JSON editable.
- Imágenes propias.
- Animaciones propias.
- Lógica visual independiente.

Ahora queremos agregar una segunda capa:  
un **sistema visual premium**, inspirado en una pila moderna de componentes y motion.

Aunque la referencia original habla de Next.js + Tailwind + shadcn/ui + Motion, en este proyecto NO vamos a migrar a Next.js.

La instrucción es:

> Adaptar esa filosofía a Astro.

Es decir:  
mantener Astro como base, pero incorporar una lógica de diseño modular, tokens, componentes reutilizables, microinteracciones, animaciones premium y una estructura preparada para crecer como laboratorio digital Bergerac.

---

# 1. OBJETIVO MÁS IMPORTANTE

La tarea principal es construir una arquitectura Astro que permita que Bergerac funcione como un **laboratorio digital de marca**, donde cada página o sección pueda tener una identidad visual propia, sin romper el sistema global.

La prioridad NO es llenar contenido todavía.

La prioridad es dejar una **estructura madre profesional, escalable y limpia**, preparada para:

- Páginas independientes.
- Componentes propios.
- Sistema visual editable.
- Animaciones por sección.
- Datos desde JSON.
- Motion premium.
- Crecimiento futuro sin contaminación entre secciones.

---

# 2. NO MIGRAR A NEXT.JS

Aunque se mencionan referencias de Next.js, shadcn/ui, cult/ui y Motion para React, este proyecto debe mantenerse en **Astro**.

No convertir el proyecto a Next.js.

No instalar React como dependencia principal salvo que más adelante sea necesario para una isla interactiva específica.

La interpretación correcta es:

```txt
Next.js + shadcn/ui + Motion = referencia de filosofía visual y arquitectura de componentes.
Astro = tecnología real del proyecto actual.
````

Por lo tanto, debemos adaptar las ideas a Astro:

* Componentes Astro propios.
* CSS por sección.
* Tokens CSS globales.
* JS modular.
* Animaciones CSS iniciales.
* GSAP para escenas premium.
* Lenis para scroll suave.
* Swiper para carruseles.
* Lucide para íconos.
* JSON para contenido editable.

---

# 3. FILOSOFÍA VISUAL A INCORPORAR

Bergerac debe sentirse como una web pública premium, editorial, limpia, visualmente potente y altamente editable.

No queremos una plantilla genérica.

No queremos una identidad prestada.

No queremos Bootstrap, MUI ni un sistema visual cerrado.

Queremos un sistema propio, donde Bergerac tenga control sobre:

* Bordes.
* Espaciados.
* Tipografías.
* Ritmo visual.
* Colores.
* Transiciones.
* Estados hover.
* Aparición de elementos.
* Secciones hero.
* Narrativa visual.
* Movimiento.
* Componentes reutilizables.

La web debe sentirse como una marca digital de alto nivel, no como un dashboard ni como una plantilla SaaS genérica.

---

# 4. ARQUITECTURA MODULAR PRINCIPAL

La estructura base debe respetar esta lógica:

```txt
src/
  pages/
    index.astro
    arquitectura.astro
    branding.astro
    tecnologia.astro
    contacto.astro

  layouts/
    MainLayout.astro

  components/
    ui/
      Button.astro
      SectionHeader.astro
      Card.astro
      Badge.astro
      IconBlock.astro
      VisualFrame.astro

    home/
      HomePage.astro
      HeroHome.astro
      HomeIntro.astro
      HomeShowcase.astro
      HomeCTA.astro

    arquitectura/
      ArquitecturaPage.astro
      HeroArquitectura.astro
      ArquitecturaIntro.astro
      ArquitecturaGallery.astro
      ArquitecturaCTA.astro

    branding/
      BrandingPage.astro
      HeroBranding.astro

    tecnologia/
      TecnologiaPage.astro
      HeroTecnologia.astro

    contacto/
      ContactoPage.astro
      ContactoForm.astro
      ContactoCTA.astro

  styles/
    global.css
    tokens.css
    typography.css
    layout.css
    animations.css
    components.css
    motion.css

    home/
      home.css
      hero-home.css

    arquitectura/
      arquitectura.css
      hero-arquitectura.css

    branding/
      branding.css
      hero-branding.css

    tecnologia/
      tecnologia.css
      hero-tecnologia.css

    contacto/
      contacto.css

  scripts/
    global/
      lenis.js
      motion-utils.js

    home/
      home.js
      hero-home.js

    arquitectura/
      arquitectura.js
      hero-arquitectura.js

    branding/
      branding.js

    tecnologia/
      tecnologia.js

    contacto/
      contacto.js

  data/
    navigation.json
    home.json
    arquitectura.json
    branding.json
    tecnologia.json
    contacto.json

  assets/
    images/
      home/
      arquitectura/
      branding/
      tecnologia/
      contacto/

    logos/
    icons/
```

---

# 5. SISTEMA DE TOKENS GLOBALES

Crear desde el inicio un sistema de tokens CSS globales.

Archivos obligatorios:

```txt
src/styles/tokens.css
src/styles/typography.css
src/styles/layout.css
src/styles/animations.css
src/styles/components.css
src/styles/motion.css
src/styles/global.css
```

## tokens.css

Debe contener variables maestras:

* Colores Bergerac.
* Colores neutros.
* Espaciado.
* Radios.
* Sombras.
* Z-index.
* Duraciones.
* Easings.
* Breakpoints referenciales.
* Tamaños máximos de contenedor.

Ejemplo:

```css
:root {
  --color-white: #ffffff;
  --color-ink: #111111;
  --color-muted: #6f6f76;

  --color-bergerac-purple: #5c307c;
  --color-bergerac-cyan: #05a5bd;
  --color-bergerac-pink: #e9039f;
  --color-bergerac-yellow: #f6c945;

  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 2rem;
  --space-lg: 4rem;
  --space-xl: 6rem;
  --space-2xl: 8rem;

  --radius-sm: 0.5rem;
  --radius-md: 1rem;
  --radius-lg: 2rem;
  --radius-pill: 999px;

  --shadow-soft: 0 20px 60px rgba(0, 0, 0, 0.08);
  --shadow-card: 0 12px 40px rgba(0, 0, 0, 0.06);

  --ease-premium: cubic-bezier(0.22, 1, 0.36, 1);
  --transition-fast: 180ms var(--ease-premium);
  --transition-base: 320ms var(--ease-premium);
  --transition-slow: 700ms var(--ease-premium);

  --container-xl: 1440px;
  --container-lg: 1180px;
  --container-md: 960px;
}
```

---

# 6. SISTEMA DE COMPONENTES PROPIOS

Crear una carpeta:

```txt
src/components/ui/
```

Esta carpeta debe contener componentes reutilizables simples, no una librería externa pesada.

Componentes iniciales sugeridos:

```txt
Button.astro
SectionHeader.astro
Card.astro
Badge.astro
IconBlock.astro
VisualFrame.astro
```

La idea es inspirarse en la filosofía de shadcn/ui y cult/ui:

* Componentes copiables.
* Control total del código.
* Sin dependencia visual cerrada.
* Sin estilos ajenos dominando la identidad.
* Componentes simples, editables y fáciles de extender.

No usar Bootstrap.

No usar MUI.

No instalar una librería visual completa que imponga identidad.

---

# 7. NAVEGACIÓN ENTRE PÁGINAS

El menú principal debe apuntar a rutas reales de Astro.

Crear o usar:

```txt
src/data/navigation.json
```

Ejemplo:

```json
[
  {
    "label": "Inicio",
    "href": "/"
  },
  {
    "label": "Arquitectura",
    "href": "/arquitectura"
  },
  {
    "label": "Branding",
    "href": "/branding"
  },
  {
    "label": "Tecnología",
    "href": "/tecnologia"
  },
  {
    "label": "Contacto",
    "href": "/contacto"
  }
]
```

El header debe leer desde este archivo o desde una estructura claramente editable.

No usar navegación principal basada en anclas internas.

---

# 8. CONTENIDO DESDE JSON

Cada página debe importar su propio JSON.

Ejemplo:

```txt
src/data/home.json
src/data/arquitectura.json
src/data/branding.json
src/data/tecnologia.json
src/data/contacto.json
```

Ejemplo de uso:

```astro
---
import MainLayout from '../layouts/MainLayout.astro';
import ArquitecturaPage from '../components/arquitectura/ArquitecturaPage.astro';
import data from '../data/arquitectura.json';
---

<MainLayout title={data.meta.title} description={data.meta.description}>
  <ArquitecturaPage data={data} />
</MainLayout>
```

Cada JSON debe incluir al menos:

```json
{
  "meta": {
    "title": "Bergerac Arquitectura",
    "description": "Laboratorio digital para arquitectura, branding, tecnología y experiencias visuales."
  },
  "hero": {
    "eyebrow": "Bergerac Arquitectura",
    "title": "Diseñamos experiencias digitales con carácter",
    "subtitle": "Convertimos marcas, proyectos e ideas en sistemas visuales memorables.",
    "ctaPrimary": {
      "label": "Ver proyectos",
      "href": "#showcase"
    },
    "ctaSecondary": {
      "label": "Contactar",
      "href": "/contacto"
    }
  },
  "sections": []
}
```

---

# 9. MOTION SYSTEM PARA ASTRO

Crear una lógica de movimiento por capas.

No usar animaciones al azar.

Cada tipo de animación debe tener una función clara.

## Capa 1 — Animaciones CSS base

Archivo:

```txt
src/styles/animations.css
```

Debe incluir:

* Fade in.
* Slide up.
* Reveal suave.
* Hover states.
* Estados iniciales.
* Utilidades con `data-animate`.

Ejemplo:

```css
[data-animate='fade-up'] {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity var(--transition-slow),
    transform var(--transition-slow);
}

[data-animate='fade-up'].is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

## Capa 2 — Microinteracciones UI

Archivo:

```txt
src/styles/motion.css
```

Debe manejar:

* Hover de botones.
* Cards.
* Badges.
* Links.
* Estados activos.
* Transiciones pequeñas.

Debe sentirse premium, no exagerado.

## Capa 3 — GSAP por sección

GSAP debe usarse sólo para escenas donde realmente aporte:

* Hero premium.
* Scroll narrativo.
* Pinning.
* Scrub.
* Secuencias chapter-based.
* Transiciones visuales especiales.

Cada sección debe tener su propio archivo JS.

Ejemplo:

```txt
src/scripts/arquitectura/hero-arquitectura.js
```

Nunca crear un archivo gigante global de animaciones para todo el sitio.

Cada script debe validar selectores antes de ejecutar.

Ejemplo:

```js
import gsap from 'gsap';

const hero = document.querySelector('[data-hero-arquitectura]');

if (hero) {
  gsap.from(hero.querySelectorAll('[data-animate-item]'), {
    opacity: 0,
    y: 32,
    duration: 0.9,
    stagger: 0.08,
    ease: 'power3.out'
  });
}
```

---

# 10. LENIS PARA SCROLL SUAVE

Crear:

```txt
src/scripts/global/lenis.js
```

Lenis debe inicializarse de forma controlada.

No debe romper navegación ni accesibilidad.

No debe interferir con usuarios que prefieren reducir movimiento.

Validar `prefers-reduced-motion`.

Ejemplo:

```js
import Lenis from 'lenis';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}
```

---

# 11. SWIPER PARA MUESTRARIOS VISUALES

Swiper debe quedar disponible para:

* Galerías.
* Carruseles.
* Muestrarios visuales.
* Casos de estudio.
* Mockups.
* Slides de proyectos.

No usar Swiper en todas partes.

Sólo usarlo cuando exista una galería o carrusel real.

Cada sección que use Swiper debe tener su propio JS.

Ejemplo:

```txt
src/scripts/arquitectura/arquitectura-gallery.js
```

---

# 12. LUCIDE ICONS

Instalar y usar Lucide para iconografía SVG limpia.

Usarlo en componentes como:

* Cards.
* CTA.
* Badges.
* Servicios.
* Beneficios.
* Bloques editoriales.

No llenar la web de íconos sin intención.

Cada ícono debe apoyar comprensión o jerarquía visual.

---

# 13. TIPOGRAFÍA CINÉTICA Y LENGUAJE EDITORIAL

Preparar el sistema para una capa futura de tipografía cinética.

No es obligatorio instalar SplitType todavía, pero dejar la arquitectura preparada.

Usar atributos como:

```html
data-split-text
data-kinetic-title
data-motion-title
```

Cuando corresponda.

La intención visual es:

* Títulos editoriales.
* Aparición por líneas.
* Aparición por palabras.
* Ritmo visual premium.
* Sensación de marca viva.

No abusar.

La tipografía debe guiar atención, no convertirse en circo.

---

# 14. RIVE Y REACT THREE FIBER COMO CAPAS FUTURAS

No instalar Rive ni React Three Fiber todavía, salvo que sea estrictamente necesario.

Pero dejar anotado en la arquitectura que podrán usarse en el futuro como capas premium.

Criterio:

```txt
Rive:
Para interacción ilustrada, UI viva, personajes, interfaces animadas, assets vectoriales programables.

React Three Fiber:
Para escenas 3D reales, cámara, luces, objetos, profundidad espacial y experiencias tridimensionales.
```

No meter 3D desde el día uno si no hay una escena concreta que lo justifique.

---

# 15. ACCESIBILIDAD Y REDUCED MOTION

Toda animación debe respetar:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.001ms !important;
  }
}
```

Y en JS:

```js
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // ejecutar animaciones complejas
}
```

Esto es obligatorio.

Una web premium no puede marear al usuario ni depender de movimiento excesivo.

---

# 16. INSTALACIONES NECESARIAS

Instalar:

```bash
npm install gsap lenis swiper lucide-astro
```

Opcional futuro, NO instalar ahora salvo necesidad clara:

```bash
split-type
@rive-app/canvas
three
@react-three/fiber
```

Por ahora, dejar sólo preparado conceptualmente.

---

# 17. CRITERIO VISUAL PARA BERGERAC

El sitio debe sentirse:

* Limpio.
* Editorial.
* Premium.
* Luminoso.
* Modular.
* Moderno.
* De alto impacto.
* Con detalles wow.
* No sobrecargado.
* No plantilla genérica.
* No dashboard.
* No SaaS frío.
* No UI Bootstrap.
* No Material Design.

El blanco debe ser dominante.

El negro no debe ser protagonista.

Puede existir sólo como texto, grafito o acento mínimo.

La marca Bergerac debe sostenerse desde:

* Blanco.
* Morado.
* Cian.
* Fucsia.
* Amarillo como quiebre puntual.
* Mucho aire.
* Composición.
* Ritmo.
* Motion bien usado.

---

# 18. ESTRUCTURA POR CADA NUEVA SECCIÓN

Cada nueva sección debe crearse así:

```txt
pages/nombre-seccion.astro

components/nombre-seccion/
  NombreSeccionPage.astro
  HeroNombreSeccion.astro
  NombreSeccionIntro.astro
  NombreSeccionShowcase.astro
  NombreSeccionCTA.astro

styles/nombre-seccion/
  nombre-seccion.css
  hero-nombre-seccion.css

scripts/nombre-seccion/
  nombre-seccion.js
  hero-nombre-seccion.js

data/nombre-seccion.json

assets/images/nombre-seccion/
```

Esto es obligatorio para evitar contaminación entre secciones.

---

# 19. VALIDACIÓN POR ETAPAS

No avanzar sin validar cada etapa.

## Etapa 1 — Proyecto Astro compila

Ejecutar:

```bash
npm run dev
```

Validar que el sitio levante sin errores.

---

## Etapa 2 — Dependencias instaladas

Validar que estén instaladas:

```txt
gsap
lenis
swiper
lucide-astro
```

---

## Etapa 3 — Layout global funciona

Validar:

* `MainLayout.astro`.
* Header.
* Footer.
* Slot.
* Metadata.
* Importación de `global.css`.
* Carga de tokens.

---

## Etapa 4 — Páginas independientes renderizan

Validar estas rutas:

```txt
/
 /arquitectura
 /branding
 /tecnologia
 /contacto
```

Cada una debe renderizar su componente principal.

---

## Etapa 5 — JSON alimenta contenido

Validar que cada página consuma su propio archivo JSON.

No dejar textos principales hardcodeados si pueden venir desde data.

---

## Etapa 6 — CSS por sección aplicado

Validar que cada sección use sólo su carpeta CSS correspondiente.

No crear un CSS gigante con todo mezclado.

---

## Etapa 7 — JS por sección funcionando

Validar scripts por sección.

Revisar consola del navegador.

No debe haber errores por selectores inexistentes.

---

## Etapa 8 — Motion base funcionando

Validar:

* Animaciones CSS suaves.
* Hover states.
* `prefers-reduced-motion`.
* Lenis funcionando sólo cuando corresponde.
* GSAP usado de forma controlada.

---

## Etapa 9 — Responsive mínimo

Probar:

```txt
1440px
1024px
768px
430px
390px
```

Corregir quiebres evidentes.

---

## Etapa 10 — Build final

Ejecutar:

```bash
npm run build
```

El build debe terminar sin errores.

---

# 20. RESULTADO ESPERADO

Al finalizar esta tarea, Bergerac debe tener:

* Sitio Astro modular.
* Páginas independientes.
* Menú con rutas reales.
* Componentes UI propios.
* Sistema de tokens globales.
* CSS separado por sección.
* JS separado por sección.
* JSON editable por sección.
* Assets ordenados por sección.
* Base de motion premium.
* GSAP preparado para escenas especiales.
* Lenis integrado con cuidado.
* Swiper disponible para galerías.
* Lucide disponible para íconos.
* Respeto por reduced motion.
* Build final funcionando.

---

# 21. CRITERIO DE ÉXITO FINAL

La tarea estará correcta si el proyecto deja de sentirse como una landing grande y empieza a sentirse como un **sistema digital modular de Bergerac**.

Debe quedar claro que:

```txt
Home es una página.
Arquitectura es una página.
Branding es una página.
Tecnología es una página.
Contacto es una página.
```

Y cada página puede convertirse después en una experiencia visual propia, sin intervenir las demás.

La misión principal es construir la base profesional para que Bergerac pueda crecer como laboratorio digital premium.

No improvisar.

No mezclar archivos.

No sobrecargar con dependencias innecesarias.

No convertir Astro en Next.

No llenar de animaciones sin sentido.

Primero estructura.

Luego sistema visual.

Luego motion.

Luego escenas wow.

```
```
