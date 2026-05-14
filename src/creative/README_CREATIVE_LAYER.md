# Creative Layer API Local

Esta carpeta define una capa visual interna para modificar acentos graficos por seccion sin reescribir componentes Astro.

## Archivos

- `creative.tokens.json`: tokens creativos base, como colores y tipos de formas.
- `creative.sections.json`: estado visual editable por seccion.
- `creative.commands.json`: ejemplos y alias para traducir instrucciones simples a cambios JSON.
- `creative-engine.js`: utilidades para leer tokens, secciones, fondos y elementos.

## Secciones disponibles

- `home`
- `tecnologia`
- `corporativa`
- `creativa`
- `deporte`
- `arquitectura`
- `contacto`

En la pagina actual, la integracion inicial usa:

- `home`: hero
- `tecnologia`: servicios
- `corporativa`: trabajos
- `creativa`: motion lab
- `arquitectura`: sistema de componentes
- `contacto`: CTA/formulario

`deporte` queda lista en la configuracion para conectarse cuando exista esa seccion.

## Como agregar un elemento

Edita `creative.sections.json` y agrega un objeto dentro de `elements`:

```json
{
  "id": "tech-fucsia-top-stripe",
  "type": "stripe",
  "color": "fucsia",
  "position": {
    "top": "0",
    "left": "0"
  },
  "size": {
    "width": "100%",
    "height": "120px"
  },
  "opacity": 0.95,
  "blendMode": "normal",
  "zIndex": 1
}
```

Para fondos energicos de marca, usa piezas oficiales del isotipo:

```json
{
  "id": "home-magenta-power-piece",
  "type": "piece",
  "piece": "magenta",
  "src": "/assets/brand/iso-piece-magenta.svg",
  "className": "creative-explosive",
  "position": {
    "top": "-4%",
    "right": "6%"
  },
  "size": {
    "height": "clamp(260px, 31vw, 500px)"
  },
  "rotate": "7deg",
  "opacity": 0.96,
  "zIndex": 1
}
```

Tipos utiles:

- `piece`: pieza oficial del isotipo.
- `panel`: bloque visual, normalmente negro o de color de marca.
- `orbit`: linea orbital fina para dar dinamismo.
- `grid`: textura tecnica.
- `topographic`: textura organica/topografica.

## Como usar assets generados despues

Guarda el asset en `public/generated/` y referencialo desde la seccion:

```json
{
  "background": {
    "type": "asset",
    "src": "/generated/fondo-tecnologia.png",
    "opacity": 0.6,
    "size": "cover",
    "position": "center"
  }
}
```

Tambien puedes usar un elemento puntual:

```json
{
  "id": "contact-cyan-shape",
  "type": "asset",
  "src": "/generated/contact-cyan-shape.png",
  "position": {
    "right": "-5%",
    "bottom": "0"
  },
  "size": {
    "width": "360px",
    "height": "360px"
  },
  "opacity": 0.8
}
```

## Regla de trabajo

Cuando la instruccion sea algo como "agrega una franja fucsia en tecnologia", el cambio esperado es editar solo `creative.sections.json`, agregando o ajustando elementos dentro de la seccion correspondiente.
