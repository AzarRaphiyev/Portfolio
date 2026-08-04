import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import * as THREE from "three";

/** Drifting holographic particle field with mouse parallax. */
function ParticleField() {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const N = 1400;
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 36;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    return arr;
  }, []);

  useFrame((state, dt) => {
    if (points.current) points.current.rotation.y += dt * 0.012;
    if (group.current) {
      // subtle parallax toward pointer
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, state.pointer.x * 0.9, 0.03);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, state.pointer.y * 0.5, 0.03);
    }
  });

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#00d9ff"
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/** Larger, slower dust motes floating near the camera. */
function Dust() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const N = 90;
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = Math.random() * 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.4;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.09}
        color="#3aa9ff"
        transparent
        opacity={0.28}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/** Thin light streaks sweeping horizontally through the void. */
function Streaks() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const seeds = useMemo(
    () =>
      Array.from({ length: 5 }, () => ({
        y: (Math.random() - 0.5) * 8,
        z: -4 - Math.random() * 8,
        speed: 1.6 + Math.random() * 2.4,
        len: 2 + Math.random() * 3,
        x: (Math.random() - 0.5) * 40,
      })),
    []
  );

  useFrame((_, dt) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.position.x += seeds[i].speed * dt;
      if (m.position.x > 24) m.position.x = -24;
    });
  });

  return (
    <>
      {seeds.map((s, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} position={[s.x, s.y, s.z]} scale={[s.len, 0.012, 0.012]}>
          <boxGeometry />
          <meshBasicMaterial color="#00d9ff" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}

/** Slow-breathing volumetric glow behind everything. */
function CoreGlow() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const s = 6 + Math.sin(state.clock.elapsedTime * 0.4) * 0.5;
    ref.current.scale.setScalar(s);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.05 + Math.sin(state.clock.elapsedTime * 0.4) * 0.015;
  });
  return (
    <mesh ref={ref} position={[0, 0, -8]}>
      <circleGeometry args={[1, 48]} />
      <meshBasicMaterial color="#0a4a66" transparent opacity={0.05} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.8, 9], fov: 55 }}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
        style={{ background: "transparent" }}
      >
        <fog attach="fog" args={["#020308", 9, 30]} />
        <ParticleField />
        <Dust />
        <Streaks />
        <CoreGlow />
        <Grid
          position={[0, -3.2, 0]}
          infiniteGrid
          cellSize={0.7}
          sectionSize={3.5}
          cellThickness={0.5}
          sectionThickness={1}
          cellColor="#0a2a3d"
          sectionColor="#0e4d66"
          fadeDistance={34}
          fadeStrength={2}
        />
      </Canvas>
    </div>
  );
}
