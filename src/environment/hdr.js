import * as THREE from 'three';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import { scene } from '../core/renderer.js';

const exrLoader = new EXRLoader();

function loadHDR() {
  exrLoader.load('/static/hdr/evening_field_2k.exr', (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = texture;
    scene.background = texture;
  });
}

export { loadHDR };
