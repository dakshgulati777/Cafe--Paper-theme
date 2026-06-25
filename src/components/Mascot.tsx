import React, { useEffect, useRef, useState } from 'react';
import { sound } from './SoundManager';

interface MascotProps {
  emotion?: 'greeting' | 'sleeping' | 'roasting' | 'brewing' | 'serving' | 'dancing' | 'reading' | 'pointing' | 'game' | 'pizza' | 'burger' | 'noodles';
  scale?: number;
  floating?: boolean;
}

export const Mascot: React.FC<MascotProps> = ({ 
  emotion = 'greeting', 
  scale = 1,
  floating = true 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isWiggling, setIsWiggling] = useState(false);

  useEffect(() => {
    // Mouse tracking for pupils
    if (emotion === 'sleeping') return;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const mascotCenterX = rect.left + rect.width / 2;
      const mascotCenterY = rect.top + rect.height / 2;
      
      const dx = e.clientX - mascotCenterX;
      const dy = e.clientY - mascotCenterY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      // Cap pupil displacement
      const maxOffset = 3; 
      const angle = Math.atan2(dy, dx);
      
      setEyeOffset({
        x: Math.cos(angle) * Math.min(maxOffset, dist / 15),
        y: Math.sin(angle) * Math.min(maxOffset, dist / 15)
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [emotion]);

  const handleMascotClick = () => {
    setIsWiggling(true);
    sound.playSFX('bean');
    setTimeout(() => setIsWiggling(false), 800);
  };

  // Render accessories based on active state
  const renderAccessory = () => {
    switch (emotion) {
      case 'pizza':
        return (
          /* Mascot holding a hot slice of burrata pizza */
          <g transform="translate(14, 10)">
            {/* Pizza triangle crust */}
            <polygon 
              points="-12,5 12,5 0,-15" 
              fill="#D4AF37" 
              stroke="var(--color-espresso)" 
              strokeWidth="2.5" 
            />
            {/* Pizza toppings (sauce & cheese) */}
            <polygon 
              points="-9,3 9,3 0,-11" 
              fill="var(--color-red)" 
            />
            <circle cx="-2" cy="-2" r="3" fill="#FFF" /> {/* Burrata spot */}
            <circle cx="2" cy="0" r="1.5" fill="green" /> {/* Basil leaf */}
            {/* Steam lines */}
            <path d="M 0,-18 Q -2,-23 0,-26" fill="none" stroke="var(--color-espresso)" strokeWidth="1" strokeLinecap="round" className="steam-line" />
          </g>
        );
      case 'burger':
        return (
          /* Mascot holding a tiny smash burger */
          <g transform="translate(-16, 12)">
            {/* Bottom Bun */}
            <path d="M -8,5 C -8,5 -8,8 0,8 C 8,8 8,5 8,5 Z" fill="#C68B59" stroke="var(--color-espresso)" strokeWidth="2" />
            {/* Patty */}
            <rect x="-9" y="1" width="18" height="4" rx="1" fill="#4A2E1B" stroke="var(--color-espresso)" strokeWidth="2" />
            {/* Cheese slice */}
            <polygon points="-9,2 9,2 7,4 -7,4" fill="var(--color-gold)" />
            {/* Top Bun */}
            <path d="M -9,1 C -9,1 -9,-6 0,-6 C 9,-6 9,1 9,1 Z" fill="#C68B59" stroke="var(--color-espresso)" strokeWidth="2" />
            {/* Sesame seeds */}
            <circle cx="-3" cy="-3" r="0.6" fill="white" />
            <circle cx="2" cy="-4" r="0.6" fill="white" />
          </g>
        );
      case 'noodles':
        return (
          /* Mascot holding a bowl of spicy noodles */
          <g transform="translate(15, 12)">
            {/* Red Bowl */}
            <path 
              d="M -12,-2 L 12,-2 L 9,8 C 7,10 -7,10 -9,8 Z" 
              fill="var(--color-red)" 
              stroke="var(--color-espresso)" 
              strokeWidth="2.5" 
            />
            {/* Squiggly yellow noodles peaking out */}
            <path d="M -9,-3 Q -7,-8 -5,-3 T -1,-3 T 3,-3 T 7,-3 T 9,-2" fill="none" stroke="var(--color-gold)" strokeWidth="2" />
            {/* Chopsticks */}
            <line x1="-3" y1="-8" x2="8" y2="-15" stroke="var(--color-espresso)" strokeWidth="2" />
            <line x1="-1" y1="-8" x2="11" y2="-13" stroke="var(--color-espresso)" strokeWidth="2" />
          </g>
        );
      case 'sleeping':
        return (
          <>
            {/* Sleeping Cap */}
            <path 
              d="M -15,-32 Q -5,-48 10,-42 Q 18,-38 12,-25" 
              fill="var(--color-gold)" 
              stroke="var(--color-espresso)" 
              strokeWidth="2"
            />
            <circle cx="12" cy="-23" r="4" fill="white" stroke="var(--color-espresso)" strokeWidth="1.5" />
            {/* ZZZ Floating Text */}
            <g className="floating-zzz" style={{ transform: 'translate(25px, -35px)' }}>
              <text fontStyle="italic" fontWeight="bold" fontSize="11" fill="var(--color-espresso)" opacity="0.6">Z</text>
              <text fontStyle="italic" fontWeight="bold" fontSize="14" fill="var(--color-espresso)" x="8" y="-8" opacity="0.8">z</text>
              <text fontStyle="italic" fontWeight="bold" fontSize="16" fill="var(--color-espresso)" x="18" y="-18">z</text>
            </g>
          </>
        );
      case 'reading':
        return (
          /* Tiny Newspaper / Book held in front */
          <g transform="translate(0, 15)">
            <path 
              d="M -20,-5 L -3,2 L -3,-12 L -20,-18 Z" 
              fill="#FAF8F5" 
              stroke="var(--color-espresso)" 
              strokeWidth="2" 
            />
            <path 
              d="M 20,-5 L 3,2 L 3,-12 L 20,-18 Z" 
              fill="#FAF8F5" 
              stroke="var(--color-espresso)" 
              strokeWidth="2" 
            />
            {/* lines in book */}
            <line x1="-16" y1="-12" x2="-7" y2="-9" stroke="var(--color-espresso)" strokeWidth="1.5" />
            <line x1="-16" y1="-8" x2="-7" y2="-5" stroke="var(--color-espresso)" strokeWidth="1.5" />
            <line x1="16" y1="-12" x2="7" y2="-9" stroke="var(--color-espresso)" strokeWidth="1.5" />
            <line x1="16" y1="-8" x2="7" y2="-5" stroke="var(--color-espresso)" strokeWidth="1.5" />
          </g>
        );
      case 'brewing':
        return (
          /* Pour-over Kettle & Dripper */
          <g transform="translate(0, 10)">
            {/* Kettle spout pouring water */}
            <path 
              d="M -22,-15 Q -32,-30 -40,-15" 
              fill="none" 
              stroke="silver" 
              strokeWidth="2.5" 
            />
            <path 
              d="M -40,-15 C -40,-8 -35,-2 -30,5" 
              fill="none" 
              stroke="lightblue" 
              strokeWidth="2" 
              strokeDasharray="4 2"
              className="water-drip-flow"
            />
            {/* Coffee dripper on table */}
            <path 
              d="M -34,15 L -26,15 L -22,5 L -38,5 Z" 
              fill="var(--color-gold)" 
              stroke="var(--color-espresso)" 
              strokeWidth="2" 
            />
            <rect x="-36" y="15" width="12" height="4" rx="1" fill="var(--color-espresso)" />
          </g>
        );
      case 'serving':
        return (
          /* Offering a steaming coffee cup */
          <g transform="translate(18, 12)">
            {/* Cup */}
            <path 
              d="M -8,0 L 8,0 L 6,10 C 5,13 -5,13 -6,10 Z" 
              fill="var(--color-cream)" 
              stroke="var(--color-espresso)" 
              strokeWidth="2.5" 
            />
            <path d="M 7,3 Q 11,3 8,7" fill="none" stroke="var(--color-espresso)" strokeWidth="2" />
            {/* Steam waves */}
            <path d="M -3,-6 Q -5,-11 -2,-16" fill="none" stroke="var(--color-espresso)" strokeWidth="1.5" strokeLinecap="round" className="steam-line" />
            <path d="M 2,-6 Q 0,-12 3,-17" fill="none" stroke="var(--color-espresso)" strokeWidth="1.5" strokeLinecap="round" className="steam-line" />
          </g>
        );
      case 'roasting':
        return (
          /* Sweating droplets around body */
          <g>
            <circle cx="-25" cy="-10" r="1.5" fill="skyblue" className="sweat-drop" />
            <circle cx="28" cy="15" r="1.5" fill="skyblue" className="sweat-drop" />
            {/* Spin blur ring */}
            <path d="M -35,0 A 35,25 0 0,1 35,0" fill="none" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="2" strokeDasharray="5 15" />
          </g>
        );
      default:
        return null;
    }
  };

  // Determine eye expression SVGs
  const renderEyes = () => {
    if (emotion === 'sleeping') {
      return (
        <>
          {/* Sleeping curved eyelashes */}
          <path d="M -12,-3 Q -8,1 -4,-3" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 4,-3 Q 8,1 12,-3" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    }

    if (emotion === 'roasting') {
      return (
        <>
          {/* Dizzy spiral eyes */}
          <path d="M -11,-3 A 3,3 0 1,1 -5,-3 A 2,2 0 1,1 -7,-3" fill="none" stroke="var(--color-espresso)" strokeWidth="2" />
          <path d="M 5,-3 A 3,3 0 1,1 11,-3 A 2,2 0 1,1 9,-3" fill="none" stroke="var(--color-espresso)" strokeWidth="2" />
        </>
      );
    }

    return (
      <>
        {/* Left eye socket */}
        <circle cx="-8" cy="-3" r="4.5" fill="white" stroke="var(--color-espresso)" strokeWidth="1.5" />
        {/* Left Pupil (tracks mouse) */}
        <circle 
          cx={-8 + eyeOffset.x} 
          cy={-3 + eyeOffset.y} 
          r="2.5" 
          fill="var(--color-espresso)" 
        >
          {/* Glint */}
          <circle cx={-8 + eyeOffset.x - 0.8} cy={-3 + eyeOffset.y - 0.8} r="0.8" fill="white" />
        </circle>

        {/* Right eye socket */}
        <circle cx="8" cy="-3" r="4.5" fill="white" stroke="var(--color-espresso)" strokeWidth="1.5" />
        {/* Right Pupil (tracks mouse) */}
        <circle 
          cx={8 + eyeOffset.x} 
          cy={-3 + eyeOffset.y} 
          r="2.5" 
          fill="var(--color-espresso)" 
        >
          {/* Glint */}
          <circle cx={8 + eyeOffset.x - 0.8} cy={-3 + eyeOffset.y - 0.8} r="0.8" fill="white" />
        </circle>
      </>
    );
  };

  // Determine mouth expression
  const renderMouth = () => {
    if (emotion === 'sleeping') {
      return (
        /* O mouth breathing */
        <circle cx="0" cy="5" r="2" fill="var(--color-espresso)" />
      );
    }
    
    if (emotion === 'roasting') {
      return (
        /* Wavy mouth */
        <path d="M -3,5 Q -1.5,3 0,5 T 3,5" fill="none" stroke="var(--color-espresso)" strokeWidth="2" strokeLinecap="round" />
      );
    }

    return (
      /* Warm smile */
      <path 
        d="M -4,4 Q 0,8 4,4" 
        fill="none" 
        stroke="var(--color-espresso)" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
      />
    );
  };

  // Arm positions based on state
  const renderArms = () => {
    if (emotion === 'sleeping') {
      // Arms crossed on tummy
      return (
        <>
          <path d="M -18,12 Q -10,18 -3,15" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 18,12 Q 10,18 3,15" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    }

    if (emotion === 'pointing') {
      // Right arm pointing down/right, left arm on hip
      return (
        <>
          <path d="M -18,10 Q -24,15 -20,20" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 18,10 Q 28,15 32,22" fill="none" stroke="var(--color-espresso)" strokeWidth="3" strokeLinecap="round" />
          {/* arrow head indicator at finger */}
          <polygon points="32,20 35,24 30,25" fill="var(--color-espresso)" />
        </>
      );
    }

    if (emotion === 'greeting') {
      // Waving arm
      return (
        <>
          {/* Waving left arm */}
          <path d="M -18,8 Q -28,-2 -22,-10" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" className="waving-arm" />
          {/* Right arm relaxed */}
          <path d="M 18,10 Q 24,15 22,22" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    }

    if (emotion === 'dancing') {
      return (
        <>
          {/* Arms up and waving */}
          <path d="M -18,8 Q -28,-4 -20,-12" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" className="dancing-arm-left" />
          <path d="M 18,8 Q 28,-4 20,-12" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" className="dancing-arm-right" />
        </>
      );
    }

    // Default holding/relaxed arms
    return (
      <>
        <path d="M -18,10 Q -24,15 -20,22" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 18,10 Q 24,15 20,22" fill="none" stroke="var(--color-espresso)" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  };

  // Leg positions
  const renderLegs = () => {
    if (emotion === 'sleeping') {
      // Legs stretched out
      return (
        <>
          <path d="M -8,28 Q -10,34 -15,35" fill="none" stroke="var(--color-espresso)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 8,28 Q 10,34 15,35" fill="none" stroke="var(--color-espresso)" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }

    if (emotion === 'dancing') {
      return (
        <>
          {/* Bouncing legs */}
          <path d="M -8,28 Q -12,30 -8,36" fill="none" stroke="var(--color-espresso)" strokeWidth="3" strokeLinecap="round" className="dancing-leg-left" />
          <path d="M 8,28 Q 12,30 8,36" fill="none" stroke="var(--color-espresso)" strokeWidth="3" strokeLinecap="round" className="dancing-leg-right" />
        </>
      );
    }

    // Standard standing legs
    return (
      <>
        <path d="M -8,28 L -8,38" stroke="var(--color-espresso)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 8,28 L 8,38" stroke="var(--color-espresso)" strokeWidth="3.5" strokeLinecap="round" />
        {/* feet */}
        <path d="M -11,38 Q -8,38 -6,38" stroke="var(--color-espresso)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 6,38 Q 8,38 11,38" stroke="var(--color-espresso)" strokeWidth="4.5" strokeLinecap="round" />
      </>
    );
  };

  const getBeanFill = () => {
    if (emotion === 'roasting') {
      return 'var(--color-beige)'; // lighter brown as it heats up!
    }
    return 'var(--color-espresso)';
  };

  return (
    <div 
      ref={containerRef}
      onClick={handleMascotClick}
      className={`mascot-container ${floating ? 'mascot-floating' : ''} ${isWiggling ? 'wiggle-always' : ''}`}
      style={{
        width: '100px',
        height: '120px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        cursor: 'none',
      }}
    >
      <svg 
        viewBox="-45 -55 90 110" 
        width="100%" 
        height="100%"
        style={{ overflow: 'visible' }}
      >
        {/* Mascot Shadows */}
        <ellipse cx="0" cy="42" rx="20" ry="4" fill="rgba(58, 36, 24, 0.15)" />

        {/* Legs */}
        {renderLegs()}

        {/* Arms */}
        {renderArms()}

        {/* Coffee Bean Body */}
        <g className="bean-body">
          {/* Main bean shape */}
          <path 
            d="M -18,-28 C -34,-16 -34,16 -18,28 C -10,34 10,34 18,28 C 34,16 34,-16 18,-28 C 10,-34 -10,-34 -18,-28 Z" 
            fill={getBeanFill()} 
            stroke="var(--color-espresso)" 
            strokeWidth="3.5"
            style={{ transition: 'fill 0.5s ease' }}
          />

          {/* Iconic Curved Seam Down the Middle */}
          <path 
            d="M 0,-30 Q -6,-10 0,0 Q 6,10 0,30" 
            fill="none" 
            stroke="var(--color-sand)" 
            strokeWidth="3" 
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Blush cheeks */}
          {emotion !== 'sleeping' && emotion !== 'roasting' && (
            <>
              <circle cx="-14" cy="3" r="3.5" fill="rgba(220, 100, 100, 0.4)" />
              <circle cx="14" cy="3" r="3.5" fill="rgba(220, 100, 100, 0.4)" />
            </>
          )}

          {/* Face Elements */}
          {renderEyes()}
          {renderMouth()}
        </g>

        {/* Accessories */}
        {renderAccessory()}
      </svg>

      {/* Styled Mascot animations */}
      <style>{`
        .mascot-floating {
          animation: float-anim 4s ease-in-out infinite;
        }
        @keyframes float-anim {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        .waving-arm {
          animation: wave-anim 1s ease-in-out infinite alternate;
          transform-origin: -18px 8px;
        }
        @keyframes wave-anim {
          from { transform: rotate(0deg); }
          to { transform: rotate(-25deg); }
        }
        .dancing-arm-left {
          animation: dance-l-anim 0.6s ease-in-out infinite alternate;
          transform-origin: -18px 8px;
        }
        .dancing-arm-right {
          animation: dance-r-anim 0.6s ease-in-out infinite alternate;
          transform-origin: 18px 8px;
        }
        @keyframes dance-l-anim {
          from { transform: translateY(0px) rotate(-10deg); }
          to { transform: translateY(-4px) rotate(20deg); }
        }
        @keyframes dance-r-anim {
          from { transform: translateY(-4px) rotate(-20deg); }
          to { transform: translateY(0px) rotate(10deg); }
        }
        .dancing-leg-left {
          animation: leg-l-anim 0.4s ease-in-out infinite alternate;
        }
        .dancing-leg-right {
          animation: leg-r-anim 0.4s ease-in-out infinite alternate-reverse;
        }
        @keyframes leg-l-anim {
          from { transform: scaleY(0.9); }
          to { transform: scaleY(1.1) translateY(-2px); }
        }
        @keyframes leg-r-anim {
          from { transform: scaleY(0.9); }
          to { transform: scaleY(1.1) translateY(-2px); }
        }
        .steam-line {
          animation: steam-float 1.5s ease-in-out infinite;
          stroke-dasharray: 40;
          stroke-dashoffset: 40;
        }
        @keyframes steam-float {
          0% { stroke-dashoffset: 40; opacity: 0; }
          40% { opacity: 0.8; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        .floating-zzz {
          animation: zzz-float 3s linear infinite;
        }
        @keyframes zzz-float {
          0% { transform: translate(15px, -20px) scale(0.6); opacity: 0; }
          20% { opacity: 0.8; }
          100% { transform: translate(30px, -45px) scale(1.1); opacity: 0; }
        }
        .sweat-drop {
          animation: sweat-fall 1s ease-in infinite;
        }
        @keyframes sweat-fall {
          0% { transform: translateY(-5px); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        .water-drip-flow {
          stroke-dasharray: 6;
          animation: drip-dash 1s linear infinite;
        }
        @keyframes drip-dash {
          to { stroke-dashoffset: -12; }
        }
      `}</style>
    </div>
  );
};
