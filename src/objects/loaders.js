import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { scene } from '../core/renderer.js';
import { ring } from '../effects/glowRing.js';

const gltfLoader = new GLTFLoader();
gltfLoader.setMeshoptDecoder(MeshoptDecoder);

function loadMonumentModel() {
  gltfLoader.load(
    '/static/models/mausoleum_of_james_and_carre_mcdonald-packed.glb',
    (gltf) => {
      const monument = gltf.scene;
      monument.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      const box = new THREE.Box3().setFromObject(monument);
      const size = new THREE.Vector3();
      box.getSize(size);

      const maxXZ = Math.max(size.x, size.z) || 1;
      const targetDiameter = 2.3;
      const scaleFactor = targetDiameter / maxXZ;
      monument.scale.setScalar(scaleFactor);

      const scaledBox = new THREE.Box3().setFromObject(monument);
      const minY = scaledBox.min.y;
      const lift = -minY - 0.35;

      monument.position.set(0, lift, 0);

      scene.add(monument);

      const finalBox = new THREE.Box3().setFromObject(monument);
      const finalCenter = new THREE.Vector3();
      finalBox.getCenter(finalCenter);
      ring.position.x = finalCenter.x;
      ring.position.z = finalCenter.z;
    }
  );
}

function loadFloorModel() {
  gltfLoader.load('/static/floor/stone_pathway_02_1k.gltf', (gltf) => {
    const floor = gltf.scene;
    floor.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = true;
      }
    });
    floor.position.set(0, 0.001, 0);
    floor.scale.set(1, 1, 1);
    scene.add(floor);
  });
}

export { loadMonumentModel, loadFloorModel };
