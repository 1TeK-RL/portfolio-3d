import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export class Cube {
    private Corner01: THREE.Mesh = new THREE.Mesh();
    private Corner02: THREE.Mesh = new THREE.Mesh();
    private Corner03: THREE.Mesh = new THREE.Mesh();
    private Corner04: THREE.Mesh = new THREE.Mesh();
    private Corner05: THREE.Mesh = new THREE.Mesh();
    private Corner06: THREE.Mesh = new THREE.Mesh();
    private Corner07: THREE.Mesh = new THREE.Mesh();
    private Corner08: THREE.Mesh = new THREE.Mesh();
    private Segment01: THREE.Mesh = new THREE.Mesh();
    private Segment02: THREE.Mesh = new THREE.Mesh();
    private Segment03: THREE.Mesh = new THREE.Mesh();
    private Segment04: THREE.Mesh = new THREE.Mesh();
    private Segment05: THREE.Mesh = new THREE.Mesh();
    private Segment06: THREE.Mesh = new THREE.Mesh();
    private Segment07: THREE.Mesh = new THREE.Mesh();
    private Segment08: THREE.Mesh = new THREE.Mesh();
    private Segment09: THREE.Mesh = new THREE.Mesh();
    private Segment10: THREE.Mesh = new THREE.Mesh();
    private Segment11: THREE.Mesh = new THREE.Mesh();
    private Segment12: THREE.Mesh = new THREE.Mesh();
    private Segment13: THREE.Mesh = new THREE.Mesh();
    private Segment14: THREE.Mesh = new THREE.Mesh();
    private Segment15: THREE.Mesh = new THREE.Mesh();
    private Segment16: THREE.Mesh = new THREE.Mesh();
    private BigSegment01: THREE.Mesh = new THREE.Mesh();
    private BigSegment02: THREE.Mesh = new THREE.Mesh();
    private BigSegment03: THREE.Mesh = new THREE.Mesh();
    private BigSegment04: THREE.Mesh = new THREE.Mesh();
    private Cylinder01: THREE.Mesh = new THREE.Mesh();
    private Cylinder02: THREE.Mesh = new THREE.Mesh();
    private Cylinder03: THREE.Mesh = new THREE.Mesh();
    private Cylinder04: THREE.Mesh = new THREE.Mesh();
    private Cylinder05: THREE.Mesh = new THREE.Mesh();
    private Cylinder06: THREE.Mesh = new THREE.Mesh();
    private Cylinder07: THREE.Mesh = new THREE.Mesh();
    private Cylinder08: THREE.Mesh = new THREE.Mesh();
    private Face01: THREE.Mesh = new THREE.Mesh();
    private Face02: THREE.Mesh = new THREE.Mesh();
    private Face03: THREE.Mesh = new THREE.Mesh();
    private Face04: THREE.Mesh = new THREE.Mesh();
    private Face05: THREE.Mesh = new THREE.Mesh();
    private Face06: THREE.Mesh = new THREE.Mesh();

    constructor(scene: THREE.Scene) {
        const loader = new GLTFLoader();
        loader.load(
            "assets/cube1.glb",
            (glb) => {
                glb.scene.traverse((child) => {
                    if (child instanceof THREE.Mesh) {
                        console.log(child.name);
                        if (child.name === 'Corner01') {
                            this.Corner01.geometry = child.geometry;
                            this.Corner01.name = child.name;
                            this.Corner01.receiveShadow = false;
                            this.Corner01.castShadow = true;
                            this.Corner01.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner01);
                        } else if (child.name === 'Corner02') {
                            this.Corner02.geometry = child.geometry;
                            this.Corner02.name = child.name;
                            this.Corner02.receiveShadow = false;
                            this.Corner02.castShadow = true;
                            this.Corner02.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner02);
                        } else if (child.name === 'Corner03') {
                            this.Corner03.geometry = child.geometry;
                            this.Corner03.name = child.name;
                            this.Corner03.receiveShadow = false;
                            this.Corner03.castShadow = true;
                            this.Corner03.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner03);
                        } else if (child.name === 'Corner04') {
                            this.Corner04.geometry = child.geometry;
                            this.Corner04.name = child.name;
                            this.Corner04.receiveShadow = false;
                            this.Corner04.castShadow = true;
                            this.Corner04.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner04);
                        } else if (child.name === 'Corner05') {
                            this.Corner05.geometry = child.geometry;
                            this.Corner05.name = child.name;
                            this.Corner05.receiveShadow = false;
                            this.Corner05.castShadow = true;
                            this.Corner05.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner05);
                        } else if (child.name === 'Corner06') {
                            this.Corner06.geometry = child.geometry;
                            this.Corner06.name = child.name;
                            this.Corner06.receiveShadow = false;
                            this.Corner06.castShadow = true;
                            this.Corner06.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner06);
                        } else if (child.name === 'Corner07') {
                            this.Corner07.geometry = child.geometry;
                            this.Corner07.name = child.name;
                            this.Corner07.receiveShadow = false;
                            this.Corner07.castShadow = true;
                            this.Corner07.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner07);
                        } else if (child.name === 'Corner08') {
                            this.Corner08.geometry = child.geometry;
                            this.Corner08.name = child.name;
                            this.Corner08.receiveShadow = false;
                            this.Corner08.castShadow = true;
                            this.Corner08.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Corner08);
                        } else if (child.name === 'Segment01') {
                            this.Segment01.geometry = child.geometry;
                            this.Segment01.name = child.name;
                            this.Segment01.receiveShadow = false;
                            this.Segment01.castShadow = true;
                            this.Segment01.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment01);
                        } else if (child.name === 'Segment02') {
                            this.Segment02.geometry = child.geometry;
                            this.Segment02.name = child.name;
                            this.Segment02.receiveShadow = false;
                            this.Segment02.castShadow = true;
                            this.Segment02.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment02);
                        } else if (child.name === 'Segment03') {
                            this.Segment03.geometry = child.geometry;
                            this.Segment03.name = child.name;
                            this.Segment03.receiveShadow = false;
                            this.Segment03.castShadow = true;
                            this.Segment03.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment03);
                        } else if (child.name === 'Segment04') {
                            this.Segment04.geometry = child.geometry;
                            this.Segment04.name = child.name;
                            this.Segment04.receiveShadow = false;
                            this.Segment04.castShadow = true;
                            this.Segment04.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment04);
                        } else if (child.name === 'Segment05') {
                            this.Segment05.geometry = child.geometry;
                            this.Segment05.name = child.name;
                            this.Segment05.receiveShadow = false;
                            this.Segment05.castShadow = true;
                            this.Segment05.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment05);
                        } else if (child.name === 'Segment06') {
                            this.Segment06.geometry = child.geometry;
                            this.Segment06.name = child.name;
                            this.Segment06.receiveShadow = false;
                            this.Segment06.castShadow = true;
                            this.Segment06.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment06);
                        } else if (child.name === 'Segment07') {
                            this.Segment07.geometry = child.geometry;
                            this.Segment07.name = child.name;
                            this.Segment07.receiveShadow = false;
                            this.Segment07.castShadow = true;
                            this.Segment07.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment07);
                        } else if (child.name === 'Segment08') {
                            this.Segment08.geometry = child.geometry;
                            this.Segment08.name = child.name;
                            this.Segment08.receiveShadow = false;
                            this.Segment08.castShadow = true;
                            this.Segment08.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment08);
                        } else if (child.name === 'Segment09') {
                            this.Segment09.geometry = child.geometry;
                            this.Segment09.name = child.name;
                            this.Segment09.receiveShadow = false;
                            this.Segment09.castShadow = true;
                            this.Segment09.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment09);
                        } else if (child.name === 'Segment10') {
                            this.Segment10.geometry = child.geometry;
                            this.Segment10.name = child.name;
                            this.Segment10.receiveShadow = false;
                            this.Segment10.castShadow = true;
                            this.Segment10.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment10);
                        } else if (child.name === 'Segment11') {
                            this.Segment11.geometry = child.geometry;
                            this.Segment11.name = child.name;
                            this.Segment11.receiveShadow = false;
                            this.Segment11.castShadow = true;
                            this.Segment11.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment11);
                        } else if (child.name === 'Segment12') {
                            this.Segment12.geometry = child.geometry;
                            this.Segment12.name = child.name;
                            this.Segment12.receiveShadow = false;
                            this.Segment12.castShadow = true;
                            this.Segment12.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment12);
                        } else if (child.name === 'Segment13') {
                            this.Segment13.geometry = child.geometry;
                            this.Segment13.name = child.name;
                            this.Segment13.receiveShadow = false;
                            this.Segment13.castShadow = true;
                            this.Segment13.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment13);
                        } else if (child.name === 'Segment14') {
                            this.Segment14.geometry = child.geometry;
                            this.Segment14.name = child.name;
                            this.Segment14.receiveShadow = false;
                            this.Segment14.castShadow = true;
                            this.Segment14.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment14);
                        } else if (child.name === 'Segment15') {
                            this.Segment15.geometry = child.geometry;
                            this.Segment15.name = child.name;
                            this.Segment15.receiveShadow = false;
                            this.Segment15.castShadow = true;
                            this.Segment15.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment15);
                        } else if (child.name === 'Segment16') {
                            this.Segment16.geometry = child.geometry;
                            this.Segment16.name = child.name;
                            this.Segment16.receiveShadow = false;
                            this.Segment16.castShadow = true;
                            this.Segment16.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Segment16);
                        } else if (child.name === 'BigSegment01') {
                            this.BigSegment01.geometry = child.geometry;
                            this.BigSegment01.name = child.name;
                            this.BigSegment01.receiveShadow = false;
                            this.BigSegment01.castShadow = true;
                            this.BigSegment01.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.BigSegment01);
                        } else if (child.name === 'BigSegment02') {
                            this.BigSegment02.geometry = child.geometry;
                            this.BigSegment02.name = child.name;
                            this.BigSegment02.receiveShadow = false;
                            this.BigSegment02.castShadow = true;
                            this.BigSegment02.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.BigSegment02);
                        } else if (child.name === 'BigSegment03') {
                            this.BigSegment03.geometry = child.geometry;
                            this.BigSegment03.name = child.name;
                            this.BigSegment03.receiveShadow = false;
                            this.BigSegment03.castShadow = true;
                            this.BigSegment03.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.BigSegment03);
                        } else if (child.name === 'BigSegment04') {
                            this.BigSegment04.geometry = child.geometry;
                            this.BigSegment04.name = child.name;
                            this.BigSegment04.receiveShadow = false;
                            this.BigSegment04.castShadow = true;
                            this.BigSegment04.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.BigSegment04);
                        } else if (child.name === 'Cylinder01') {
                            this.Cylinder01.geometry = child.geometry;
                            this.Cylinder01.name = child.name;
                            this.Cylinder01.receiveShadow = false;
                            this.Cylinder01.castShadow = true;
                            this.Cylinder01.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Cylinder01);
                        } else if (child.name === 'Cylinder02') {
                            this.Cylinder02.geometry = child.geometry;
                            this.Cylinder02.name = child.name;
                            this.Cylinder02.receiveShadow = false;
                            this.Cylinder02.castShadow = true;
                            this.Cylinder02.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Cylinder02);
                        } else if (child.name === 'Cylinder03') {
                            this.Cylinder03.geometry = child.geometry;
                            this.Cylinder03.name = child.name;
                            this.Cylinder03.receiveShadow = false;
                            this.Cylinder03.castShadow = true;
                            this.Cylinder03.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Cylinder03);
                        } else if (child.name === 'Cylinder04') {
                            this.Cylinder04.geometry = child.geometry;
                            this.Cylinder04.name = child.name;
                            this.Cylinder04.receiveShadow = false;
                            this.Cylinder04.castShadow = true;
                            this.Cylinder04.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Cylinder04);
                        } else if (child.name === 'Cylinder05') {
                            this.Cylinder05.geometry = child.geometry;
                            this.Cylinder05.name = child.name;
                            this.Cylinder05.receiveShadow = false;
                            this.Cylinder05.castShadow = true;
                            this.Cylinder05.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                            });
                            scene.add(this.Cylinder05);
                        } else if (child.name === 'Cylinder06') {
                            this.Cylinder06.geometry = child.geometry;
                            this.Cylinder06.name = child.name;
                            this.Cylinder06.receiveShadow = false;
                            this.Cylinder06.castShadow = true;
                            this.Cylinder06.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Cylinder06);
                        } else if (child.name === 'Cylinder07') {
                            this.Cylinder07.geometry = child.geometry;
                            this.Cylinder07.name = child.name;
                            this.Cylinder07.receiveShadow = false;
                            this.Cylinder07.castShadow = true;
                            this.Cylinder07.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ffff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Cylinder07);
                        } else if (child.name === 'Cylinder08') {
                            this.Cylinder08.geometry = child.geometry;
                            this.Cylinder08.name = child.name;
                            this.Cylinder08.receiveShadow = false;
                            this.Cylinder08.castShadow = true;
                            this.Cylinder08.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Cylinder08);
                        } else if (child.name === 'Face01') {
                            this.Face01.geometry = child.geometry;
                            this.Face01.name = child.name;
                            this.Face01.receiveShadow = false;
                            this.Face01.castShadow = true;
                            this.Face01.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff0000,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Face01);
                        } else if (child.name === 'Face02') {
                            this.Face02.geometry = child.geometry;
                            this.Face02.name = child.name;
                            this.Face02.receiveShadow = false;
                            this.Face02.castShadow = true;
                            this.Face02.material = new THREE.MeshPhysicalMaterial({
                                color: 0x00ff00,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Face02);
                        } else if (child.name === 'Face03') {
                            this.Face03.geometry = child.geometry;
                            this.Face03.name = child.name;
                            this.Face03.receiveShadow = false;
                            this.Face03.castShadow = true;
                            this.Face03.material = new THREE.MeshPhysicalMaterial({
                                color: 0x0000ff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Face03);
                        } else if (child.name === 'Face04') {
                            this.Face04.geometry = child.geometry;
                            this.Face04.name = child.name;
                            this.Face04.receiveShadow = false;
                            this.Face04.castShadow = true;
                            this.Face04.material = new THREE.MeshPhysicalMaterial({
                                color: 0xffff00,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Face04);
                        } else if (child.name === 'Face05') {
                            this.Face05.geometry = child.geometry;
                            this.Face05.name = child.name;
                            this.Face05.receiveShadow = false;
                            this.Face05.castShadow = true;
                            this.Face05.material = new THREE.MeshPhysicalMaterial({
                                color: 0x0000ff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Face05);
                        } else if (child.name === 'Face06') {
                            this.Face06.geometry = child.geometry;
                            this.Face06.name = child.name;
                            this.Face06.receiveShadow = false;
                            this.Face06.castShadow = true;
                            this.Face06.material = new THREE.MeshPhysicalMaterial({
                                color: 0xff00ff,
                                specularIntensity: 0.5,
                                reflectivity: 0.5,
                                clearcoat: 1,
                                clearcoatRoughness: 0.5,
                                wireframe: false,
                            });
                            scene.add(this.Face06);
                        }
                    }
                })
            },
            undefined,
            (error) => {
                console.error(error);
            }
        );
    }

    public showFace5(): void {
        const rightMove: number = 1;
        this.Corner01.position.setX(this.Corner01.position.x + rightMove);
        this.Corner02.position.setX(this.Corner02.position.x + rightMove);
        this.Segment01.position.setX(this.Segment01.position.x + rightMove);
        this.Segment02.position.setX(this.Segment02.position.x + rightMove);
        this.Segment05.position.setX(this.Segment05.position.x + rightMove);
        this.Segment14.position.setX(this.Segment14.position.x + rightMove);

        const leftMove: number = -1;
        this.Corner05.position.setX(this.Corner05.position.x + leftMove);
        this.Corner06.position.setX(this.Corner06.position.x + leftMove);
        this.Segment06.position.setX(this.Segment06.position.x + leftMove);
        this.Segment09.position.setX(this.Segment09.position.x + leftMove);
        this.Segment10.position.setX(this.Segment10.position.x + leftMove);
        this.Segment13.position.setX(this.Segment13.position.x + leftMove);

        this.Cylinder03.scale.set(2, 1, 1);
        this.Cylinder07.scale.set(2, 1, 1);

        this.Face05.scale.set(2.25, 1, 1);
    }
}