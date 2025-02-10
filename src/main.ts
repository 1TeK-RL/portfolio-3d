import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { Cube } from "./components/cube.ts";



const renderer: THREE.WebGLRenderer = new THREE.WebGLRenderer({ antialias: true, });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);


const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB);

const dl1 = new THREE.DirectionalLight(0xffffff, 1);
dl1.position.set(-5, 8, -6);
dl1.lookAt(0, 1, 0);
dl1.castShadow = true;
dl1.shadow.mapSize.width = 1024;
dl1.shadow.mapSize.height = 1024;
dl1.shadow.camera.near = 0.1;
dl1.shadow.camera.far = 100;
scene.add(dl1);

const dl2 = new THREE.DirectionalLight(0xffffff, 1);
dl2.position.set(5, 8, 6);
dl2.lookAt(0, 1, 0);
dl2.castShadow = true;
dl2.shadow.mapSize.width = 1024;
dl2.shadow.mapSize.height = 1024;
dl2.shadow.camera.near = 0.1;
dl2.shadow.camera.far = 100;
scene.add(dl2);

const hemilight: THREE.HemisphereLight = new THREE.HemisphereLight(new THREE.Color(0xd0e6f0), new THREE.Color(0xd2b06a), 1.5);
scene.add(hemilight);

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

const cube = new Cube(scene);

let isInputDown = false;

// Test Shader
const skyGeo = new THREE.SphereGeometry(100, 32, 32);
const skyMat = new THREE.ShaderMaterial({
  uniforms: {
    topColor: { value: new THREE.Color(0x87CEEB) }, // Bleu clair
    bottomColor: { value: new THREE.Color(0xfffaf2) }, // Blanc
  },
  vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
    `,
  fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPosition;
        void main() {
            float h = normalize(vWorldPosition).y; // Valeur de -1 (bas) à 1 (haut)
            h = smoothstep(-0.2, 0.6, h); // Modifie la transition : bas (moins de place), haut (plus étendu)
            gl_FragColor = vec4(mix(bottomColor, topColor, h), 1.0);
        }
    `,
  side: THREE.BackSide,
});
const sky = new THREE.Mesh(skyGeo, skyMat);
scene.add(sky);


console.log(currentCameraPosition);

animate();

console.log(currentCameraPosition);

function animate() {
  requestAnimationFrame(animate);

  controls.update();

  if (!isInputDown) {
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
  isInputDown = true;
});

window.addEventListener("mouseup", () => {
  getClosestPosition();
  isInputDown = false;
});

window.addEventListener("touchstart", () => {
  isInputDown = true;
});

window.addEventListener("touchend", () => {
  getClosestPosition();
  isInputDown = false;
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});