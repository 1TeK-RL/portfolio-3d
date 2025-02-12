import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export class Cube {
    constructor(scene: THREE.Scene) {
        const loader = new GLTFLoader();
        loader.load(
            // resource URL
            '/assets/cube1.gltf',
            // called when the resource is loaded
            function (gltf) {

                scene.add(gltf.scene);

                gltf.animations; // Array<THREE.AnimationClip>
                gltf.scene; // THREE.Group
                gltf.scenes; // Array<THREE.Group>
                gltf.asset; // Object

                gltf.scene.traverse((child) => {
                    if (child instanceof THREE.Mesh) {
                        child.receiveShadow = true;
                        child.castShadow = true;
                        console.log(child);
                        if (child.userData && child.userData.Type) {
                            if (child.userData.Type === 'disableCast') {
                                child.castShadow = false;
                            }
                        }
                    }
                });
            },
            function (xhr) {

                console.log((xhr.loaded / xhr.total * 100) + '% loaded');

            },
        );
    }
}