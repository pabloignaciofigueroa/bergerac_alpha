# Plantilla para futura sección independiente

Cuando se cree una nueva sección, por ejemplo `tecnologia`, debe replicar el patrón de Home sin contaminar Home.

## Archivos sugeridos

```txt
src/pages/tecnologia.astro
src/components/technology/TechnologyPage.astro
src/components/technology/HeroTechnology.astro
src/styles/technology/technology.css
src/styles/technology/hero-technology.css
src/scripts/technology/technology.js
src/scripts/technology/hero-technology.js
src/data/technology.json
public/assets/technology/technology-background-wireframe.svg
```

## Reglas

- No editar `src/components/home/` para crear otra sección.
- No meter estilos de Technology dentro de `src/styles/home/`.
- No meter JS de Technology dentro de `src/scripts/home/`.
- No convertir `global.css` en una ley madre.
- Cada sección debe poder eliminarse sin romper las otras.
