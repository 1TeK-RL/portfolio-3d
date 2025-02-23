import * as THREE from "three";

export class Renderer extends THREE.WebGLRenderer {
    constructor() {
        super({ antialias: true });
        this.setSize(window.innerWidth, window.innerHeight);
        this.shadowMap.enabled = true;
        this.shadowMap.type = THREE.PCFSoftShadowMap;
        this.setPixelRatio(devicePixelRatio);
        document.body.appendChild(this.domElement);
    }
}