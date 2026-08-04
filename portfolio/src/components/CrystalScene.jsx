import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment, Lightformer } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

function Crystal() {
  const ref = useRef()

  useFrame((state, delta) => {
    if (!ref.current) return
    const d = Math.min(delta, 0.05)
    ref.current.rotation.y += d * 0.25
    ref.current.rotation.x += d * 0.08
    // gentle tilt toward the pointer
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, state.pointer.x * 0.35, 0.04)
    const target = 1.75 + state.pointer.y * 0.08
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, target, 0.05))
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.4}>
      <mesh ref={ref} scale={1.75}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          samples={7}
          resolution={256}
          transmission={1}
          thickness={1.3}
          roughness={0.04}
          ior={1.55}
          chromaticAberration={0.7}
          anisotropy={0.35}
          distortion={0.35}
          distortionScale={0.4}
          temporalDistortion={0.18}
          clearcoat={1}
          attenuationColor="#5eead4"
          attenuationDistance={2.4}
          color="#d7fff7"
          background={new THREE.Color('#050708')}
        />
      </mesh>
    </Float>
  )
}

function Lights() {
  return (
    <Environment resolution={128}>
      <group rotation={[0, 0, 1]}>
        <Lightformer form="circle" intensity={4} color="#2dd4bf" position={[0, 3, -3]} scale={5} />
        <Lightformer form="circle" intensity={3} color="#e879f9" position={[-4, -1, -2]} scale={3.5} />
        <Lightformer form="circle" intensity={3} color="#34d399" position={[4, -1, -1]} scale={3.5} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 0, 5]} scale={6} />
      </group>
    </Environment>
  )
}

export default function CrystalScene() {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 6], fov: 34 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.5} />
      <Suspense fallback={null}>
        <Crystal />
        <Lights />
      </Suspense>
      <EffectComposer disableNormalPass>
        <Bloom mipmapBlur luminanceThreshold={0.55} intensity={0.55} radius={0.7} />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0016, 0.0016]}
          radialModulation={false}
        />
        <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.35} />
      </EffectComposer>
    </Canvas>
  )
}
