import React, { useState } from 'react';
import { Mascot } from '../components/Mascot';
import { sound } from '../components/SoundManager';

interface Review {
  id: number;
  name: string;
  comment: string;
  rating: number;
  style: React.CSSProperties;
  rotation: string;
  paperType: 'napkin' | 'lined' | 'stain';
}

export const Reviews: React.FC = () => {
  const [mascotState, setMascotState] = useState<'greeting' | 'dancing' | 'reading'>('reading');

  const handleReviewClick = () => {
    sound.playSFX('bean');
    setMascotState('dancing');
    
    // Reset to reading after dance
    setTimeout(() => {
      setMascotState('reading');
    }, 2000);
  };

  const reviews: Review[] = [
    {
      id: 1,
      name: 'Rohan Sharma',
      comment: '“CAFE is my absolute favorite place to work in Faridabad. The Cloud Macchiato is literally out of this world, and the staff feels like family!”',
      rating: 5,
      rotation: '-3deg',
      paperType: 'lined',
      style: {
        maxWidth: '380px',
        transform: 'rotate(-3deg)',
        alignSelf: 'flex-start',
      }
    },
    {
      id: 2,
      name: 'Aanya Mehta',
      comment: '“The vibe here is unmatched. It feels like a cozy, artisan scrapbook. Love the plants, the playlists, and their avocado sourdough is a must-try!”',
      rating: 5,
      rotation: '2deg',
      paperType: 'napkin',
      style: {
        maxWidth: '380px',
        transform: 'rotate(2deg)',
        alignSelf: 'center',
        background: '#FAF6EF',
        border: '1.5px dashed var(--color-espresso)',
      }
    },
    {
      id: 3,
      name: 'Kabir Verma',
      comment: '“Incredible coffee. You can tell they weigh every gram and take brewing seriously. Faridabad finally has a world-class specialty coffee house!”',
      rating: 5,
      rotation: '-1deg',
      paperType: 'stain',
      style: {
        maxWidth: '380px',
        transform: 'rotate(-1deg)',
        alignSelf: 'flex-end',
      }
    }
  ];

  return (
    <section
      id="reviews-section"
      className="lined-paper"
      style={{
        width: '100%',
        minHeight: '100vh',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div className="rip-edge-top" />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-espresso)', fontSize: '2.8rem', fontWeight: 800 }}>
          Why People Love Us
        </h2>
        <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.8rem', color: 'var(--color-gold)', transform: 'rotate(-2deg)' }}>
          Click a note to make the bean dance!
        </p>
      </div>

      {/* Review Notes Grid */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
          width: '100%',
          maxWidth: '850px',
          position: 'relative',
          paddingBottom: '140px',
        }}
      >
        {reviews.map((rev) => (
          <div
            key={rev.id}
            onClick={handleReviewClick}
            className="polaroid interactive wiggle-hover"
            style={{
              ...rev.style,
              padding: '24px',
              cursor: 'none',
              position: 'relative',
              '--r': rev.rotation,
            } as any}
          >
            {/* Tape holding the scrap */}
            <div className="tape" style={{ top: '-15px', left: '20%' }} />

            {/* Coffee stain on some papers */}
            {rev.paperType === 'stain' && (
              <div
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  width: '50px',
                  height: '50px',
                  opacity: 0.15,
                  mixBlendMode: 'multiply',
                  pointerEvents: 'none',
                }}
              >
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--color-espresso)" strokeWidth="6" />
                </svg>
              </div>
            )}

            {/* Star Ratings */}
            <div style={{ color: 'var(--color-gold)', fontSize: '1.2rem', marginBottom: '10px' }}>
              {'★'.repeat(rev.rating)}
            </div>

            <p
              style={{
                fontFamily: rev.paperType === 'napkin' ? 'var(--font-hand)' : 'var(--font-sans)',
                fontSize: rev.paperType === 'napkin' ? '1.8rem' : '0.95rem',
                color: 'var(--color-espresso)',
                lineHeight: 1.4,
                marginBottom: '15px',
                fontWeight: rev.paperType === 'napkin' ? 500 : 600,
              }}
            >
              {rev.comment}
            </p>

            <span
              style={{
                fontFamily: 'var(--font-hand)',
                fontSize: '1.6rem',
                color: 'var(--color-gold)',
                display: 'block',
                textAlign: 'right',
              }}
            >
              — {rev.name}
            </span>
          </div>
        ))}

        {/* Mascot reading / dancing at the bottom */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          <Mascot emotion={mascotState} scale={1.05} floating={true} />
          
          <div
            className="polaroid wiggle-always"
            style={{
              padding: '6px 12px',
              fontFamily: 'var(--font-hand)',
              fontSize: '1.5rem',
              color: 'var(--color-espresso)',
              transform: 'rotate(2deg) translateY(-10px)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
            }}
          >
            {mascotState === 'reading' ? 'I am reading review slips... 📖' : 'Yay! Happy Dance! 🕺✨'}
          </div>
        </div>
      </div>

      <div className="rip-edge-bottom" />
    </section>
  );
};
