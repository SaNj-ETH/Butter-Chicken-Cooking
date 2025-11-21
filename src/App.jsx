import React from 'react';
import HeroSection from './components/HeroSection';
import IngredientsSection from './components/IngredientsSection';
import StepsSection from './components/StepsSection';
import './index.css';

function App() {
  return (
    <div style={{ width: '100%', overflowX: 'hidden' }}>
      <HeroSection />
      <IngredientsSection />
      <StepsSection />

      {/* Footer */}
      <footer style={{
        background: '#0a0a0a',
        padding: '60px 20px',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '12px' }}>
          Crafted with love & spices
        </p>
        <p style={{ color: 'var(--color-accent)', fontSize: '2rem' }}>🍛</p>
      </footer>
    </div>
  );
}

export default App;
