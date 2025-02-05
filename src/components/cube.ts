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

            },
            // called while loading is progressing
            function (xhr) {

                console.log((xhr.loaded / xhr.total * 100) + '% loaded');

            },
        );
        // loader.load(
        //     "assets/cube1.gltf",
        //     (gltf) => {
        //         gltf.scene.traverse((child) => {
        //             if (child instanceof THREE.Mesh) {
        //                 console.log(child.name);
        //                 const mesh = new THREE.Mesh(child.geometry, new THREE.MeshPhysicalMaterial({
        //                     color: 0xffffff,
        //                     specularIntensity: 0.1,
        //                     reflectivity: 0.1,
        //                     clearcoat: 1,
        //                     clearcoatRoughness: 0.5,
        //                     wireframe: false,
        //                 }));
        //                 mesh.receiveShadow = false;
        //                 mesh.castShadow = true;
        //                 scene.add(mesh);
        //             }
        //         })
        //     },
        //     undefined,
        //     (error) => {
        //         console.error(error);
        //     }
        // );
    }
}