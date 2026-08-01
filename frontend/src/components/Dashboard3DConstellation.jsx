import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function ConstellationMesh({ originalTokens = 1000, compressedTokens = 350 }) {
  const meshRef = useRef(null)
  const coreRef = useRef(null)

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2
      meshRef.current.rotation.x += delta * 0.1
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.3
    }
  })

  return (
    <group>
      {/* Outer original token cloud */}
      <Sparkles count={120} scale={6} size={2.5} speed={0.4} color="#60a5fa" />

      {/* Compressed Core Structural Polyhedron */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[1.4, 0]} />
        <meshStandardMaterial
          color="#2563eb"
          roughness={0.1}
          metalness={0.8}
          wireframe={true}
          emissive="#1d4ed8"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Inner Dense Energy Nucleus */}
      <mesh scale={0.7}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

export default function Dashboard3DConstellation({ originalTokens, compressedTokens }) {
  return (
    <div className="w-full h-[360px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 relative shadow-xl">
      <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/60 text-xs text-white flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
        <span className="font-semibold">3D Vector Cluster Space</span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 text-[10px] text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800 font-mono">
        Original ({originalTokens}) → Compressed ({compressedTokens})
      </div>

      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />

        <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.5}>
          <ConstellationMesh originalTokens={originalTokens} compressedTokens={compressedTokens} />
        </Float>

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  )
}
