import * as THREE from "three";

/**
 * Skybox
 */
export class Skybox {
    private _mesh: THREE.Mesh;

    constructor(scene: THREE.Scene) {
        const skyGeo = new THREE.SphereGeometry(100, 32, 32);
        const skyMat = new THREE.ShaderMaterial({
            uniforms: {
                topColor: { value: new THREE.Color(0x87CEEB) },
                bottomColor: { value: new THREE.Color(0xfffaf2) },
            },
            vertexShader: `
            varying vec3 vWorldPosition;
            void main() {
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPosition = worldPosition.xyz;
                gl_Position = projectionMatrix * viewMatrix * worldPosition;
            }
            `,
            fragmentShader: `
            uniform vec3 topColor;
            uniform vec3 bottomColor;
            varying vec3 vWorldPosition;
            void main() {
                float h = normalize(vWorldPosition).y; // Valeur de -1 (bas) à 1 (haut)
                h = smoothstep(-0.2, 0.3, h); // Modifie la transition : bas (moins de place), haut (plus étendu)
                gl_FragColor = vec4(mix(bottomColor, topColor, h), 1.0);
            }
            `,
            side: THREE.BackSide,
        });
        this._mesh = new THREE.Mesh(skyGeo, skyMat);
        scene.add(this._mesh);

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
};