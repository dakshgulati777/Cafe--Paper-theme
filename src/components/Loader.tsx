import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { sound } from './SoundManager';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const liquidRef = useRef<SVGPathElement | any>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const leftPaperRef = useRef<HTMLDivElement>(null);
  const rightPaperRef = useRef<HTMLDivElement>(null);
  
  const [fillPercent, setFillPercent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [canTear, setCanTear] = useState(false);

  useEffect(() => {
    // 1. Simulate the cup filling with coffee
    const fillTimeline = gsap.timeline({
      onUpdate: () => {
        if (fillTimeline.progress() > 0.1 && fillTimeline.progress() < 0.9) {
          // Play pouring sfx occasionally
          if (Math.random() > 0.95) {
            sound.playSFX('pour');
          }
        }
      },
      onComplete: () => {
        setIsLoaded(true);
        sound.playSFX('cup');
        
        // 2. Animate stamp pressing down
        gsap.to(stampRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: 'bounce.out',
          onComplete: () => {
            sound.playSFX('steam');
            setCanTear(true);
          }
        });
      }
    });

    // Animate the fill percent state
    fillTimeline.to({}, {
      duration: 1.5, // Accelerated from 3.5s to 1.5s
      onUpdate: function() {
        const progress = Math.round(this.progress() * 100);
        setFillPercent(progress);
      }
    });

    // Wave slosh effect in clip path
    gsap.to(liquidRef.current, {
      attr: { d: 'M -25,25 Q -10,22 0,25 T 25,25 L 25,50 L -25,50 Z' },
      duration: 0.4, // Speeded up sloshing
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

  }, []);

  const handleTear = () => {
    if (!canTear) return;
    
    // Play paper tearing sound
    sound.playSFX('tear');
    
    // Animate the two halves splitting apart
    gsap.timeline({
      onComplete: () => {
        onComplete();
      }
    })
    .to(leftPaperRef.current, {
      x: '-105%',
      duration: 0.7, // Snappier slide out (down from 1.2s)
      ease: 'power3.inOut'
    }, 0)
    .to(rightPaperRef.current, {
      x: '105%',
      duration: 0.7, // Snappier slide out
      ease: 'power3.inOut'
    }, 0)
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.2, // Snappier fade out
      delay: 0.5
    }, 0);
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 9999,
        display: 'flex',
        overflow: 'hidden',
        pointerEvents: 'auto',
      }}
    >
      {/* SVG wiggling filters for that Spider-Verse sketchbook style */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }} width="0" height="0">
        <defs>
          <filter id="wiggle-1">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="wiggle-2">
            <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Left Paper Half */}
      <div
        ref={leftPaperRef}
        className="notebook-paper"
        style={{
          width: '50.5%', // 0.5% overlap in center
          height: '100%',
          position: 'absolute',
          left: 0,
          top: 0,
          borderRight: 'none',
          boxShadow: '4px 0 15px rgba(0,0,0,0.1)',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          overflow: 'hidden',
          zIndex: 2,
        }}
      >
        {/* Ripped Edge on right border */}
        <svg 
          viewBox="0 0 10 100" 
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            right: '-1px',
            width: '24px',
            height: '100%',
            fill: 'var(--bg-warm-ivory)',
            filter: 'drop-shadow(-2px 0 4px rgba(0,0,0,0.08))',
            zIndex: 10,
            transform: 'scaleX(-1)', // Flip so it looks jagged
          }}
        >
          <path d="M 0,0 L 10,0 Q 8,5 10,10 Q 7,15 10,20 Q 9,25 10,30 Q 7,35 10,40 Q 8,45 10,50 Q 7,55 10,60 Q 9,65 10,70 Q 7,75 10,80 Q 8,85 10,90 Q 7,95 10,100 L 0,100 Z" />
        </svg>

        {/* Half cup container */}
        <div style={{ transform: 'translateX(50px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Left half of loading animation elements */}
        </div>
      </div>

      {/* Right Paper Half */}
      <div
        ref={rightPaperRef}
        className="notebook-paper"
        style={{
          width: '50.5%',
          height: '100%',
          position: 'absolute',
          right: 0,
          top: 0,
          boxShadow: '-4px 0 15px rgba(0,0,0,0.1)',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          overflow: 'hidden',
          zIndex: 2,
        }}
      >
        {/* Ripped Edge on left border */}
        <svg 
          viewBox="0 0 10 100" 
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            top: 0,
            left: '-1px',
            width: '24px',
            height: '100%',
            fill: 'var(--bg-warm-ivory)',
            filter: 'drop-shadow(2px 0 4px rgba(0,0,0,0.08))',
            zIndex: 10,
          }}
        >
          <path d="M 0,0 L 10,0 Q 8,5 10,10 Q 7,15 10,20 Q 9,25 10,30 Q 7,35 10,40 Q 8,45 10,50 Q 7,55 10,60 Q 9,65 10,70 Q 7,75 10,80 Q 8,85 10,90 Q 7,95 10,100 L 0,100 Z" />
        </svg>
      </div>

      {/* Center Loader Overlay (Draws on top across the split seam, then fades prior to tear) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 3,
        }}
      >
        {/* Animated crayon cup filling */}
        <div 
          className="wiggle-always"
          style={{
            width: '180px',
            height: '180px',
            position: 'relative',
          }}
        >
          {/* Crayon outline Coffee Cup */}
          <svg viewBox="-30 -30 60 60" width="100%" height="100%">
            {/* Liquid Fill masked by cup base */}
            <defs>
              <clipPath id="cup-clip">
                <path d="M -22,-18 C -22,-18 -22,12 -20,20 C -18,24 -8,25 0,25 C 8,25 18,24 20,20 C 22,12 22,-18 22,-18 Z" />
              </clipPath>
            </defs>

            {/* Rising coffee liquid */}
            <g clipPath="url(#cup-clip)">
              {/* Coffee fill path with sloshing wave */}
              <path
                ref={liquidRef}
                d="M -25,25 Q -10,25 0,25 T 25,25 L 25,50 L -25,50 Z"
                fill="var(--color-espresso)"
                transform={`translateY(${-fillPercent * 0.43 + 20})`}
              />
            </g>

            {/* Cup Outline (crayon sketch) */}
            <path
              d="M -22,-18 C -22,-18 -22,12 -20,20 C -18,24 -8,25 0,25 C 8,25 18,24 20,20 C 22,12 22,-18 22,-18"
              fill="none"
              stroke="var(--color-espresso)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Cup handle */}
            <path
              d="M 21,-10 C 28,-10 28,10 21,10"
              fill="none"
              stroke="var(--color-espresso)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Plate Saucer */}
            <path
              d="M -30,26 C -30,26 -25,30 0,30 C 25,30 30,26 30,26"
              fill="none"
              stroke="var(--color-espresso)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Dripping drops falling down */}
            {!isLoaded && (
              <circle
                cx="0"
                cy="-40"
                r="3"
                fill="var(--color-espresso)"
                style={{
                  animation: 'drip-fall 0.8s infinite linear',
                }}
              />
            )}
          </svg>
          
          {/* Fill Percentage Text */}
          <div
            style={{
              position: 'absolute',
              bottom: '-35px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-hand)',
              fontSize: '2.5rem',
              color: 'var(--color-espresso)',
              lineHeight: 1,
            }}
          >
            {fillPercent}%
          </div>
        </div>

        {/* Logo Stamp (appears when cup is filled) */}
        <div
          ref={stampRef}
          className="wiggle-always"
          style={{
            marginTop: '80px',
            transform: 'scale(0.3)',
            opacity: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          {/* Cafe stamp circle */}
          <div
            style={{
              width: '120px',
              height: '120px',
              border: '4px double var(--color-espresso)',
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'rotate(-8deg)',
              background: 'rgba(234, 220, 201, 0.1)',
              boxShadow: 'inset 0 0 10px rgba(58, 36, 24, 0.05)',
            }}
          >
            <span style={{ fontSize: '0.65rem', fontWeight: 900, letterSpacing: '2px', color: 'var(--color-espresso)' }}>SOCIAL</span>
            <span style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', color: 'var(--color-espresso)', fontWeight: 800 }}>COFFEE</span>
            <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '1px', color: 'var(--color-espresso)' }}>CAFE</span>
          </div>

          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--color-espresso)' }}>
            Faridabad, India
          </p>
        </div>

        {/* CTA to Rip Page */}
        {canTear && (
          <button
            onClick={handleTear}
            className="custom-btn wiggle-hover"
            style={{
              marginTop: '40px',
              position: 'relative',
              zIndex: 10,
              fontSize: '1rem',
              transform: 'scale(1)',
              animation: 'bounce-hint 1.5s infinite alternate',
            }}
          >
            Tear Paper to Enter
          </button>
        )}
      </div>

      <style>{`
        @keyframes drip-fall {
          0% { transform: translateY(0px) scaleY(1.3); opacity: 0.8; }
          70% { transform: translateY(65px) scaleY(1.2); opacity: 1; }
          100% { transform: translateY(80px) scale(0); opacity: 0; }
        }
        @keyframes bounce-hint {
          0% { transform: scale(1) translateY(0); }
          100% { transform: scale(1.05) translateY(-5px); }
        }
      `}</style>
    </div>
  );
};
