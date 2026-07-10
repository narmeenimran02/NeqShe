"use client"

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { Environment, Html, PresentationControls, useGLTF, useProgress } from "@react-three/drei"

function Loader() {
  const { progress } = useProgress()

  return (
    <Html center>
      <div className="rounded-2xl border border-border bg-card/90 px-4 py-3 text-center text-sm text-foreground shadow-lg">
        Loading model… {progress.toFixed(0)}%
      </div>
    </Html>
  )
}

function BackgroundModel() {
  const gltf = useGLTF("/background.glb")
  return <primitive object={gltf.scene} position={[0, 0, 0]} scale={1} />
}

function TumblerModel() {
  const gltf = useGLTF("/tumbler.glb")
  return <primitive object={gltf.scene} position={[0, 0, 0]} scale={0.92} />
}

type TumblerGlbViewerProps = {
  cameraDistance?: number
}

export function TumblerGlbViewer({ cameraDistance = 2.6 }: TumblerGlbViewerProps) {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0.95, cameraDistance], fov: 35 }}>
        <ambientLight intensity={0.6} />
        <directionalLight castShadow position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-3, 1, -2]} intensity={0.8} />
        <Suspense fallback={<Loader />}>
          <BackgroundModel />
          <PresentationControls
            global={true}
            cursor={true}
            snap={true}
            speed={1.5}
            azimuth={[-Infinity, Infinity]}
            polar={[0, 0]}
          >
            <TumblerModel />
          </PresentationControls>
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  )
}
