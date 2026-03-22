'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float, Stars, Torus, Sphere, Box } from '@react-three/drei'
import * as THREE from 'three'

/* ── Floating glass torus ── */
function GlassTorus({ position, rotation, scale }: {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.18
    ref.current.rotation.y += delta * 0.12
  })
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref} position={position} rotation={rotation} scale={scale}>
        <torusGeometry args={[1, 0.35, 64, 128]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={0.4}
          roughness={0.05}
          transmission={1}
          ior={1.5}
          chromaticAberration={0.04}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.3}
          temporalDistortion={0.1}
          color="#a78bfa"
          attenuationColor="#7c6fff"
          attenuationDistance={0.8}
        />
      </mesh>
    </Float>
  )
}

/* ── Floating glass sphere ── */
function GlassSphere({ position, scale }: {
  position: [number, number, number]
  scale: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.1
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.05
  })
  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale}>
        <sphereGeometry args={[1, 128, 128]} />
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.5}
          roughness={0.0}
          transmission={1}
          ior={1.8}
          chromaticAberration={0.06}
          anisotropy={0.1}
          distortion={0.3}
          distortionScale={0.5}
          temporalDistortion={0.08}
          color="#c4b5fd"
          attenuationColor="#7c6fff"
          attenuationDistance={1.2}
        />
      </mesh>
    </Float>
  )
}

/* ── Octahedron wireframe ── */
function WireOcta({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.3
    ref.current.rotation.y += delta * 0.2
  })
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshBasicMaterial color="#7c6fff" wireframe opacity={0.18} transparent />
      </mesh>
      <mesh position={position}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshPhongMaterial
          color="#7c6fff"
          emissive="#4c35ff"
          emissiveIntensity={0.3}
          transparent opacity={0.07}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  )
}

/* ── Particle field ── */
function Particles() {
  const count = 1800
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 28
      arr[i * 3 + 1] = (Math.random() - 0.5) * 28
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 4
    }
    return arr
  }, [])

  const ref = useRef<THREE.Points>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.012
    ref.current.rotation.x = state.clock.elapsedTime * 0.006
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#a78bfa"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  )
}

/* ── Mouse-reactive camera rig ── */
function CameraRig({ scrollY }: { scrollY: React.MutableRefObject<number> }) {
  const { camera, mouse } = useThree()
  useFrame(() => {
    camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.04
    camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.04
    camera.position.z = 6 - scrollY.current * 0.003
    camera.lookAt(0, 0, 0)
  })
  return null
}

/* ── Ambient ring ── */
function AmbientRing() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.05
    ref.current.rotation.z += delta * 0.03
    const mat = ref.current.material as THREE.MeshBasicMaterial
    mat.opacity = 0.06 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02
  })
  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <torusGeometry args={[5, 0.008, 8, 200]} />
      <meshBasicMaterial color="#7c6fff" transparent opacity={0.08} />
    </mesh>
  )
}

export default function Scene3D({ scrollYRef }: { scrollYRef: React.MutableRefObject<number> }) {
  return (
    <div className="canvas-wrap" style={{ pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        <CameraRig scrollY={scrollYRef} />

        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#a78bfa" />
        <pointLight position={[-4, -2, 2]} intensity={0.8} color="#7c6fff" />
        <pointLight position={[0, 6, -4]} intensity={0.6} color="#ffffff" />
        <spotLight position={[0, 8, 0]} angle={0.4} intensity={0.5} color="#c4b5fd" />

        {/* Stars - very subtle */}
        <Stars
          radius={60}
          depth={40}
          count={1200}
          factor={1.2}
          saturation={0.3}
          fade
          speed={0.3}
        />

        {/* Particles */}
        <Particles />

        {/* Ambient geometry */}
        <AmbientRing />

        {/* Hero objects */}
        <GlassTorus position={[3.2, 0.6, -1]} rotation={[0.4, 0.2, 0]} scale={0.9} />
        <GlassSphere position={[-3, -0.5, -0.5]} scale={0.7} />
        <WireOcta position={[2.5, -2.2, 0.5]} />
        <WireOcta position={[-2.8, 1.8, -1]} />

        {/* Secondary ambient objects */}
        <Float speed={1.2} floatIntensity={0.6}>
          <mesh position={[-1.8, -2.8, -2]} rotation={[0.3, 0.5, 0.1]}>
            <icosahedronGeometry args={[0.5, 0]} />
            <meshBasicMaterial color="#7c6fff" wireframe transparent opacity={0.12} />
          </mesh>
        </Float>

        <Float speed={0.9} floatIntensity={0.4}>
          <mesh position={[3.8, 2.2, -2.5]}>
            <tetrahedronGeometry args={[0.6, 0]} />
            <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.1} />
          </mesh>
        </Float>

      </Canvas>
    </div>
  )
}
