import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 600 }) {
  const mesh = useRef()
  const light = useRef()

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const purpleColor = new THREE.Color('#4b2e83')
    const goldColor = new THREE.Color('#b7a57a')
    const whiteColor = new THREE.Color('#ffffff')

    for (let i = 0; i < count; i++) {
      // Spread particles in a sphere-like distribution
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 3 + Math.random() * 5

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      // Random color between purple, gold, and white
      const colorChoice = Math.random()
      const color = colorChoice < 0.4
        ? purpleColor
        : colorChoice < 0.75
          ? goldColor
          : whiteColor

      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = Math.random() * 3 + 0.5
    }

    return { positions, colors, sizes }
  }, [count])

  // Connection lines between nearby particles
  const lines = useMemo(() => {
    const linePositions = []
    const lineColors = []
    const threshold = 2.0

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = particles.positions[i * 3] - particles.positions[j * 3]
        const dy = particles.positions[i * 3 + 1] - particles.positions[j * 3 + 1]
        const dz = particles.positions[i * 3 + 2] - particles.positions[j * 3 + 2]
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (dist < threshold && linePositions.length < 1500) {
          linePositions.push(
            particles.positions[i * 3], particles.positions[i * 3 + 1], particles.positions[i * 3 + 2],
            particles.positions[j * 3], particles.positions[j * 3 + 1], particles.positions[j * 3 + 2]
          )
          const alpha = 1 - dist / threshold
          lineColors.push(
            0.3, 0.18, 0.51, alpha * 0.3,
            0.72, 0.65, 0.48, alpha * 0.3
          )
        }
      }
    }
    return {
      positions: new Float32Array(linePositions),
      colors: new Float32Array(lineColors),
    }
  }, [particles, count])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.03
      mesh.current.rotation.x = Math.sin(t * 0.02) * 0.1
    }
  })

  return (
    <group ref={mesh}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={particles.positions}
            count={count}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={particles.colors}
            count={count}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            array={particles.sizes}
            count={count}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Connection lines */}
      {lines.positions.length > 0 && (
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={lines.positions}
              count={lines.positions.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#4b2e83"
            transparent
            opacity={0.08}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>
      )}
    </group>
  )
}

export default function ParticleField() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#b7a57a" />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#4b2e83" />
        <Particles count={500} />
      </Canvas>
    </div>
  )
}
