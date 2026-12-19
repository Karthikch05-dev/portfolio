import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface SilkBackdropProps {
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  // Smooth value noise for organic studio silk motion
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.95 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  // Height field resembling draped dark matte silk in slow motion
  float silkHeight(vec2 p, float t) {
    vec2 q = vec2(
      fbm(p * 1.15 + vec2(0.0, t * 0.085)),
      fbm(p * 1.15 + vec2(4.2, -t * 0.068))
    );
    vec2 r = p + q * 1.15 + uMouse * 0.16;
    float folds = sin(r.x * 2.6 + r.y * 1.4 - t * 0.18) * 0.5 + 0.5;
    float detail = fbm(r * 1.85 - vec2(t * 0.05, t * 0.04));
    return mix(folds, detail, 0.45);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect * 1.55;
    float t = uTime * 0.7;

    // Finite-difference surface normal for crisp monochrome studio lighting
    float e = 0.014;
    float hC = silkHeight(p, t);
    float hX = silkHeight(p + vec2(e, 0.0), t);
    float hY = silkHeight(p + vec2(0.0, e), t);
    vec3 normal = normalize(vec3((hC - hX) * 6.5, (hC - hY) * 6.5, 1.0));

    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 keyLight = normalize(vec3(0.65, 0.55, 0.85));
    vec3 fillLight = normalize(vec3(-0.7, -0.35, 0.75));

    float diff = max(dot(normal, keyLight), 0.0);
    float diffFill = max(dot(normal, fillLight), 0.0);
    vec3 halfVec = normalize(keyLight + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 26.0);
    float sheen = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);

    // Rich warm-neutral charcoal monochrome palette (zero neon/AI colors)
    vec3 base = vec3(0.039, 0.039, 0.043);      // #0a0a0b
    vec3 mid = vec3(0.095, 0.095, 0.105);       // brushed graphite
    vec3 highlight = vec3(0.46, 0.46, 0.49);    // muted studio silver

    vec3 col = mix(base, mid, diff * 0.65 + diffFill * 0.25);
    col += highlight * spec * 0.30;
    col += vec3(0.24, 0.24, 0.27) * sheen * 0.28;

    // Gentle directional spotlight anchored toward the right side of the Hero
    float spot = smoothstep(1.65, 0.08, length(vUv - vec2(0.74, 0.44)));
    float heroMask = mix(1.0, 0.22, smoothstep(0.02, 0.32, uScroll));
    col = mix(base, col, (0.35 + spot * 0.65) * heroMask);

    // Soft vignette keeping edges grounded in #0a0a0b
    float vig = smoothstep(1.05, 0.22, length(vUv - 0.5));
    col = mix(base, col, vig);

    // Micro film grain dithering to eliminate banding
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.012;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function SilkBackdrop({ scrollRef, mouseRef }: SilkBackdropProps) {
  const { size } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uScroll.value = THREE.MathUtils.lerp(
      uniforms.uScroll.value,
      scrollRef.current,
      1 - Math.exp(-dt * 4)
    );
    smoothMouse.current.set(
      THREE.MathUtils.lerp(smoothMouse.current.x, mouseRef.current.x, 1 - Math.exp(-dt * 3)),
      THREE.MathUtils.lerp(smoothMouse.current.y, mouseRef.current.y, 1 - Math.exp(-dt * 3))
    );
    uniforms.uMouse.value.copy(smoothMouse.current);
    uniforms.uResolution.value.set(size.width, size.height);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
