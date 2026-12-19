import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SKILL_DOMAINS } from '../../data/profile';
import type { SceneQuality, SkillDomainId } from '../../types';

interface ConstellationFieldProps {
  scrollRef: React.MutableRefObject<number>;
  activeDomain: SkillDomainId | null;
  quality: SceneQuality;
}

const STAR_VERT = /* glsl */ `
  attribute float aScale;
  attribute vec3 aColor;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y += sin(uTime * 0.25 + aPhase) * 0.14;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float twinkle = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase * 3.0);
    vAlpha = twinkle;
    gl_PointSize = aScale * uPixelRatio * (180.0 / max(-mvPos.z, 1.5));
  }
`;

const STAR_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float strength = smoothstep(0.5, 0.04, d);
    gl_FragColor = vec4(vColor, strength * vAlpha * 0.72);
  }
`;

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function ConstellationField({
  scrollRef,
  activeDomain,
  quality,
}: ConstellationFieldProps) {
  const starGroupRef = useRef<THREE.Group>(null);
  const clustersRef = useRef<THREE.Group>(null);

  const starCount = quality === 'high' ? 950 : 420;

  const { geometry, uniforms } = useMemo(() => {
    const rand = seededRandom(42);
    const positions = new Float32Array(starCount * 3);
    const scales = new Float32Array(starCount);
    const colors = new Float32Array(starCount * 3);
    const phases = new Float32Array(starCount);

    const palette = [
      new THREE.Color('#38bdf8'),
      new THREE.Color('#818cf8'),
      new THREE.Color('#e2e8f0'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#34d399'),
    ];

    for (let i = 0; i < starCount; i++) {
      const r = 6.5 + rand() * 22;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) - 5.5;

      scales[i] = 0.25 + rand() * 0.65;
      phases[i] = rand() * Math.PI * 2;

      const pick = rand();
      const c =
        pick < 0.38
          ? palette[0]
          : pick < 0.68
            ? palette[1]
            : pick < 0.88
              ? palette[2]
              : pick < 0.95
                ? palette[3]
                : palette[4];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const uni = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
    };

    return { geometry: geo, uniforms: uni };
  }, [starCount]);

  // Prebuild 4 skill domain clusters + connecting neural lines
  const domainClusters = useMemo(() => {
    const rand = seededRandom(2026);
    return SKILL_DOMAINS.map((domain) => {
      const nodes: [number, number, number][] = [];
      const lineVerts: number[] = [];
      const count = domain.skills.length;

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + rand() * 0.3;
        const rad = 0.85 + rand() * 0.55;
        const x = Math.cos(angle) * rad;
        const y = Math.sin(angle) * rad * 0.72 + (rand() - 0.5) * 0.45;
        const z = (rand() - 0.5) * 0.9;
        nodes.push([x, y, z]);
        // Connect each skill node to cluster hub
        lineVerts.push(0, 0, 0, x, y, z);
        // Connect neighbors
        if (i > 0) {
          const prev = nodes[i - 1];
          lineVerts.push(prev[0], prev[1], prev[2], x, y, z);
        }
      }
      if (nodes.length > 2) {
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        lineVerts.push(last[0], last[1], last[2], first[0], first[1], first[2]);
      }

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));

      return {
        domain,
        nodes,
        lineGeo,
      };
    });
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      domainClusters.forEach((c) => c.lineGeo.dispose());
    };
  }, [geometry, domainClusters]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = scrollRef.current;

    uniforms.uTime.value = t;

    if (starGroupRef.current) {
      starGroupRef.current.rotation.y = t * 0.015 + s * 0.38;
      starGroupRef.current.rotation.x = Math.sin(t * 0.05) * 0.04;
    }

    // Smoothly reveal the 3D skill constellation strongest around the Skills chapter (0.42–0.72)
    if (clustersRef.current) {
      const dist = Math.abs(s - 0.54);
      const visibility = THREE.MathUtils.clamp(1 - dist / 0.24, 0, 1);
      const targetScale = 0.78 + visibility * 0.28;
      clustersRef.current.scale.setScalar(
        THREE.MathUtils.lerp(clustersRef.current.scale.x, targetScale, 1 - Math.exp(-dt * 4))
      );
      clustersRef.current.visible = visibility > 0.02;

      clustersRef.current.children.forEach((group, idx) => {
        const cluster = domainClusters[idx];
        const isActive = activeDomain === cluster.domain.id;
        const dimFactor = activeDomain && !isActive ? 0.85 : isActive ? 1.18 : 1.0;
        const nextChildScale = THREE.MathUtils.lerp(group.scale.x, dimFactor, 1 - Math.exp(-dt * 6));
        group.scale.setScalar(nextChildScale);
        group.rotation.y = t * 0.12 * (idx % 2 === 0 ? 1 : -1);
      });
    }
  });

  return (
    <>
      {/* Deep twinkling GPU starfield */}
      <group ref={starGroupRef}>
        <points geometry={geometry}>
          <shaderMaterial
            vertexShader={STAR_VERT}
            fragmentShader={STAR_FRAG}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>

      {/* Interactive 4-domain skill constellation */}
      <group ref={clustersRef} visible={false}>
        {domainClusters.map(({ domain, nodes, lineGeo }) => {
          const isHighlighted = activeDomain === domain.id;
          const isDimmed = activeDomain !== null && !isHighlighted;
          const baseOpacity = isHighlighted ? 0.78 : isDimmed ? 0.12 : 0.34;

          return (
            <group key={domain.id} position={domain.clusterCenter}>
              {/* Central domain hub */}
              <mesh>
                <octahedronGeometry args={[isHighlighted ? 0.24 : 0.17, 0]} />
                <meshStandardMaterial
                  color={domain.accent}
                  emissive={domain.accent}
                  emissiveIntensity={isHighlighted ? 2.1 : isDimmed ? 0.35 : 1.0}
                  toneMapped={false}
                />
              </mesh>

              {/* Connecting neural edges */}
              <lineSegments geometry={lineGeo}>
                <lineBasicMaterial
                  color={domain.accent}
                  transparent
                  opacity={baseOpacity}
                  depthWrite={false}
                />
              </lineSegments>

              {/* Individual skill nodes */}
              {nodes.map((pos, nIdx) => (
                <mesh key={nIdx} position={pos}>
                  <sphereGeometry args={[isHighlighted ? 0.068 : 0.048, 12, 12]} />
                  <meshBasicMaterial
                    color={domain.accent}
                    transparent
                    opacity={isHighlighted ? 0.96 : isDimmed ? 0.2 : 0.72}
                  />
                </mesh>
              ))}
            </group>
          );
        })}
      </group>
    </>
  );
}
