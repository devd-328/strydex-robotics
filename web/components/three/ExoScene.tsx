"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Grid, OrbitControls } from "@react-three/drei";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { gait, recoveryParams } from "@/lib/gait";

const L1 = 0.45, L2 = 0.45, HIP_H = L1 + L2 + 0.07;
const rad = THREE.MathUtils.degToRad;

type Mats = ReturnType<typeof useMats>;
function useMats() {
  return useMemo(() => ({
    body: new THREE.MeshStandardMaterial({ color: "#cfd5d9", roughness: 0.55, metalness: 0.05 }),
    frame: new THREE.MeshStandardMaterial({ color: "#2b3034", roughness: 0.35, metalness: 0.75 }),
    teal: new THREE.MeshStandardMaterial({ color: "#2DD4BF", emissive: "#14B8A6", emissiveIntensity: 1.6, roughness: 0.3 }),
    ring: new THREE.MeshBasicMaterial({ color: "#2DD4BF", transparent: true, opacity: 0.8, depthWrite: false }),
  }), []);
}

type LegRefs = { hip: RefObject<THREE.Group | null>; knee: RefObject<THREE.Group | null>; ankle: RefObject<THREE.Group | null> };

// One leg wearing the exoskeleton: thigh + shank, frame struts on the outside, glowing joint hubs and assist rings.
function Leg({ side, refs, m, rings }: { side: 1 | -1; refs: LegRefs; m: Mats; rings: THREE.Mesh[] }) {
  const out = side * 0.075;
  const hub = (y: number) => (
    <group position={[0, y, out]}>
      <mesh material={m.frame} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.06, 0.06, 0.05, 24]} /></mesh>
      <mesh material={m.teal} position-z={side * 0.027}><torusGeometry args={[0.045, 0.009, 8, 32]} /></mesh>
      <mesh material={m.ring} ref={(r) => { if (r && !rings.includes(r)) rings.push(r); }} position-z={side * 0.03}>
        <torusGeometry args={[0.11, 0.005, 6, 48, Math.PI * 1.6]} />
      </mesh>
    </group>
  );
  const strut = (len: number) => (
    <>
      <mesh material={m.frame} position={[0, -len / 2, out]}><boxGeometry args={[0.035, len - 0.12, 0.022]} /></mesh>
      {[0.3, 0.75].map((f) => (
        <mesh key={f} material={m.frame} position={[0, -len * f, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.072, 0.014, 8, 24]} /></mesh>
      ))}
    </>
  );
  return (
    <group ref={refs.hip} position={[0, 0, side * 0.11]}>
      <mesh material={m.body} position-y={-L1 / 2}><capsuleGeometry args={[0.065, L1 - 0.12, 6, 16]} /></mesh>
      {strut(L1)}
      {hub(0)}
      <group ref={refs.knee} position-y={-L1}>
        <mesh material={m.body} position-y={-L2 / 2}><capsuleGeometry args={[0.052, L2 - 0.1, 6, 16]} /></mesh>
        {strut(L2)}
        {hub(0)}
        <group ref={refs.ankle} position-y={-L2}>
          <mesh material={m.frame} position={[0.07, -0.035, 0]}><boxGeometry args={[0.25, 0.06, 0.1]} /></mesh>
          <mesh material={m.teal} position={[0.07, -0.068, 0]}><boxGeometry args={[0.2, 0.008, 0.08]} /></mesh>
        </group>
      </group>
    </group>
  );
}

function Arm({ side, refs, m }: { side: 1 | -1; refs: { sh: RefObject<THREE.Group | null>; el: RefObject<THREE.Group | null> }; m: Mats }) {
  return (
    <group ref={refs.sh} position={[0, 0.5, side * 0.21]}>
      <mesh material={m.body} position-y={-0.14}><capsuleGeometry args={[0.045, 0.2, 6, 12]} /></mesh>
      <group ref={refs.el} position-y={-0.29}>
        <mesh material={m.body} position-y={-0.13}><capsuleGeometry args={[0.04, 0.2, 6, 12]} /></mesh>
      </group>
    </group>
  );
}

const useLeg = (): LegRefs => ({ hip: useRef<THREE.Group>(null), knee: useRef<THREE.Group>(null), ankle: useRef<THREE.Group>(null) });

