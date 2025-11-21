import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshWobbleMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

export function ButterChickenBowl() {
    const bowlRef = useRef();
    const steamRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (bowlRef.current) {
            bowlRef.current.rotation.y = t * 0.2;
        }
        if (steamRef.current) {
            steamRef.current.position.y = Math.sin(t) * 0.1 + 2;
            steamRef.current.material.opacity = 0.3 + Math.sin(t * 2) * 0.2;
        }
    });

    return (
        <group>
            {/* Bowl/Handi */}
            <mesh ref={bowlRef} position={[0, 0, 0]} castShadow>
                <cylinderGeometry args={[1.2, 0.9, 1, 32]} />
                <meshStandardMaterial
                    color="#CD7F32"
                    metalness={0.9}
                    roughness={0.2}
                    envMapIntensity={1}
                />
            </mesh>

            {/* Butter Chicken inside */}
            <mesh position={[0, 0.3, 0]}>
                <Sphere args={[1, 32, 32]}>
                    <MeshWobbleMaterial
                        color="#ff6b35"
                        factor={0.3}
                        speed={2}
                        roughness={0.4}
                        metalness={0.1}
                    />
                </Sphere>
            </mesh>

            {/* Steam effect */}
            <mesh ref={steamRef} position={[0, 2, 0]}>
                <sphereGeometry args={[0.5, 16, 16]} />
                <meshBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={0.3}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
        </group>
    );
}

export function OrbitingIngredient({ position, color, label, radius = 4, speed = 1 }) {
    const ref = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime() * speed;
        ref.current.position.x = Math.cos(t) * radius;
        ref.current.position.z = Math.sin(t) * radius;
        ref.current.rotation.y += 0.01;
    });

    return (
        <mesh ref={ref} position={position} castShadow>
            <sphereGeometry args={[0.4, 32, 32]} />
            <meshStandardMaterial
                color={color}
                roughness={0.3}
                metalness={0.2}
                emissive={color}
                emissiveIntensity={0.2}
            />
        </mesh>
    );
}
