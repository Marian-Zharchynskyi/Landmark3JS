import * as THREE from 'three';
import { scene } from '../core/renderer.js';

const particleCount = 10;
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);
const randomOffsets = new Float32Array(particleCount);

const colorWarm = new THREE.Color(0xfff8e7);
const colorGold = new THREE.Color(0xffd54f);
const innerRadius = 1.6;
const outerRadius = 2.4;
const baseHeight = 0.9;
const heightRange = 0.3;

for (let i = 0; i < particleCount; i++) {
  const i3 = i * 3;

  const angle = Math.random() * Math.PI * 2;
  const tRadius = Math.random();
  const r = Math.sqrt(tRadius * (outerRadius * outerRadius - innerRadius * innerRadius) + innerRadius * innerRadius);
  const y = baseHeight + Math.random() * heightRange;

  positions[i3 + 0] = Math.cos(angle) * r;
  positions[i3 + 1] = y;
  positions[i3 + 2] = Math.sin(angle) * r;

  const t = Math.random();
  const mixedColor = colorWarm.clone().lerp(colorGold, t * 0.4);
  colors[i3 + 0] = mixedColor.r;
  colors[i3 + 1] = mixedColor.g;
  colors[i3 + 2] = mixedColor.b;

  randomOffsets[i] = Math.random() * Math.PI * 2;
}

const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
particlesGeometry.setAttribute('aOffset', new THREE.BufferAttribute(randomOffsets, 1));

const particleUniforms = {
  uSize: { value: 6.0 },
  uTime: { value: 0.0 },
};

const particlesMaterial = new THREE.ShaderMaterial({
  uniforms: particleUniforms,
  transparent: true,
  depthWrite: false,
  vertexColors: true,
  blending: THREE.AdditiveBlending,
  vertexShader: `
    attribute float aOffset;
    
    uniform float uSize;
    uniform float uTime;
    
    varying vec3 vColor;
    varying float vPulse;

    void main() {
      vColor = color;
      
      vPulse = 0.6 + 0.4 * sin(uTime * 2.5 + aOffset);
      
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      
      float sizePulse = 0.85 + 0.15 * sin(uTime * 3.0 + aOffset * 1.5);
      gl_PointSize = uSize * sizePulse * (150.0 / -mvPosition.z);
    }
  `,
  fragmentShader: `
    varying vec3 vColor;
    varying float vPulse;

    void main() {
      vec2 c = gl_PointCoord - 0.5;
      float dist = length(c);
      
      float core = 1.0 - smoothstep(0.0, 0.15, dist);
      float glow = exp(-dist * 6.0) * 0.7;
      float intensity = core + glow;
      
      intensity *= vPulse;
      
      if (intensity < 0.01) discard;
      
      gl_FragColor = vec4(vColor * intensity, intensity);
    }
  `,
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

function updateParticles(time) {
  particleUniforms.uTime.value = time;
}

export { particles, updateParticles };
