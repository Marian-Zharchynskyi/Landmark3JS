import * as THREE from 'three';
import { scene } from '../core/renderer.js';
const ringGeometry = new THREE.RingGeometry(1.5, 3.2, 96);
ringGeometry.rotateX(-Math.PI * 0.5);

const ringUniforms = {
  uTime: { value: 0 },
  uInnerColor: { value: new THREE.Color(0x7b5cff) },
  uOuterColor: { value: new THREE.Color(0x00ffc8) },
};

const ringMaterial = new THREE.ShaderMaterial({
  uniforms: ringUniforms,
  transparent: true,
  side: THREE.DoubleSide,
  depthWrite: false,
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uInnerColor;
    uniform vec3 uOuterColor;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered) * 2.0;
      
      float radius = (dist - 0.75) / 0.25;
      
      float angle = atan(centered.y, centered.x) + uTime * 0.6;

      float band = smoothstep(0.1, 0.5, radius) * (1.0 - smoothstep(0.7, 1.0, radius));

      float rays = 0.5 + 0.5 * sin(angle * 8.0 + uTime * 1.5);
      float waves = 0.5 + 0.5 * sin(radius * 10.0 - uTime * 2.5);

      float modulation = 0.4 + 0.6 * (rays * waves);
      float intensity = band * modulation;

      vec3 baseColor = mix(uInnerColor, uOuterColor, radius);
      baseColor *= 0.8 + 0.2 * rays;

      float alpha = intensity;
      if (alpha < 0.02) discard;

      gl_FragColor = vec4(baseColor * intensity, alpha);
    }
  `,
});

const ring = new THREE.Mesh(ringGeometry, ringMaterial);
ring.position.y = 0.02;
scene.add(ring);
function updateGlowRing(elapsedTime) {
  ringUniforms.uTime.value = elapsedTime;
}

export { ring, ringUniforms, updateGlowRing };
