import React, { useState } from 'react';
import gsap from 'gsap';
import { sound } from '../components/SoundManager';

interface MenuItem {
  id: number;
  name: string;
  price: string;
  notes: string;
  calories: string;
  origin: string;
  ingredients: string[];
  emoji: string;
  category: 'coffee' | 'pizza' | 'burger' | 'pasta';
  particles: string[];
}

interface MenuProps {
  onOrderProduct: (productId: number) => void;
}

export const Menu: React.FC<MenuProps> = ({ onOrderProduct }) => {
  const [activeCategory, setActiveCategory] = useState<'coffee' | 'pizza' | 'burger' | 'pasta'>('coffee');

  const menuItems: MenuItem[] = [
    // Coffee
    {
      id: 101,
      name: 'The Cloud Macchiato',
      price: '₹240',
      notes: 'Artisan double espresso, sweet aerated milk-foam, gold caramel.',
      calories: '180 kcal',
      origin: 'Chikmagalur, India',
      category: 'coffee',
      ingredients: ['Specialty Espresso', 'Sweetened Cold Foam', 'Artisan Caramel Drizzle'],
      emoji: '☕',
      particles: ['🫘', '🍯', '🥛', '☕', '✨'],
    },
    {
      id: 102,
      name: 'Smoked Caramel Latte',
      price: '₹260',
      notes: 'Rich butterscotch, toasted pecan, double espresso cream, caramel.',
      calories: '220 kcal',
      origin: 'Chikmagalur, India',
      category: 'coffee',
      ingredients: ['Espresso', 'Smoked Caramel', 'Steamed Milk', 'Cinnamon Dust'],
      emoji: '🍯',
      particles: ['🫘', '🍯', '🍂', '✨', '🥛'],
    },
    {
      id: 103,
      name: 'Rosewater Cold Brew',
      price: '₹285',
      notes: 'Spiced floral infusion, slow-dripped 18 hours.',
      calories: '120 kcal',
      origin: 'Chikmagalur, India',
      category: 'coffee',
      ingredients: ['Cold Brew Coffee', 'Organic Rosewater', 'Cardamom Touch'],
      emoji: '🌹',
      particles: ['🫘', '🌹', '✨', '🥛', '🧊'],
    },
    // Pizza
    {
      id: 201,
      name: 'Sourdough Burrata Pizza',
      price: '₹450',
      notes: '48-hour slow fermented wild yeast crust, San Marzano marinara, fresh burrata, basil olive oil.',
      calories: '550 kcal',
      origin: 'Sourdough Oven',
      category: 'pizza',
      ingredients: ['Slow-Fermented Dough', 'Marinara Sauce', 'Burrata Cheese', 'Fresh Basil'],
      emoji: '🍕',
      particles: ['🍕', '🍅', '🌿', '🧀', '✨'],
    },
    {
      id: 202,
      name: 'Truffle Pesto Pizza',
      price: '₹480',
      notes: 'Creamy house-made pesto sauce, sautéed wild mushrooms, white truffle oil drizzle.',
      calories: '520 kcal',
      origin: 'Sourdough Oven',
      category: 'pizza',
      ingredients: ['Sourdough Crust', 'Pesto Sauce', 'Truffle Oil', 'Wild Mushrooms'],
      emoji: '🍄',
      particles: ['🍄', '🧀', '🌿', '🍕', '✨'],
    },
    {
      id: 203,
      name: 'Spiced Hot Jalapeno Pizza',
      price: '₹420',
      notes: 'Fiery tomato sauce, sliced jalapenos, fresh mozzarella crust.',
      calories: '490 kcal',
      origin: 'Sourdough Oven',
      category: 'pizza',
      ingredients: ['Sourdough Dough', 'Jalapenos', 'Mozzarella', 'Hot Honey'],
      emoji: '🌶️',
      particles: ['🌶️', '🧀', '🍅', '🍕', '✨'],
    },
    // Burgers
    {
      id: 301,
      name: 'Social Double Smash Burger',
      price: '₹320',
      notes: 'Crisp seared double patties, melted sharp cheddar, custom social sauce on brioche bun.',
      calories: '480 kcal',
      origin: 'Gourmet Grill',
      category: 'burger',
      ingredients: ['Brioche Bun', 'Smash Patties', 'Melted Cheddar', 'Pickled Onion'],
      emoji: '🍔',
      particles: ['🍔', '🧀', '🧅', '🥬', '✨'],
    },
    {
      id: 302,
      name: 'Truffle Swiss Burger',
      price: '₹340',
      notes: 'Sautéed forest mushrooms, melted swiss cheese, white truffle garlic mayo.',
      calories: '510 kcal',
      origin: 'Gourmet Grill',
      category: 'burger',
      ingredients: ['Brioche Bun', 'Smash Patty', 'Swiss Cheese', 'Truffle Mayo'],
      emoji: '🧀',
      particles: ['🍔', '🧀', '🍄', '✨', '🥬'],
    },
    {
      id: 303,
      name: 'Spicy Crispy Paneer Burger',
      price: '₹290',
      notes: 'Crispy marinated paneer block, crunchy coleslaw, fiery house spice sauce.',
      calories: '510 kcal',
      origin: 'Gourmet Grill',
      category: 'burger',
      ingredients: ['Brioche Bun', 'Crispy Paneer', 'Coleslaw', 'Fiery Sauce'],
      emoji: '🍔',
      particles: ['🍔', '🧀', '🌶️', '🥬', '✨'],
    },
    // Pasta & Noodles
    {
      id: 401,
      name: 'Truffle Mushroom Fettuccine',
      price: '₹360',
      notes: 'Fresh house-rolled egg pasta, wild forest mushrooms, rich cream parmesan emulsion.',
      calories: '420 kcal',
      origin: 'Gourmet Kitchen',
      category: 'pasta',
      ingredients: ['Handmade Pasta', 'Wild Mushrooms', 'White Truffle Oil', 'Parmigiano-Reggiano'],
      emoji: '🍝',
      particles: ['🍄', '🧀', '🌿', '🍝', '✨'],
    },
    {
      id: 402,
      name: 'Chili Garlic Hakka Noodles',
      price: '₹280',
      notes: 'Wok-fired wheat noodles, roasted garlic shoots, dry chili paste, spring greens.',
      calories: '380 kcal',
      origin: 'Sizzling Wok',
      category: 'pasta',
      ingredients: ['Wheat Noodles', 'Charred Garlic', 'House Chili Paste', 'Spring Onion'],
      emoji: '🍜',
      particles: ['🍜', '🌶️', '🧄', '🌱', '✨'],
    },
    {
      id: 403,
      name: 'Creamy Burrata Pomodoro',
      price: '₹340',
      notes: 'Fresh rigatoni pasta, San Marzano marinara, fresh burrata ball, olive oil.',
      calories: '450 kcal',
      origin: 'Gourmet Kitchen',
      category: 'pasta',
      ingredients: ['Rigatoni Pasta', 'Pomodoro Sauce', 'Fresh Burrata', 'Olive Oil'],
      emoji: '🍅',
      particles: ['🍅', '🧀', '🌿', '🍝', '✨'],
    }
  ];

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    sound.playSFX('pour');
    const container = e.currentTarget;
    const particles = container.querySelectorAll('.menu-particle');
    
    // Snappy, energetic cartoon burst explosion (0.25s)
    particles.forEach((part) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 65 + 60; // scatter radius
      
      gsap.to(part, {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        rotation: Math.random() * 360,
        scale: Math.random() * 0.4 + 1.2,
        opacity: 0.95,
        duration: 0.25,
        ease: 'back.out(2.5)',
      });
    });

    // Squeeze container (squash and stretch)
    gsap.to(container, {
      scale: 1.04,
      duration: 0.15,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const particles = container.querySelectorAll('.menu-particle');
    
    // Collapse particles back quickly
    gsap.to(particles, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 0,
      opacity: 0,
      duration: 0.18,
      ease: 'power2.in',
    });

    gsap.to(container, {
      scale: 1,
      duration: 0.15,
      ease: 'power2.in',
    });
  };

  const filteredMenuItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section
      id="menu-section"
      className="lined-paper"
      style={{
        width: '100%',
        minHeight: '100vh',
        padding: '100px 24px',
        position: 'relative',
        zIndex: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div className="rip-edge-top" />

      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-espresso)', fontSize: '2.8rem', fontWeight: 900, textTransform: 'uppercase' }}>
          Interactive Menu
        </h2>
        <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.8rem', color: 'var(--color-gold)', transform: 'rotate(-2deg)', fontWeight: 'bold' }}>
          Hover items to explode their ingredients!
        </p>
      </div>

      {/* Category Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          paddingBottom: '10px',
          marginBottom: '40px',
          width: '100%',
          maxWidth: '750px',
          justifyContent: 'center',
        }}
      >
        {(['coffee', 'pizza', 'burger', 'pasta'] as const).map(cat => (
          <button
            key={cat}
            onClick={() => {
              sound.playSFX('click');
              setActiveCategory(cat);
            }}
            className="polaroid interactive wiggle-hover"
            style={{
              padding: '10px 18px',
              border: activeCategory === cat ? '3.5px solid var(--color-espresso)' : '2px solid var(--color-espresso)',
              backgroundColor: activeCategory === cat ? 'var(--color-gold)' : 'white',
              transform: activeCategory === cat ? 'rotate(-2deg) scale(1.05)' : 'rotate(1deg)',
              fontWeight: 800,
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              flexShrink: 0,
            }}
          >
            {cat === 'coffee' && '☕ Coffee'}
            {cat === 'pizza' && '🍕 Pizzas'}
            {cat === 'burger' && '🍔 Smash Burgers'}
            {cat === 'pasta' && '🍝 Pasta & Noodles'}
          </button>
        ))}
      </div>

      {/* Menu Cards Grid */}
      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '30px',
        }}
      >
        {filteredMenuItems.map((item) => (
          <div
            key={item.id}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => onOrderProduct(item.id)}
            className="polaroid wiggle-always"
            style={{
              padding: '24px',
              minHeight: '340px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              cursor: 'none',
              overflow: 'hidden',
              '--r': `${Math.random() * 4 - 2}deg`,
            } as any}
          >
            {/* Masking tape on top */}
            <div className="tape" style={{ top: '-15px', left: '30%', width: '80px', height: '22px' }} />

            {/* Exploding Particles */}
            <div style={{ position: 'absolute', left: '30px', top: '50%', pointerEvents: 'none' }}>
              {item.particles.map((p, i) => (
                <span
                  key={i}
                  className="menu-particle"
                  style={{
                    position: 'absolute',
                    fontSize: '1.4rem',
                    opacity: 0,
                    transform: 'scale(0)',
                    zIndex: 30,
                  }}
                >
                  {p}
                </span>
              ))}
            </div>

            {/* Header info */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '3rem' }}>{item.emoji}</span>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 900,
                    fontSize: '1.25rem',
                    color: 'var(--color-espresso)',
                    backgroundColor: 'var(--color-sand)',
                    padding: '4px 12px',
                    borderRadius: '2px',
                    border: '2px solid var(--color-espresso)',
                    transform: 'rotate(-3deg)',
                  }}
                >
                  {item.price}
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-espresso)', fontSize: '1.2rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '-0.3px' }}>
                {item.name}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-espresso)', opacity: 0.85, lineHeight: 1.35, fontWeight: 600 }}>
                {item.notes}
              </p>
            </div>

            {/* Action button linking to Order desk */}
            <button
              className="custom-btn wiggle-hover"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.8rem',
                marginTop: '20px',
                boxShadow: '3px 3px 0 var(--color-espresso)',
              }}
            >
              ⚡ Customize & Order
            </button>

            {/* Quick Details Overlay (Revealed on hover) */}
            <div
              className="menu-details-overlay"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--bg-warm-ivory)',
                border: '3px solid var(--color-espresso)',
                borderRadius: '4px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: 0,
                transform: 'scale(0.95)',
                transition: 'opacity 0.22s ease, transform 0.22s cubic-bezier(0.175, 0.885, 0.32, 1.2)',
                zIndex: 10,
                pointerEvents: 'none',
              }}
            >
              <div>
                <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--color-espresso)', letterSpacing: '1px', borderBottom: '2.5px dashed var(--color-espresso)', paddingBottom: '8px', marginBottom: '12px' }}>
                  ⚡ QUICK SPECS
                </h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-espresso)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ opacity: 0.6 }}>ORIGIN:</span>
                    <span>{item.origin}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ opacity: 0.6 }}>CALORIES:</span>
                    <span style={{ color: 'var(--color-red)' }}>{item.calories}</span>
                  </div>
                </div>

                <div style={{ marginTop: '16px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, opacity: 0.6, display: 'block', marginBottom: '6px' }}>INGREDIENTS:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {item.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 850,
                          backgroundColor: 'var(--color-sand)',
                          border: '1.5px solid var(--color-espresso)',
                          padding: '3px 8px',
                          borderRadius: '20px',
                          textTransform: 'uppercase',
                        }}
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Click instruction */}
              <span style={{ fontFamily: 'var(--font-hand)', fontSize: '1.5rem', color: 'var(--color-gold)', textAlign: 'center', fontWeight: 'bold' }}>
                ⚡ Click to Customize!
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Hover specs overlay style rules */}
      <style>{`
        .polaroid:hover .menu-details-overlay {
          opacity: 1 !important;
          transform: scale(1) !important;
          pointer-events: auto !important;
        }
      `}</style>

      <div className="rip-edge-bottom" />
    </section>
  );
};
export default Menu;
