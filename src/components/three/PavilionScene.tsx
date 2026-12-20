import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Edges, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

export type Mood = 'dusk' | 'day'

interface Props {
  mood: Mood
  active: boolean
  autoRotate: boolean
}

const PALETTE = {
  dusk: { sky: '#121318', key: '#ffcf96', keyI: 1.4, fill: '#5f7fae', fillI: 0.7, amb: 0.18, window: 0.85, water: '#1f5f6b' },
  day: { sky: '#d9d3c7', key: '#fff4e3', keyI: 2.6, fill: '#bcd3ea', fillI: 1.0, amb: 0.55, window: 0.0, water: '#4aa3b0' },
} as const

function Box({ args, position, material, edges = false }: { args: [number, number, number]; position: [number, number, number]; material: THREE.Material; edges?: boolean }) {
  return (
    <mesh position={position} material={material} castShadow receiveShadow>
      <boxGeometry args={args} />
      {edges && <Edges color="#C9AD7A" transparent opacity={0.35} threshold={20} />}
    </mesh>
  )
}

function Tree({ position, scale = 1, material, trunk }: { position: [number, number, number]; scale?: number; material: THREE.Material; trunk: THREE.Material }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} material={trunk} castShadow>
        <cylinderGeometry args={[0.05, 0.08, 1.8, 8]} />
      </mesh>
      <mesh position={[0, 2.1, 0]} material={material} castShadow>
        <icosahedronGeometry args={[0.85, 0]} />
      </mesh>
    </group>
  )
}

/** Original architectural model built from primitives: a cantilevered pavilion over an infinity pool. */
function Pavilion({ mood }: { mood: Mood }) {
  const p = PALETTE[mood]
  const mats = useMemo(
    () => ({
      plinth: new THREE.MeshStandardMaterial({ color: '#3a3833', roughness: 0.85 }),
      deck: new THREE.MeshStandardMaterial({ color: '#8c7a63', roughness: 0.7 }),
      stone: new THREE.MeshStandardMaterial({ color: '#d8d1c3', roughness: 0.6 }),
      timber: new THREE.MeshStandardMaterial({ color: '#2b2520', roughness: 0.65 }),
      roof: new THREE.MeshStandardMaterial({ color: '#efe9de', roughness: 0.5 }),
      brass: new THREE.MeshStandardMaterial({ color: '#C9AD7A', roughness: 0.3, metalness: 1 }),
      glass: new THREE.MeshPhysicalMaterial({ color: '#cfe0e6', roughness: 0.05, metalness: 0.1, transmission: 0.85, thickness: 0.2, transparent: true, opacity: 0.55 }),
      windowGlow: new THREE.MeshStandardMaterial({ color: '#2a2a2a', emissive: '#f3b46e', emissiveIntensity: 0.85 }),
      water: new THREE.MeshPhysicalMaterial({ color: '#1f5f6b', roughness: 0.05, metalness: 0.2, clearcoat: 1, transparent: true, opacity: 0.92 }),
      leaf: new THREE.MeshStandardMaterial({ color: '#3c4a38', roughness: 0.9, flatShading: true }),
      trunk: new THREE.MeshStandardMaterial({ color: '#2a241e', roughness: 1 }),
    }),
    [],
  )

  // React to mood changes without rebuilding materials
  mats.windowGlow.emissiveIntensity = p.window
  mats.water.color.set(p.water)
  const water = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (water.current) (water.current.material as THREE.MeshPhysicalMaterial).clearcoatRoughness = 0.15 + Math.sin(s.clock.elapsedTime * 0.8) * 0.1
  })

  return (
    <group position={[0, -1.2, 0]}>
      {/* site plinth + deck */}
      <Box args={[16, 0.5, 11]} position={[0, -0.25, 0]} material={mats.plinth} />
      <Box args={[9, 0.06, 3.2]} position={[-2.6, 0.03, 3.2]} material={mats.deck} />
      {/* infinity pool */}
      <mesh ref={water} position={[2.2, 0.04, 3.4]} material={mats.water} receiveShadow>
        <boxGeometry args={[8.5, 0.06, 2.6]} />
      </mesh>
      <Box args={[8.7, 0.5, 0.12]} position={[2.2, -0.2, 4.76]} material={mats.stone} />

      {/* lower level: glass box between stone walls */}
      <Box args={[0.35, 2.6, 4.4]} position={[-4.2, 1.3, -0.6]} material={mats.stone} edges />
      <Box args={[6.2, 2.5, 3.8]} position={[-1, 1.25, -0.8]} material={mats.glass} />
      <Box args={[6.2, 2.5, 0.05]} position={[-1, 1.25, -2.7]} material={mats.windowGlow} />
      {/* mullions */}
      {[-3.6, -2.1, -0.6, 0.9, 2.1].map((x) => (
        <Box key={x} args={[0.05, 2.5, 0.05]} position={[x, 1.25, 1.1]} material={mats.brass} />
      ))}

      {/* upper cantilevered timber volume */}
      <Box args={[8.4, 1.9, 4.2]} position={[1.4, 3.45, -0.7]} material={mats.timber} edges />
      <Box args={[7.6, 0.6, 0.04]} position={[1.6, 3.55, 1.42]} material={mats.windowGlow} />
      <Box args={[0.04, 1.2, 3]} position={[5.62, 3.5, -0.7]} material={mats.windowGlow} />
      {/* thin roof slab */}
      <Box args={[9.2, 0.14, 5]} position={[1.4, 4.48, -0.7]} material={mats.roof} edges />
      {/* slender column under cantilever */}
      <Box args={[0.08, 2.5, 0.08]} position={[5.2, 1.25, 1]} material={mats.brass} />

      {/* steps */}
      {[0, 1, 2].map((i) => (
        <Box key={i} args={[1.6, 0.12, 0.5]} position={[-6.2, 0.06 + i * 0.12, 3.4 - i * 0.5]} material={mats.stone} />
      ))}

      {/* landscape */}
      <Tree position={[-6.3, 0, -3]} scale={1.2} material={mats.leaf} trunk={mats.trunk} />
      <Tree position={[6.6, 0, -3.6]} scale={0.95} material={mats.leaf} trunk={mats.trunk} />
      <Tree position={[-6.8, 0, 0.6]} scale={0.7} material={mats.leaf} trunk={mats.trunk} />
    </group>
  )
}

function Lights({ mood }: { mood: Mood }) {
  const p = PALETTE[mood]
  return (
    <>
      <color attach="background" args={[p.sky]} />
      <fog attach="fog" args={[p.sky, 22, 46]} />
      <ambientLight intensity={p.amb} />
      <directionalLight position={[10, 12, 6]} intensity={p.keyI} color={p.key} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-8, 4, -6]} intensity={p.fillI} color={p.fill} />
    </>
  )
}

export default function PavilionScene({ mood, active, autoRotate }: Props) {
  return (
    <Canvas
      shadows="percentage"
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [13, 7.5, 14], fov: 34 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <Lights mood={mood} />
      <Pavilion mood={mood} />
      <ContactShadows position={[0, -1.19, 0]} opacity={0.45} scale={30} blur={2.5} far={10} />
      <Environment key={mood} resolution={128} frames={1}>
        <Lightformer form="rect" intensity={mood === 'dusk' ? 1.5 : 3} color={mood === 'dusk' ? '#ffcf96' : '#ffffff'} position={[6, 6, 6]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1} color="#8aa6c9" position={[-8, 3, -4]} scale={[8, 4, 1]} />
      </Environment>
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.06}
        autoRotate={autoRotate}
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.46}
        target={[0, 1, 0]}
      />
    </Canvas>
  )
}
