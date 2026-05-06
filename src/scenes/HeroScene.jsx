
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Line, OrbitControls } from "@react-three/drei";
import { useRef } from "react";

const COLORS = { blue: "#3b82f6", cyan: "#22d3ee", indigo: "#818cf8" };

const SERVICES = [
  { name: "game-server",  angle: 0,                  color: COLORS.blue   },
  { name: "brokerage",    angle: (2 * Math.PI) / 6,  color: COLORS.cyan   },
  { name: "ad-market",    angle: (4 * Math.PI) / 6,  color: COLORS.indigo },
  { name: "supply-chain", angle: (6 * Math.PI) / 6,  color: COLORS.blue   },
  { name: "auth-rbac",    angle: (8 * Math.PI) / 6,  color: COLORS.cyan   },
  { name: "realtime-ws",  angle: (10 * Math.PI) / 6, color: COLORS.indigo },
];

// Tightened so the orbit fits inside narrow canvases (Hero is ~50% width on desktop).
const RADIUS = 2.7;

/* -------------------------- CENTRAL CORE -------------------------- */
function Core() {
  const wireRef = useRef();
  const solidRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.18;
      wireRef.current.rotation.y = t * 0.22;
    }
    if (solidRef.current) {
      solidRef.current.rotation.x = -t * 0.12;
      solidRef.current.rotation.y = -t * 0.15;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.4}>
      <group>
        <mesh ref={solidRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial color="#0c1322" roughness={0.25} metalness={0.85} />
        </mesh>
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshStandardMaterial
            color={COLORS.blue}
            wireframe
            emissive={COLORS.blue}
            emissiveIntensity={1.2}
            toneMapped={false}
          />
        </mesh>
        <Html center distanceFactor={10} style={{ pointerEvents: "none" }}>
          <div className="core-label">core</div>
        </Html>
      </group>
    </Float>
  );
}

/* ------------------------ ORBITING SERVICE NODE ------------------------ */
function ServiceNode({ angle, color, name }) {
  const cubeRef = useRef();
  const x = Math.cos(angle) * RADIUS;
  const y = Math.sin(angle * 0.5) * 0.35;
  const z = Math.sin(angle) * RADIUS;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (cubeRef.current) {
      cubeRef.current.rotation.x = t * 0.6 + angle;
      cubeRef.current.rotation.y = t * 0.5 + angle;
    }
  });

  return (
    <group position={[x, y, z]}>
      <mesh ref={cubeRef}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.7}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[0.56, 0.56, 0.56]} />
        <meshStandardMaterial
          color={color}
          wireframe
          emissive={color}
          emissiveIntensity={0.4}
          toneMapped={false}
          transparent
          opacity={0.5}
        />
      </mesh>
      <Html
        center
        distanceFactor={11}
        style={{ pointerEvents: "none" }}
        position={[0, -0.6, 0]}
      >
        <div className="service-label" style={{ "--clr": color }}>
          {name}
        </div>
      </Html>
    </group>
  );
}

/* -------------------------- CONNECTION LINES -------------------------- */
function Connections() {
  return (
    <>
      {SERVICES.map((s) => {
        const x = Math.cos(s.angle) * RADIUS;
        const y = Math.sin(s.angle * 0.5) * 0.35;
        const z = Math.sin(s.angle) * RADIUS;
        return (
          <Line
            key={s.name}
            points={[
              [0, 0, 0],
              [x, y, z],
            ]}
            color={s.color}
            transparent
            opacity={0.35}
            lineWidth={1.4}
          />
        );
      })}
    </>
  );
}

/* ---------------------------- ORBIT RINGS ---------------------------- */
function OrbitRing({ radius, color, tilt }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.008, 8, 80]} />
      <meshBasicMaterial color={color} transparent opacity={0.15} toneMapped={false} />
    </mesh>
  );
}

/* ------------------------------- CANVAS ------------------------------- */
export default function HeroScene() {
  return (
    <Canvas
      // Camera pulled back from 7 → 9.5 so labels at the orbit's outer edge
      // are not clipped by the (often narrow) canvas viewport.
      camera={{ position: [0, 1.5, 9.5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color={COLORS.blue} />
      <pointLight position={[-5, -3, -5]} intensity={0.9} color={COLORS.cyan} />
      <pointLight position={[0, 6, 0]} intensity={0.5} color={COLORS.indigo} />

      <Core />
      <Connections />
      {SERVICES.map((s) => (
        <ServiceNode key={s.name} {...s} />
      ))}

      <OrbitRing radius={RADIUS}        color={COLORS.blue}   tilt={0} />
      <OrbitRing radius={RADIUS + 0.35} color={COLORS.cyan}   tilt={0.2} />
      <OrbitRing radius={RADIUS - 0.25} color={COLORS.indigo} tilt={-0.15} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
        rotateSpeed={0.5}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
    </Canvas>
  );
}
