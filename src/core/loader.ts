import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import * as THREE from "three";

export class Loader {
    static loadModel(url: string, onLoad: (model: THREE.Object3D) => void) {
        const loader = new GLTFLoader();
        loader.load(url, (gltf) => {
            onLoad(gltf.scene);
        });
    }
}