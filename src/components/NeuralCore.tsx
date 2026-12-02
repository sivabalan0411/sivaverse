
import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createNeuralNetwork() {
  const count = 190
  const radius = 2.25
  const positions = new Float32Array(count * 3)

  // Fibonacci sphere — evenly distributed neural nodes
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const ringRadius = Math.sqrt(1 - y * y)
    const theta = goldenAngle * i

    positions[i * 3] = Math.cos(theta) * ringRadius * radius
    positions[i * 3 + 1] = y * radius
    positions[i * 3 + 2] = Math.sin(theta) * ringRadius * radius
  }

  // Connect nearby nodes to create a neural web
  const edges: number[] = []

  for (let i = 0; i < count; i++) {
    const distances: { index: number; distance: number }[] = []

    for (let j = i + 1; j < count; j++) {
      const dx = positions[i * 3] - positions[j * 3]
      const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
      const dz = positions[i * 3 + 2] - positions[j * 3 + 2]

      distances.push({
        index: j,
        distance: dx * dx + dy * dy + dz * dz,
      })
    }

    distances.sort((a, b) => a.distance - b.distance)

    for (const neighbour of distances.slice(0, 3)) {
      edges.push(
        positions[i * 3],
        positions[i * 3 + 1],
        positions[i * 3 + 2],
        positions[neighbour.index * 3],
        positions[neighbour.index * 3 + 1],
        positions[neighbour.index * 3 + 2],
      )
    }
  }

  const nodeGeometry = new THREE.BufferGeometry()
  nodeGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3),
  )

  const lineGeometry = new THREE.BufferGeometry()
  lineGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(edges, 3),
  )

  return { nodeGeometry, lineGeometry }
}

function NeuralCoreScene() {
  const core = useRef<THREE.Group>(null)
  const orbits = useRef<THREE.Group>(null)
  const particles = useRef<THREE.Points>(null)
  const pointer = useRef(new THREE.Vector2(0, 0))

  const network = useMemo(() => createNeuralNetwork(), [])

  const backgroundGeometry = useMemo(() => {
    const count = 1100
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const radius = 2.3 + Math.random() * 3.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3),
    )

    return geometry
  }, [])

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1,
      )
    }

    window.addEventListener('pointermove', move)

    return () => {
      window.removeEventListener('pointermove', move)
      network.nodeGeometry.dispose()
      network.lineGeometry.dispose()
      backgroundGeometry.dispose()
    }
  }, [network, backgroundGeometry])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime

    const coreProgress = THREE.MathUtils.smoothstep(t, 0.15, 2.4)
    const orbitProgress = THREE.MathUtils.smoothstep(t, 0.5, 2.8)
    const particleProgress = THREE.MathUtils.smoothstep(t, 0.8, 2.8)

    if (core.current) {
      core.current.scale.setScalar(coreProgress)
      core.current.rotation.y += delta * 0.09

      core.current.rotation.x = THREE.MathUtils.lerp(
        core.current.rotation.x,
        pointer.current.y * 0.13,
        0.035,
      )

      core.current.rotation.z = THREE.MathUtils.lerp(
        core.current.rotation.z,
        -pointer.current.x * 0.1,
        0.035,
      )

      core.current.position.y = Math.sin(t * 0.55) * 0.055
    }

    if (orbits.current) {
      orbits.current.scale.setScalar(orbitProgress)
      orbits.current.rotation.y += delta * 0.045
      orbits.current.rotation.x = THREE.MathUtils.lerp(
        orbits.current.rotation.x,
        pointer.current.y * 0.07,
        0.025,
      )
    }

    if (particles.current) {
      particles.current.rotation.y += delta * 0.004

      const material = particles.current.material as THREE.PointsMaterial
      material.opacity = 0.42 * particleProgress
    }
  })

  return (
    <>
      <ambientLight intensity={0.45} />

      <pointLight
        position={[0, 0, 3]}
        color="#ffb84d"
        intensity={2.8}
        distance={8}
      />

      <pointLight
        position={[-2, 2, -2]}
        color="#d98524"
        intensity={1.8}
        distance={7}
      />

      {/* MAIN NEURAL COMPOSITION */}
      <group>

        {/* SPHERICAL NEURAL NETWORK */}
        <group ref={core} scale={0.001}>

          {/* Fine interconnected neural pathways */}
          <lineSegments geometry={network.lineGeometry}>
            <lineBasicMaterial
              color="#96702f"
              transparent
              opacity={0.38}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </lineSegments>

          {/* Glowing connection nodes */}
          <points geometry={network.nodeGeometry}>
            <pointsMaterial
              color="#b8862b"
              size={0.052}
              transparent
              opacity={1.20}
              sizeAttenuation
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </points>

          {/* Soft central glow */}
          <mesh>
            <sphereGeometry args={[0.42, 32, 32]} />
            <meshBasicMaterial
              color="#d98b2b"
              transparent
              opacity={0.055}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* Core light */}
          <pointLight
            color="#ffb84d"
            intensity={0.9}
            distance={3.5}
          />
        </group>

        {/* ELLIPTICAL ORBITAL TRAILS */}
        <group ref={orbits} scale={0.001}>

          <mesh rotation={[1.05, 0.25, 0.15]}>
            <torusGeometry args={[2.05, 0.004, 8, 220]} />
            <meshBasicMaterial
              color="#d99a43"
              transparent
              opacity={0.28}
            />
          </mesh>

          <mesh rotation={[0.4, 1.1, 0.65]}>
            <torusGeometry args={[2.25, 0.003, 8, 220]} />
            <meshBasicMaterial
              color="#e9ad58"
              transparent
              opacity={0.22}
            />
          </mesh>

          <mesh rotation={[1.45, 0.2, 1.0]}>
            <torusGeometry args={[2.4, 0.002, 8, 220]} />
            <meshBasicMaterial
              color="#ffcc82"
              transparent
              opacity={0.17}
            />
          </mesh>

          {/* Orbital glowing points */}
          {[0, 2.1, 4.2].map((angle, index) => (
            <mesh
              key={index}
              position={[
                Math.cos(angle) * 2.05,
                Math.sin(angle) * 2.05,
                0,
              ]}
            >
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshBasicMaterial
                color="#ffd18a"
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>

        {/* FLOATING BACKGROUND PARTICLES */}
        <points ref={particles} geometry={backgroundGeometry}>
          <pointsMaterial
            color="#e9ae5c"
            size={0.012}
            transparent
            opacity={0}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>
    </>
  )
}

export default function NeuralCore() {
  return (
    <div className="neural-core-background" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7.8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <NeuralCoreScene />
      </Canvas>
    </div>
  )
}
