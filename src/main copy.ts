import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

// Initialisation de la scène principale
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Ajout des contrôles
const controls = new OrbitControls(camera, renderer.domElement);
camera.position.set(0, 2, 5);
controls.update();

// Création des scènes secondaires
const scenes = Array.from({ length: 6 }, () => new THREE.Scene());
const renderTargets = scenes.map(() => new THREE.WebGLRenderTarget(512, 512));

// Création d'un cube
const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
const cubeMaterials = renderTargets.map(rt => new THREE.MeshBasicMaterial({ map: rt.texture }));
const cube = new THREE.Mesh(cubeGeometry, cubeMaterials);
scene.add(cube);

// Ajout de contenu dans chaque scène secondaire
scenes.forEach((scn, i) => {
  const color = new THREE.Color(`hsl(${i * 60}, 100%, 50%)`);
  scn.background = color;

  const light = new THREE.AmbientLight(0xffffff, 0.5);
  scn.add(light);

  const box = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );
  box.position.set(0, 0, -2);
  scn.add(box);
});

// Lumière principale
const light = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(light);

// Rendu des scènes secondaires dans leurs textures
function renderScenes() {
  scenes.forEach((scn, i) => {
    renderer.setRenderTarget(renderTargets[i]);
    renderer.render(scn, camera);
  });
  renderer.setRenderTarget(null);
}

// Animation
function animate() {
  requestAnimationFrame(animate);
  renderScenes();
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();

// Ajustement de la taille de l'écran
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
