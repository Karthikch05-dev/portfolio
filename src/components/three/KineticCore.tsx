import { useRef } from 'react';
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

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function KineticCore({
  scrollRef,
  mouseRef,
  exploreMode,
  quality,
}: KineticCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const smoothScroll = useRef(0);

  const ringSegs = quality === 'high' ? 128 : 72;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothScroll.current = lerp(smoothScroll.current, scrollRef.current, 1 - Math.exp(-dt * 4));
    const s = smoothScroll.current;

    if (rootRef.current) {
      let tx = 2.65;
      let ty = 0.08;
      let tz = -0.6;
      let ts = 0.96;

      if (exploreMode) {
        tx = 0;
        ty = 0;
        tz = 0;
        ts = 1.08;
      } else {
        // Stay calmly anchored on the far right in the Hero, then gently recede into subtle background depth
        const fade = Math.min(1, s / 0.25);
        tx = lerp(2.65, 3.25, fade);
        ty = lerp(0.08, 0.4, fade);
        tz = lerp(-0.6, -4.5, fade);
        ts = lerp(0.96, 0.56, fade);
      }

      const mx = exploreMode ? 0 : mouseRef.current.x * 0.16;
      const my = exploreMode ? 0 : mouseRef.current.y * 0.12;

      rootRef.current.position.x = lerp(rootRef.current.position.x, tx + mx, 1 - Math.exp(-dt * 3.5));
      rootRef.current.position.y = lerp(rootRef.current.position.y, ty + my, 1 - Math.exp(-dt * 3.5));
      rootRef.current.position.z = lerp(rootRef.current.position.z, tz, 1 - Math.exp(-dt * 3.5));
      rootRef.current.scale.setScalar(lerp(rootRef.current.scale.x, ts, 1 - Math.exp(-dt * 3.5)));
      rootRef.current.rotation.y = t * 0.06 + s * Math.PI * 0.9;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.08;
      coreRef.current.rotation.x = Math.sin(t * 0.12) * 0.14;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.05;
      cageRef.current.rotation.z = t * 0.03;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI * 0.36;
      ring1Ref.current.rotation.z = t * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI * 0.22;
      ring2Ref.current.rotation.y = -t * 0.09;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = Math.PI * 0.48;
      ring3Ref.current.rotation.y = t * 0.06;
    }
  });

  return (
    <group ref={rootRef} position={[2.65, 0.08, -0.6]}>
      <Float speed={1.0} rotationIntensity={0.04} floatIntensity={0.14}>
        {/* Matte anodized graphite core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#18181b"
            metalness={0.62}
            roughness={0.48}
            flatShading
          />
        </mesh>

        {/* Whisper-fine silver architectural wireframe shell */}
        <mesh ref={cageRef} scale={1.34}>
          <icosahedronGeometry args={[1.0, 2]} />
          <meshBasicMaterial
            color="#a1a1aa"
            wireframe
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>

        {/* Three minimal brushed-alloy orbital rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.78, 0.009, 12, ringSegs]} />
          <meshStandardMaterial color="#a1a1aa" metalness={0.9} roughness={0.28} />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.16, 0.007, 12, ringSegs]} />
          <meshStandardMaterial color="#52525b" metalness={0.85} roughness={0.34} />
        </mesh>

        <mesh ref={ring3Ref}>
          <torusGeometry args={[2.56, 0.005, 10, ringSegs]} />
          <meshBasicMaterial color="#71717a" transparent opacity={0.32} />
        </mesh>
      </Float>
    </group>
  );
}
