import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneQuality, SkillDomainId } from '../../types';

interface ConstellationFieldProps {
  scrollRef: React.MutableRefObject<number>;
  activeDomain: SkillDomainId | null;
  quality: SceneQuality;
}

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
  quality,
}: ConstellationFieldProps) {
  const ptsRef = useRef<THREE.Points>(null);
  const count = quality === 'high' ? 240 : 120;

  const geometry = useMemo(() => {
    const rand = seededRandom(17);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 7 + rand() * 18;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.68;
      positions[i * 3 + 2] = r * Math.cos(phi) - 6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    if (!ptsRef.current) return;
    ptsRef.current.rotation.y = state.clock.elapsedTime * 0.008 + scrollRef.current * 0.2;
  });

  return (
    <points ref={ptsRef} geometry={geometry}>
      <pointsMaterial
        color="#71717a"
        size={0.032}
        transparent
        opacity={0.34}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
