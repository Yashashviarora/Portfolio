'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '@/lib/store'

function Orbs() {
  const group = useRef<THREE.Group>(null)
  const { activeSection } = useStore()

  const orbs = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      pos: [
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6 - 4,
      ] as [number, number, number],
      scale: 0.4 + Math.random() * 1.2,
      speed: 0.15 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      color: ['#6c8eff', '#a78bfa', '#34d399', '#f59e0b', '#ec4899', '#06b6d4'][i],
    }))
  }, [])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      const orb = orbs[i]
      child.position.y = orb.pos[1] + Math.sin(t * orb.speed + orb.phase) * 0.6
      child.position.x = orb.pos[0] + Math.cos(t * orb.speed * 0.7 + orb.phase) * 0.3
      ;(child as THREE.Mesh).rotation.y += 0.003
    })
  })

  return (
    <group ref={group}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.pos} scale={orb.scale}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={0.15}
            transparent
            opacity={0.12}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      ))}
    </group>
  )
}

function Grid() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.z = ((state.clock.elapsedTime * 0.3) % 2) - 1
    }
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
      <planeGeometry args={[40, 40, 20, 20]} />
      <meshBasicMaterial color="#6c8eff" wireframe transparent opacity={0.04} />
    </mesh>
  )
}

export default function Background3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#6c8eff" />
        <pointLight position={[-5, -3, 3]} intensity={0.8} color="#a78bfa" />
        <Orbs />
        <Grid />
      </Canvas>
    </div>
  )
}
