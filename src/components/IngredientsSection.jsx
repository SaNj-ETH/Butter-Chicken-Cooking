import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Droplet, UtensilsCrossed } from 'lucide-react';

const ingredients = [
    { id: 1, name: 'Chicken', qty: '500g', icon: UtensilsCrossed, color: '#f4a460' },
    { id: 2, name: 'Tomatoes', qty: '4 large', icon: Flame, color: '#ff0000' },
    { id: 3, name: 'Cream', qty: '1 cup', icon: Droplet, color: '#fffacd' },
    { id: 4, name: 'Butter', qty: '3 tbsp', icon: Droplet, color: '#ffd700' },
    { id: 5, name: 'Garam Masala', qty: '2 tsp', icon: Flame, color: '#8b4513' },
    { id: 6, name: 'Kashmiri Red Chili', qty: '1 tbsp', icon: Flame, color: '#dc143c' },
    { id: 7, name: 'Ginger-Garlic Paste', qty: '2 tbsp', icon: Droplet, color: '#f5deb3' },
    { id: 8, name: 'Yogurt', qty: '½ cup', icon: Droplet, color: '#fff' },
];

export default function IngredientsSection() {
    const [selectedIngredient, setSelectedIngredient] = useState(null);

    return (
        <section className="scroll-section" style={{ padding: '100px 20px', background: 'linear-gradient(180deg, #1a0a05 0%, #0a0a0a 100%)' }}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}
            >
                <h2 style={{
                    fontSize: 'clamp(2rem, 5vw, 4rem)',
                    fontFamily: 'var(--font-display)',
                    marginBottom: '20px',
                    background: 'linear-gradient(135deg, #fff 0%, #ff6b35 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Sacred Ingredients
                </h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '60px', fontSize: '1.1rem' }}>
                    Click each ingredient to reveal its essence
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '24px',
                    marginBottom: '40px'
                }}>
                    {ingredients.map((ingredient, index) => (
                        <motion.div
                            key={ingredient.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            onClick={() => setSelectedIngredient(ingredient)}
                            className="glass-panel"
                            style={{
                                cursor: 'pointer',
                                padding: '30px 20px',
                                textAlign: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <div style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                background: `linear-gradient(135deg, ${ingredient.color}33, ${ingredient.color}66)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 16px',
                                boxShadow: `0 0 30px ${ingredient.color}44`
                            }}>
                                <ingredient.icon size={36} color={ingredient.color} />
                            </div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{ingredient.name}</h3>
                            <p style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{ingredient.qty}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Ingredient Detail Modal */}
            <AnimatePresence>
                {selectedIngredient && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedIngredient(null)}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0,0,0,0.8)',
                            backdropFilter: 'blur(10px)',
                            zIndex: 100,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '20px'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            onClick={(e) => e.stopPropagation()}
                            className="glass-panel glow"
                            style={{
                                maxWidth: '400px',
                                width: '100%',
                                textAlign: 'center',
                                padding: '40px'
                            }}
                        >
                            <div style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                background: `linear-gradient(135deg, ${selectedIngredient.color}33, ${selectedIngredient.color}66)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 24px',
                                boxShadow: `0 0 40px ${selectedIngredient.color}88`,
                                animation: 'pulse 2s ease-in-out infinite'
                            }}>
                                <selectedIngredient.icon size={48} color={selectedIngredient.color} />
                            </div>
                            <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>{selectedIngredient.name}</h2>
                            <p style={{ fontSize: '1.5rem', color: 'var(--color-accent)', marginBottom: '20px', fontWeight: 600 }}>
                                {selectedIngredient.qty}
                            </p>
                            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                                Essential component bringing <span style={{ color: selectedIngredient.color, fontWeight: 600 }}>authentic flavor</span> to your butter chicken.
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
        </section>
    );
}
