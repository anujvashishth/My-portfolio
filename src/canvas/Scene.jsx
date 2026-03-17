import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Sphere, OrbitControls } from '@react-three/drei';

const AnimatedBox = () => {
    const mesh = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        mesh.current.rotation.x = Math.sin(time / 2);
        mesh.current.rotation.y = Math.cos(time / 3);
    });

    return (
        <mesh ref={mesh} scale={1.5}>
            <octahedronGeometry args={[1, 0]} />
            <MeshDistortMaterial
                color="#7000ff"
                speed={3}
                distort={0.4}
                radius={1}
            />
        </mesh>
    );
};

const BackgroundParticles = () => {
    const points = useRef();

    useFrame((state) => {
        points.current.rotation.y += 0.001;
        points.current.rotation.x += 0.0005;
    });

    return (
        <points ref={points}>
            <sphereGeometry args={[10, 64, 64]} />
            <pointsMaterial
                size={0.02}
                color="#00d4ff"
                transparent
                opacity={0.5}
                sizeAttenuation
            />
        </points>
    );
};

const Scene = () => {
    return (
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00d4ff" />

            <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
                <AnimatedBox />
            </Float>

            <BackgroundParticles />
            <OrbitControls enableZoom={false} />
        </Canvas>
    );
};

export default Scene;
