import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Loader } from './components/Loader';
import { SoundManager, sound } from './components/SoundManager';
import { CustomCursor } from './components/CustomCursor';
import { MiniGame } from './components/MiniGame';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Signature } from './sections/Signature';
import { Menu } from './sections/Menu';
import { Gallery } from './sections/Gallery';
import { Reviews } from './sections/Reviews';
import { OrderPage } from './sections/OrderPage';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [showGame, setShowGame] = useState(false);
  const [view, setView] = useState<'home' | 'order'>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [isNightMode, setIsNightMode] = useState(() => {
    const hour = new Date().getHours();
    return hour >= 22 || hour < 6; // Night mode after 10 PM
  });

  // Smooth Inertia Scroll (Lenis)
  useEffect(() => {
    if (loading || view === 'order') return; // Disable Lenis on simple order form pages to avoid scrolling lag

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
    };
  }, [loading, view]);

  // Night Mode state sync with document body class
  useEffect(() => {
    if (isNightMode) {
      document.body.classList.add('night-mode');
    } else {
      document.body.classList.remove('night-mode');
    }
  }, [isNightMode]);

  // Konami Code sequence listener (↑ ↑ ↓ ↓ ← → ← → B A)
  useEffect(() => {
    const konamiSequence = [
      'ArrowUp', 'ArrowUp', 
      'ArrowDown', 'ArrowDown', 
      'ArrowLeft', 'ArrowRight', 
      'ArrowLeft', 'ArrowRight', 
      'b', 'a'
    ];
    let sequenceIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiSequence[sequenceIndex]) {
        sequenceIndex++;
        if (sequenceIndex === konamiSequence.length) {
          setShowGame(true);
          sequenceIndex = 0;
        }
      } else {
        sequenceIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Smooth scroll helper to navigate blackboard sections
  const scrollToSection = (id: string) => {
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLoaderComplete = () => {
    setLoading(false);
  };

  return (
    <>
      {/* Noise Film Grain Overlay */}
      <div className="film-grain" />

      {/* Coffee Ring Custom Cursor */}
      <CustomCursor />

      {/* Web Audio Synthesizer Controller */}
      {!loading && <SoundManager />}

      {/* Screen Loader Sequence */}
      {loading && <Loader onComplete={handleLoaderComplete} />}

      {/* Main Page Content */}
      {!loading && (
        <div style={{ position: 'relative', width: '100%' }}>
          
          {/* Hanging Crayon Light Bulb (Cozy Night Mode Toggle Switch) */}
          <button
            onClick={() => {
              sound.playSFX('click');
              setIsNightMode(prev => !prev);
            }}
            className="wiggle-always interactive"
            title="Toggle Cozy Cafe Lamps (Night Mode)"
            style={{
              position: 'fixed',
              top: 0,
              left: '85%',
              width: '45px',
              height: '80px',
              backgroundColor: 'transparent',
              border: 'none',
              zIndex: 900,
              cursor: 'none',
              transformOrigin: 'top center',
              animation: 'swing-bulb 4s ease-in-out infinite alternate',
              outline: 'none',
            }}
          >
            {/* Hanging Cord */}
            <line x1="22.5" y1="0" x2="22.5" y2="40" stroke="var(--color-espresso)" strokeWidth="2.5" />
            
            {/* Glass Bulb SVG */}
            <svg 
              viewBox="0 0 40 40" 
              x="2.5" 
              y="38" 
              width="40" 
              height="40"
              style={{ overflow: 'visible' }}
            >
              {/* Glow filter behind bulb if night mode is on */}
              {isNightMode && (
                <circle cx="20" cy="20" r="16" fill="rgba(255, 215, 0, 0.45)" style={{ filter: 'blur(5px)' }} />
              )}
              {/* Metal socket base */}
              <rect x="15" y="0" width="10" height="8" rx="1.5" fill="var(--color-espresso)" />
              {/* Glass base outline */}
              <path 
                d="M 12,8 C 12,8 5,14 5,22 C 5,30 11,36 20,36 C 29,36 35,30 35,22 C 35,14 28,8 28,8 Z" 
                fill={isNightMode ? 'var(--color-gold)' : 'rgba(250, 248, 245, 0.85)'} 
                stroke="var(--color-espresso)" 
                strokeWidth="2.5"
              />
              {/* Filament wire inside */}
              <path d="M 17,14 L 20,10 L 23,14" fill="none" stroke="var(--color-espresso)" strokeWidth="1.5" />
            </svg>
          </button>

          {/* Floating Paper Scrap Header Navigation */}
          <header
            className="polaroid wiggle-always"
            style={{
              position: 'fixed',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%) rotate(-1deg)',
              zIndex: 800,
              padding: '8px 18px',
              borderRadius: '4px',
              boxShadow: '0 8px 24px rgba(58, 36, 24, 0.08)',
              border: '2px solid var(--color-espresso)',
              backgroundColor: 'var(--color-cream)',
            }}
          >
            {/* Masking tape details */}
            <div className="tape" style={{ top: '-12px', left: '10%', width: '50px', height: '18px' }} />
            <div className="tape" style={{ top: '-12px', right: '10%', width: '50px', height: '18px', transform: 'rotate(5deg)' }} />

            <nav
              style={{
                display: 'flex',
                gap: '18px',
                alignItems: 'center',
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: '0.8rem',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              <button 
                onClick={() => scrollToSection('hero-section')} 
                style={{ background: 'none', border: 'none', color: 'var(--color-espresso)', cursor: 'none', fontWeight: 800 }}
              >
                Cafe
              </button>
              <span style={{ color: 'var(--color-beige)' }}>•</span>
              <button 
                onClick={() => scrollToSection('about-section')} 
                style={{ background: 'none', border: 'none', color: 'var(--color-espresso)', cursor: 'none', fontWeight: 800 }}
              >
                Journey
              </button>
              <span style={{ color: 'var(--color-beige)' }}>•</span>
              <button 
                onClick={() => scrollToSection('signature-section')} 
                style={{ background: 'none', border: 'none', color: 'var(--color-espresso)', cursor: 'none', fontWeight: 800 }}
              >
                Signature
              </button>
              <span style={{ color: 'var(--color-beige)' }}>•</span>
              <button 
                onClick={() => scrollToSection('menu-section')} 
                style={{ background: 'none', border: 'none', color: 'var(--color-espresso)', cursor: 'none', fontWeight: 800 }}
              >
                Menu
              </button>
              <span style={{ color: 'var(--color-beige)' }}>•</span>
              <button 
                onClick={() => setView('order')} 
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: view === 'order' ? 'var(--color-red)' : 'var(--color-espresso)', 
                  cursor: 'none', 
                  fontWeight: 900,
                  textDecoration: view === 'order' ? 'underline' : 'none'
                }}
              >
                🛍️ Order
              </button>
            </nav>
          </header>

          {/* Quick Bean Game Arcade Button in Bottom Corner */}
          <button
            onClick={() => {
              sound.playSFX('click');
              setShowGame(true);
            }}
            className="custom-btn wiggle-hover"
            style={{
              position: 'fixed',
              bottom: '25px',
              left: '25px',
              zIndex: 800,
              padding: '12px 20px',
              fontSize: '0.8rem',
              transform: 'rotate(-3deg)',
              boxShadow: '4px 4px 0 var(--color-espresso)',
            }}
          >
            🕹️ Play Arcade
          </button>

          {/* Render Active View */}
          {view === 'home' ? (
            <>
              <Hero onScrollToSection={scrollToSection} />
              <About />
              <Signature />
              <Menu onOrderProduct={(id) => {
                setSelectedProductId(id);
                setView('order');
              }} />
              <Gallery />
              <Reviews />
            </>
          ) : (
            <OrderPage
              initialProductId={selectedProductId}
              onBackToHome={() => {
                setView('home');
                setSelectedProductId(null);
              }}
            />
          )}

          {/* Footer Notebook Paper Scrap */}
          <footer
            className="lined-paper"
            style={{
              padding: '60px 40px 100px 40px',
              textAlign: 'center',
              borderTop: '2px solid var(--color-espresso)',
              color: 'var(--color-espresso)',
            }}
          >
            <div className="rip-edge-top" />
            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.8rem', fontWeight: 900, textTransform: 'uppercase' }}>
              CAFE
            </h3>
            <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.8rem', color: 'var(--color-gold)', margin: '5px 0', fontWeight: 'bold' }}>
              Faridabad, India
            </p>
            <p style={{ fontSize: '0.85rem', opacity: 0.7, marginTop: '20px', fontWeight: 600 }}>
              © 2026 CAFE. Handcrafted for Good Conversations.
            </p>
            <p style={{ fontSize: '0.75rem', opacity: 0.5, marginTop: '10px' }}>
              Try entering the retro Konami Code on your keyboard! (↑ ↑ ↓ ↓ ← → ← → B A)
            </p>
          </footer>
        </div>
      )}

      {/* Full-screen Bean-Catcher Retro Cabinet Mini-Game */}
      {showGame && <MiniGame onClose={() => setShowGame(false)} />}

      {/* Styled hanging swing light animation */}
      <style>{`
        @keyframes swing-bulb {
          0% { transform: rotate(-5deg); }
          100% { transform: rotate(5deg); }
        }
      `}</style>
    </>
  );
};
export default App;
