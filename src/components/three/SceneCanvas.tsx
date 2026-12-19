import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { KineticCore } from './KineticCore';
import { ConstellationField } from './ConstellationField';
import { TimelineHelix } from './TimelineHelix';
import type { SceneQuality, SkillDomainId } from '../../types';

interface SceneCanvasProps {
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  activeDomain: SkillDomainId | null;
  exploreMode: boolean;
  quality: SceneQuality;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(_err: Error, _info: ErrorInfo) {
    // Gracefully fall back to CSS aurora scene
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CameraRig({
  scrollRef,
  mouseRef,
  exploreMode,
}: {
  scrollRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  exploreMode: boolean;
}) {
  const { camera } = useThree();
  const targetLook = useState(() => new THREE.Vector3(0, 0, 0))[0];

  useFrame((_state, delta) => {
    if (exploreMode) return;
    const dt = Math.min(delta, 0.05);
    const s = scrollRef.current;

    const targetZ =
      s < 0.45 ? 6.6 : s < 0.72 ? THREE.MathUtils.lerp(6.6, 7.35, (s - 0.45) / 0.27) : THREE.MathUtils.lerp(7.35, 6.4, (s - 0.72) / 0.28);
    const targetX = mouseRef.current.x * 0.45;
    const targetY = mouseRef.current.y * 0.28;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 1 - Math.exp(-dt * 3.5));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 1 - Math.exp(-dt * 3.5));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 1 - Math.exp(-dt * 3.2));

    targetLook.set(mouseRef.current.x * 0.12, mouseRef.current.y * 0.08, 0);
    camera.lookAt(targetLook);
  });

  return null;
}

export function SceneCanvas({
  scrollRef,
  mouseRef,
  activeDomain,
  exploreMode,
  quality,
}: SceneCanvasProps) {
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!webglReady) {
    return (
      <div className="aurora-fallback fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <div className="aurora-fallback fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
      }
    >
      <div
        className={`fixed inset-0 z-0 transition-opacity duration-700 ${
          exploreMode ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'
        }`}
        aria-hidden="true"
      >
        <Canvas
          dpr={quality === 'high' ? [1, 1.75] : [1, 1.25]}
          camera={{ position: [0, 0, 6.6], fov: 44, near: 0.1, far: 80 }}
          gl={{
            antialias: quality === 'high',
            powerPreference: 'high-performance',
            alpha: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
        >
          <color attach="background" args={['#000000']} />
          <fog attach="fog" args={['#000000', 11, 30]} />

          {/* Dramatic monochrome + vermilion rim studio rig */}
          <ambientLight intensity={0.22} />
          <directionalLight position={[6, 7, 5]} intensity={1.7} color="#f4f4f5" />
          <pointLight position={[-6, -3, 3]} intensity={1.25} color="#ff3b1d" distance={22} />
          <pointLight position={[5, -2, -2]} intensity={0.85} color="#e4e4e7" distance={18} />
          <pointLight position={[0, 4, -5]} intensity={0.95} color="#ff5a1f" distance={18} />

          {/* Zero-network procedural studio reflections */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.1}
              position={[0, 8, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={14}
              color="#f4f4f5"
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              position={[-9, 3, -3]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[12, 4, 1]}
              color="#ff3b1d"
            />
            <Lightformer
              form="rect"
              intensity={1.3}
              position={[9, -2, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[10, 3, 1]}
              color="#a1a1aa"
            />
          </Environment>

          <KineticCore
            scrollRef={scrollRef}
            mouseRef={mouseRef}
            activeDomain={activeDomain}
            exploreMode={exploreMode}
            quality={quality}
          />
          <ConstellationField
            scrollRef={scrollRef}
            activeDomain={activeDomain}
            quality={quality}
          />
          <TimelineHelix scrollRef={scrollRef} />

          <CameraRig
            scrollRef={scrollRef}
            mouseRef={mouseRef}
            exploreMode={exploreMode}
          />

          {exploreMode && (
            <OrbitControls
              enableDamping
              dampingFactor={0.055}
              enablePan={false}
              minDistance={3.6}
              maxDistance={11}
            />
          )}
        </Canvas>
      </div>

      {/* Subtle architectural vignette so text is razor-crisp everywhere */}
      <div className="vignette-layer fixed inset-0 z-[1] pointer-events-none" aria-hidden="true" />
      <div className="bg-noise fixed inset-0 z-[1] opacity-[0.22] pointer-events-none" aria-hidden="true" />
    </WebGLErrorBoundary>
  );
}
