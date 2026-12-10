import * as THREE from "three";
gsap.registerPlugin(ScrollTrigger,ScrollSmoother);

// CENA
const cena = new THREE.Scene();
cena.background = new THREE.Color("#dedede")

// CAMERA
const camera = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
)
camera.position.z = 7;

// LUZ
const luzAmbiente = new THREE.AmbientLight("white", .2);
const luzDirecional = new THREE.DirectionalLight("white", 1);
luzDirecional.position.set(5, 5, 5);
cena.add(luzAmbiente, luzDirecional);

// RENDERIZADOR
const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth, window.innerHeight)
const divMain = document.querySelector("body");
divMain.appendChild(renderizador.domElement);

// GEOMETRIAS
const geometriaCubo = new THREE.BoxGeometry(1,1,1);
// const geometriaEsfera = new THREE.SphereGeometry(1, 32, 16);

// MATERIAIS -> LAMBERT, PHONG, STANDART
// const basico = new THREE.MeshBasicMaterial({color: "#af1414"});
// const lambert = new THREE.MeshLambertMaterial({color: "#af1414"})
// const phong = new THREE.MeshPhongMaterial({color: "#af1414", shininess: 20, specular: "#c34747"});
const colores = ["#1429af", "#af1414", "#14af5a", "#af14a5", "#d4a017", "#14a5af"];
// Posición base (x, y) y suavizado de cada cubo
const config = [
    { x: 0,    y: -.3, ease: .10 },
    { x: -2.2, y: 1.2, ease: .08 },
    { x: 2.2,  y: 1.0, ease: .06 },
    { x: -2.0, y: -1.4, ease: .05 },
    { x: 2.0,  y: -1.3, ease: .07 },
    { x: 0,    y: 1.6, ease: .04 },
];
const cubos = config.map((c, i) => {
    const material = new THREE.MeshStandardMaterial({color: colores[i], metalness: .5});
    const cubo = new THREE.Mesh(geometriaCubo, material);
    cubo.rotation.set(1, 1, 1);
    cubo.position.set(c.x, c.y, 0);
    cubo.userData = c;
    cena.add(cubo);
    return cubo;
});

const mouse = { x: 0, y: 0 };
window.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});


function animar() {

    cubos.forEach((cubo) => {
        const { x, y, ease } = cubo.userData;
        cubo.position.x += (x + mouse.x * .5 - cubo.position.x) * ease;
        cubo.position.y += (y + mouse.y * .8 - cubo.position.y) * ease;
        cubo.rotation.x += (mouse.y * 2 - cubo.rotation.x) * ease;
        cubo.rotation.y += (mouse.x * 2 - cubo.rotation.y) * ease;
    });

    requestAnimationFrame(animar);
    renderizador.render(cena, camera);
}
animar();
