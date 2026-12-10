# Cubo 3D

Interactive demo built with **Three.js** and **GSAP**: six 3D cubes that follow the mouse.

## How it works

- `index.html` loads Three.js (via an import map) and GSAP (with ScrollTrigger and ScrollSmoother) from a CDN.
- `script.js` sets up the scene, camera and lights, and adds 6 cubes with a standard material and different colors.
- Each cube has its own base position and easing factor (`config`), so they react to the mouse with different delays.
- On every frame, each cube's position and rotation are interpolated toward values computed from the mouse position.

## Usage

An internet connection is required (libraries are loaded from a CDN). ES modules need a local server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Customization

Edit `colores` and `config` in `script.js` to change each cube's color, position (`x`, `y`) and follow speed (`ease`).