function Walker({ progress, reduce }: { progress: RefObject<number>; reduce: boolean }) {
  const m = useMats();
  const pelvis = useRef<THREE.Group>(null), torso = useRef<THREE.Group>(null), grid = useRef<THREE.Group>(null);
  const near = useLeg(), far = useLeg();
  const armN = { sh: useRef<THREE.Group>(null), el: useRef<THREE.Group>(null) };
  const armF = { sh: useRef<THREE.Group>(null), el: useRef<THREE.Group>(null) };
  const rings = useMemo<THREE.Mesh[]>(() => [], []);
  const st = useRef({ phase: 0, dist: 0 });

  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05);
    const p = progress.current ?? 0, r = recoveryParams(p), s = st.current;
    s.phase = reduce ? p * 8 : s.phase + dt / r.period;
    if (!reduce) s.dist += dt * (0.45 + 0.55 * p);
    const t = s.phase, n = gait(t), f = gait(t + 0.5);
    // the near (right) leg is the affected one: smaller hip and knee range early in recovery
    const nh = 10 + (n.hip - 10) * r.hipAmp, nk = 5 + (n.knee - 5) * r.kneeAmp;
    const pose = (L: LegRefs, hip: number, knee: number) => {
      L.hip.current!.rotation.z = rad(hip);
      L.knee.current!.rotation.z = -rad(knee);
      L.ankle.current!.rotation.z = -rad(hip - knee) * 0.75;
    };
    pose(near, nh, nk);
    pose(far, f.hip, f.knee);
    pelvis.current!.position.y = HIP_H + 0.018 * Math.cos(4 * Math.PI * t);
    torso.current!.rotation.z = -rad(r.lean);
    armN.sh.current!.rotation.z = rad(-(nh - 10) * 0.9);
    armF.sh.current!.rotation.z = rad(-(f.hip - 10) * 0.9);
    armN.el.current!.rotation.z = armF.el.current!.rotation.z = 0.45;
    grid.current!.position.x = -(s.dist % 1);
    const a = 0.12 + 0.88 * (1 - p);
    rings.forEach((ring, i) => {
      (ring.material as THREE.MeshBasicMaterial).opacity = a;
      if (!reduce) ring.rotation.z += dt * (i % 2 ? -1.4 : 1.4);
    });
  });

  return (
    <>
      <group ref={grid}>
        <Grid args={[12, 12]} position-y={0.001} cellSize={0.25} sectionSize={1} cellThickness={0.6} sectionThickness={1.1}
          cellColor="#2f5c58" sectionColor="#14B8A6" fadeDistance={7} fadeStrength={2} infiniteGrid />
      </group>
      <ContactShadows position-y={0.002} opacity={0.55} scale={4} blur={2.4} far={1.6} color="#000" />
      <group ref={pelvis} position-y={HIP_H}>
        <mesh material={m.frame}><boxGeometry args={[0.2, 0.13, 0.34]} /></mesh>
        <mesh material={m.teal} position-y={0.02}><boxGeometry args={[0.205, 0.018, 0.345]} /></mesh>
        <Leg side={1} refs={near} m={m} rings={rings} />
        <Leg side={-1} refs={far} m={m} rings={rings} />
        <group ref={torso}>
          <mesh material={m.body} position-y={0.3}><capsuleGeometry args={[0.13, 0.32, 8, 16]} /></mesh>
          <mesh material={m.body} position-y={0.7}><sphereGeometry args={[0.11, 24, 16]} /></mesh>
          {/* AI core backpack */}
          <mesh material={m.frame} position={[-0.17, 0.3, 0]}><boxGeometry args={[0.1, 0.3, 0.22]} /></mesh>
          <mesh material={m.teal} position={[-0.222, 0.3, 0]}><boxGeometry args={[0.006, 0.2, 0.04]} /></mesh>
          <Arm side={1} refs={armN} m={m} />
          <Arm side={-1} refs={armF} m={m} />
        </group>
      </group>
    </>
  );
}

// Slow camera drift for touch screens, where drag-to-rotate would fight page scrolling.
function CameraSway({ reduce }: { reduce: boolean }) {
  const { camera } = useThree();
  useFrame(({ clock }) => {
    const a = 0.75 + (reduce ? 0 : Math.sin(clock.elapsedTime * 0.25) * 0.35);
    camera.position.set(Math.sin(a) * 4, 1.4, Math.cos(a) * 4);
    camera.lookAt(0, 0.85, 0);
  });
  return null;
}

export default function ExoScene({ progress, reduce, active, finePointer }: { progress: RefObject<number>; reduce: boolean; active: boolean; finePointer: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [2.8, 1.4, 2.9], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      fallback={<p className="disclaimer">The 3D view needs WebGL, which this browser doesn&apos;t support.</p>}
      aria-label="3D figure walking in the STRYDER-R exoskeleton"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <pointLight position={[-2, 1.6, 2]} intensity={8} color="#2DD4BF" distance={7} />
      <pointLight position={[2, 0.4, -2]} intensity={4} color="#8892B0" distance={6} />
      <Walker progress={progress} reduce={reduce} />
      {finePointer ? (
        <OrbitControls target={[0, 0.85, 0]} enableZoom={false} enablePan={false} minPolarAngle={0.9} maxPolarAngle={1.55}
          autoRotate={!reduce} autoRotateSpeed={0.7} enableDamping />
      ) : (
        <CameraSway reduce={reduce} />
      )}
    </Canvas>
  );
}
