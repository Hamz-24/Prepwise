import * as THREE from "three";
import { periodicNoiseGLSL } from "./utils";

// Function to generate equally distributed points on a plane
function getPlane(
  count: number,
  components: number,
  size: number = 512,
  scale: number = 1.0
) {
  const length = count * components;
  const data = new Float32Array(length);

  for (let i = 0; i < count; i++) {
    const i4 = i * components;

    // Calculate grid position
    const x = (i % size) / (size - 1); // Normalize to [0, 1]
    const z = Math.floor(i / size) / (size - 1); // Normalize to [0, 1]

    // Convert to centered coordinates [-0.5, 0.5] and apply scale
    data[i4 + 0] = (x - 0.5) * 2 * scale; // X position: scaled range
    data[i4 + 1] = 0; // Y position: flat plane at y=0
    data[i4 + 2] = (z - 0.5) * 2 * scale; // Z position: scaled range
    data[i4 + 3] = 1.0; // W component (for RGBA texture)
  }

  return data;
}

export class SimulationMaterial extends THREE.ShaderMaterial {
  constructor(scale: number = 10.0) {
    const positionsTexture = new THREE.DataTexture(
      getPlane(512 * 512, 4, 512, scale),
      512,
      512,
      THREE.RGBAFormat,
      THREE.FloatType
    );
    positionsTexture.needsUpdate = true;

    super({
      vertexShader: /* glsl */ `varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
      fragmentShader: /* glsl */ `uniform sampler2D positions;
      uniform float uTime;
      uniform float uNoiseScale;
      uniform float uNoiseIntensity;
      uniform float uTimeScale;
      uniform float uLoopPeriod;
      varying vec2 vUv;

      ${periodicNoiseGLSL}

      void main() {
        // Get the original particle position
        vec3 originalPos = texture2D(positions, vUv).rgb;
        
        // Enhanced continuous time with multiple frequencies
        float primaryTime = uTime * uTimeScale * (6.28318530718 / uLoopPeriod);
        float secondaryTime = uTime * uTimeScale * 0.5;
        
        // Scale position for noise input with dynamic scaling
        vec3 noiseInput = originalPos * (uNoiseScale + sin(secondaryTime) * 0.2);
        
        // Generate periodic displacement with enhanced phase offsets
        float displacementX = periodicNoise(noiseInput + vec3(0.0, 0.0, 0.0), primaryTime);
        float displacementY = periodicNoise(noiseInput + vec3(50.0, 0.0, 0.0), primaryTime + 2.094 + sin(secondaryTime) * 0.5);
        float displacementZ = periodicNoise(noiseInput + vec3(0.0, 50.0, 0.0), primaryTime + 4.188 + cos(secondaryTime) * 0.5);
        
        // Apply enhanced distortion with secondary motion
        vec3 primaryDistortion = vec3(displacementX, displacementY, displacementZ) * uNoiseIntensity;
        vec3 secondaryDistortion = vec3(
          sin(primaryTime + noiseInput.x) * 0.1,
          cos(primaryTime + noiseInput.y) * 0.1,
          sin(primaryTime + noiseInput.z) * 0.1
        ) * uNoiseIntensity;
        
        // Combine distortions for final position
        vec3 finalPos = originalPos + primaryDistortion + secondaryDistortion;
        
        gl_FragColor = vec4(finalPos, 1.0);
      }`,
      uniforms: {
        positions: { value: positionsTexture },
        uTime: { value: 0 },
        uNoiseScale: { value: 1.0 },
        uNoiseIntensity: { value: 0.5 },
        uTimeScale: { value: 1 },
        uLoopPeriod: { value: 24.0 },
      },
    });
  }
}
