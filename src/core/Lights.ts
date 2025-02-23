import * as THREE from "three";

/**
 * Lights
 */
export class Lights {
    private _northLight: THREE.DirectionalLight;
    private _southLight: THREE.DirectionalLight;
    private _hemisphereLight: THREE.HemisphereLight;

    constructor(scene: THREE.Scene) {
        this._northLight = new THREE.DirectionalLight(0xffffff, 2.5);
        this._northLight.position.set(5, 8, 5);
        this._northLight.castShadow = true;
        this._northLight.shadow.mapSize.set(2048, 2048);
        this._northLight.shadow.normalBias = 0.01;
        scene.add(this._northLight);

        this._southLight = new THREE.DirectionalLight(0xffffff, 2.5);
        this._southLight.position.set(-5, 8, -5);
        this._southLight.castShadow = true;
        this._southLight.shadow.mapSize.set(2048, 2048);
        this._southLight.shadow.normalBias = 0.01;
        scene.add(this._southLight);

        this._hemisphereLight = new THREE.HemisphereLight(0xd0e6f0, 0xe8d6b0, 2);
        scene.add(this._hemisphereLight);

        this.subscribeEvents();
    }

    /**
     * Subscribe to events
     */
    private subscribeEvents(): void {

    }

    /**
     * Called each frame
     * @param deltaTime of the animation loop
     */
    public update(_deltaTime: number) {

    }
}
