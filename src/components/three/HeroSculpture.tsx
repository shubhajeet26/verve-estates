import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Edges, Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

interface Props {
  /** Normalised pointer (-1..1), shared via ref to avoid React re-renders */
  pointer: React.RefObject<{ x: number; y: number }>
  active: boolean
}

const CHAMPAGNE = '#C9AD7A'

/** Cantilevered slabs + glass fins: an abstract architectural sculpture. */
function Sculpture({ pointer }: Pick<Props, 'pointer'>) {
  const group = useRef<THREE.Group>(null)

  const glass = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#b9c6cc',
        metalness: 0.2,
        roughness: 0.04,
        transparent: true,
        opacity: 0.2,
        envMapIntensity: 2.2,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [],
  )
  const stone = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a2925', roughness: 0.55, metalness: 0.15 }), [])
  const brass = useMemo(() => new THREE.MeshStandardMaterial({ color: CHAMPAGNE, roughness: 0.25, metalness: 1, envMapIntensity: 1.2 }), [])

  const slabs: Array<[number, number, number, number, number]> = [
    // x, y, z, width, depth
    [0, -1.35, 0, 2.6, 1.7],
    [0.45, -0.45, 0.1, 2.2, 1.4],
    [-0.35, 0.45, -0.05, 2.4, 1.5],
    [0.3, 1.35, 0.05, 1.9, 1.3],
  ]

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const p = pointer.current ?? { x: 0, y: 0 }
    const t = state.clock.elapsedTime
    // slow idle rotation + eased pointer parallax
    const targetY = t * 0.12 + p.x * 0.35
    const targetX = -0.12 + p.y * 0.18
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2.5, delta)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 2.5, delta)
  })

  return (
    <group ref={group} rotation={[-0.12, 0.6, 0]}>
      {slabs.map(([x, y, z, w, d], i) => (
        <mesh key={`s${i}`} position={[x, y, z]} material={i % 2 === 0 ? stone : glass} castShadow>
          <boxGeometry args={[w, 0.12, d]} />
          <Edges color={CHAMPAGNE} threshold={15} lineWidth={1} transparent opacity={0.55} />
        </mesh>
      ))}
      {/* glass volumes between slabs */}
      <mesh position={[0.2, -0.9, 0.1]} material={glass}>
        <boxGeometry args={[1.5, 0.78, 1.05]} />
        <Edges color="#f5f1e9" transparent opacity={0.35} />
      </mesh>
      <mesh position={[-0.25, 0.9, 0]} material={glass}>
        <boxGeometry args={[1.2, 0.78, 0.95]} />
        <Edges color="#f5f1e9" transparent opacity={0.35} />
      </mesh>
      {/* vertical fins */}
      {[-0.9, -0.55, -0.2].map((x, i) => (
        <mesh key={`f${i}`} position={[x + 0.9, 0, 0.78]} material={glass}>
          <boxGeometry args={[0.05, 2.6, 0.32]} />
        </mesh>
      ))}
      {/* brass column */}
      <mesh position={[-1.05, 0, -0.55]} material={brass}>
        <cylinderGeometry args={[0.03, 0.03, 2.85, 16]} />
      </mesh>
      <mesh position={[1.1, -0.45, -0.45]} material={brass}>
        <cylinderGeometry args={[0.02, 0.02, 1.0, 16]} />
      </mesh>
    </group>
  )
}

export default function HeroSculpture({ pointer, active }: Props) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 11], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 3]} intensity={1.6} color="#ffe6c4" />
      <directionalLight position={[-5, -2, -4]} intensity={0.6} color="#7fa3c8" />
      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.6} floatingRange={[-0.08, 0.08]}>
        <Sculpture pointer={pointer} />
      </Float>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffd9a8" position={[4, 3, 3]} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#9db8d6" position={[-5, 1, -2]} scale={[3, 4, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, 5, -6]} scale={3} />
      </Environment>
    </Canvas>
  )
}
