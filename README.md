# Shiny Mewtwo 3D

Interactive 3D viewer built with **Three.js** and **GSAP** that loads a rigged and animated Shiny Mewtwo model (`objeto 3d/shiny_mewtwo_official.glb`).

**Live demo:** <https://mewtwoshiny3d.vercel.app/>

## Features

- **Model loading:** the GLB is loaded with `GLTFLoader`, then automatically centered and scaled to fit the scene.
- **Animation buttons:**
  - **Attack** plays the `attack01` animation.
  - **Sleep / Wake up** plays `sleep01_start`, loops `sleep01_loop`, and plays `sleep01_end` when waking up.
  - **Roar** plays the `roar01` animation.
  - After each action the model smoothly returns to its idle loop (`defaultwait01_loop`). While sleeping, Attack and Roar are disabled.
- **Mouse interaction:** Mewtwo turns smoothly toward the cursor (GSAP `quickTo`), and clicking on it triggers the attack animation.

## How it works

- `index.html` loads Three.js (via an import map) and GSAP from a CDN, and defines the three control buttons.
- `script.js` sets up the scene, camera, lights and renderer, uses an `AnimationMixer` to cross-fade between the clips embedded in the GLB, and handles raycasting for mouse hover/click.

## Usage

An internet connection is required (libraries are loaded from a CDN). ES modules need a local server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Credits

Model: "Shiny Mewtwo (Official)" by [Mariokart07](https://sketchfab.com/Mariokart07), licensed under [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/). Source: <https://sketchfab.com/3d-models/shiny-mewtwo-official-da631420b8b7460c8e77ecc349876eeb>
