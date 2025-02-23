import * as THREE from "three";

/**
 * Renderer
 */
export class Renderer extends THREE.WebGLRenderer {
    /**
     * Constructor
     */
    constructor() {
        super({
            antialias: true
        });

        this.setPixelRatio(devicePixelRatio);
        this.setSize(window.innerWidth, window.innerHeight);

        this.shadowMap.enabled = true;
        this.shadowMap.type = THREE.PCFSoftShadowMap;

        const canvasContainer = document.getElementById('canvas-container') as HTMLElement;
        canvasContainer.appendChild(this.domElement);

        this.subscribeEvents();
    }

    /**
     * Subscribe to events
     */
    private subscribeEvents(): void {
        window.addEventListener("resize", () => { this.onResize() });
    }

    /**
     * Called when the canvas is resized
     */
    private onResize(): void {
        this.setSize(window.innerWidth, window.innerHeight);
    }
};