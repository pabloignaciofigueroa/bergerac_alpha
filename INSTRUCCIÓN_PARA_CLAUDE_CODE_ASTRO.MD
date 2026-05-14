# INSTRUCCIÓN PARA CLAUDE CODE ASTRO SECCIONES 
## Reestructuración del sitio Bergerac Arquitectura — de landing única a sitio modular por secciones

Necesito que tomes el proyecto Astro actual de **Bergerac Arquitectura** y lo reestructures para pasar desde una **landing page única** hacia un sitio compuesto por **páginas independientes por sección**.

La lógica principal será que los botones del menú ya no hagan solamente scroll dentro de una misma landing, sino que lleven a **páginas nuevas**, donde cada sección tenga su propia arquitectura, sus propios componentes, estilos, scripts, datos e imágenes.

El objetivo es que Bergerac funcione como un **laboratorio digital modular**, donde cada sección pueda comportarse como un muestrario independiente de diseño, branding, arquitectura web, animaciones y soluciones visuales, sin contaminar ni romper las demás secciones.

---

# OBJETIVO GENERAL

Transformar la arquitectura del sitio desde:

```txt
Landing única con varias secciones internas
````

hacia:

```txt
Sitio Astro modular con páginas independientes por sección
```

Cada sección debe poder crecer por separado, con sus propios archivos, componentes, estilos, scripts, datos JSON e imágenes.

---

# PRINCIPIOS OBLIGATORIOS DE ARQUITECTURA

La arquitectura debe ser:

* Modular por sección.
* CSS separado por sección.
* JS separado por sección.
* Data editable mediante JSON por sección.
* Animaciones iniciales mediante CSS.
* Animaciones avanzadas preparadas para GSAP.
* Estructura limpia, escalable y fácil de entender.
* Cada carpeta debe tener nombres claros y coherentes con la sección que representa.
* No mezclar estilos, scripts ni datos entre secciones.
* No crear una estructura gigante, desordenada o difícil de mantener.
* No dejar lógica innecesaria dentro de `index.astro`.

---

# LIBRERÍAS A INSTALAR

Instalar y dejar disponibles las siguientes dependencias:

```bash
npm install gsap lenis swiper lucide-astro
```

Estas librerías deben quedar preparadas para uso futuro, aunque no todas se usen completamente en la primera etapa.

## Uso esperado

* **GSAP:** animaciones avanzadas por sección.
* **Lenis:** scroll suave global o por páginas específicas.
* **Swiper:** sliders, carruseles o muestrarios visuales.
* **Lucide Icons:** sistema de íconos limpio y reutilizable.

---

# ESTRUCTURA BASE ESPERADA

La estructura inicial debe quedar similar a esta:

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
    home/
      HomePage.astro
      HeroHome.astro
      HomeIntro.astro
      HomeCTA.astro

    arquitectura/
      ArquitecturaPage.astro
      HeroArquitectura.astro
      ArquitecturaIntro.astro
      ArquitecturaGallery.astro
      ArquitecturaCTA.astro

    branding/
      BrandingPage.astro

    tecnologia/
      TecnologiaPage.astro

    contacto/
      ContactoPage.astro

  styles/
    global.css
    tokens.css
    animations.css
    typography.css
    layout.css

    home/
      home.css
      hero-home.css

    arquitectura/
      arquitectura.css
      hero-arquitectura.css

    branding/
      branding.css

    tecnologia/
      tecnologia.css

    contacto/
      contacto.css

  scripts/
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

# REGLA PRINCIPAL PARA FUTURAS SECCIONES

Cada futura sección debe tener su propia carpeta completa en:

```txt
components/
styles/
scripts/
data/
assets/images/
```

Por ejemplo, si más adelante se crea una sección llamada `deporte`, debe quedar así:

```txt
components/deporte/
styles/deporte/
scripts/deporte/
data/deporte.json
assets/images/deporte/
pages/deporte.astro
```

La sección debe poder editarse, animarse, crecer o eliminarse sin intervenir directamente en las otras.

---

# ARCHIVOS GLOBALES OBLIGATORIOS

Desde el inicio deben existir estos archivos globales:

```txt
src/styles/tokens.css
src/styles/animations.css
src/styles/typography.css
src/styles/layout.css
src/styles/global.css
```

## tokens.css

Debe contener variables globales de color, espaciado, radios, sombras, z-index, duración de animaciones, tamaños base y cualquier token de diseño reutilizable.

Ejemplo:

```css
:root {
  --color-bg: #ffffff;
  --color-text: #111111;
  --color-primary: #5c307c;
  --color-secondary: #05a5bd;
  --color-accent: #e9039f;

  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 2rem;
  --space-lg: 4rem;
  --space-xl: 6rem;

  --radius-sm: 0.5rem;
  --radius-md: 1rem;
  --radius-lg: 2rem;

  --transition-fast: 180ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 600ms ease;
}
```

## animations.css

Debe contener animaciones CSS reutilizables, estados iniciales y utilidades base para transiciones.

## typography.css

Debe contener reglas tipográficas globales, jerarquías de títulos, textos, subtítulos, labels y botones.

## layout.css

Debe contener helpers globales de layout: wrappers, grids, containers, spacing general y estructura responsive base.

## global.css

Debe importar los archivos globales y contener reset, base del body, html y configuración general.

Ejemplo:

```css
@import './tokens.css';
@import './typography.css';
@import './layout.css';
@import './animations.css';

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: auto;
}

