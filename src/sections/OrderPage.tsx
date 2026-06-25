import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Mascot } from '../components/Mascot';
import { sound } from '../components/SoundManager';

interface Product {
  id: number;
  name: string;
  price: number;
  desc: string;
  category: 'coffee' | 'pizza' | 'burger' | 'pasta';
  emoji: string;
  customizationType: 'coffee' | 'pizza' | 'burger' | 'pasta';
}

interface CartItem {
  cartId: number;
  product: Product;
  quantity: number;
  notes: string;
  customPrice: number;
}

interface OrderPageProps {
  onBackToHome: () => void;
  initialProductId?: number | null;
}

export const OrderPage: React.FC<OrderPageProps> = ({ onBackToHome, initialProductId }) => {
  const [activeCategory, setActiveCategory] = useState<'coffee' | 'pizza' | 'burger' | 'pasta'>('coffee');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeProductForCustomization, setActiveProductForCustomization] = useState<Product | null>(null);
  const [checkoutReceipt, setCheckoutReceipt] = useState<{ id: string; items: CartItem[]; total: number } | null>(null);
  const [showFlash, setShowFlash] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  // Auto-open customization when product is selected from homepage
  useEffect(() => {
    if (initialProductId) {
      const prod = products.find(p => p.id === initialProductId);
      if (prod) {
        setActiveProductForCustomization(prod);
        setActiveCategory(prod.category);
      }
    }
  }, [initialProductId]);

  // Customization choices state
  const [selectedSize, setSelectedSize] = useState<'regular' | 'large'>('regular');
  const [selectedMilk, setSelectedMilk] = useState<'dairy' | 'oat' | 'almond'>('dairy');
  const [extraToppings, setExtraToppings] = useState<string[]>([]);
  const [isDoublePatty, setIsDoublePatty] = useState(false);
  const [extraCheese, setExtraCheese] = useState(false);

  // Check window size for mobile layouts
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 850);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Products Database
  const products: Product[] = [
    // Coffee
    { id: 101, name: 'The Cloud Macchiato', price: 240, desc: 'Triple layer espresso, cold milk foam, gold caramel.', category: 'coffee', emoji: '☕', customizationType: 'coffee' },
    { id: 102, name: 'Smoked Caramel Latte', price: 260, desc: 'Toasted pecan, double espresso cream, caramel.', category: 'coffee', emoji: '🍯', customizationType: 'coffee' },
    { id: 103, name: 'Rosewater Cold Brew', price: 285, desc: 'Spiced floral infusion, slow-dripped 18 hours.', category: 'coffee', emoji: '🌹', customizationType: 'coffee' },
    // Pizza
    { id: 201, name: 'Sourdough Burrata Pizza', price: 450, desc: '48hr fermented crust, burrata, basil marinara.', category: 'pizza', emoji: '🍕', customizationType: 'pizza' },
    { id: 202, name: 'Truffle Pesto Pizza', price: 480, desc: 'Creamy pesto, wild mushrooms, white truffle oil.', category: 'pizza', emoji: '🍄', customizationType: 'pizza' },
    { id: 203, name: 'Spiced Hot Jalapeno Pizza', price: 420, desc: 'Fiery tomato sauce, jalapenos, fresh mozzarella.', category: 'pizza', emoji: '🌶️', customizationType: 'pizza' },
    // Burgers
    { id: 301, name: 'Social Double Smash Burger', price: 320, desc: 'Crisp seared patties, cheddar, secret sauce.', category: 'burger', emoji: '🍔', customizationType: 'burger' },
    { id: 302, name: 'Truffle Swiss Cheese Burger', price: 340, desc: 'Sautéed mushrooms, swiss cheese, truffle mayo.', category: 'burger', emoji: '🧀', customizationType: 'burger' },
    { id: 303, name: 'Spicy Crispy Paneer Burger', price: 290, desc: 'Crispy paneer block, coleslaw, fiery house spice.', category: 'burger', emoji: '🍔', customizationType: 'burger' },
    // Pasta & Bowls
    { id: 401, name: 'Truffle Mushroom Fettuccine', price: 360, desc: 'Fresh rolled pasta, wild mushrooms, parmesan cream.', category: 'pasta', emoji: '🍝', customizationType: 'pasta' },
    { id: 402, name: 'Chili Garlic Hakka Noodles', price: 280, desc: 'Wok tossed noodles, charred garlic shoots, chili oil.', category: 'pasta', emoji: '🍜', customizationType: 'pasta' },
    { id: 403, name: 'Creamy Burrata Pomodoro', price: 340, desc: 'Rigatoni pasta, San Marzano marinara, fresh burrata.', category: 'pasta', emoji: '🍅', customizationType: 'pasta' }
  ];

  const handleOpenCustomization = (product: Product) => {
    sound.playSFX('click');
    setActiveProductForCustomization(product);
    setSelectedSize('regular');
    setSelectedMilk('dairy');
    setExtraToppings([]);
    setIsDoublePatty(false);
    setExtraCheese(false);
  };

  const handleAddToBasket = () => {
    if (!activeProductForCustomization) return;

    sound.playSFX('register');

    let extraCost = 0;
    let notes = '';

    if (activeProductForCustomization.customizationType === 'coffee') {
      if (selectedSize === 'large') {
        extraCost += 40;
        notes += 'Large';
      } else {
        notes += 'Regular';
      }
      if (selectedMilk !== 'dairy') {
        extraCost += 60;
        notes += `, ${selectedMilk.toUpperCase()} Milk`;
      }
    } else if (activeProductForCustomization.customizationType === 'pizza') {
      extraToppings.forEach(t => {
        if (t === 'Burrata') extraCost += 100;
        if (t === 'Truffle Oil') extraCost += 80;
        if (t === 'Extra Basil') extraCost += 20;
      });
      if (extraToppings.length > 0) {
        notes += `Add: ${extraToppings.join(', ')}`;
      }
    } else if (activeProductForCustomization.customizationType === 'burger') {
      if (isDoublePatty) {
        extraCost += 90;
        notes += 'Double Patty';
      } else {
        notes += 'Single Patty';
      }
      if (extraCheese) {
        extraCost += 40;
        notes += ', Extra Cheese';
      }
    } else if (activeProductForCustomization.customizationType === 'pasta') {
      if (extraToppings.includes('Extra Mushrooms')) {
        extraCost += 60;
        notes += 'Extra Mushrooms';
      }
      if (extraToppings.includes('Extra Chili Oil')) {
        extraCost += 30;
        notes += (notes ? ', ' : '') + 'Extra Chili Oil';
      }
    }

    const cartItem: CartItem = {
      cartId: Date.now(),
      product: activeProductForCustomization,
      quantity: 1,
      notes,
      customPrice: activeProductForCustomization.price + extraCost
    };

    setCart(prev => [...prev, cartItem]);
    setActiveProductForCustomization(null);
    if (isMobile) setMobileCartOpen(true);
  };

  const handleUpdateQuantity = (cartId: number, delta: number) => {
    sound.playSFX('bean');
    setCart(prev =>
      prev
        .map(item => {
          if (item.cartId === cartId) {
            return { ...item, quantity: Math.max(0, item.quantity + delta) };
          }
          return item;
        })
        .filter(item => item.quantity > 0)
    );
  };

  const calculateSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.customPrice * item.quantity, 0);
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    
    sound.playSFX('click');
    setShowFlash(true);
    setTimeout(() => {
      setShowFlash(false);
      sound.playSFX('register');
      confetti({ particleCount: 150, spread: 80 });
      
      const orderId = `SC-${Math.floor(Math.random() * 9000) + 1000}`;
      setCheckoutReceipt({
        id: orderId,
        items: [...cart],
        total: calculateSubtotal()
      });
      setCart([]);
      setMobileCartOpen(false);
    }, 200);
  };

  const activeCategoryProducts = products.filter(p => p.category === activeCategory);

  // Renders the customization options inside the notepad
  const renderCustomizationOptions = (product: Product) => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', gap: '15px', borderBottom: '2.5px dashed var(--color-espresso)', paddingBottom: '12px', marginBottom: '15px' }}>
          <span style={{ fontSize: '2.8rem' }}>{product.emoji}</span>
          <div>
            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-espresso)', textTransform: 'uppercase' }}>
              {product.name}
            </h3>
            <span style={{ fontWeight: 800, color: 'var(--color-red)', fontSize: '1.05rem' }}>₹{product.price}</span>
          </div>
        </div>

        <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 430px)', paddingRight: '5px' }}>
          {product.customizationType === 'coffee' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <h4 style={{ fontWeight: 850, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '6px' }}>Select Size:</h4>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                    <input type="radio" checked={selectedSize === 'regular'} onChange={() => setSelectedSize('regular')} name="size" style={{ accentColor: 'var(--color-espresso)' }} /> Regular
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                    <input type="radio" checked={selectedSize === 'large'} onChange={() => setSelectedSize('large')} name="size" style={{ accentColor: 'var(--color-espresso)' }} /> Large (+₹40)
                  </label>
                </div>
              </div>

              <div>
                <h4 style={{ fontWeight: 850, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '6px' }}>Milk Type:</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                    <input type="radio" checked={selectedMilk === 'dairy'} onChange={() => setSelectedMilk('dairy')} name="milk" style={{ accentColor: 'var(--color-espresso)' }} /> Standard Dairy
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                    <input type="radio" checked={selectedMilk === 'oat'} onChange={() => setSelectedMilk('oat')} name="milk" style={{ accentColor: 'var(--color-espresso)' }} /> Organic Oat (+₹60)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                    <input type="radio" checked={selectedMilk === 'almond'} onChange={() => setSelectedMilk('almond')} name="milk" style={{ accentColor: 'var(--color-espresso)' }} /> Roasted Almond (+₹60)
                  </label>
                </div>
              </div>
            </div>
          )}

          {product.customizationType === 'pizza' && (
            <div>
              <h4 style={{ fontWeight: 850, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>Add Extra Toppings:</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={extraToppings.includes('Burrata')}
                    onChange={e => {
                      if (e.target.checked) setExtraToppings(prev => [...prev, 'Burrata']);
                      else setExtraToppings(prev => prev.filter(t => t !== 'Burrata'));
                    }}
                    style={{ width: '16px', height: '16px', accentColor: 'var(--color-espresso)' }}
                  />
                  Creamy Burrata (+₹100)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={extraToppings.includes('Truffle Oil')}
                    onChange={e => {
                      if (e.target.checked) setExtraToppings(prev => [...prev, 'Truffle Oil']);
                      else setExtraToppings(prev => prev.filter(t => t !== 'Truffle Oil'));
                    }}
                    style={{ width: '16px', height: '16px', accentColor: 'var(--color-espresso)' }}
                  />
                  White Truffle Oil (+₹80)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={extraToppings.includes('Extra Basil')}
                    onChange={e => {
                      if (e.target.checked) setExtraToppings(prev => [...prev, 'Extra Basil']);
                      else setExtraToppings(prev => prev.filter(t => t !== 'Extra Basil'));
                    }}
                    style={{ width: '16px', height: '16px', accentColor: 'var(--color-espresso)' }}
                  />
                  Fresh Farm Basil (+₹20)
                </label>
              </div>
            </div>
          )}

          {product.customizationType === 'burger' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <h4 style={{ fontWeight: 850, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '6px' }}>Patty Selection:</h4>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                    <input type="radio" checked={!isDoublePatty} onChange={() => setIsDoublePatty(false)} name="patty" style={{ accentColor: 'var(--color-espresso)' }} /> Single Patty
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                    <input type="radio" checked={isDoublePatty} onChange={() => setIsDoublePatty(true)} name="patty" style={{ accentColor: 'var(--color-espresso)' }} /> Double Smash (+₹90)
                  </label>
                </div>
              </div>

              <div>
                <h4 style={{ fontWeight: 850, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '6px' }}>Cheese:</h4>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={extraCheese}
                    onChange={e => setExtraCheese(e.target.checked)}
                    style={{ width: '16px', height: '16px', accentColor: 'var(--color-espresso)' }}
                  />
                  Add Cheddar Melt (+₹40)
                </label>
              </div>
            </div>
          )}

          {product.customizationType === 'pasta' && (
            <div>
              <h4 style={{ fontWeight: 850, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>Add-ons:</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={extraToppings.includes('Extra Mushrooms')}
                    onChange={e => {
                      if (e.target.checked) setExtraToppings(prev => [...prev, 'Extra Mushrooms']);
                      else setExtraToppings(prev => prev.filter(t => t !== 'Extra Mushrooms'));
                    }}
                    style={{ width: '16px', height: '16px', accentColor: 'var(--color-espresso)' }}
                  />
                  Sautéed Mushrooms (+₹60)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={extraToppings.includes('Extra Chili Oil')}
                    onChange={e => {
                      if (e.target.checked) setExtraToppings(prev => [...prev, 'Extra Chili Oil']);
                      else setExtraToppings(prev => prev.filter(t => t !== 'Extra Chili Oil'));
                    }}
                    style={{ width: '16px', height: '16px', accentColor: 'var(--color-espresso)' }}
                  />
                  Sichuan Chili Oil (+₹30)
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <button
          onClick={() => setActiveProductForCustomization(null)}
          className="custom-btn custom-btn-secondary"
          style={{ flex: 1, padding: '10px', fontSize: '0.8rem' }}
        >
          Cancel
        </button>
        <button
          onClick={handleAddToBasket}
          className="custom-btn"
          style={{ flex: 2, padding: '10px', fontSize: '0.8rem' }}
        >
          Add to Basket
        </button>
      </div>
    </div>
  );

  // Renders the shopping cart items list inside the notepad
  const renderCartContents = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div>
        <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', fontWeight: 900, textTransform: 'uppercase', marginBottom: '15px', borderBottom: '2px solid var(--color-espresso)', paddingBottom: '5px' }}>
          YOUR BASKET
        </h3>
        
        <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 350px)', display: 'flex', flexDirection: 'column', gap: '15px', paddingRight: '5px' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', opacity: 0.6, marginTop: '40px' }}>
              <Mascot emotion="sleeping" scale={0.7} floating={false} />
              <p style={{ fontFamily: 'var(--font-hand)', fontSize: '1.8rem', marginTop: '10px', fontWeight: 'bold' }}>
                Your notepad is blank!
              </p>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.cartId}
                style={{
                  borderBottom: '1.5px dashed var(--color-espresso)',
                  paddingBottom: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.9rem' }}>
                  <span>
                    {item.product.emoji} {item.product.name}
                  </span>
                  <span style={{ color: 'var(--color-red)' }}>₹{item.customPrice * item.quantity}</span>
                </div>
                {item.notes && (
                  <span style={{ fontSize: '0.75rem', opacity: 0.7, fontStyle: 'italic', fontWeight: 600 }}>
                    {item.notes}
                  </span>
                )}
                {/* Quantity Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
                  <button
                    onClick={() => handleUpdateQuantity(item.cartId, -1)}
                    style={{ width: '22px', height: '22px', border: '1.5px solid var(--color-espresso)', background: 'white', borderRadius: '3px', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.cartId, 1)}
                    style={{ width: '22px', height: '22px', border: '1.5px solid var(--color-espresso)', background: 'white', borderRadius: '3px', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {cart.length > 0 && (
        <div style={{ borderTop: '2.5px solid var(--color-espresso)', paddingTop: '15px', marginTop: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '1.15rem', marginBottom: '15px' }}>
            <span>SUBTOTAL:</span>
            <span style={{ color: 'var(--color-red)' }}>₹{calculateSubtotal()}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="custom-btn wiggle-hover"
            style={{ width: '100%', fontSize: '0.85rem' }}
          >
            🚀 Place Pickup Order
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div
      className="notebook-paper"
      style={{
        width: '100%',
        minHeight: '100vh',
        padding: '100px 24px 60px 24px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflowX: 'hidden',
      }}
    >
      {/* Shutter Camera Flash Overlay */}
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
          }}
        />
      )}

      {/* Floating mini cart button on MOBILE only */}
      {isMobile && cart.length > 0 && (
        <button
          onClick={() => {
            sound.playSFX('click');
            setMobileCartOpen(true);
          }}
          className="custom-btn wiggle-hover"
          style={{
            position: 'fixed',
            bottom: '25px',
            right: '25px',
            zIndex: 850,
            padding: '12px 24px',
            transform: 'rotate(2deg)',
            boxShadow: '4px 4px 0px var(--color-espresso)',
          }}
        >
          🛒 Basket ({cart.reduce((a, b) => a + b.quantity, 0)})
        </button>
      )}

      {/* Categories navbar */}
      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
          zIndex: 5,
        }}
      >
        <button
          onClick={onBackToHome}
          className="custom-btn custom-btn-secondary wiggle-hover"
          style={{
            padding: '8px 16px',
            fontSize: '0.8rem',
            transform: 'rotate(-3deg)',
          }}
        >
          🎛️ Back to Cafe
        </button>

        <h1
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '2rem',
            color: 'var(--color-espresso)',
            fontWeight: 950,
            letterSpacing: '-0.8px',
          }}
        >
          SOCIAL ORDER DESK
        </h1>

        <div style={{ width: '100px' }} />
      </div>

      {/* Split Pane Main Layout */}
      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: '40px',
          alignItems: 'flex-start',
          zIndex: 5,
        }}
      >
        {/* Left Column: Category Tabs & Food Cards (60% width on Desktop) */}
        <div style={{ flex: 1.6, width: '100%', minWidth: 0 }}>
          {/* Category Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              overflowX: 'auto',
              paddingBottom: '10px',
              marginBottom: '30px',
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

          {/* Product Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '24px',
            }}
          >
            {activeCategoryProducts.map(product => (
              <div
                key={product.id}
                className="polaroid wiggle-always"
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '250px',
                  border: activeProductForCustomization?.id === product.id ? '3px solid var(--color-gold)' : '2px solid var(--color-espresso)',
                  '--r': `${Math.random() * 4 - 2}deg`,
                } as any}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
                    <span style={{ fontSize: '2.5rem' }}>{product.emoji}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 900,
                        fontSize: '1.15rem',
                        color: 'var(--color-espresso)',
                        backgroundColor: 'var(--color-sand)',
                        padding: '4px 10px',
                        borderRadius: '2px',
                        border: '2px solid var(--color-espresso)',
                        transform: 'rotate(4deg)',
                      }}
                    >
                      ₹{product.price}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-espresso)', fontSize: '1.1rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '5px', letterSpacing: '-0.3px' }}>
                    {product.name}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-espresso)', opacity: 0.8, lineHeight: 1.3, fontWeight: 600 }}>
                    {product.desc}
                  </p>
                </div>

                <button
                  onClick={() => handleOpenCustomization(product)}
                  className="custom-btn wiggle-hover"
                  style={{
                    width: '100%',
                    padding: '10px',
                    fontSize: '0.75rem',
                    marginTop: '15px',
                    boxShadow: '2px 2px 0px var(--color-espresso)',
                  }}
                >
                  ⚡ Configure
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Sticky Action Notepad (40% width on Desktop, Hidden/Overlay on Mobile) */}
        {!isMobile && (
          <div style={{ flex: 1, width: '100%', position: 'sticky', top: '100px' }}>
            <div
              className="lined-paper"
              style={{
                width: '100%',
                minHeight: '450px',
                height: 'calc(100vh - 180px)',
                border: '3px solid var(--color-espresso)',
                boxShadow: '6px 6px 0px var(--color-espresso)',
                borderRadius: '6px',
                padding: '30px 20px 30px 60px', // margins to clear red notebook line
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div className="tape" style={{ top: '-25px', left: '35%', backgroundColor: 'rgba(230, 227, 219, 0.85)' }} />

              {activeProductForCustomization ? (
                renderCustomizationOptions(activeProductForCustomization)
              ) : (
                renderCartContents()
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Customizer overlay popup */}
      {isMobile && activeProductForCustomization && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(26,26,26,0.4)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setActiveProductForCustomization(null)}
        >
          <div
            className="polaroid wiggle-always"
            style={{
              width: '100%',
              maxWidth: '400px',
              padding: '24px',
              backgroundColor: 'white',
              cursor: 'default',
            }}
            onClick={e => e.stopPropagation()}
          >
            {renderCustomizationOptions(activeProductForCustomization)}
          </div>
        </div>
      )}

      {/* Mobile Cart Drawer Overlay popup */}
      {isMobile && mobileCartOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(26,26,26,0.4)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setMobileCartOpen(false)}
        >
          <div
            className="lined-paper"
            style={{
              width: '100%',
              maxWidth: '400px',
              minHeight: '400px',
              padding: '40px 20px 24px 60px',
              backgroundColor: 'var(--bg-warm-ivory)',
              border: '3px solid var(--color-espresso)',
              borderRadius: '6px',
              cursor: 'default',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
              <button
                onClick={() => setMobileCartOpen(false)}
                className="custom-btn custom-btn-secondary"
                style={{ padding: '4px 10px', fontSize: '0.7rem' }}
              >
                ✕ Close
              </button>
            </div>
            {renderCartContents()}
          </div>
        </div>
      )}

      {/* Checkout Receipt Ticket Modal (Centered overlay for physical card print feel) */}
      {checkoutReceipt && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(26,26,26,0.5)',
            backdropFilter: 'blur(8px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
          onClick={() => setCheckoutReceipt(null)}
        >
          <div
            className="polaroid wiggle-always"
            style={{
              width: '100%',
              maxWidth: '360px',
              backgroundColor: '#ffffff',
              border: '3px solid var(--color-espresso)',
              padding: '24px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
              cursor: 'default',
              animation: 'zoom-in-polaroid 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ textAlign: 'center', borderBottom: '2.5px dashed var(--color-espresso)', paddingBottom: '10px', marginBottom: '15px' }}>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', fontWeight: 900, textTransform: 'uppercase' }}>
                SOCIAL KITCHEN RECEIPT
              </h3>
              <p style={{ fontSize: '0.75rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '1px' }}>
                Faridabad, India
              </p>
            </div>

            <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '15px' }}>
              <table style={{ width: '100%', fontSize: '0.85rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1.5px solid var(--color-espresso)' }}>
                    <th style={{ textAlign: 'left', paddingBottom: '5px' }}>Qty</th>
                    <th style={{ textAlign: 'left', paddingBottom: '5px' }}>Item</th>
                    <th style={{ textAlign: 'right', paddingBottom: '5px' }}>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {checkoutReceipt.items.map(item => (
                    <tr key={item.cartId} style={{ borderBottom: '1.5px dashed rgba(26,26,26,0.1)' }}>
                      <td style={{ padding: '6px 0', verticalAlign: 'top' }}>{item.quantity}x</td>
                      <td style={{ padding: '6px 0', verticalAlign: 'top' }}>
                        <div style={{ fontWeight: 700 }}>{item.product.name}</div>
                        {item.notes && <div style={{ fontSize: '0.7rem', opacity: 0.6, fontStyle: 'italic', fontWeight: 600 }}>({item.notes})</div>}
                      </td>
                      <td style={{ padding: '6px 0', textAlign: 'right', verticalAlign: 'top', fontWeight: 700 }}>₹{item.customPrice * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ borderTop: '2px dashed var(--color-espresso)', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.85rem', fontWeight: 600 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal:</span>
                <span>₹{checkoutReceipt.total}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>GST (5%):</span>
                <span>₹{Math.round(checkoutReceipt.total * 0.05)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '1rem', borderTop: '2px solid var(--color-espresso)', paddingTop: '6px', marginTop: '4px' }}>
                <span>TOTAL PAID:</span>
                <span style={{ color: 'var(--color-red)' }}>₹{checkoutReceipt.total + Math.round(checkoutReceipt.total * 0.05)}</span>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '20px', backgroundColor: 'var(--color-cream)', border: '2px dashed var(--color-espresso)', padding: '10px', borderRadius: '4px' }}>
              <p style={{ fontWeight: 900, fontSize: '0.85rem', color: 'var(--color-espresso)' }}>
                ORDER ID: <span style={{ color: 'var(--color-gold)' }}>{checkoutReceipt.id}</span>
              </p>
              <p style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '2px', fontWeight: 700 }}>
                ⏰ Ready for pickup in 15 mins!
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', gap: '10px', alignItems: 'center' }}>
              <Mascot emotion="greeting" scale={0.65} floating={true} />
              <button
                onClick={() => setCheckoutReceipt(null)}
                className="custom-btn wiggle-hover"
                style={{ padding: '8px 16px', fontSize: '0.75rem', boxShadow: '2px 2px 0px var(--color-espresso)' }}
              >
                Thanks!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default OrderPage;
