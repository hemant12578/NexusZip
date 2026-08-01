import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float } from '@react-three/drei'
import * as THREE from 'three'

function ParticleCloud({ isCompressing = false, tokenCount = 200 }) {
  const pointsRef = useRef(null)
  const coreRef = useRef(null)

  // Generate random 3D particle positions
  const [positions, originalPositions, colors] = useMemo(() => {
    const count = 250
    const pos = new Float32Array(count * 3)
    const orig = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const colorBlue = new THREE.Color("#2563eb")
    const colorPurple = new THREE.Color("#7c3aed")
    const colorCyan = new THREE.Color("#06b6d4")

    for (let i = 0; i < count; i++) {
      const radius = 2.5 + Math.random() * 2.0
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)

      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z

      orig[i * 3] = x
      orig[i * 3 + 1] = y
      orig[i * 3 + 2] = z

      const c = Math.random() > 0.5 ? colorBlue : (Math.random() > 0.5 ? colorPurple : colorCyan)
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }

    return [pos, orig, col]
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return

    // Slow rotation
    pointsRef.current.rotation.y += delta * 0.15
    pointsRef.current.rotation.x += delta * 0.05

    const positionAttribute = pointsRef.current.geometry.attributes.position
    const targetScale = isCompressing ? 0.35 : 1.0

    for (let i = 0; i < 250; i++) {
      const ix = i * 3
      const iy = i * 3 + 1
      const iz = i * 3 + 2

      const tx = originalPositions[ix] * targetScale
      const ty = originalPositions[iy] * targetScale
      const tz = originalPositions[iz] * targetScale

      positionAttribute.array[ix] += (tx - positionAttribute.array[ix]) * 0.08
      positionAttribute.array[iy] += (ty - positionAttribute.array[iy]) * 0.08
      positionAttribute.array[iz] += (tz - positionAttribute.array[iz]) * 0.08
    }

    positionAttribute.needsUpdate = true

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4
      const coreScale = isCompressing ? 1.4 : 0.8
      coreRef.current.scale.lerp(new THREE.Vector3(coreScale, coreScale, coreScale), 0.1)
    }
  })

  return (
    <group>
      {/* Central compressed core crystal */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          color="#2563eb"
          wireframe={true}
          transparent={true}
          opacity={0.85}
          emissive="#2563eb"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Floating token particle cloud */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.09}
          vertexColors={true}
          transparent={true}
          opacity={0.9}
          sizeAttenuation={true}
        />
      </points>
    </group>
  )
}

export default function ParticleCompressionCanvas({ isCompressing = false }) {
  return (
    <div className="w-full h-full min-h-[350px] relative bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
      {/* Overlay Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/60 text-xs text-slate-200">
        <span className={`w-2 h-2 rounded-full ${isCompressing ? 'bg-blue-400 animate-ping' : 'bg-emerald-400'}`}></span>
        <span className="font-semibold">{isCompressing ? 'Compressing Vector Space...' : 'Token Lattice Simulator'}</span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 text-[10px] text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
        Interactive 3D WebGL (Orbit & Drag)
      </div>

      <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.2} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={0.4} color="#7c3aed" />
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
          <ParticleCloud isCompressing={isCompressing} />
        </Float>
        <OrbitControls enableZoom={false} autoRotate={!isCompressing} autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  )
}
