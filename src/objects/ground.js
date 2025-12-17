import * as THREE from 'three';
import { scene } from '../core/renderer.js';

const textureLoader = new THREE.TextureLoader();

const groundColorMap = textureLoader.load(
  '/static/floor/textures/coast_sand_rocks_02_diff_2k.webp'
);
const groundNormalMap = textureLoader.load(
  '/static/floor/textures/coast_sand_rocks_02_nor_gl_2k.webp'
);
const groundRoughnessMap = textureLoader.load(
  '/static/floor/textures/coast_sand_rocks_02_rough_2k.webp'
);
const groundAoMap = textureLoader.load(
  '/static/floor/textures/coast_sand_rocks_02_ao_2k.webp'
);

[groundColorMap, groundNormalMap, groundRoughnessMap, groundAoMap].forEach(
  (tex) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
  }
);

const groundMaterial = new THREE.MeshStandardMaterial({
  color: new THREE.Color(0x808080),
  map: groundColorMap,
  normalMap: groundNormalMap,
  roughnessMap: groundRoughnessMap,
  aoMap: groundAoMap,
  roughness: 0.9,
  metalness: 0,
});

const groundGeometry = new THREE.CircleGeometry(12, 64);
groundGeometry.setAttribute(
  'uv2',
  new THREE.BufferAttribute(groundGeometry.attributes.uv.array, 2)
);

const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI * 0.5;
ground.receiveShadow = true;
scene.add(ground);

export { ground, groundMaterial };