body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-text);
}
```

---

# CONTENIDO DESDE JSON

El contenido de cada sección debe venir desde un archivo JSON editable.

Ejemplo:

```txt
src/data/home.json
src/data/arquitectura.json
```

Cada página debe importar su JSON correspondiente y pasarlo a sus componentes.

Ejemplo:

```astro
---
import data from '../data/arquitectura.json';
import MainLayout from '../layouts/MainLayout.astro';
import ArquitecturaPage from '../components/arquitectura/ArquitecturaPage.astro';
---

<MainLayout title={data.meta.title}>
  <ArquitecturaPage data={data} />
</MainLayout>
```

El JSON debe contener al menos:

```json
{
  "meta": {
    "title": "Bergerac Arquitectura",
    "description": "Laboratorio digital de arquitectura, branding y experiencias visuales."
  },
  "hero": {
    "eyebrow": "Bergerac Arquitectura",
    "title": "Diseño arquitectónico con narrativa visual",
    "subtitle": "Creamos experiencias digitales para mostrar proyectos con fuerza, claridad y carácter.",
    "ctaLabel": "Ver proyectos",
    "ctaHref": "#proyectos"
  },
  "sections": []
}
```

---

# MENÚ Y NAVEGACIÓN

El menú principal debe apuntar a páginas independientes.

Ejemplo:

```txt
Inicio          /
Arquitectura    /arquitectura
Branding        /branding
Tecnología      /tecnologia
Contacto        /contacto
```

No usar anclas internas como sistema principal de navegación.

Se pueden usar anclas dentro de cada página, pero la navegación principal debe funcionar por rutas reales de Astro.

---

# INDEX.ASTRO

`index.astro` debe ser limpio.

No debe contener secciones gigantes directamente escritas dentro del archivo.

Debe funcionar como página Home y delegar su contenido a:

```txt
components/home/HomePage.astro
data/home.json
styles/home/
scripts/home/
```

---

# MAINLAYOUT.ASTRO

`MainLayout.astro` debe encargarse de:

* Estructura HTML base.
* Head global.
* Importación de estilos globales.
* Header.
* Footer.
* Slot principal.
* Metadata básica.
* Carga general del sitio.

Debe recibir props como:

```astro
const { title, description } = Astro.props;
```

---

# CSS POR SECCIÓN

Cada sección debe importar solamente su CSS correspondiente.

Ejemplo para Home:

```astro
---
import '../../styles/home/home.css';
import '../../styles/home/hero-home.css';
---
```

Ejemplo para Arquitectura:

```astro
---
import '../../styles/arquitectura/arquitectura.css';
import '../../styles/arquitectura/hero-arquitectura.css';
---
```

No crear un solo archivo CSS gigante para todo.

No mezclar estilos de arquitectura con home, branding, tecnología o contacto.

---

# JS POR SECCIÓN

Cada sección debe tener su propio JS.

Ejemplo:

```txt
src/scripts/home/home.js
src/scripts/arquitectura/arquitectura.js
```

La carga de scripts debe ser explícita y controlada.

Ejemplo:

```astro
<script src="../../scripts/arquitectura/arquitectura.js"></script>
```

El JS de una sección no debe depender del DOM de otra sección.

Antes de ejecutar una animación, validar que el selector exista.

Ejemplo:

```js
const hero = document.querySelector('[data-arquitectura-hero]');

