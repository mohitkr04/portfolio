import { Float } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  isLowPower: boolean;
}

function RiskNetwork({ nodeCount, particleCount }: { nodeCount: number; particleCount: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const { size } = useThree();
  const isNarrow = size.width < 768;

  const { nodes, linePositions, dustPositions } = useMemo(() => {
    const radius = 2.15;
    const pts: THREE.Vector3[] = [];

    // Fibonacci sphere distribution for balanced 3D telemetry nodes
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = radius + (i % 4 === 0 ? 0.28 : 0);
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }

    const segments: number[] = [];
    const maxDist = nodeCount > 60 ? 1.25 : 1.6;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
        }
      }
    }

    const dust = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      dust[i * 3] = (Math.random() - 0.5) * 13;
      dust[i * 3 + 1] = (Math.random() - 0.5) * 8;
      dust[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }

    return {
      nodes: pts,
      linePositions: new Float32Array(segments),
      dustPositions: dust,
    };
  }, [nodeCount, particleCount]);

  useEffect(() => {
    if (!instancedRef.current) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    nodes.forEach((pos, idx) => {
      dummy.position.copy(pos);
      const scale = idx % 6 === 0 ? 1.65 : idx % 3 === 0 ? 1.2 : 0.85;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      instancedRef.current!.setMatrixAt(idx, dummy.matrix);

      if (idx % 6 === 0) {
        color.set('#2dd4bf'); // teal highlight node
      } else if (idx % 3 === 0) {
        color.set('#a78bfa'); // violet node
      } else {
        color.set('#60a5fa'); // electric blue node
      }
      instancedRef.current!.setColorAt(idx, color);
    });

    instancedRef.current.instanceMatrix.needsUpdate = true;
    if (instancedRef.current.instanceColor) {
      instancedRef.current.instanceColor.needsUpdate = true;
    }
  }, [nodes]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.5 + state.clock.elapsedTime * 0.12;
      const targetRotX = -state.pointer.y * 0.35 + Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.5)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.5)
      );
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.025;
    }
  });

  return (
    <>
      <Float speed={1.3} rotationIntensity={0.18} floatIntensity={0.4}>
        <group
          ref={groupRef}
          position={isNarrow ? [0, 0.4, -1.4] : [1.85, 0.05, 0]}
          scale={isNarrow ? 0.78 : 1.04}
        >
          {/* Inner geodesic risk core */}
          <mesh>
            <icosahedronGeometry args={[1.45, 2]} />
            <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.22} />
          </mesh>

          {/* Subtle glowing inner core */}
          <mesh>
            <sphereGeometry args={[0.95, 24, 24]} />
            <meshBasicMaterial color="#1d4ed8" transparent opacity={0.12} />
          </mesh>

          {/* Intersecting telemetry orbital rings */}
          <mesh rotation={[Math.PI / 2.6, 0.35, 0]}>
            <torusGeometry args={[2.65, 0.015, 16, 100]} />
            <meshBasicMaterial color="#2dd4bf" transparent opacity={0.5} />
          </mesh>
          <mesh rotation={[-Math.PI / 3.2, -0.5, 0.4]}>
            <torusGeometry args={[2.45, 0.012, 16, 100]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.35} />
          </mesh>

          {/* Connecting risk-graph edges */}
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[linePositions, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#3b82f6" transparent opacity={0.48} />
          </lineSegments>

          {/* Crisp 3D spherical nodes */}
          <instancedMesh ref={instancedRef} args={[undefined, undefined, nodes.length]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial toneMapped={false} />
          </instancedMesh>
        </group>
      </Float>

      {/* Ambient field particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#93c5fd"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.55}
        />
      </points>
    </>
  );
}

export default function HeroScene3D({ isLowPower }: HeroScene3DProps) {
  const nodeCount = isLowPower ? 42 : 96;
  const particleCount = isLowPower ? 65 : 180;

  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 50 }}
      dpr={isLowPower ? [1, 1.35] : [1, 2]}
      gl={{ antialias: !isLowPower, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.8} />
      <RiskNetwork nodeCount={nodeCount} particleCount={particleCount} />
    </Canvas>
  );
}
