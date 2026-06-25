import React from 'react';
import { ThreeDDrink } from '../components/ThreeDDrink';
import { Mascot } from '../components/Mascot';

export const Signature: React.FC = () => {
  return (
    <section
      id="signature-section"
      className="notebook-paper"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 24px',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      {/* Background Coffee Ring Stain */}
      <svg
        viewBox="0 0 100 100"
        className="coffee-stain"
        style={{
          right: '5%',
          top: '15%',
          width: '280px',
          height: '280px',
          '--s': 1.2,
          '--r': '45deg',
        } as any}
      >
        <path
          d="M 50,8 A 42,42 0 1,0 92,50 C 92,45 88,44 87,48 A 37,37 0 1,1 50,13 C 54,13 55,9 50,8 Z"
          fill="var(--color-espresso)"
        />
      </svg>

      {/* Main Grid Layout */}
      <div
        style={{
          width: '100%',
          maxWidth: '1100px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '50px',
          alignItems: 'center',
        }}
      >
        {/* Left Column: Storytelling & Ingredients Card */}
        <div
          className="polaroid wiggle-always"
          style={{
            padding: '30px',
            transform: 'rotate(-1.5deg)',
            '--r': '-1.5deg',
          } as any}
        >
          {/* Tape holding recipe */}
          <div className="tape" style={{ top: '-15px', left: '20%' }} />

          <span 
            style={{ 
              fontFamily: 'var(--font-hand)', 
              fontSize: '2rem', 
              color: 'var(--color-gold)' 
            }}
          >
            Chemist's Signature
          </span>
          
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--color-espresso)',
              lineHeight: 1.05,
              fontWeight: 800,
              margin: '10px 0 20px 0',
            }}
          >
            THE CLOUD <br />
            MACCHIATO
          </h2>

          <p
            style={{
              fontSize: '0.95rem',
              lineHeight: 1.5,
              color: 'var(--color-espresso)',
              opacity: 0.85,
              marginBottom: '25px',
            }}
          >
            A triple-layer sensory experience. A base of double-ristretto specialty espresso, topped with rich, dense cold milk-foam, and drizzled with artisan gold caramel. 
          </p>

          {/* Handwritten Recipe Card list */}
          <div
            className="lined-paper"
            style={{
              padding: '15px 15px 15px 30px',
              borderRadius: '4px',
              border: '1.5px dashed var(--color-espresso)',
              transform: 'rotate(1deg)',
            }}
          >
            <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-espresso)', fontSize: '1.1rem', marginBottom: '8px' }}>
              Ingredients & Texture:
            </h4>
            <ul 
              style={{ 
                fontFamily: 'var(--font-hand)', 
                fontSize: '1.6rem', 
                color: 'var(--color-espresso)',
                listStyle: 'none',
                padding: 0
              }}
            >
              <li>📝 2 Shots Chikmagalur Arabica</li>
              <li>🥛 Aerated Cold Sweet Foam</li>
              <li>🍯 Organic Caramel Drizzle</li>
              <li>🧊 3 Solid Filtered Ice Cubes</li>
              <li>✨ Whipped Micro-Texture</li>
            </ul>
          </div>
        </div>

        {/* Right Column: ThreeD Canvas container */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* Tape decorating the 3D frame */}
          <div className="tape vertical" style={{ top: '-40px', right: '10%' }} />

          {/* 3D Beverage Canvas */}
          <ThreeDDrink />

          {/* Cheering Mascot dressed in apron (represented by the pointing/brewing theme) */}
          <div
            style={{
              position: 'absolute',
              bottom: '-120px',
              left: '10%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <Mascot emotion="pointing" scale={0.7} floating={true} />
            <div
              className="polaroid wiggle-always"
              style={{
                padding: '6px 12px',
                transform: 'rotate(-4deg)',
                fontFamily: 'var(--font-hand)',
                fontSize: '1.5rem',
                color: 'var(--color-espresso)',
              }}
            >
              Rotate the glass! 👆
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
