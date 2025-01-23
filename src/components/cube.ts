import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export class Cube {
    constructor(scene: THREE.Scene) {
        const loader = new GLTFLoader();
        loader.load(
            "assets/cube1.glb",
            (glb) => {
                glb.scene.traverse((child) => {
                    if (child instanceof THREE.Mesh) {
                        console.log(child.name);
                        const mesh = new THREE.Mesh(child.geometry, new THREE.MeshPhysicalMaterial({
                            color: 0xffffff,
                            specularIntensity: 0.1,
                            reflectivity: 0.1,
                            clearcoat: 1,
                            clearcoatRoughness: 0.5,
                            wireframe: false,
                        }));
                        mesh.receiveShadow = false;
                        mesh.castShadow = true;
                        scene.add(mesh);
                    }
                })
            },
            undefined,
            (error) => {
                console.error(error);
            }
        );
    }
}