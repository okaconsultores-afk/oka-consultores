# Oka Consultores · sitio web

Sitio estático (HTML, CSS y JavaScript sin dependencias) para publicar en GitHub Pages.
La portada usa el logotipo de Oka como un **cubo 3D interactivo**: al ubicar el cursor sobre una cara,
el cubo gira 90° sobre uno de sus ejes principales y revela el menú de esa cara.

| Cara (en reposo) | Giro | Lo que aparece |
|---|---|---|
| Espiral naranja (izquierda) | eje Y → el espiral pasa a la derecha | Servicios de investigación + menú a la izquierda |
| Triángulo terracota (derecha) | eje Y (sentido contrario) → el triángulo pasa a la izquierda | Servicios de consultoría educativa + menú a la derecha |
| Tejido rojo (arriba) | eje Z → la cara superior pasa a la derecha | "Tejamos ideas, conectando lenguajes" + menú en la cara superior |

- **Las caras responden siempre**, en cualquier posición: al apuntar otra cara, el cubo gira hacia ella; al dejar el cursor un momento sobre la cara actual, vuelve al reposo. También vuelve con `Esc` o con un clic en el fondo.
- **Mazo de cartas:** cada subtítulo del menú saca su carta del mazo, a la derecha del cubo. Clic en la carta o flechas (← →) para pasar.
- **Celular, tablet y PC angosto (menos de 1100 px de ancho):** al tocar una cara, el cubo gira, se encoge y se guarda en la esquina superior derecha, y la cara elegida se despliega como un *tapete* visto desde arriba. Sobre el tapete quedan el menú (en una tarjeta) y el mazo, sin necesidad de desplazarse. Tocar el cubo pequeño o «Cambiar menú» lo trae de vuelta para elegir otra cara.
  - Vertical: menú arriba y mazo abajo. En celulares bajos (menos de 760 px de alto) el menú se vuelve una tira de fichas deslizable.
  - Horizontal: menú y mazo lado a lado.
  - La primera carta se destapa sola y las cartas se pasan deslizando el dedo sobre el mazo.
- Respeta `prefers-reduced-motion`.

## Estructura

```
index.html            Página única con todas las secciones
css/estilos.css       Estilos (paleta y tipografía en :root)
js/cubo.js            Lógica del cubo y del mazo de cartas
js/contenidos.js      Textos y enlaces de cada carta, videos y clientes del portafolio (editar aquí)
js/idiomas.js         Traducciones al inglés y al portugués, y selector de idioma
media/videos/         Videos del portafolio (optimizados a 480p)
media/posters/        Imagen de portada de cada video
media/clientes/       Logos de clientes (fichas)
img/cara-*.svg        Caras del cubo, extraídas del logotipo y "desenrolladas" a cuadrados
img/cubo-oka.svg      Cubo isométrico (cabecera / favicon)
img/logo-oka.png      Logotipo original (transparente)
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

- Textos, subtítulos y enlaces de las cartas: `js/contenidos.js`. Los menús se generan desde ese archivo.
- Inglés y portugués: `js/idiomas.js`, en el mismo orden de las cartas. Si cambias o agregas una carta en español, actualiza también sus traducciones. El idioma se elige con `?lang=es`, `?lang=en` o `?lang=pt`; la primera visita usa el idioma del dispositivo.
- Tamaño del cubo: variable `--s` en `css/estilos.css`. Velocidad del giro: función `animarA` en `js/cubo.js`.
