import React, { useEffect, useRef, useState } from 'react';
import { Mascot } from '../components/Mascot';

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !stickyRef.current) return;
      
      const containerRect = containerRef.current.getBoundingClientRect();
      const containerHeight = containerRect.height;
      const windowHeight = window.innerHeight;
      
      // Calculate how far we've scrolled down the container (from 0 to 1)
      const scrolled = -containerRect.top;
      const totalScrollable = containerHeight - windowHeight;
      
      if (totalScrollable <= 0) return;
      
      const progress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Translate progress to horizontal translation (from 0 to -75vw because we have 4 panels)
  const xTranslation = scrollProgress * 75; // translates from 0% to -75% of viewport width

  return (
    <div
      ref={containerRef}
      id="about-section"
      style={{
        position: 'relative',
        height: '350vh', // scroll length
        width: '100%',
      }}
    >
      {/* Sticky Screen Viewport */}
      <div
        ref={stickyRef}
        className="lined-paper"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {/* Ripped edge separators */}
        <div className="rip-edge-top" />
        
        {/* Header Title */}
        <div
          style={{
            padding: '40px 60px',
            position: 'absolute',
            top: 20,
            zIndex: 10,
          }}
        >
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-espresso)', fontSize: '2.5rem', fontWeight: 800 }}>
            Our Coffee Journey
          </h2>
          <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.8rem', color: 'var(--color-gold)', transform: 'rotate(-2deg)' }}>
            From green beans to cozy cups...
          </p>
        </div>

        {/* Horizontal Moving Scroll Track */}
        <div
          style={{
            display: 'flex',
            width: '400vw', // 4 panels
            height: '70vh',
            transform: `translateX(-${xTranslation}vw)`,
            transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)', // Smooth lag inertia
            alignItems: 'center',
            paddingLeft: '10vw',
          }}
        >
          {/* Card 1: Roastery */}
          <div
            className="polaroid wiggle-always"
            style={{
              width: '70vw',
              maxWidth: '500px',
              height: '420px',
              marginRight: '15vw',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px',
              '--r': '-2deg',
            } as any}
          >
            <div className="tape" style={{ top: '-15px', left: '30%' }} />
            
            <div style={{ display: 'flex', justifyContent: 'center', height: '140px', alignItems: 'center' }}>
              <Mascot emotion="roasting" scale={1.1} floating={true} />
            </div>

            <div>
              <span style={{ fontFamily: 'var(--font-hand)', fontSize: '2.2rem', color: 'var(--color-red)', fontWeight: 'bold' }}>01. The Roastery</span>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.8rem', color: 'var(--color-espresso)', margin: '5px 0', fontWeight: 800, textTransform: 'uppercase' }}>
                Batch Coffee Roasts
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-espresso)', opacity: 0.85, lineHeight: 1.4, fontWeight: 600 }}>
                We source top 1% Specialty Arabica beans and roast them in small, controlled batches to unlock intense cocoa, caramel, and fruit notes.
              </p>
            </div>
          </div>

          {/* Card 2: Sourdough Bakery */}
          <div
            className="polaroid wiggle-always"
            style={{
              width: '70vw',
              maxWidth: '500px',
              height: '420px',
              marginRight: '15vw',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px',
              '--r': '3deg',
            } as any}
          >
            <div className="tape" style={{ top: '-15px', right: '25%', transform: 'rotate(8deg)' }} />

            <div style={{ display: 'flex', justifyContent: 'center', height: '140px', alignItems: 'center' }}>
              <Mascot emotion="pizza" scale={1.1} floating={true} />
            </div>

            <div>
              <span style={{ fontFamily: 'var(--font-hand)', fontSize: '2.2rem', color: 'var(--color-gold)', fontWeight: 'bold' }}>02. Sourdough Bakery</span>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.8rem', color: 'var(--color-espresso)', margin: '5px 0', fontWeight: 800, textTransform: 'uppercase' }}>
                Baked Fresh Daily
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-espresso)', opacity: 0.85, lineHeight: 1.4, fontWeight: 600 }}>
                Our 48-hour wild-yeast sourdough forms the base of our crispy Neapolitan-style pizzas, brioche burger buns, and flaky butter croissants.
              </p>
            </div>
          </div>

          {/* Card 3: Gourmet Kitchen */}
          <div
            className="polaroid wiggle-always"
            style={{
              width: '70vw',
              maxWidth: '500px',
              height: '420px',
              marginRight: '15vw',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px',
              '--r': '-1.5deg',
            } as any}
          >
            <div className="tape" style={{ top: '-15px', left: '40%' }} />

            <div style={{ display: 'flex', justifyContent: 'center', height: '140px', alignItems: 'center' }}>
              <Mascot emotion="noodles" scale={1.1} floating={true} />
            </div>

            <div>
              <span style={{ fontFamily: 'var(--font-hand)', fontSize: '2.2rem', color: 'var(--color-red)', fontWeight: 'bold' }}>03. Gourmet Kitchen</span>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.8rem', color: 'var(--color-espresso)', margin: '5px 0', fontWeight: 800, textTransform: 'uppercase' }}>
                Hot Handcrafted Plates
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-espresso)', opacity: 0.85, lineHeight: 1.4, fontWeight: 600 }}>
                From rich hand-tossed truffle pastas to juicy double smash burgers and fiery garlic noodles, our hot kitchen cooks up pure comfort food.
              </p>
            </div>
          </div>

          {/* Card 4: Serving */}
          <div
            className="polaroid wiggle-always"
            style={{
              width: '70vw',
              maxWidth: '500px',
              height: '420px',
              marginRight: '10vw',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '24px',
              '--r': '2.5deg',
            } as any}
          >
            <div className="tape" style={{ top: '-15px', right: '30%', transform: 'rotate(-5deg)' }} />

            <div style={{ display: 'flex', justifyContent: 'center', height: '140px', alignItems: 'center' }}>
              <Mascot emotion="serving" scale={1.1} floating={true} />
            </div>

            <div>
              <span style={{ fontFamily: 'var(--font-hand)', fontSize: '2.2rem', color: 'var(--color-gold)', fontWeight: 'bold' }}>04. The Feast</span>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.8rem', color: 'var(--color-espresso)', margin: '5px 0', fontWeight: 800, textTransform: 'uppercase' }}>
                Good Conversations
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-espresso)', opacity: 0.85, lineHeight: 1.4, fontWeight: 600 }}>
                Coffee, pizzas, bowls, and plates served on warm artisan pottery. Gather round, eat together, and share beautiful cozy moments in Faridabad.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Progress line drawing */}
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            left: '10vw',
            width: '80vw',
            height: '4px',
            backgroundColor: 'var(--color-sand)',
            borderRadius: '2px',
          }}
        >
          {/* Handdrawn dotted tracker */}
          <div
            style={{
              height: '100%',
              backgroundColor: 'var(--color-gold)',
              borderRadius: '2px',
              width: `${scrollProgress * 100}%`,
              transition: 'width 0.1s ease-out',
              position: 'relative',
            }}
          >
            {/* Tiny bean indicator sliding along line */}
            <div
              style={{
                position: 'absolute',
                right: '-10px',
                top: '-8px',
                width: '20px',
                height: '20px',
                backgroundColor: 'var(--color-espresso)',
                borderRadius: '50%',
                border: '2px solid var(--color-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ width: '2px', height: '10px', backgroundColor: 'var(--color-sand)' }} />
            </div>
          </div>
        </div>

        <div className="rip-edge-bottom" />
      </div>
    </div>
  );
};
