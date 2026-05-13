import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

interface PlanetProps {
  position: [number, number, number]
  radius: number
  color: string
  glow: string
  ringColor?: string
  rotationSpeed: number
  moonColor?: string
}

interface Asteroid {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
}

function RotatingPlanet({
  position,
  radius,
  color,
  glow,
  ringColor,
  rotationSpeed,
  moonColor
}: PlanetProps) {
  const planetRef = useRef<THREE.Mesh>(null)
  const atmosphereRef = useRef<THREE.Mesh>(null)
  const moonOrbitRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * rotationSpeed
      planetRef.current.rotation.x = Math.sin(planetRef.current.rotation.y * 0.4) * 0.08
    }

    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y -= delta * rotationSpeed * 0.45
    }

    if (moonOrbitRef.current) {
      moonOrbitRef.current.rotation.y += delta * rotationSpeed * 0.8
    }
  })

  return (
    <group position={position}>
      <mesh ref={planetRef}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          color={color}
          emissive={glow}
          emissiveIntensity={0.22}
          metalness={0.08}
          roughness={0.62}
        />
      </mesh>

      <mesh ref={atmosphereRef} scale={1.08}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshBasicMaterial color={glow} transparent opacity={0.16} side={THREE.BackSide} />
      </mesh>

      {ringColor && (
        <mesh rotation={[Math.PI / 2.25, 0.2, -0.22]}>
          <torusGeometry args={[radius * 1.48, radius * 0.018, 16, 144]} />
          <meshBasicMaterial color={ringColor} transparent opacity={0.5} />
        </mesh>
      )}

      {moonColor && (
        <group ref={moonOrbitRef} rotation={[0.24, 0, 0.08]}>
          <mesh position={[radius * 2.35, radius * 0.2, 0]}>
            <sphereGeometry args={[radius * 0.15, 24, 24]} />
            <meshStandardMaterial color={moonColor} roughness={0.8} metalness={0.02} />
          </mesh>
        </group>
      )}
    </group>
  )
}

function AsteroidBelt() {
  const groupRef = useRef<THREE.Group>(null)
  const asteroids = useMemo<Asteroid[]>(
    () =>
      Array.from({ length: 96 }, (_, index) => {
        const angle = index * 0.392
        const wave = Math.sin(index * 2.17)
        const radius = 3.25 + Math.cos(index * 1.31) * 0.46

        return {
          position: [
            Math.cos(angle) * radius,
            -1.72 + wave * 0.14,
            Math.sin(angle) * radius - 2.75
          ],
          rotation: [index * 0.21, index * 0.37, index * 0.13],
          scale: 0.018 + Math.abs(wave) * 0.032
        }
      }),
    []
  )

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.035
      groupRef.current.rotation.z = Math.sin(groupRef.current.rotation.y) * 0.035
    }
  })

  return (
    <group ref={groupRef} rotation={[0.1, 0, -0.08]}>
      {asteroids.map((asteroid, index) => (
        <mesh
          key={index}
          position={asteroid.position}
          rotation={asteroid.rotation}
          scale={asteroid.scale}
        >
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#9ca3af" roughness={0.88} metalness={0.15} transparent opacity={0.62} />
        </mesh>
      ))}
    </group>
  )
}

function SceneContents() {
  const sceneRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (sceneRef.current) {
      sceneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.045
      sceneRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.018
    }
  })

  return (
    <>
      <fog attach="fog" args={['#020617', 7, 16]} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 3, 5]} intensity={2.2} color="#fef3c7" />
      <pointLight position={[-5, -2, 4]} intensity={1.8} color="#38bdf8" />
      <pointLight position={[2, 4, -3]} intensity={1.1} color="#fb7185" />

      <Stars radius={56} depth={28} count={1100} factor={3.2} saturation={0.25} fade speed={0.35} />

      <group ref={sceneRef}>
        <RotatingPlanet
          position={[-6.55, 1.9, -2.35]}
          radius={0.62}
          color="#f97316"
          glow="#fed7aa"
          ringColor="#fde68a"
          rotationSpeed={0.22}
          moonColor="#e2e8f0"
        />
        <RotatingPlanet
          position={[4.65, 0.08, -2.8]}
          radius={1.12}
          color="#0f766e"
          glow="#5eead4"
          ringColor="#99f6e4"
          rotationSpeed={0.14}
        />
        <RotatingPlanet
          position={[2.25, 2.05, -3.65]}
          radius={0.44}
          color="#3b82f6"
          glow="#bae6fd"
          rotationSpeed={0.38}
          moonColor="#cbd5e1"
        />
        <AsteroidBelt />
      </group>
    </>
  )
}

function CosmicScene3D() {
  return (
    <div className="cosmic-3d-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.1, 7.3], fov: 48, near: 0.1, far: 80 }}
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor('#000000', 0)}
      >
        <SceneContents />
      </Canvas>
    </div>
  )
}

export default CosmicScene3D
