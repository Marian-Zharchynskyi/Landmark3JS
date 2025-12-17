import * as THREE from 'three';
import { scene } from '../core/renderer.js';

const textureLoader = new THREE.TextureLoader();

const graveColorTexture = textureLoader.load(
  '/static/grave/plastered_stone_wall_1k/plastered_stone_wall_diff_1k.webp'
);
const graveARMTexture = textureLoader.load(
  '/static/grave/plastered_stone_wall_1k/plastered_stone_wall_arm_1k.webp'
);
const graveNormalTexture = textureLoader.load(
  '/static/grave/plastered_stone_wall_1k/plastered_stone_wall_nor_gl_1k.webp'
);

graveColorTexture.colorSpace = THREE.SRGBColorSpace;

[graveColorTexture, graveARMTexture, graveNormalTexture].forEach((tex) => {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(0.3, 0.4);
});

const graveMaterial = new THREE.MeshStandardMaterial({
  map: graveColorTexture,
  aoMap: graveARMTexture,
  roughnessMap: graveARMTexture,
  metalnessMap: graveARMTexture,
  normalMap: graveNormalTexture,
});

const graveGeometry = new THREE.BoxGeometry(0.45, 0.6, 0.18);

graveGeometry.translate(0, 0.3, 0);
graveGeometry.setAttribute(
  'uv2',
  new THREE.Float32BufferAttribute(graveGeometry.attributes.uv.array, 2)
);

const graves = new THREE.Group();
scene.add(graves);

const graveCount = 6;
const minRadius = 1.6;
const maxRadius = 2.2;

for (let i = 0; i < graveCount; i++) {
  const angle = (i / graveCount) * Math.PI * 2;
  const radius = minRadius + Math.random() * (maxRadius - minRadius);
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  const grave = new THREE.Mesh(graveGeometry, graveMaterial);
  grave.position.x = x;
  grave.position.y = -0.15;
  grave.position.z = z;

  grave.rotation.x = (Math.random() - 0.5) * 0.2;
  grave.rotation.y = (Math.random() - 0.5) * 0.3;
  grave.rotation.z = (Math.random() - 0.5) * 0.2;

  grave.castShadow = true;
  grave.receiveShadow = true;

  graves.add(grave);
}

export { graves };
