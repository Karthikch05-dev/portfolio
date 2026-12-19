import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import type { SceneQuality, SkillDomainId } from '../../types';

interface KineticCoreProps {
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  activeDomain: SkillDomainId | null;
  exploreMode: boolean;
  quality: SceneQuality;
}

const CORE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  float harmonicWave(vec3 p, float t) {
    float w1 = sin(p.x * 2.6 + t * 0.9) * cos(p.y * 2.4 - t * 0.7);
    float w2 = sin(p.z * 3.1 + t * 0.65) * cos(p.x * 2.0 + p.y * 1.7 - t * 0.5);
    float w3 = sin((p.x + p.y + p.z) * 2.1 - t * 1.15);
    return (w1 * 0.5 + w2 * 0.35 + w3 * 0.25);
  }

  void main() {
    float disp = harmonicWave(normal, uTime) * (0.095 + uPulse * 0.045);
    vDisplacement = disp;
    vec3 displaced = position + normal * disp;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normalize(normal + displaced * 0.12));

    gl_Position = projectionMatrix * mvPos;
  }
`;

const CORE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);

    float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.7);
    float rimTight = pow(1.0 - ndotv, 6.0);

    // Specular studio sheen
    vec3 lightDir1 = normalize(vec3(0.7, 0.9, 0.8));
    vec3 lightDir2 = normalize(vec3(-0.9, -0.4, 0.5));
    vec3 half1 = normalize(lightDir1 + viewDir);
    vec3 half2 = normalize(lightDir2 + viewDir);
    float spec1 = pow(max(dot(normal, half1), 0.0), 54.0);
    float spec2 = pow(max(dot(normal, half2), 0.0), 32.0);

    // Smooth obsidian base
    vec3 obsidian = vec3(0.025, 0.036, 0.068);
    float flow = smoothstep(-0.14, 0.14, vDisplacement);
    vec3 innerTint = mix(uColorB * 0.22, uColorA * 0.34, flow);

    // Iridescent phase shift
    float iridescence = 0.5 + 0.5 * sin(uTime * 0.45 + vDisplacement * 14.0 + ndotv * 4.5);
    vec3 rimColor = mix(uColorA, mix(uColorB, uColorC, iridescence), fresnel);

    vec3 color = obsidian + innerTint * (0.35 + fresnel * 0.8);
    color += rimColor * fresnel * 1.45;
    color += vec3(0.88, 0.96, 1.0) * spec1 * 1.25;
    color += uColorB * spec2 * 0.65;
    color += uColorC * rimTight * 0.55;

    gl_FragColor = vec4(color, 0.97);
  }
`;

const HALO_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HALO_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    // On a BackSide sphere, -dot(N, V) is 1.0 at the center and smoothly 0.0 at the outer rim
    float facing = clamp(-dot(normalize(vNormal), normalize(vViewPos)), 0.0, 1.0);
    float glow = pow(facing, 3.6) * smoothstep(0.0, 0.25, facing);
    gl_FragColor = vec4(uColor, glow * uIntensity);
  }
