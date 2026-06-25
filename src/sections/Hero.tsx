import React, { useEffect, useRef } from 'react';
import { Mascot } from '../components/Mascot';
import { sound } from '../components/SoundManager';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToSection }) => {
  const dustCanvasRef = useRef<HTMLCanvasElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Canvas dust particles simulation
    const canvas = dustCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{ x: number; y: number; r: number; d: number; speed: number }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const particleCount = Math.floor(window.innerWidth / 15);
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2.5 + 0.5,
          d: Math.random() * particleCount,
          speed: Math.random() * 0.4 + 0.1,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(58, 36, 24, 0.15)'; // warm dust color
      
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
        ctx.fill();

        // float upwards and sideways
        p.y -= p.speed;
        p.x += Math.sin(p.d / 20) * 0.2;
        p.d += 0.05;

        // reset when off-screen
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
      });
      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      id="hero-section"
      className="notebook-paper"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Sunlight Ray Beam Sweeps */}
      <div
        ref={raysRef}
        className="sunlight-rays"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 10% 10%, rgba(212, 175, 55, 0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Floating Dust Particles Canvas */}
      <canvas
        ref={dustCanvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Header / Brand details */}
      <div
        style={{
          position: 'absolute',
          top: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          maxWidth: '1200px',
          padding: '0 20px',
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <h1 
          style={{ 
            fontFamily: 'var(--font-serif)', 
            fontSize: '1.4rem', 
            fontWeight: 800, 
            color: 'var(--color-espresso)',
            letterSpacing: '1px'
          }}
        >
          CAFE
        </h1>
        {/* Location Stamp */}
        <div 
          style={{ 
            fontFamily: 'var(--font-hand)', 
            fontSize: '1.8rem', 
            color: 'var(--color-gold)', 
            transform: 'rotate(-4deg)' 
          }}
        >
          📍 Faridabad, India
        </div>
      </div>

      {/* Main Hero Contents */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 5,
          maxWidth: '850px',
          position: 'relative',
        }}
      >
        {/* Playful crayon scribble tape behind top greeting */}
        <div
          style={{
            position: 'absolute',
            top: '-70px',
            left: '50%',
            transform: 'translateX(-50%) rotate(-3deg)',
            fontFamily: 'var(--font-hand)',
            fontSize: '2.5rem',
            color: 'var(--color-espresso)',
            backgroundColor: 'var(--color-sand)',
            padding: '4px 20px',
            borderRadius: '4px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
            border: '1.5px dashed var(--color-espresso)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Mascot emotion="greeting" floating={false} scale={0.4} />
          Hello Coffee Lover!
        </div>

        {/* Large Editorial Headline (Bold, sophisticated sans-serif) */}
        <h2
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(2.5rem, 6.8vw, 5.5rem)',
            color: 'var(--color-espresso)',
            lineHeight: 0.95,
            fontWeight: 900,
            marginBottom: '20px',
            letterSpacing: '-1.5px',
            textTransform: 'uppercase',
          }}
        >
          COFFEE, PLATES & <br />
          <span className="highlight-text-red wiggle-hover">GOOD</span> <br />
          CONVERSATIONS
        </h2>

        {/* Crayon scribbles / Arrow decor */}
        <svg
          viewBox="0 0 100 50"
          style={{
            width: '80px',
            height: '40px',
            fill: 'none',
            stroke: 'var(--color-red)',
            strokeWidth: 3.5,
            strokeLinecap: 'round',
            transform: 'rotate(-10deg) translateY(-10px)',
            marginBottom: '15px',
          }}
        >
          {/* Handwritten curly arrow pointing down */}
          <path d="M 10,10 C 35,5 65,15 70,30 Q 72,35 60,35 Q 50,35 60,45" />
        </svg>

        {/* Subheading */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(1.1rem, 2.3vw, 1.35rem)',
            color: 'var(--color-espresso)',
            opacity: 0.85,
            maxWidth: '620px',
            marginBottom: '40px',
            fontWeight: 600,
            lineHeight: 1.4,
          }}
        >
          Faridabad's ultimate destination for specialty coffee, sourdough pizzas, double smash burgers, fresh pasta, and cozy moments.
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => {
              sound.playSFX('pour');
              onScrollToSection('menu-section');
            }}
            className="custom-btn wiggle-hover"
          >
            🍕 Explore Menu
          </button>
          
          <button
            onClick={() => {
              sound.playSFX('tear');
              onScrollToSection('space-section');
            }}
            className="custom-btn custom-btn-secondary wiggle-hover"
          >
            📸 Visit Space
          </button>
        </div>
      </div>

      {/* Coffee cup illustration in bottom corner with mascot pointing */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '5%',
          display: 'flex',
          alignItems: 'flex-end',
          gap: '10px',
          zIndex: 10,
        }}
      >
        <Mascot emotion="pizza" scale={0.8} floating={true} />
        
        {/* Animated Speech Bubble */}
        <div
          className="wiggle-always"
          style={{
            background: 'white',
            border: '2.5px solid var(--color-espresso)',
            padding: '10px 18px',
            borderRadius: '16px',
            fontFamily: 'var(--font-hand)',
            fontSize: '1.6rem',
            color: 'var(--color-espresso)',
            boxShadow: '4px 4px 0px var(--color-espresso)',
            transform: 'rotate(-4deg) translateY(-30px)',
            maxWidth: '180px',
            lineHeight: 1.1,
            fontWeight: 'bold',
          }}
        >
          Wait till you smell the sourdough pizza! 🍕✨
        </div>
      </div>

      {/* Styled Sunlight animation */}
      <style>{`
        .sunlight-rays {
          animation: sweep-rays 12s ease-in-out infinite alternate;
        }
        @keyframes sweep-rays {
          0% { background: radial-gradient(circle at 10% 10%, rgba(212, 175, 55, 0.09) 0%, transparent 60%); }
          100% { background: radial-gradient(circle at 25% 15%, rgba(212, 175, 55, 0.05) 0%, transparent 50%); }
        }
      `}</style>
    </section>
  );
};
