# BERGERAC — Fase 1 de integración visual con 3 imágenes

## Archivo de comando para Codex

Este `.md` complementa el documento principal de dirección creativa y el `.zip` de assets WebP.

Su función es acotar la implementación para evitar que la página Bergerac se transforme en una galería de imágenes corporativas. La instrucción principal es probar fuerte, pero con control: **solo 3 imágenes, una sección nueva, sin rediseñar toda la web**.

---

# 1. Insumos que se entregarán a Codex

Codex recibirá tres elementos:

```txt
1. bergerac_integracion_visual_realidad_marca_codex.md
2. bergerac_realidad_marca_assets_webp.zip
3. bergerac_fase1_integracion_3_imagenes_codex.md
```

Este archivo es el documento operativo de implementación de Fase 1.

El `.md` anterior entrega criterio creativo general.  
El `.zip` entrega las imágenes renombradas y convertidas.  
Este `.md` define el alcance exacto para no sobreintervenir la página.

---

# 2. Objetivo de esta fase

Crear una primera sección editorial dentro de la Home de Bergerac que baje la marca desde el mundo gráfico/animado/abstracto hacia una realidad física, humana y comercial.

La sección debe resolver esta debilidad actual:

```txt
La página tiene color, movimiento, energía y sistema visual,
pero todavía necesita una bajada de realidad:
personas, oficinas, diagnóstico, método, aplicación y presencia concreta.
```

La solución no es llenar la página de fotos.

La solución es construir un **puente narrativo**:

```txt
identidad visual → diagnóstico → sistema → aplicación real
```

---

# 3. Regla principal

## Usar solo 3 imágenes en esta primera implementación

Aunque el ZIP contiene más imágenes, en esta fase se deben usar únicamente estas tres:

```txt
/public/assets/images/bergerac-realidad-marca/01_bergerac_oficina_abierta_realidad_marca.webp
/public/assets/images/bergerac-realidad-marca/08_bergerac_auditoria_marca_diagnostico.webp
/public/assets/images/bergerac-realidad-marca/09_bergerac_arquitectura_informacion_wireframes.webp
```

Desde Astro deben llamarse como rutas públicas:

```txt
/assets/images/bergerac-realidad-marca/01_bergerac_oficina_abierta_realidad_marca.webp
/assets/images/bergerac-realidad-marca/08_bergerac_auditoria_marca_diagnostico.webp
/assets/images/bergerac-realidad-marca/09_bergerac_arquitectura_informacion_wireframes.webp
```

No usar todavía las otras imágenes del paquete.

---

# 4. Rol narrativo de cada imagen

## Imagen 01 — Oficina abierta / realidad de marca

```txt
01_bergerac_oficina_abierta_realidad_marca.webp
```

Función:

Representa la marca Bergerac aplicada en un entorno real, profesional, limpio y aspiracional.

Debe comunicar:

```txt
La marca deja de vivir solo en pantalla
y empieza a sentirse como una experiencia real.
```

Uso recomendado:

- Imagen principal de la sección.
- Composición lateral o card editorial grande.
- No usar como hero fullscreen.
- No presentar como “nuestra oficina real”.
- No usar como fondo decorativo sin intención.

Cuidado:

Esta imagen es muy pulcra. Puede parecer showroom. Por eso debe tratarse con diseño editorial: recorte, marco, borde suave, fondo blanco hueso, texto lateral y movimiento sutil.

---

## Imagen 08 — Auditoría / diagnóstico de marca

```txt
08_bergerac_auditoria_marca_diagnostico.webp
```

Función:

Representa el trabajo estratégico de Bergerac antes de diseñar: revisar, diagnosticar, ordenar, comparar, decidir.

Debe comunicar:

```txt
Antes de hacer que una marca se vea mejor,
entendemos qué tiene, qué le falta y hacia dónde puede ir.
```

Uso recomendado:

- Card secundaria.
- Bloque de “Diagnóstico”.
- Puede aparecer junto a un microtexto.
- Sirve para mostrar método y no solo estética.

Cuidado:

No destacar demasiado los textos pequeños dentro de la imagen. Si se usa grande, aplicar crop o tratamiento para que el usuario no se detenga en detalles secundarios.

---

## Imagen 09 — Arquitectura de información / wireframes

```txt
09_bergerac_arquitectura_informacion_wireframes.webp
```

Función:

Representa orden, estructura, navegación, contenido, componentes y pensamiento web.

Debe comunicar:

```txt
Una web no parte en el diseño visual.
Parte en cómo se ordena la información.
```

Uso recomendado:

