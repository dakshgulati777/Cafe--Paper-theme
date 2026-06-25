import React, { useState } from 'react';
import { sound } from '../components/SoundManager';
import { Mascot } from '../components/Mascot';

interface PolaroidPhoto {
  id: number;
  src: string;
  caption: string;
  rotate: string;
  xOffset: string;
  yOffset: string;
}

export const Gallery: React.FC = () => {
  const [zoomedPhoto, setZoomedPhoto] = useState<PolaroidPhoto | null>(null);
  const [showFlash, setShowFlash] = useState(false);

  const photos: PolaroidPhoto[] = [
    {
      id: 1,
      src: '/cafe_interior.png',
      caption: 'Cozy Corners 🌿',
      rotate: '-4deg',
      xOffset: '-30px',
      yOffset: '0px',
    },
    {
      id: 2,
      src: '/barista_latte_art.png',
      caption: 'Made with Love ☕',
      rotate: '3deg',
      xOffset: '0px',
      yOffset: '40px',
    },
    {
      id: 3,
      src: '/coffee_and_book.png',
      caption: 'Cozy Reads 📖',
      rotate: '-2deg',
      xOffset: '30px',
      yOffset: '-10px',
    },
  ];

  const handlePhotoClick = (photo: PolaroidPhoto) => {
    // 1. Play camera shutter sound
    sound.playSFX('click');
    
    // 2. Trigger white camera flash overlay
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 200);

    // 3. Set the zoomed photo
    setZoomedPhoto(photo);
  };

  const handleCloseZoom = () => {
    sound.playSFX('tear'); // paper rustle sound
    setZoomedPhoto(null);
  };

  return (
    <section
      id="space-section"
      className="notebook-paper"
      style={{
        width: '100%',
        minHeight: '100vh',
        padding: '100px 24px',
        position: 'relative',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Coffee Stain Splatter */}
      <svg
        viewBox="0 0 100 100"
        className="coffee-stain"
        style={{
          left: '5%',
          bottom: '10%',
          width: '200px',
          height: '200px',
          '--s': 0.9,
          '--r': '120deg',
        } as any}
      >
        <path
          d="M 50,50 C 40,45 35,30 45,25 C 55,20 62,35 60,42 C 72,40 85,48 75,55 C 65,62 55,80 48,70 C 40,60 30,55 50,50 Z"
          fill="var(--color-espresso)"
        />
      </svg>

      {/* Camera Shutter Flash Overlay */}
      {showFlash && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#ffffff',
            opacity: 1,
            zIndex: 9999,
            pointerEvents: 'none',
            transition: 'opacity 0.2s ease-out',
          }}
        />
      )}

      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '80px', zIndex: 5 }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-espresso)', fontSize: '2.8rem', fontWeight: 800 }}>
          Cozy Corners & Crafts
        </h2>
        <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.8rem', color: 'var(--color-gold)', transform: 'rotate(-3deg)' }}>
          Click a photo to take a closer snapshot!
        </p>
      </div>

      {/* Scattered Scrapbook Gallery Layout */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '40px',
          width: '100%',
          maxWidth: '1200px',
          zIndex: 5,
        }}
      >
        {photos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => handlePhotoClick(photo)}
            className="polaroid wiggle-hover"
            style={{
              '--r': photo.rotate,
              '--x': photo.xOffset,
              '--y': photo.yOffset,
              width: '280px',
              cursor: 'none',
            } as any}
          >
            {/* Masking tape on top */}
            <div 
              className="tape" 
              style={{ 
                top: '-15px', 
                left: '50%', 
                transform: 'translateX(-50%) rotate(2deg)',
                width: '80px',
                height: '25px',
              }} 
            />

            <img
              src={photo.src}
              alt={photo.caption}
              className="polaroid-img"
            />
            
            <div className="polaroid-caption">
              {photo.caption}
            </div>
          </div>
        ))}
      </div>

      {/* Selfie mascot in the corner */}
      <div
        style={{
          position: 'absolute',
          bottom: '30px',
          left: '5%',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          zIndex: 10,
        }}
      >
        <Mascot emotion="greeting" scale={0.7} floating={true} />
        <div
          className="polaroid"
          style={{
            padding: '5px 12px',
            transform: 'rotate(4deg)',
            fontFamily: 'var(--font-hand)',
            fontSize: '1.5rem',
            color: 'var(--color-espresso)',
          }}
        >
          Pose for a selfie! 📸
        </div>
      </div>

      {/* Zoomed Polaroid Full-screen Overlay */}
      {zoomedPhoto && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(58, 36, 24, 0.45)',
            backdropFilter: 'blur(8px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={handleCloseZoom}
        >
          {/* Zoomed Polaroid Frame */}
          <div
            className="polaroid wiggle-always"
            style={{
              width: '90%',
              maxWidth: '480px',
              padding: '24px 24px 40px 24px',
              animation: 'zoom-in-polaroid 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards',
              backgroundColor: '#ffffff',
              boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
              cursor: 'default',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button (crayon circle scribble) */}
            <button
              onClick={handleCloseZoom}
              className="wiggle-hover"
              style={{
                position: 'absolute',
                top: '-15px',
                right: '-15px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-espresso)',
                color: 'var(--bg-warm-ivory)',
                border: '2px solid var(--color-espresso)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 900,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
              }}
            >
              ✕
            </button>

            {/* Polaroid image */}
            <img
              src={zoomedPhoto.src}
              alt={zoomedPhoto.caption}
              style={{
                width: '100%',
                aspectRatio: '1',
                objectFit: 'cover',
                border: '1px solid rgba(0,0,0,0.1)',
                borderRadius: '2px',
              }}
            />

            {/* Captions & cute details */}
            <div className="polaroid-caption" style={{ fontSize: '2.5rem' }}>
              {zoomedPhoto.caption}
            </div>

            {/* Handwritten stamp/comment */}
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                color: 'var(--color-espresso)',
                textAlign: 'center',
                opacity: 0.7,
                marginTop: '10px',
                fontWeight: 600,
              }}
            >
              "Faridabad Special - Cozy Atmosphere guaranteed."
            </p>
          </div>
        </div>
      )}

      {/* Styled polaroid animation */}
      <style>{`
        @keyframes zoom-in-polaroid {
          from { transform: scale(0.8) rotate(-5deg); opacity: 0; }
          to { transform: scale(1) rotate(0deg); opacity: 1; }
        }
      `}</style>
    </section>
  );
};
