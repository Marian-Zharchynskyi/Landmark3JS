import * as THREE from 'three';
import { scene } from '../core/renderer.js';

const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xfff2d5, 0.65);
directionalLight.position.set(5, 8, 3);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.set(2048, 2048);
directionalLight.shadow.camera.near = 1;
directionalLight.shadow.camera.far = 30;
directionalLight.shadow.camera.left = -10;
directionalLight.shadow.camera.right = 10;
directionalLight.shadow.camera.top = 10;
directionalLight.shadow.camera.bottom = -10;
scene.add(directionalLight);

const fillLight = new THREE.PointLight(0x88aaff, 0.35, 25);
fillLight.position.set(-4, 3, -2);
fillLight.castShadow = false;
scene.add(fillLight);

const frontKeyLight = new THREE.PointLight(0xfff0d0, 8.0, 18);
frontKeyLight.position.set(0, 2.2, 4.0);
frontKeyLight.castShadow = false;
scene.add(frontKeyLight);

export { ambientLight, directionalLight, fillLight };