- Card secundaria.
- Bloque de “Sistema”.
- Apoyo directo para Arquitectura de Información, Web y Tecnología.
- Puede conectar esta nueva sección con las secciones técnicas existentes.

Cuidado:

No usarla como lámina explicativa completa. Usarla como escena de planificación, no como documento que deba leerse en detalle.

---

# 5. Sección nueva a crear

Crear una sección nueva en la Home.

Nombre sugerido:

```txt
src/components/home/RealidadMarcaSection.astro
```

También se acepta:

```txt
src/components/home/BrandRealitySection.astro
```

Usar el nombre que mejor calce con la estructura existente del proyecto.

Luego importarla en:

```txt
src/components/home/HomePage.astro
```

Ubicación recomendada:

```txt
Después del hero principal
y antes de entrar a servicios, arquitectura de información o bloques más técnicos.
```

Si la Home tiene otra arquitectura distinta, Codex debe revisar primero el archivo correspondiente y elegir el punto de inserción más lógico sin romper la estructura existente.

---

# 6. Concepto de la sección

La sección debe funcionar como una bajada de realidad.

No debe decir literalmente “mira nuestras oficinas”.

Debe decir visualmente:

```txt
Esto que ves como identidad, color, animación y sistema,
también puede transformarse en presencia real,
en una marca que se entiende, se presenta y compite mejor.
```

---

# 7. Copy sugerido

## Eyebrow

```txt
Marca aplicada
```

## Título principal

```txt
Una marca no termina en el logo. Empieza cuando se puede usar.
```

## Bajada

```txt
En Bergerac transformamos identidad, estrategia y contenido en sistemas visuales aplicables: una marca que se entiende, se presenta mejor y empieza a sentirse real en cada punto de contacto.
```

## Microbloques

### Diagnóstico

```txt
Revisamos lo que la marca ya tiene, detectamos oportunidades y ordenamos su mensaje.
```

### Sistema

```txt
Convertimos colores, tono, estructura y piezas visuales en una dirección coherente.
```

### Aplicación

```txt
Llevamos la marca a web, presentaciones, redes, piezas comerciales y experiencias digitales.
```

## CTA secundario

```txt
Ver cómo trabajamos
```

No sobrecargar la sección con texto. Si el layout queda pesado, priorizar título, bajada y tres microbloques muy breves.

---

# 8. Dirección visual

La sección debe mantener el ADN Bergerac:

```txt
blanco dominante
blanco hueso
gris cálido
color como acento
formas redondeadas
profundidad suave
composición editorial
movimiento controlado
```

No usar negro como fondo dominante.

El negro puede aparecer solamente en textos, detalles mínimos, marcos o elementos de contraste muy controlados.

La marca Bergerac ya tiene mucho color y movimiento. Esta sección debe aportar calma, confianza y bajada de realidad.

---

# 9. Composición recomendada

## Opción preferida

Crear una sección de dos niveles:

### Nivel 1 — Introducción editorial

- Texto a la izquierda.
- Imagen 01 grande a la derecha.
- Fondo blanco hueso o gris cálido.
- Card amplia con border-radius.
- Sombra suave.
- Algún acento de color pequeño inspirado en el isotipo.

### Nivel 2 — Dos cards de método

Debajo de la primera composición:

- Card 1: Imagen 08 + texto “Diagnóstico”.
- Card 2: Imagen 09 + texto “Sistema”.

Esto permite que las tres imágenes cuenten una historia:

```txt
presencia real → diagnóstico → estructura
```

---

# 10. Movimiento recomendado

Si el proyecto ya tiene motor de animaciones, usarlo con prudencia.

Movimiento permitido:

```txt
fade in suave
translateY pequeño
reveal con máscara
parallax mínimo
entrada escalonada de cards
```

Movimiento no recomendado:

```txt
rotaciones agresivas
scroll hijacking
galería automática
carrusel pesado
efectos que compitan con el hero
animaciones que rompan el ritmo del sitio
```

La sección debe sentirse viva, no sobreanimada.

---

# 11. Reglas de protección del sistema existente

Codex debe respetar estas reglas:

```txt
No reemplazar el hero.
No borrar secciones existentes.
No rediseñar toda la Home.
No convertir la página en galería.
No usar las 10 imágenes.
No alterar la paleta principal.
No usar negro como sistema base.
No tocar archivos globales sin necesidad.
No romper el motor de animaciones existente.
No crear dependencias nuevas si no son necesarias.
No introducir librerías nuevas sin justificación.
```

---

# 12. Estrategia técnica recomendada

## Assets

Descomprimir el ZIP en:

```txt
public/assets/images/bergerac-realidad-marca/
```

## Componente

Crear:

