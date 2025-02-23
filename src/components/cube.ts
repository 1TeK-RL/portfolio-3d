import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export class Cube {
    constructor(scene: THREE.Scene) {
        // Créer un GLTFLoader
        const loader = new GLTFLoader();

        loader.load(
            // Chemin du fichier GLB compressé avec Draco
            '/models/cube_0_5_0(2).glb',
            // Appelé lorsque le modèle est chargé avec succès
            function (gltf) {
                scene.add(gltf.scene);

                gltf.scene.traverse((child) => {
                    if (child instanceof THREE.Mesh) {
                        child.receiveShadow = true;
                        child.castShadow = true;
                    }
                });
            },
            // Fonction de progression (affiche le pourcentage de chargement)
            function (xhr) {
                console.log((xhr.loaded / xhr.total * 100) + '% loaded');
            },
            // Fonction d'erreur
            function (error) {
                console.error('An error happened', error);
            }
        );
    }
}
