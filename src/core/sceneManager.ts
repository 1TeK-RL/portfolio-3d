import * as THREE from "three";
import { Lights } from "@/core/Lights.ts";
import { Skybox } from "@/components/Skybox.ts";
import { Cube } from "@/components/Cube.ts";

/**
 * Scene Manager
 */
export class SceneManager {
    private _scene: THREE.Scene;
    private _lights: Lights;
    private _skybox: Skybox;
    private _cube: Cube;

    constructor() {
        this._scene = new THREE.Scene();
        this._scene.background = new THREE.Color(0x87ceeb);

        this._lights = new Lights(this._scene);
        this._skybox = new Skybox(this._scene);
        this._cube = new Cube(this._scene);

        this.subscribeEvents();
    }

    /**
     * Get _scene
     */
    public get scene(): THREE.Scene {
        return this._scene;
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
    public update(deltaTime: number): void {
        this._lights.update(deltaTime);
        this._skybox.update(deltaTime);
    }
}
