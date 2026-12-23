# Oka Consultores · sitio web

Sitio estático (HTML, CSS y JavaScript sin dependencias) para publicar en GitHub Pages.
La portada usa el logotipo de Oka como un **cubo 3D interactivo**: al ubicar el cursor sobre una cara,
el cubo gira 90° sobre uno de sus ejes principales y revela el menú de esa cara.

| Cara (en reposo) | Giro | Lo que aparece |
|---|---|---|
| Espiral naranja (izquierda) | eje Y → el espiral pasa a la derecha | Servicios de investigación + menú a la izquierda |
| Triángulo terracota (derecha) | eje Y (sentido contrario) → el triángulo pasa a la izquierda | Servicios de consultoría educativa + menú a la derecha |
| Tejido rojo (arriba) | eje Z → la cara superior pasa a la derecha | "Tejamos ideas, conectando lenguajes" + menú en la cara superior |

- **Ratón:** girar al pasar el cursor; el cubo vuelve a su posición al sacar el cursor del área del cubo y su menú.
- **Pantallas táctiles:** tocar una cara; tocar fuera o la misma cara para volver.
- **Teclado:** botones bajo el cubo (Investigación, Consultoría educativa, Tejamos ideas) y `Esc` para volver.
- Respeta `prefers-reduced-motion` (sin animación de giro).

## Estructura

```
index.html            Página única con todas las secciones
css/estilos.css       Estilos (paleta y tipografía en :root)
js/cubo.js            Lógica del cubo (estados, giros, hover, táctil, teclado)
img/cara-*.svg        Caras del cubo, extraídas del logotipo y "desenrolladas" a cuadrados
img/cubo-oka.svg      Cubo isométrico (cabecera / favicon)
img/logo-oka.svg      Logotipo completo con "CONSULTORES"
```

### Paleta

| Uso | Color |
|---|---|
| Fondo | `#152138` |
| Naranja (espiral) | `#e68137` |
| Rojo (tejido) | `#d04c39` · texto `#ec7462` |
| Terracota (triángulo) | `#a15f4d` · texto `#d39580` |
| Texto | `#f4ece4` |

Tipografía: Fira Sans y Fira Sans Condensed (Google Fonts), la misma familia del sitio actual.

## Publicar en GitHub Pages

1. Crea un repositorio y sube el contenido de esta carpeta a la rama `main`.
2. En **Settings → Pages**, en *Source* elige **GitHub Actions**.
3. Cada `push` a `main` publica el sitio con `.github/workflows/deploy.yml`.

Para probarlo en local basta con abrir un servidor estático en la carpeta, por ejemplo `python3 -m http.server`.

## Editar contenidos

- Textos y enlaces: directamente en `index.html` (cada servicio es un `<article class="tarjeta">`).
- Menús del cubo: los paneles `.panel` en `index.html` y las plantillas `<template id="tpl-…">` al final.
- Tamaño del cubo: variable `--s` en `css/estilos.css`. Velocidad del giro: `--giro`.
