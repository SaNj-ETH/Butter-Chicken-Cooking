import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, Float } from '@react-three/drei';
import { ButterChickenBowl, OrbitingIngredient } from './3D/ButterChickenScene';
import { motion } from 'framer-motion';

export default function HeroSection() {
    return (
        <section className="scroll-section" style={{ height: '100vh', position: 'relative' }}>
            {/* 3D Canvas */}
            <Canvas
                style={{ position: 'absolute', inset: 0 }}
                shadows
                gl={{ antialias: true, alpha: true }}
            >
                <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />

                <ambientLight intensity={0.3} />
                <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff6b35" />

                <Suspense fallback={null}>
                    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                        <ButterChickenBowl />
                    </Float>

                    {/* Orbiting Ingredients */}
                    <OrbitingIngredient position={[4, 0, 0]} color="#ff0000" label="Tomatoes" speed={0.5} />
                    <OrbitingIngredient position={[-4, 1, 0]} color="#fffacd" label="Cream" radius={4.5} speed={0.6} />
                    <OrbitingIngredient position={[0, 0, 4]} color="#ffd700" label="Butter" radius={4.2} speed={0.7} />
                    <OrbitingIngredient position={[3, -1, -3]} color="#ff4500" label="Spices" radius={4.8} speed={0.55} />
                    <OrbitingIngredient position={[-3, 1.5, 3]} color="#f4a460" label="Chicken" radius={5} speed={0.65} />

                    <Environment preset="sunset" />
                </Suspense>

                <OrbitControls
                    enablePan={false}
                    enableZoom={false}
                    minPolarAngle={Math.PI / 3}
                    maxPolarAngle={Math.PI / 1.8}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>

            {/* Overlay Text */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{
                    position: 'absolute',
                    top: '20%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    textAlign: 'center',
                    zIndex: 10,
                    pointerEvents: 'none'
                }}
            >
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 8vw, 6rem)',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #fef5e7 0%, #ff6b35 50%, #d4af37 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '1rem',
                    textShadow: '0 0 40px rgba(255,107,53,0.3)'
                }}>
                    Butter Chicken
                </h1>
                <p style={{
                    fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                    color: 'var(--color-cream)',
                    fontWeight: 300,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase'
                }}>
                    A Step-by-Step 3D Journey
                </p>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ opacity: { delay: 2 }, y: { repeat: Infinity, duration: 1.5 } }}
                style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    color: 'var(--color-accent)',
                    fontSize: '0.9rem',
                    textAlign: 'center'
                }}
            >
                Scroll to explore<br />
                <span style={{ fontSize: '2rem' }}>↓</span>
            </motion.div>
        </section>
    );
}
