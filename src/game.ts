import { Renderer } from '@/core/Renderer.ts';
import { Camera } from '@/core/Camera.ts';
import { SceneManager } from '@/core/SceneManager.ts';
import * as THREE from 'three';

/**
 * Initialization of the game
 */
const clock: THREE.Clock = new THREE.Clock();
const renderer: Renderer = new Renderer();
const camera: Camera = new Camera(renderer.domElement);
const sceneManager: SceneManager = new SceneManager()

//////////////////////////////////////////////////////////////
const boxGeometry = new THREE.BoxGeometry(0.11, 0.1, 0.11);
const boxMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, opacity: 0, transparent: true });

const hitboxLinkedin = new THREE.Mesh(boxGeometry, boxMaterial);
hitboxLinkedin.position.set(0.25, 1, 0.71);
sceneManager.scene.add(hitboxLinkedin);

const hitboxMail = new THREE.Mesh(boxGeometry, boxMaterial);
hitboxMail.position.set(0.425, 1, 0.71);
sceneManager.scene.add(hitboxMail);

const hitboxPhone = new THREE.Mesh(boxGeometry, boxMaterial);
hitboxPhone.position.set(0.59, 1, 0.71);
sceneManager.scene.add(hitboxPhone);

const boxGeometry2 = new THREE.BoxGeometry(0.1, 0.1, 0.2);
const boxMaterial2 = new THREE.MeshBasicMaterial({ color: 0x00ff00, opacity: 0, transparent: true });

const hitboxGame1 = new THREE.Mesh(boxGeometry2, boxMaterial2);
hitboxGame1.position.set(-1, 0.07, 0.67);
sceneManager.scene.add(hitboxGame1);

const hitboxGame2 = new THREE.Mesh(boxGeometry2, boxMaterial2);
hitboxGame2.position.set(-1, -0.625, -0.63);
sceneManager.scene.add(hitboxGame2);

const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();

function onMouseClick(event: MouseEvent) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera.get);

    const intersectsLinkedin = raycaster.intersectObject(hitboxLinkedin);
    const intersectsMail = raycaster.intersectObject(hitboxMail);
    const intersectsPhone = raycaster.intersectObject(hitboxPhone);
    const intersectsGame1 = raycaster.intersectObject(hitboxGame1);
    const intersectsGame2 = raycaster.intersectObject(hitboxGame2);

    if (intersectsLinkedin.length > 0) {
        window.open("https://www.linkedin.com/in/robin-lejeune/", "_blank");
    }

    if (intersectsMail.length > 0) {
        window.open("mailto:robin.lejeune.pro@gmail.com", "_blank");
    }

    if (intersectsPhone.length > 0) {
        window.open("tel:+33682973012");
    }

    if (intersectsGame1.length > 0) {
        window.open("https://plane-front.vercel.app/", "_blank");
    }

    if (intersectsGame2.length > 0) {
        window.open("https://robin-lejeune.itch.io/cooking-overtime", "_blank");
    }
}

// Ajouter l'écouteur d'événement pour le clic
window.addEventListener('click', onMouseClick, false);
//////////////////////////////////////////////////////////////

/**
 * Animation loop of the game
 */
renderer.setAnimationLoop(() => {
    const deltaTime = clock.getDelta();
    camera.update(deltaTime);
    sceneManager.update(deltaTime);

    renderer.render(sceneManager.scene, camera.get);
});

/**
 * Restart the clock when alt-tab
 */
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        clock.start();
    }
});