if (hero) {
  // animación segura
}
```

---

# ANIMACIONES

Primera etapa:

* Usar animaciones CSS simples.
* Estados iniciales claros.
* Transiciones suaves.
* Hover states.
* Entradas visuales discretas.

Segunda etapa:

* Preparar estructura para GSAP.
* No sobrecargar de animaciones desde el inicio.
* Cada animación GSAP debe estar dentro del script de su propia sección.
* No crear un archivo global gigante de animaciones para todo el sitio.

---

# RESPONSIVE

Cada sección debe tener una base responsive mínima:

* Desktop.
* Tablet.
* Mobile.

La prioridad inicial es que no se rompa visualmente.

No hace falta diseñar la versión final perfecta en esta etapa, pero sí debe quedar ordenada, legible y usable.

---

# VALIDACIÓN POR ETAPAS

No avanzar a la siguiente etapa sin validar la anterior.

## Etapa 1 — Astro base compila

Validar que el proyecto levante correctamente.

```bash
npm run dev
```

Revisar que no existan errores de importación, rutas rotas ni dependencias faltantes.

---

## Etapa 2 — Layout global funciona

Validar que `MainLayout.astro` cargue correctamente:

* HTML base.
* Header.
* Footer.
* Slot.
* Metadata.
* Estilos globales.

---

## Etapa 3 — Sección renderiza

Validar que cada página nueva renderice correctamente:

```txt
/
 /arquitectura
 /branding
 /tecnologia
 /contacto
```

Cada ruta debe cargar su componente principal correspondiente.

---

## Etapa 4 — CSS de sección aplicado

Validar que cada sección esté usando su propio CSS.

Confirmar visualmente que:

* Home usa estilos de Home.
* Arquitectura usa estilos de Arquitectura.
* Branding usa estilos de Branding.
* Tecnología usa estilos de Tecnología.
* Contacto usa estilos de Contacto.

No debe haber contaminación visual entre secciones.

---

## Etapa 5 — JS de sección funciona

Validar que los scripts propios de cada sección carguen sin errores.

Revisar consola del navegador.

No debe existir error por selectores inexistentes.

Todo script debe tener validaciones defensivas.

---

## Etapa 6 — Responsive mínimo probado

Probar como mínimo:

* 1440px desktop.
* 1024px tablet.
* 768px tablet vertical.
* 430px mobile.
* 390px mobile.

Corregir quiebres evidentes.

---

## Etapa 7 — Build final sin errores

Ejecutar:

```bash
npm run build
```

El build debe terminar sin errores.

No dejar warnings críticos sin revisar.

---

# RESULTADO ESPERADO

Al finalizar, el proyecto debe quedar convertido en una base Astro modular, escalable y limpia, donde Bergerac pueda crecer como laboratorio digital.

La Home será una página independiente.

Arquitectura será una página independiente.

Branding, Tecnología y Contacto deben quedar como rutas preparadas, aunque en esta primera etapa puedan tener contenido placeholder.

Cada sección debe tener su propia arquitectura interna para poder crecer después sin romper el resto del sitio.

---

# CRITERIO DE ÉXITO

El trabajo estará correcto si:

* El menú lleva a páginas reales.
* Cada sección tiene carpeta propia.
* Los estilos están separados.
* Los scripts están separados.
* El contenido viene desde JSON.
* Los assets están organizados por sección.
* Existen tokens globales desde el inicio.
* La arquitectura permite sumar nuevas secciones fácilmente.
* El sitio compila en desarrollo.
* El build final no presenta errores.

---

# IMPORTANTE

No quiero una solución improvisada ni una landing gigante disfrazada de sitio modular.

Quiero una arquitectura clara, profesional y escalable.

La prioridad no es llenar de contenido todavía.

La prioridad es dejar la **estructura madre perfecta**, para que después podamos diseñar cada sección como una experiencia visual distinta dentro del ecosistema Bergerac.
