import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

export class Cube {
    constructor(scene: THREE.Scene) {
        // Créer un GLTFLoader
        const loader = new GLTFLoader();

        // Créer un DRACOLoader
        const dracoLoader = new DRACOLoader();
        // Spécifie le chemin vers les fichiers décompressés de Draco (par exemple, draco_decoder.js)
        dracoLoader.setDecoderPath('/draco/');
        // Attacher le DRACOLoader au GLTFLoader
        loader.setDRACOLoader(dracoLoader);

        loader.load(
            // Chemin du fichier GLB compressé avec Draco
            '/models/cube_1.0_v1.glb',
            // Appelé lorsque le modèle est chargé avec succès
            function (glb) {
                scene.add(glb.scene);

                glb.scene.traverse((child) => {
                    console.log(child.name)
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
