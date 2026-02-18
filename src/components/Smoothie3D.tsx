"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, PerspectiveCamera, OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function SmoothieCup() {
    const meshRef = useRef<THREE.Mesh>(null);

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            {/* Cup Body - High-end Glassmorphism */}
            <mesh ref={meshRef}>
                <cylinderGeometry args={[1, 0.7, 3, 32]} />
                <MeshDistortMaterial
                    color="#ffffff"
                    speed={2}
                    distort={0.1}
                    radius={1}
                    transmission={0.9}
                    roughness={0.1}
                    thickness={0.5}
                    ior={1.5}
                />
            </mesh>

            {/* Content (Smoothie Liquid) */}
            <mesh position={[0, -0.2, 0]}>
                <cylinderGeometry args={[0.92, 0.65, 2.6, 32]} />
                <MeshDistortMaterial
                    color="#f43f5e" // Rose/Pink Smoothie color
                    speed={3}
                    distort={0.2}
                    radius={1}
                    roughness={0.2}
                />
            </mesh>

            {/* Straw */}
            <mesh position={[0.4, 1.5, 0]} rotation={[0, 0, Math.PI / 10]}>
                <cylinderGeometry args={[0.08, 0.08, 1.5, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={0.3} />
            </mesh>
        </Float>
    );
}

export function Smoothie3D() {
    return (
        <div className="w-full h-[500px] cursor-grab active:cursor-grabbing">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f43f5e" />

                <React.Suspense fallback={null}>
                    <SmoothieCup />
                    <Environment preset="city" />
                    <ContactShadows
                        position={[0, -2, 0]}
                        opacity={0.4}
                        scale={10}
                        blur={2.5}
                        far={4}
                    />
                </React.Suspense>

                <OrbitControls
                    enableZoom={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    minPolarAngle={Math.PI / 3}
                    maxPolarAngle={Math.PI / 1.5}
                />
            </Canvas>
        </div>
    );
}
