import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChefHat, Flame, Timer, Sparkles } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Marinate the Chicken',
        description: 'Mix chicken with yogurt, ginger-garlic paste, and spices. Let it rest for 2 hours.',
        time: '2 hours',
        icon: ChefHat,
        color: '#ff6b35'
    },
    {
        id: 2,
        title: 'Cook the Tandoori Chicken',
        description: 'Grill or bake the marinated chicken until golden and slightly charred.',
        time: '20 mins',
        icon: Flame,
        color: '#dc143c'
    },
    {
        id: 3,
        title: 'Prepare the Tomato Gravy',
        description: 'Blend tomatoes, cook with butter, and add cream for silky texture.',
        time: '15 mins',
        icon: Timer,
        color: '#ff0000'
    },
    {
        id: 4,
        title: 'Combine & Simmer',
        description: 'Add cooked chicken to the gravy, let it simmer and absorb the flavors.',
        time: '10 mins',
        icon: Sparkles,
        color: '#d4af37'
    }
];

export default function StepsSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    return (
        <section ref={containerRef} style={{ padding: '100px 0', background: '#0a0a0a', overflow: 'hidden' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 20px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '80px' }}
                >
                    <h2 style={{
                        fontSize: 'clamp(2rem, 5vw, 4rem)',
                        fontFamily: 'var(--font-display)',
                        marginBottom: '20px',
                        background: 'linear-gradient(135deg, #fff 0%, #ff6b35 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        The Sacred Process
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem' }}>
                        Follow these steps to perfection
                    </p>
                </motion.div>

                <div style={{ position: 'relative' }}>
                    {/* Timeline connector */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: 0,
                        bottom: 0,
                        width: '2px',
                        background: 'linear-gradient(180deg, transparent 0%, var(--color-accent) 50%, transparent 100%)',
                        transform: 'translateX(-50%)',
                        display: 'none'
                    }} className="timeline-line" />

                    {steps.map((step, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-100px' }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                style={{
                                    marginBottom: '60px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '40px',
                                    flexDirection: isEven ? 'row' : 'row-reverse',
                                }}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.05, rotate: isEven ? 2 : -2 }}
                                    className="glass-panel"
                                    style={{
                                        flex: 1,
                                        padding: '40px',
                                        borderLeft: `4px solid ${step.color}`,
                                        boxShadow: `0 10px 40px ${step.color}22`
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '20px' }}>
                                        <div style={{
                                            width: '64px',
                                            height: '64px',
                                            borderRadius: '50%',
                                            background: `linear-gradient(135deg, ${step.color}33, ${step.color}66)`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: `0 0 30px ${step.color}66`
                                        }}>
                                            <step.icon size={32} color={step.color} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--color-accent)', marginBottom: '4px' }}>
                                                Step {step.id}
                                            </div>
                                            <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>
                                                {step.title}
                                            </h3>
                                        </div>
                                    </div>
                                    <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                                        {step.description}
                                    </p>
                                    <div style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        background: `${step.color}22`,
                                        padding: '8px 16px',
                                        borderRadius: '20px',
                                        color: step.color,
                                        fontSize: '0.9rem',
                                        fontWeight: 500
                                    }}>
                                        <Timer size={16} />
                                        {step.time}
                                    </div>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <style>{`
        @media (min-width: 768px) {
          .timeline-line {
            display: block !important;
          }
        }
      `}</style>
        </section>
    );
}
