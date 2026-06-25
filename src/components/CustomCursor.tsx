import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

interface Stain {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  opacity: number;
  type: number; // 0 for ring, 1 for splatter
}

interface Point {
  x: number;
  y: number;
  age: number;
}

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stains, setStains] = useState<Stain[]>([]);
  const stainIdRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  // Trail physics points array
  const pointsRef = useRef<Point[]>([]);

  useEffect(() => {
    // 1. Setup Canvas for energetic trail drawing
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 2. Cursor movement and GSAP setters
    const cursor = cursorRef.current;
    if (!cursor) return;

    const setCursorX = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power3.out' });
    const setCursorY = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      setCursorX(e.clientX - 16);
      setCursorY(e.clientY - 16);

      // Record trail points
      pointsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        age: 100, // starting longevity
      });
    };

    const handleMouseDown = (e: MouseEvent) => {
      // Create a persistent coffee stain where the user clicked
      const newStain: Stain = {
        id: stainIdRef.current++,
        x: e.pageX,
        y: e.pageY,
        size: Math.random() * 50 + 35,
        rotation: Math.random() * 360,
        opacity: Math.random() * 0.12 + 0.08,
        type: Math.random() > 0.4 ? 0 : 1,
      };

      setStains(prev => [...prev, newStain]);

      // Squeeze / bounce star animation on click
      gsap.to(cursor, {
        scale: 0.75,
        rotation: '+=45',
        duration: 0.15,
        yoyo: true,
        repeat: 1,
      });
    };

    // Detect hovers on interactive items
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.closest('.wiggle-hover') ||
        target.closest('.polaroid') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseover', handleMouseOver);

    // 3. Trail Render Loop inside RequestAnimationFrame
    let animFrameId: number;
    const renderTrail = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const points = pointsRef.current;
      
      // Update points longevity (age)
      for (let i = 0; i < points.length; i++) {
        points[i].age -= 5; // fade rate
      }
      
      // Filter out dead points
      pointsRef.current = points.filter(p => p.age > 0);
      
      // Draw smooth crayon stroke trail line
      if (pointsRef.current.length > 1) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Crayon texture using double stroke
        ctx.shadowColor = 'rgba(26, 26, 26, 0.15)';
        ctx.shadowBlur = 1;

        for (let i = 1; i < pointsRef.current.length; i++) {
          const p1 = pointsRef.current[i - 1];
          const p2 = pointsRef.current[i];
          const ageRatio = p2.age / 100;
          
          // Brush tapering thickness
          const width = (i / pointsRef.current.length) * 5.5; 
          
          // Draw wobbly line segment to simulate pencil sketch
          ctx.beginPath();
          ctx.moveTo(
            p1.x + (Math.random() - 0.5) * 1.5,
            p1.y + (Math.random() - 0.5) * 1.5
          );
          ctx.lineTo(
            p2.x + (Math.random() - 0.5) * 1.5,
            p2.y + (Math.random() - 0.5) * 1.5
          );
          
          // Deep Charcoal color drawing line
          ctx.strokeStyle = `rgba(26, 26, 26, ${ageRatio * 0.45})`;
          ctx.lineWidth = width;
          ctx.stroke();
        }
      }

      animFrameId = requestAnimationFrame(renderTrail);
    };
    renderTrail();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <>
      {/* Dynamic Crayon Trail Canvas Overlay */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9998,
        }}
      />

      {/* Background persistent coffee stains layer */}
      <div 
        className="persistent-stains-layer"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        {stains.map(stain => (
          <div
            key={stain.id}
            style={{
              position: 'absolute',
              left: `${stain.x}px`,
              top: `${stain.y}px`,
              width: `${stain.size}px`,
              height: `${stain.size}px`,
              transform: `translate(-50%, -50%) rotate(${stain.rotation}deg)`,
              opacity: stain.opacity,
              pointerEvents: 'none',
              mixBlendMode: 'multiply',
            }}
          >
            {stain.type === 0 ? (
              // Coffee Mug Ring Stain
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <path
                  d="M 50,8 A 42,42 0 1,0 92,50 C 92,45 88,44 87,48 A 37,37 0 1,1 50,13 C 54,13 55,9 50,8 Z"
                  fill="var(--color-espresso)"
                />
                <path
                  d="M 20,70 Q 22,80 20,84 Q 18,80 20,70 Z"
                  fill="var(--color-espresso)"
                />
                <circle cx="75" cy="75" r="2.5" fill="var(--color-espresso)" />
              </svg>
            ) : (
              // Splatter Stain
              <svg viewBox="0 0 100 100" width="100%" height="100%">
                <path
                  d="M 50,50 C 40,45 35,30 45,25 C 55,20 62,35 60,42 C 72,40 85,48 75,55 C 65,62 55,80 48,70 C 40,60 30,55 50,50 Z"
                  fill="var(--color-espresso)"
                />
                <circle cx="35" cy="30" r="3" fill="var(--color-espresso)" />
                <circle cx="68" cy="25" r="2" fill="var(--color-espresso)" />
                <circle cx="60" cy="72" r="3.5" fill="var(--color-espresso)" />
                <circle cx="28" cy="58" r="1.5" fill="var(--color-espresso)" />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Energetic Custom Cursor Head (Wiggling Gold Star Sticker) */}
      <div
        ref={cursorRef}
        className="cursor-coffee-ring"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          pointerEvents: 'none',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg 
          viewBox="0 0 40 40" 
          width="100%" 
          height="100%"
          style={{
            transform: isHovered ? 'scale(1.6) rotate(35deg)' : 'scale(1.1) rotate(0deg)',
            transition: 'transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.3)',
            filter: 'drop-shadow(3px 3px 0px var(--color-espresso))', // energetic drop shadow
          }}
        >
          {/* Gold Star Doodle Shape */}
          <path
            d="M 20,2 L 25.5,13 L 37.5,13 L 28,21 L 31.5,33 L 20,26 L 8.5,33 L 12,21 L 2.5,13 L 14.5,13 Z"
            fill="var(--color-gold)"
            stroke="var(--color-espresso)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Shiny sparkle highlights */}
          <path 
            d="M 18,7 L 20,9 M 22,7 L 20,9" 
            stroke="#ffffff" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            opacity="0.9"
          />
        </svg>
      </div>
    </>
  );
};
