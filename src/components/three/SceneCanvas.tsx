import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { KineticCore } from './KineticCore';
import { ConstellationField } from './ConstellationField';
import { SilkBackdrop } from './SilkBackdrop';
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
    // Gracefully fall back to solid charcoal canvas
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CameraRig({
  mouseRef,
  exploreMode,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  exploreMode: boolean;
}) {
  const { camera } = useThree();
  const targetLook = useState(() => new THREE.Vector3(0, 0, 0))[0];

  useFrame((_state, delta) => {
    if (exploreMode) return;
    const dt = Math.min(delta, 0.05);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouseRef.current.x * 0.25, 1 - Math.exp(-dt * 3));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouseRef.current.y * 0.16, 1 - Math.exp(-dt * 3));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.8, 1 - Math.exp(-dt * 3));
    targetLook.set(0, 0, 0);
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
    return <div className="fixed inset-0 z-0 bg-[#0a0a0b] pointer-events-none" aria-hidden="true" />;
  }

  return (
    <WebGLErrorBoundary
      fallback={<div className="fixed inset-0 z-0 bg-[#0a0a0b] pointer-events-none" aria-hidden="true" />}
    >
      <div
        className={`fixed inset-0 z-0 transition-opacity duration-500 ${
          exploreMode ? 'pointer-events-auto cursor-grab active:cursor-grabbing opacity-100' : 'pointer-events-none opacity-85'
        }`}
        aria-hidden="true"
      >
        <Canvas
          dpr={quality === 'high' ? [1, 1.5] : [1, 1.25]}
          camera={{ position: [0, 0, 6.8], fov: 42, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            alpha: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
        >
          <color attach="background" args={['#0a0a0b']} />
          <fog attach="fog" args={['#0a0a0b', 10, 26]} />

          {/* Cinematic real-time monochrome studio silk motion loop */}
          <SilkBackdrop scrollRef={scrollRef} mouseRef={mouseRef} />

          {/* Soft architectural studio lighting — pure monochrome */}
          <ambientLight intensity={0.4} />
          <directionalLight position={[6, 7, 5]} intensity={1.3} color="#ffffff" />
          <directionalLight position={[-6, -4, 3]} intensity={0.55} color="#a1a1aa" />

          <Environment resolution={128} frames={1}>
            <Lightformer
              form="ring"
              intensity={1.6}
              position={[0, 8, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={12}
              color="#f4f4f5"
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              position={[-8, 3, -3]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[10, 4, 1]}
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

          <CameraRig mouseRef={mouseRef} exploreMode={exploreMode} />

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
    </WebGLErrorBoundary>
  );
}