```txt
src/components/home/RealidadMarcaSection.astro
```

## CSS

Preferir estilos encapsulados en el propio componente si el proyecto lo permite.

Si el proyecto usa un CSS global principal, agregar un bloque claramente delimitado:

```css
/* =========================================================
   BERGERAC — Realidad de Marca Section
   Fase 1 integración visual 3 imágenes
   ========================================================= */
```

Usar clases con prefijo para evitar contaminación:

```txt
brand-reality
brand-reality__header
brand-reality__media
brand-reality__image
brand-reality__cards
brand-reality__card
brand-reality__badge
```

No usar nombres genéricos como:

```txt
section
card
image
content
box
```

---

# 13. Responsive

La sección debe funcionar muy bien en móvil.

Reglas:

```txt
Desktop:
Texto + imagen principal en composición lateral.
Cards secundarias en dos columnas.

Tablet:
Reducir espacios, mantener imagen principal visible.

Mobile:
Una sola columna.
Imagen principal arriba o después del título.
Cards apiladas.
Nada debe quedar demasiado pequeño.
No recortar excesivamente rostros, objetos o textos importantes.
```

Usar `loading="lazy"` para imágenes secundarias.

La imagen principal puede usar carga normal si aparece muy arriba en la Home, pero evitar perjudicar performance.

---

# 14. Performance

Usar las imágenes WebP entregadas.

No cargar imágenes innecesarias.

En esta fase solo deben referenciarse 3 imágenes.

Usar:

```html
loading="lazy"
decoding="async"
```

en imágenes que no sean críticas para el primer viewport.

Agregar `alt` descriptivo, no genérico.

Ejemplos:

```txt
alt="Oficina editorial con identidad visual Bergerac aplicada en muro, recepción y material de marca"

alt="Mesa de trabajo con auditoría visual de marca, pantallas, papelería y sistema de color Bergerac"

alt="Arquitectura de información y wireframes para ordenar una experiencia web de marca"
```

---

# 15. Criterio de éxito

La implementación se considera correcta si:

```txt
La página se siente más real y más humana.
La sección no parece una galería.
Las imágenes no se sienten pegadas.
El blanco sigue siendo protagonista.
El color aparece como acento, no como ruido.
La marca Bergerac no pierde su carácter experimental.
El usuario entiende mejor qué hace Bergerac.
La sección conecta visualmente con branding, arquitectura de información y tecnología.
La web gana credibilidad sin volverse corporativa genérica.
```

---

# 16. Criterio de rechazo

La implementación se considera incorrecta si:

```txt
La sección parece banco de imágenes.
La foto 01 parece hero inmobiliario o cowork premium.
Se usan demasiados logos.
Se usan todas las imágenes.
El negro domina la sección.
La página pierde aire.
Las imágenes compiten con el hero.
La sección se siente más genérica que Bergerac.
El texto explica demasiado y la imagen no aporta.
El movimiento se vuelve protagonista.
```

---

# 17. Proceso solicitado a Codex

Codex debe trabajar así:

```txt
1. Revisar estructura actual de la Home.
2. Identificar punto correcto de inserción.
3. Descomprimir o ubicar assets en public/assets/images/bergerac-realidad-marca/.
4. Crear componente nuevo para la sección.
5. Integrar solo las 3 imágenes definidas.
6. Aplicar estilos aislados y seguros.
7. Agregar animación suave solo si existe patrón ya usado en el proyecto.
8. Probar responsive.
9. Revisar que no se hayan usado imágenes adicionales.
10. Entregar resumen de archivos modificados.
```

---

# 18. No hacer todavía

No implementar en esta fase:

```txt
Galería completa de 10 imágenes.
Carrusel.
Sección de terraza.
Sección de recepción.
Mockups múltiples.
Nueva página de casos.
Nueva página de branding.
Rediseño del hero.
Cambio de navegación.
Cambio de paleta.
Cambio de tipografía.
```

Eso queda para una fase posterior.

---

# 19. Entrega esperada

Codex debe entregar:

```txt
- Componente nuevo creado.
- Home actualizada con la sección importada.
- Assets funcionando desde la carpeta pública.
- CSS o estilos claramente delimitados.
- Resultado responsive.
- Resumen de cambios.
- Advertencias si encontró diferencias en la estructura real del proyecto.
```

---

# 20. Instrucción final

Esta fase es una prueba fuerte y controlada.

La intención no es demostrar todo lo que Bergerac puede mostrar.

La intención es demostrar una sola cosa con claridad:

```txt
Bergerac no solo crea una identidad visual atractiva.
Construye un sistema de marca que puede bajar a realidad,
ordenarse, presentarse y competir mejor.
```
