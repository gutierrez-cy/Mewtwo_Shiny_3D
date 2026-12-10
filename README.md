# Cubo 3D

Demo interactiva con **Three.js** y **GSAP**: seis cubos 3D que siguen el movimiento del ratón.

## Cómo funciona

- `index.html` carga Three.js (vía import map) y GSAP (con ScrollTrigger y ScrollSmoother) desde CDN.
- `script.js` crea la escena, la cámara y las luces, y añade 6 cubos con material estándar y colores distintos.
- Cada cubo tiene una posición base y un factor de suavizado propio (`config`), por lo que reaccionan al ratón con distinto retraso.
- En cada frame, la posición y la rotación de cada cubo se interpolan hacia valores calculados a partir de la posición del ratón.

## Uso

Requiere conexión a internet (librerías por CDN). Los módulos ES necesitan un servidor local:

```bash
python3 -m http.server 8000
```

Abre <http://localhost:8000>.

## Personalización

Edita `colores` y `config` en `script.js` para cambiar los colores, las posiciones (`x`, `y`) y la velocidad de seguimiento (`ease`) de cada cubo.
