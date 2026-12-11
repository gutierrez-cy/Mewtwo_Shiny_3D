import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// CENA
const cena = new THREE.Scene();
cena.background = new THREE.Color("#dedede");

// CAMARA
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 5);

// LUCES
cena.add(new THREE.AmbientLight("white", 0.8));
const luzDirecional = new THREE.DirectionalLight("white", 2);
luzDirecional.position.set(5, 5, 5);
cena.add(luzDirecional);

// RENDERIZADOR
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(window.devicePixelRatio);
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);

// INTERACCION CON EL RATON
const pivote = new THREE.Group();
cena.add(pivote);
const raycaster = new THREE.Raycaster();
const raton = new THREE.Vector2();
let modeloCargado = null;
let giroY;
let giroX;

function actualizarRaton(e) {
    raton.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
}

function sobreModelo() {
    if (!modeloCargado) return false;
    raycaster.setFromCamera(raton, camera);
    return raycaster.intersectObject(modeloCargado, true).length > 0;
}

window.addEventListener("pointermove", (e) => {
    actualizarRaton(e);
    if (!giroY) return;
    // El Mewtwo gira hacia el cursor
    giroY(raton.x * 0.7);
    giroX(-raton.y * 0.2);
    renderizador.domElement.style.cursor = sobreModelo() ? "pointer" : "default";
});

// Click sobre el Mewtwo: ataque
renderizador.domElement.addEventListener("click", (e) => {
    actualizarRaton(e);
    if (sobreModelo()) accionPuntual(NOMBRES.ataque);
});

// ANIMACIONES (nombre dentro del GLB)
const NOMBRES = {
    idle: "pm0150_00_00_00000_defaultwait01_loop",
    ataque: "pm0150_00_00_00400_attack01",
    dormirInicio: "pm0150_00_00_00280_sleep01_start",
    dormirLoop: "pm0150_00_00_00281_sleep01_loop",
    dormirFin: "pm0150_00_00_00282_sleep01_end",
    roar: "pm0150_00_00_00300_roar01",
};

let mixer;
let acciones = {};
let actual = null;
let durmiendo = false;
let ocupado = false;

const botones = {
    ataque: document.getElementById("btnAtaque"),
    dormir: document.getElementById("btnDormir"),
    roar: document.getElementById("btnRugido"),
};

function reproducir(nombre, { loop = false, fade = 0.3 } = {}) {
    const accion = acciones[nombre];
    accion.reset();
    accion.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    accion.clampWhenFinished = true;
    if (actual && actual !== accion) accion.crossFadeFrom(actual, fade, false);
    accion.play();
    actual = accion;
    return accion;
}

// Reproduce una vez y resuelve al terminar
function reproducirUnaVez(nombre) {
    const accion = reproducir(nombre);
    return new Promise((resolve) => {
        const fin = (e) => {
            if (e.action !== accion) return;
            mixer.removeEventListener("finished", fin);
            resolve();
        };
        mixer.addEventListener("finished", fin);
    });
}

function bloquear(valor) {
    ocupado = valor;
    botones.ataque.disabled = valor || durmiendo;
    botones.roar.disabled = valor || durmiendo;
    botones.dormir.disabled = valor;
}

async function accionPuntual(nombre) {
    if (ocupado || durmiendo) return;
    bloquear(true);
    await reproducirUnaVez(nombre);
    reproducir(NOMBRES.idle, { loop: true });
    bloquear(false);
}

async function alternarSueno() {
    if (ocupado) return;
    bloquear(true);
    if (!durmiendo) {
        await reproducirUnaVez(NOMBRES.dormirInicio);
        reproducir(NOMBRES.dormirLoop, { loop: true });
        durmiendo = true;
        botones.dormir.textContent = "Despertar";
    } else {
        await reproducirUnaVez(NOMBRES.dormirFin);
        reproducir(NOMBRES.idle, { loop: true });
        durmiendo = false;
        botones.dormir.textContent = "Dormir";
    }
    bloquear(false);
}

// CARGA DEL MODELO
new GLTFLoader().load(
    "objeto 3d/shiny_mewtwo_official.glb",
    (gltf) => {
        const modelo = gltf.scene;

        // Centrar y escalar a una altura de ~2.2 unidades
        const caja = new THREE.Box3().setFromObject(modelo);
        const tam = caja.getSize(new THREE.Vector3());
        const centro = caja.getCenter(new THREE.Vector3());
        const escala = 2.2 / tam.y;
        modelo.scale.setScalar(escala);
        modelo.position.set(-centro.x * escala, -caja.min.y * escala - 1.25, -centro.z * escala);
        pivote.add(modelo);
        modeloCargado = modelo;
        giroY = gsap.quickTo(pivote.rotation, "y", { duration: 0.6, ease: "power3.out" });
        giroX = gsap.quickTo(pivote.rotation, "x", { duration: 0.6, ease: "power3.out" });

        mixer = new THREE.AnimationMixer(modelo);
        for (const clave of Object.values(NOMBRES)) {
            const clip = THREE.AnimationClip.findByName(gltf.animations, clave);
            if (clip) acciones[clave] = mixer.clipAction(clip);
            else console.warn("Animación no encontrada:", clave);
        }
        reproducir(NOMBRES.idle, { loop: true });

        document.getElementById("cargando").remove();
        bloquear(false);
    },
    undefined,
    (err) => {
        document.getElementById("cargando").textContent = "Error al cargar el modelo";
        console.error(err);
    }
);

botones.ataque.addEventListener("click", () => accionPuntual(NOMBRES.ataque));
botones.roar.addEventListener("click", () => accionPuntual(NOMBRES.roar));
botones.dormir.addEventListener("click", alternarSueno);

// LOOP
const reloj = new THREE.Clock();
renderizador.setAnimationLoop(() => {
    if (mixer) mixer.update(reloj.getDelta());
    renderizador.render(cena, camera);
});

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderizador.setSize(window.innerWidth, window.innerHeight);
});
