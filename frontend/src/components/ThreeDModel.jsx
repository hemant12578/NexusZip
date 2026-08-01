import React, { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles, MeshWobbleMaterial, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { Layers, Sparkles as SparklesIcon, Cpu, RefreshCw } from 'lucide-react'

// --- 3D Holographic Core & Orbiting Data Nodes ---
function HolographicCore({ mode, isCompressed }) {
  const coreRef = useRef(null)
  const cageRef = useRef(null)
  const nodesRef = useRef(null)

  // Generate orbiting token node positions
  const nodePositions = useMemo(() => {
    const nodes = []
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2
      const radius = 3.2
      nodes.push({
        x: Math.cos(angle) * radius,
        y: (Math.sin(i * 1.5) * 0.8),
        z: Math.sin(angle) * radius,
        scale: 0.15 + Math.random() * 0.1,
        speed: 0.5 + Math.random() * 0.5
      })
    }
    return nodes
  }, [])

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime()

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4
      coreRef.current.rotation.x += delta * 0.2
      const targetScale = isCompressed ? 0.55 : 1.0
      coreRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.3
      cageRef.current.rotation.z += delta * 0.15
    }

    if (nodesRef.current) {
      nodesRef.current.rotation.y += delta * 0.6
      const nodeScale = isCompressed ? 0.4 : 1.0
      nodesRef.current.scale.lerp(new THREE.Vector3(nodeScale, nodeScale, nodeScale), 0.08)
    }
  })

  return (
    <group>
      {/* Central Holographic Crystal Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[1.8, 2]} />
        <MeshWobbleMaterial
          color={mode === 'beam' ? '#06b6d4' : mode === 'particles' ? '#8b5cf6' : '#2563eb'}
          factor={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          transparent={true}
          opacity={0.88}
        />
      </mesh>

      {/* Wireframe Matrix Cage */}
      <mesh ref={cageRef} scale={1.12}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial
          color={mode === 'beam' ? '#22d3ee' : '#a78bfa'}
          wireframe={true}
          transparent={true}
          opacity={0.35}
        />
      </mesh>

      {/* Orbiting Token Data Nodes */}
      <group ref={nodesRef}>
        {nodePositions.map((node, i) => (
          <mesh key={i} position={[node.x, node.y, node.z]} scale={node.scale}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#60a5fa"
              emissive="#2563eb"
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}

        {/* Orbiting Energy Ring */}
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[3.2, 0.015, 16, 100]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.4} />
        </mesh>
      </group>
    </group>
  )
}

export default function ThreeDModel() {
  const [mode, setMode] = useState('lattice') // 'lattice' | 'particles' | 'beam'
  const [isCompressed, setIsCompressed] = useState(false)

  return (
    <div className="w-full h-full min-h-[480px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative flex flex-col justify-between">
      
      {/* Canvas Top Controls Overlay */}
      <div className="p-4 z-10 flex flex-wrap items-center justify-between gap-2 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Cpu className="w-4 h-4 text-blue-400" />
          <span>3D Vector Compression Engine</span>
          <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/30">
            WebGL Powered
          </span>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {[
            { id: 'lattice', label: 'Lattice', icon: Layers },
            { id: 'particles', label: 'Particles', icon: SparklesIcon },
            { id: 'beam', label: 'Vector Beam', icon: RefreshCw }
          ].map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setMode(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1.5 ${
                  mode === item.id 
                    ? 'bg-blue-600 text-white shadow-sm font-bold' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3 h-3" />
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* 3D WebGL Canvas */}
      <div className="w-full flex-1 relative cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 15, 10]} intensity={1.8} color="#ffffff" />
          <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
          <pointLight position={[0, 0, 5]} intensity={1.2} color="#3b82f6" />

          {/* Background Sparkles Particle Constellation */}
          <Sparkles
            count={mode === 'particles' ? 120 : 60}
            scale={8}
            size={mode === 'particles' ? 3 : 2}
            speed={0.6}
            color={mode === 'beam' ? '#06b6d4' : '#60a5fa'}
          />

          <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
            <HolographicCore mode={mode} isCompressed={isCompressed} />
          </Float>

          <ContactShadows position={[0, -2.8, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#1d4ed8" />
          <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} autoRotate autoRotateSpeed={0.8} />
        </Canvas>
      </div>

      {/* Canvas Bottom Interactive Action Bar */}
      <div className="p-4 z-10 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex items-center justify-between">
        <div className="text-[11px] text-slate-400 font-mono">
          State: <span className={isCompressed ? 'text-emerald-400 font-bold' : 'text-blue-400 font-bold'}>
            {isCompressed ? 'Compressed Vector Core (35%)' : 'Full Prompt Context (100%)'}
          </span>
        </div>
        <button
          onClick={() => setIsCompressed(!isCompressed)}
          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all shadow-md hover:scale-105 active:scale-95"
        >
          {isCompressed ? 'Reset 3D Space' : 'Simulate 3D Compression'}
        </button>
      </div>
    </div>
  )
}
