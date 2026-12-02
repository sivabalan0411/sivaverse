
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Core({
  pointer,
}: {
  pointer: React.RefObject<THREE.Vector2>
}) {
  const coreRef = useRef<THREE.Group>(null)
  const outerRingRef = useRef<THREE.Group>(null)
  const particleRef = useRef<THREE.Group>(null)

  const particles = useMemo(() => {
    const count = 220

    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(1 - 2 * (i + 0.5) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const radius = 1.35 + Math.sin(i * 2.4) * 0.08

      return [
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
      ] as [number, number, number]
    })
  }, [])

  useFrame((_, delta) => {
    const mouseX = pointer.current?.x ?? 0
    const mouseY = pointer.current?.y ?? 0

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.12

      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        mouseY * 0.18,
        0.04,
      )

      coreRef.current.rotation.z = THREE.MathUtils.lerp(
        coreRef.current.rotation.z,
        -mouseX * 0.12,
        0.04,
      )
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.08
      outerRingRef.current.rotation.z += delta * 0.035

      outerRingRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRingRef.current.rotation.x,
        mouseY * 0.12,
        0.035,
      )
    }

    if (particleRef.current) {
      particleRef.current.rotation.y -= delta * 0.025

      particleRef.current.rotation.x = THREE.MathUtils.lerp(
        particleRef.current.rotation.x,
        mouseY * 0.08,
        0.035,
      )
    }
  })

  return (
    <>
      {/* MAIN NEURAL SPHERE */}

      <group
        ref={coreRef}
        position={[0, -0.55, 0]}
        scale={0.78}
      >
        <mesh>
          <icosahedronGeometry args={[1.15, 3]} />
          <meshStandardMaterial
            color="#ffb547"
            emissive="#ff9d24"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.32}
            depthWrite={false}
          />
        </mesh>

        {/* INNER GLOW */}

        <mesh>
          <sphereGeometry args={[0.85, 48, 48]} />
          <meshBasicMaterial
            color="#ffad42"
            transparent
            opacity={0.035}
            depthWrite={false}
          />
        </mesh>

        <pointLight
          color="#ffb547"
          intensity={1.2}
          distance={3}
        />
      </group>

      {/* FLOATING PARTICLES */}

      <group
        ref={particleRef}
        position={[0, -0.55, 0]}
        scale={0.78}
      >
        {particles.map((position, index) => (
          <mesh key={index} position={position}>
            <sphereGeometry
              args={[0.012 + (index % 4) * 0.003, 8, 8]}
            />
            <meshBasicMaterial
              color={index % 5 === 0 ? '#ffffff' : '#ffc36b'}
              transparent
              opacity={0.45}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* ORBITAL RINGS */}

      <group
        ref={outerRingRef}
        position={[0, -0.55, 0]}
        scale={0.78}
      >
        <mesh rotation={[1.1, 0.3, 0.2]}>
          <torusGeometry args={[1.65, 0.009, 8, 160]} />
          <meshBasicMaterial
            color="#ffb547"
            transparent
            opacity={0.25}
            depthWrite={false}
          />
        </mesh>

        <mesh rotation={[0.4, 1.1, 0.8]}>
          <torusGeometry args={[1.85, 0.006, 8, 160]} />
          <meshBasicMaterial
            color="#d88a32"
            transparent
            opacity={0.20}
            depthWrite={false}
          />
        </mesh>

        <mesh rotation={[1.5, 0.2, 1.2]}>
          <torusGeometry args={[2.05, 0.004, 8, 160]} />
          <meshBasicMaterial
            color="#ffcf79"
            transparent
            opacity={0.15}
            depthWrite={false}
          />
        </mesh>
      </group>
    </>
  )
}

export default function NeuralCore() {
  const pointer = useRef(new THREE.Vector2(0, 0))

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointer.current.x =
        (event.clientX / window.innerWidth) * 2 - 1

      pointer.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1
    }

    const handlePointerLeave = () => {
      pointer.current.set(0, 0)
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('mouseleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
    }
  }, [])

  return (
    <div className="neural-core-background">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />

        <pointLight
          position={[2, 2, 3]}
          intensity={1.5}
          color="#ffad42"
        />

        <pointLight
          position={[-2, -2, 2]}
          intensity={1}
          color="#ff7b00"
        />

        <Core pointer={pointer} />
      </Canvas>
    </div>
  )
}