`;

const DOMAIN_COLORS: Record<SkillDomainId, string> = {
  ai: '#ff3b1d',
  frontend: '#ffffff',
  backend: '#ff6b35',
  core: '#a1a1aa',
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function KineticCore({
  scrollRef,
  mouseRef,
  activeDomain,
  exploreMode,
  quality,
}: KineticCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);
  const satGroupRef = useRef<THREE.Group>(null);

  const smoothScroll = useRef(0);
  const targetColorA = useMemo(() => new THREE.Color('#ff3b1d'), []);
  const currentColorA = useMemo(() => new THREE.Color('#ff3b1d'), []);

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uColorA: { value: new THREE.Color('#ff3b1d') },
      uColorB: { value: new THREE.Color('#e4e4e7') },
      uColorC: { value: new THREE.Color('#ff6b35') },
    }),
    []
  );

  const haloUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#ff3b1d') },
      uIntensity: { value: 0.44 },
    }),
    []
  );

  const satellites = useMemo(() => {
    const items: { radius: number; speed: number; offset: number; yAmp: number; size: number; color: string }[] = [
      { radius: 2.35, speed: 0.55, offset: 0, yAmp: 0.55, size: 0.06, color: '#ff3b1d' },
      { radius: 2.65, speed: -0.42, offset: 2.1, yAmp: 0.85, size: 0.05, color: '#f4f4f5' },
      { radius: 2.95, speed: 0.34, offset: 4.2, yAmp: 0.45, size: 0.068, color: '#ff6b35' },
      { radius: 2.15, speed: 0.72, offset: 1.1, yAmp: 0.95, size: 0.04, color: '#a1a1aa' },
      { radius: 3.1, speed: -0.28, offset: 5.4, yAmp: 0.65, size: 0.046, color: '#ffffff' },
    ];
    return items;
  }, []);

  const icosaDetail = quality === 'high' ? 42 : 20;
  const ringRadialSegs = quality === 'high' ? 24 : 14;
  const ringTubularSegs = quality === 'high' ? 128 : 72;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetS = scrollRef.current;
    smoothScroll.current = lerp(smoothScroll.current, targetS, 1 - Math.exp(-dt * 4.5));
    const s = smoothScroll.current;

    // Update shader uniforms
    coreUniforms.uTime.value = t;
    coreUniforms.uPulse.value = activeDomain ? 1.0 : Math.sin(t * 0.8) * 0.25;

    targetColorA.set(activeDomain ? DOMAIN_COLORS[activeDomain] : '#ff3b1d');
    currentColorA.lerp(targetColorA, 1 - Math.exp(-dt * 4));
    coreUniforms.uColorA.value.copy(currentColorA);
    haloUniforms.uColor.value.copy(currentColorA);
    haloUniforms.uIntensity.value = lerp(
      haloUniforms.uIntensity.value,
      activeDomain ? 0.72 : s > 0.65 && s < 0.88 ? 0.28 : 0.52,
      dt * 4
    );

    // Choreograph position/scale across scroll chapters
    if (rootRef.current) {
      let tx = 2.65;
      let ty = 0.05;
      let tz = -0.25;
      let ts = 0.92;

      if (exploreMode) {
        tx = 0;
        ty = 0;
        tz = 0;
        ts = 1.12;
      } else if (s < 0.16) {
        // Hero -> centered softly behind Karthik's monumental portrait
        const k = s / 0.16;
        tx = lerp(0.0, -2.6, k);
        ty = lerp(0.35, 0.15, k);
        tz = lerp(-3.4, -2.4, k);
        ts = lerp(1.18, 0.72, k);
      } else if (s < 0.38) {
        // About -> Journey (recede gently behind crisp ledger rows)
        const k = (s - 0.16) / 0.22;
        tx = lerp(-2.6, 3.2, k);
        ty = lerp(0.15, 0.25, k);
        tz = lerp(-2.4, -4.4, k);
        ts = lerp(0.72, 0.52, k);
      } else if (s < 0.62) {
        // Journey -> Skills Constellation
        const k = (s - 0.38) / 0.24;
        tx = lerp(3.2, 0.0, k);
        ty = lerp(0.25, 0.05, k);
        tz = lerp(-4.4, -4.8, k);
        ts = lerp(0.52, 0.44, k);
      } else if (s < 0.84) {
        // Skills -> Projects (recede subtly into gallery depth for crisp card readability)
        const k = (s - 0.62) / 0.22;
        tx = lerp(0.0, 2.35, k);
        ty = lerp(0.05, 1.4, k);
        tz = lerp(-4.8, -5.6, k);
        ts = lerp(0.44, 0.38, k);
      } else {
        // Projects -> Contact finale (calm centered halo framing CTA)
        const k = (s - 0.84) / 0.16;
        tx = lerp(2.35, 0.0, k);
        ty = lerp(1.4, -0.35, k);
        tz = lerp(-5.2, -2.9, k);
        ts = lerp(0.42, 0.72, k);
      }

      const mx = exploreMode ? 0 : mouseRef.current.x * 0.32;
      const my = exploreMode ? 0 : mouseRef.current.y * 0.22;

      rootRef.current.position.x = lerp(rootRef.current.position.x, tx + mx, 1 - Math.exp(-dt * 4));
      rootRef.current.position.y = lerp(rootRef.current.position.y, ty + my, 1 - Math.exp(-dt * 4));
      rootRef.current.position.z = lerp(rootRef.current.position.z, tz, 1 - Math.exp(-dt * 4));

      const nextScale = lerp(rootRef.current.scale.x, ts, 1 - Math.exp(-dt * 4));
      rootRef.current.scale.setScalar(nextScale);

      rootRef.current.rotation.y = lerp(
        rootRef.current.rotation.y,
        t * 0.08 + s * Math.PI * 1.4 + (exploreMode ? 0 : mouseRef.current.x * 0.25),
        1 - Math.exp(-dt * 5)
      );
    }

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y = t * 0.14;
      coreMeshRef.current.rotation.x = Math.sin(t * 0.2) * 0.18;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.09;
      cageRef.current.rotation.z = t * 0.05;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.22) * 0.14;
      ring1Ref.current.rotation.z = t * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.17;
      ring2Ref.current.rotation.x = -Math.PI * 0.22 + Math.cos(t * 0.18) * 0.18;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = Math.PI * 0.48 + Math.sin(t * 0.14) * 0.09;
      ring3Ref.current.rotation.y = t * 0.11;
    }

    // Orbiting satellites
    if (satGroupRef.current) {
      satGroupRef.current.children.forEach((child, idx) => {
        const sat = satellites[idx];
        if (!sat) return;
        const angle = t * sat.speed + sat.offset;
        child.position.set(
          Math.cos(angle) * sat.radius,
          Math.sin(angle * 1.4) * sat.yAmp,
          Math.sin(angle) * sat.radius
        );
        child.rotation.x = t * 0.8 + idx;
        child.rotation.y = t * 0.6 + idx;
      });
    }
  });

  return (
    <group ref={rootRef} position={[2.15, 0.05, 0]}>
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.28}>
        {/* Primary liquid obsidian-iridescent plasma core */}
        <mesh ref={coreMeshRef}>
          <icosahedronGeometry args={[1.18, icosaDetail]} />
          <shaderMaterial
            vertexShader={CORE_VERT}
            fragmentShader={CORE_FRAG}
            uniforms={coreUniforms}
          />
        </mesh>

        {/* Outer soft atmospheric Fresnel halo */}
        <mesh scale={1.95}>
          <sphereGeometry args={[1.05, 32, 32]} />
          <shaderMaterial
            vertexShader={HALO_VERT}
            fragmentShader={HALO_FRAG}
            uniforms={haloUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Delicate geodesic wireframe lattice */}
        <mesh ref={cageRef} scale={1.36}>
          <icosahedronGeometry args={[1.0, 2]} />
          <meshBasicMaterial
            color={activeDomain ? DOMAIN_COLORS[activeDomain] : '#ffffff'}
            wireframe
            transparent
            opacity={0.09}
            depthWrite={false}
          />
        </mesh>

        {/* Gyroscope Ring 1 — Brushed steel with vermilion filament */}
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[1.88, 0.018, ringRadialSegs, ringTubularSegs]} />
            <meshStandardMaterial color="#d4d4d8" metalness={0.95} roughness={0.18} />
          </mesh>
          <mesh>
            <torusGeometry args={[1.84, 0.006, 8, ringTubularSegs]} />
            <meshBasicMaterial color="#ff3b1d" transparent opacity={0.9} />
          </mesh>
        </group>

        {/* Gyroscope Ring 2 — Smoked alloy with silver glow */}
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[2.22, 0.015, ringRadialSegs, ringTubularSegs]} />
            <meshStandardMaterial color="#71717a" metalness={0.92} roughness={0.22} />
          </mesh>
          <mesh>
            <torusGeometry args={[2.28, 0.004, 8, ringTubularSegs]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.45} />
          </mesh>
        </group>

        {/* Gyroscope Ring 3 — Vermilion orbital horizon */}
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[2.68, 0.009, 12, ringTubularSegs]} />
            <meshStandardMaterial color="#ff5a1f" metalness={0.82} roughness={0.25} emissive="#ff3b1d" emissiveIntensity={0.65} />
          </mesh>
        </group>

        {/* Orbiting satellite nodes */}
        <group ref={satGroupRef}>
          {satellites.map((sat, idx) => (
            <mesh key={idx}>
              <octahedronGeometry args={[sat.size, 0]} />
              <meshStandardMaterial
                color={sat.color}
                emissive={sat.color}
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}
