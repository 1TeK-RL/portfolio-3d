import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { Cube } from "./components/cube.ts";



const renderer: THREE.WebGLRenderer = new THREE.WebGLRenderer({ antialias: true, });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);


const scene = new THREE.Scene();
scene.background = new THREE.Color(0x232323);


const ambientLight: THREE.AmbientLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(0, 4, 0);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 1024;
directionalLight.shadow.mapSize.height = 1024;
directionalLight.shadow.camera.near = 0.1;
directionalLight.shadow.camera.far = 100;
scene.add(directionalLight);

let currentCameraPosition: number = 0;
const cameraPositions: THREE.Vector3[] = [
    new THREE.Vector3(0, 0, 2.5),
    new THREE.Vector3(2.5, 0, 0),
    new THREE.Vector3(0, 0, -2.5),
    new THREE.Vector3(-2.5, 0, 0),
    new THREE.Vector3(0, 2.5, 0),
    new THREE.Vector3(0, -2.5, 0)
];

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2.5, 0);
currentCameraPosition = 4;
camera.lookAt(0, 0, 0);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.enableDamping = true;

scene.add(camera);

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 9, 1, 1),
    new THREE.ShadowMaterial({
        color: 0x000000,
        opacity: 0.25,
        side: THREE.DoubleSide,
    })
);
ground.position.y = -5;
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const cube = new Cube(scene);

let isMouseDown = false;


console.log(currentCameraPosition);

animate();

console.log(currentCameraPosition);

function animate() {
    requestAnimationFrame(animate);

    controls.update();

    if (!isMouseDown) {
        camera.position.lerp(cameraPositions[currentCameraPosition], 0.01);
    }

    renderer.render(scene, camera);
}

function getClosestPosition() {
    let closestIndex = 0;
    let closestDistance = camera.position.distanceTo(cameraPositions[0]);

    for (let i = 1; i < cameraPositions.length; i++) {
        const distance = camera.position.distanceTo(cameraPositions[i]);
        if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = i;
        }
    }

    currentCameraPosition = closestIndex;
}

window.addEventListener("mousedown", () => {
    isMouseDown = true;
});

window.addEventListener("mouseup", () => {
    getClosestPosition();
    isMouseDown = false;
});

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});