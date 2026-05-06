import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Line } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const COLORS = {
  blue: "#3b82f6",
  cyan: "#22d3ee",
  indigo: "#818cf8",
};

/* ----------------------------- NETWORK NODES ---------------------------- */
function NetworkGraph() {
  const groupRef = useRef();
  const meshRefs = useRef([]);

  const { positions, edges, nodeColors } = useMemo(() => {
    const NODE_COUNT = 38;
    const MAX_DIST = 5.8;
    const positions = [];
    const nodeColors = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      positions.push([
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10 - 4,
      ]);
      const r = Math.random();
      nodeColors.push(r < 0.65 ? COLORS.blue : r < 0.85 ? COLORS.cyan : COLORS.indigo);
    }

    const edges = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const a = positions[i];
        const b = positions[j];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
        if (d < MAX_DIST) {
          edges.push({ a, b, alpha: 1 - d / MAX_DIST });
        }
      }
    }
    return { positions, edges, nodeColors };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.025;
      groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.05;
    }
    // Pulse each node
    meshRefs.current.forEach((m, i) => {
      if (m) {
        const s = 1 + Math.sin(t * 1.6 + i * 0.5) * 0.35;
        m.scale.setScalar(s);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {positions.map((p, i) => (
        <mesh key={`n-${i}`} position={p} ref={(el) => (meshRefs.current[i] = el)}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshBasicMaterial color={nodeColors[i]} transparent opacity={0.85} toneMapped={false} />
        </mesh>
      ))}
      {edges.map((e, i) => (
        <Line
          key={`e-${i}`}
          points={[e.a, e.b]}
          color={COLORS.blue}
          transparent
          opacity={e.alpha * 0.28}
          lineWidth={1}
        />
      ))}
    </group>
  );
}

/* -------------------------- DATA PACKETS (CUBES) ------------------------ */
function Packets() {
  const packets = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 14; i++) {
      const from = new THREE.Vector3(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8 - 4
      );
      const to = new THREE.Vector3(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8 - 4
      );
      arr.push({
        from,
        to,
        t: Math.random(),
        speed: 0.0035 + Math.random() * 0.004,
        color: Math.random() > 0.5 ? COLORS.blue : COLORS.cyan,
      });
    }
    return arr;
  }, []);

  const refs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    packets.forEach((p, i) => {
      p.t += p.speed;
      if (p.t > 1) p.t = 0;
      const m = refs.current[i];
      if (m) {
        m.position.lerpVectors(p.from, p.to, p.t);
        m.rotation.x = t * 3;
        m.rotation.y = t * 2;
      }
    });
  });

  return (
    <>
      {packets.map((p, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)}>
          <boxGeometry args={[0.07, 0.07, 0.07]} />
          <meshBasicMaterial color={p.color} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

/* ------------------------- SCROLL-DRIFT WRAPPER ------------------------- */
function ScrollDrift({ children }) {
  const ref = useRef();
  useFrame(() => {
    if (ref.current) {
      const target = window.scrollY * -0.003;
      ref.current.position.y += (target - ref.current.position.y) * 0.05;
    }
  });
  return <group ref={ref}>{children}</group>;
}

/* ------------------------------- CANVAS ------------------------------- */
export default function BackgroundScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 18], fov: 60 }}
      dpr={[1, 1.75]}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
      gl={{ antialias: true, alpha: true }}
    >
      <Stars
        radius={60}
        depth={40}
        count={1800}
        factor={3}
        fade
        speed={0.4}
      />
      <ScrollDrift>
        <NetworkGraph />
        <Packets />
      </ScrollDrift>
    </Canvas>
  );
}
