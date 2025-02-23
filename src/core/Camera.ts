import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

/**
 * Camera
 */
export class Camera {
    private _camera: THREE.PerspectiveCamera;
    private _orbitControls: OrbitControls;

    private _isInputDown: boolean;

    private _currentPosition: number = 0;
    private _presetPositions: THREE.Vector3[] = [
        new THREE.Vector3(0, 0, 2.5),
        new THREE.Vector3(2.5, 0, 0),
        new THREE.Vector3(0, 0, -2.5),
        new THREE.Vector3(-2.5, 0, 0),
        new THREE.Vector3(0, 2.5, 0),
    ];

    /**
     * Constructor
     * @param domElement domElement of the renderer
     */
    constructor(domElement: HTMLElement) {
        this._camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this._camera.position.copy(this._presetPositions[4]);
        this._camera.lookAt(0, 0, 0);

        this._isInputDown = false;

        this._currentPosition = 4;

        this._orbitControls = new OrbitControls(this._camera, domElement);
        this._orbitControls.target.set(0, 0, 0);
        this._orbitControls.rotateSpeed = 0.75;
        this._orbitControls.enableDamping = true;
        this._orbitControls.enablePan = false;
        this._orbitControls.enableZoom = false;

        this.subscribeEvents();
    }

    /**
     * Get _camera
     */
    public get get(): THREE.PerspectiveCamera {
        return this._camera;
    }

    /**
     * Subscribe to events
     */
    private subscribeEvents(): void {
        window.addEventListener("resize", () => { this.onResize() });
        window.addEventListener("mousedown", (event: MouseEvent) => { this.onInputDown(event) });
        window.addEventListener("mouseup", () => { this.onInputUp() });
        window.addEventListener("touchstart", (event: TouchEvent) => { this.onInputDown(event) });
        window.addEventListener("touchend", () => { this.onInputUp() });
    }

    /**
     * Called when the canvas is resized
     */
    private onResize(): void {
        this._camera.aspect = window.innerWidth / window.innerHeight;
        this._camera.updateProjectionMatrix();
    }

    /**
     * Called when input down
     */
    private onInputDown(event?: MouseEvent | TouchEvent): void {
        if (event instanceof MouseEvent) {
            if (event.button !== 1 && event.button !== 2) {
                this._isInputDown = true;
            }
        } else if (event instanceof TouchEvent) {
            this._isInputDown = true;
        }
    }

    /**
     * Called when input up
     */
    private onInputUp(): void {
        this._isInputDown = false;
        this.getClosestPosition();
    }

    /**
     * Update _currentPosition to the closest one of the camera
     */
    private getClosestPosition(): void {
        let closestIndex = 0;
        let closestDistance = this._camera.position.distanceTo(this._presetPositions[0]);

        for (let i = 1; i < this._presetPositions.length; i++) {
            const distance = this._camera.position.distanceTo(this._presetPositions[i]);
            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = i;
            }
        }

        this._currentPosition = closestIndex;
    }

    /**
     * Called each frame
     * @param deltaTime deltaTime
     */
    public update(deltaTime: number): void {
        this._orbitControls.update(deltaTime);

        if (!this._isInputDown) {
            this._camera.position.lerp(this._presetPositions[this._currentPosition], 1.25 * deltaTime);
        }
    }
};