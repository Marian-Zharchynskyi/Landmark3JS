import * as THREE from 'three';

import { renderer, scene, camera } from './core/renderer.js';
import { controls } from './core/controls.js';

import { loadHDR } from './environment/hdr.js';
import './environment/lighting.js';

import { loadMonumentModel } from './objects/loaders.js';
import './objects/ground.js';
import './objects/graves.js';

import { updateGlowRing } from './effects/glowRing.js';
import { particles, updateParticles } from './effects/particles.js';

const loadingManager = THREE.DefaultLoadingManager;
const loaderElement = document.getElementById('loader');

loadingManager.onStart = () => {
	if (loaderElement) {
		loaderElement.style.opacity = '1';
		loaderElement.style.display = 'flex';
	}
};

loadingManager.onLoad = () => {
	if (loaderElement) {
		loaderElement.style.opacity = '0';
		setTimeout(() => {
			loaderElement.style.display = 'none';
		}, 300);
	}
	startScene();
};

loadingManager.onError = () => {
	if (loaderElement) {
		loaderElement.textContent = 'Failed to load assets';
	}
};

loadHDR();
loadMonumentModel();

const clock = new THREE.Clock();

function animate() {
	const elapsedTime = clock.getElapsedTime();

	updateGlowRing(elapsedTime);

	if (particles) {
		particles.rotation.y = elapsedTime * 0.15;
		particles.position.y = 0.2 + Math.sin(elapsedTime * 1.2) * 0.2;
		updateParticles(elapsedTime);
	}

	controls.update();

	renderer.render(scene, camera);
	requestAnimationFrame(animate);
}

function startScene() {
	requestAnimationFrame(animate);
}