import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TimelineHelixProps {
  scrollRef: React.MutableRefObject<number>;
}

export function TimelineHelix({ scrollRef }: TimelineHelixProps) {
  const groupRef = useRef<THREE.Group>(null);

  const { lineA, lineB, rungsGeo, beacons } = useMemo(() => {
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    const rungs: number[] = [];
    const beaconList: { pos: [number, number, number]; color: string }[] = [];
    const palette = ['#38bdf8', '#818cf8', '#f59e0b', '#22d3ee', '#a78bfa', '#34d399'];

    const steps = 80;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 5.2;
      const y = (t - 0.5) * 9.5;
      const r = 1.25;
      const a = new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
      const b = new THREE.Vector3(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r);
      ptsA.push(a);
      ptsB.push(b);

      if (i % 4 === 0) {
        rungs.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
      if (i % 13 === 6 && beaconList.length < 6) {
        beaconList.push({
          pos: [a.x, a.y, a.z],
          color: palette[beaconList.length % palette.length],
        });
      }
    }

    const gA = new THREE.BufferGeometry().setFromPoints(ptsA);
    const gB = new THREE.BufferGeometry().setFromPoints(ptsB);
    const mA = new THREE.LineBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.34, depthWrite: false });
    const mB = new THREE.LineBasicMaterial({ color: '#818cf8', transparent: true, opacity: 0.28, depthWrite: false });
    const rG = new THREE.BufferGeometry();
    rG.setAttribute('position', new THREE.Float32BufferAttribute(rungs, 3));

    return {
      lineA: new THREE.Line(gA, mA),
      lineB: new THREE.Line(gB, mB),
      rungsGeo: rG,
      beacons: beaconList,
    };
  }, []);

  useEffect(() => {
    return () => {
      lineA.geometry.dispose();
      (lineA.material as THREE.Material).dispose();
      lineB.geometry.dispose();
      (lineB.material as THREE.Material).dispose();
      rungsGeo.dispose();
    };
  }, [lineA, lineB, rungsGeo]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const s = scrollRef.current;
    const dist = Math.abs(s - 0.34);
    const vis = THREE.MathUtils.clamp(1 - dist / 0.22, 0, 1);

    groupRef.current.visible = vis > 0.02;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.14 + s * 3.0;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      (s - 0.34) * 8.5,
      1 - Math.exp(-dt * 4)
    );
    const scale = 0.72 + vis * 0.32;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, scale, 1 - Math.exp(-dt * 4))
    );
  });

  return (
    <group ref={groupRef} position={[-3.4, 0, -2.5]} rotation={[0.14, 0, -0.22]} visible={false}>
      <primitive object={lineA} />
      <primitive object={lineB} />
      <lineSegments geometry={rungsGeo}>
        <lineBasicMaterial color="#94a3b8" transparent opacity={0.14} depthWrite={false} />
      </lineSegments>
      {beacons.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshBasicMaterial color={b.color} transparent opacity={0.88} />
        </mesh>
      ))}
    </group>
  );
}
