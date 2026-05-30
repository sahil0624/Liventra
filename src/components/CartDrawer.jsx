import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, CreditCard, Tag, Check, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    clearCart,
  } = useCart();

  const [step, setStep] = useState(1); // 1 = Cart review, 2 = Payment form, 3 = Success
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);

  // Checkout Form State
  const [shippingName, setShippingName] = useState('');
  const [shippingEmail, setShippingEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'LIVENTRA10') {
      setDiscountPercent(10);
      setPromoApplied(true);
      setPromoError(false);
      confetti({
        particleCount: 30,
        spread: 30,
        colors: ['#00E5FF', '#8B5CF6'],
      });
    } else {
      setPromoError(true);
    }
  };

  const discountAmount = subtotal * (discountPercent / 100);
  const finalTotal = subtotal - discountAmount;

  const handleCardNumberChange = (e) => {
    // Format card number to 4-digit groups
    const val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formatted = '';
    for (let i = 0; i < val.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += val[i];
    }
    setCardNumber(formatted.substring(0, 19));
  };

  const handleExpiryChange = (e) => {
    const val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formatted = val;
    if (val.length >= 2) {
      formatted = val.substring(0, 2) + '/' + val.substring(2, 4);
    }
    setCardExpiry(formatted.substring(0, 5));
  };

  const handlePaySubmit = (e) => {
    e.preventDefault();
    if (!shippingName || !shippingEmail || !cardNumber || !cardExpiry || !cardCvc) return;

    setStep(3);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00E5FF', '#8B5CF6', '#FFFFFF'],
    });
  };

  const handleCloseSuccess = () => {
    clearCart();
    setStep(1);
    setPromoCode('');
    setDiscountPercent(0);
    setPromoApplied(false);
    setIsCartOpen(false);
    
    // Clear form
    setShippingName('');
    setShippingEmail('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000 }}>
          {/* Backdrop Blur */}
          <motion
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => step !== 3 && setIsCartOpen(false)}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(10px)',
            }}
          />

          {/* Drawer Box */}
          <motion
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="glass-panel"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '460px',
              borderLeft: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '-10px 0 50px rgba(0,0,0,0.8)',
            }}
          >
            {/* STEP 1: REVIEW CART ITEMS */}
            {step === 1 && (
              <>
                {/* Header */}
                <div style={{ padding: '24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShoppingBag size={20} style={{ color: 'var(--accent-cyan)' }} />
                    <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF' }}>Your Curated Cart</h3>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}
                  >
                    <X size={22} />
                  </button>
                </div>

                {/* Items List */}
                <div style={{ flexGrow: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {cart.length === 0 ? (
                    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', color: 'var(--text-muted)' }}>
                      <ShoppingBag size={64} style={{ marginBottom: '20px', strokeWidth: 1 }} />
                      <p style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Your cart is empty.</p>
                      <a href="#products" onClick={() => setIsCartOpen(false)} style={{ color: 'var(--accent-cyan)', fontSize: '0.85rem', textDecoration: 'none', marginTop: '10px' }}>
                        Browse featured products &rarr;
                      </a>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          display: 'flex',
                          gap: '15px',
                          alignItems: 'center',
                          borderBottom: '1px solid rgba(255,255,255,0.04)',
                          paddingBottom: '15px',
                        }}
                      >
                        {/* Product Image */}
                        <div
                          style={{
                            width: '70px',
                            height: '70px',
                            background: 'rgba(255, 255, 255, 0.02)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <img src={item.image} alt={item.title} style={{ maxWidth: '85%', maxHeight: '85%', objectFit: 'contain' }} />
                        </div>

                        {/* Product Details */}
                        <div style={{ flexGrow: 1 }}>
                          <h4 style={{ fontSize: '0.9rem', color: '#FFFFFF', fontWeight: 600, height: '1.4em', overflow: 'hidden' }}>
                            {item.title}
                          </h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600, marginTop: '4px' }}>
                            ${item.price.toFixed(2)}
                          </p>

                          {/* Quantities & Delete */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '2px 8px' }}>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', display: 'flex' }}
                              >
                                <Minus size={12} />
                              </button>
                              <span style={{ fontSize: '0.85rem', color: '#FFFFFF', fontWeight: 'bold' }}>{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', display: 'flex' }}
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.id)}
                              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                              onMouseEnter={(e) => e.target.style.color = '#EF4444'}
                              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Subtotal, Promo Code & Proceed Button */}
                {cart.length > 0 && (
                  <div style={{ borderTop: '1px solid var(--glass-border)', padding: '24px', background: 'rgba(5, 5, 5, 0.4)' }}>
                    {/* Promo code line */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                      <div style={{ position: 'relative', flexGrow: 1 }}>
                        <Tag size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                          type="text"
                          placeholder="Apply LIVENTRA10"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          disabled={promoApplied}
                          style={{
                            width: '100%',
                            height: '42px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '12px',
                            padding: '0 10px 0 36px',
                            color: '#FFFFFF',
                            fontSize: '0.85rem',
                            outline: 'none',
                          }}
                        />
                      </div>
                      <button
                        onClick={handleApplyPromo}
                        disabled={promoApplied}
                        style={{
                          background: promoApplied ? 'rgba(0, 229, 255, 0.1)' : 'var(--accent-cyan)',
                          border: 'none',
                          color: promoApplied ? 'var(--accent-cyan)' : 'var(--bg-primary)',
                          borderRadius: '12px',
                          padding: '0 16px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {promoApplied ? <Check size={16} /> : 'Apply'}
                      </button>
                    </div>

                    {promoError && (
                      <p style={{ color: '#EF4444', fontSize: '0.8rem', marginTop: '-15px', marginBottom: '15px' }}>Invalid promo code. Try LIVENTRA10</p>
                    )}

                    {/* Breakdown */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      {promoApplied && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--accent-violet)' }}>
                          <span>Discount (10%)</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <span>Worldwide Eco-Shipping</span>
                        <span style={{ color: 'var(--accent-cyan)' }}>FREE</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', color: '#FFFFFF', fontWeight: 'bold', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '10px', marginTop: '5px' }}>
                        <span>Total Due</span>
                        <span>${finalTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Pay Button */}
                    <button
                      onClick={() => setStep(2)}
                      className="btn btn-primary btn-glow"
                      style={{ width: '100%', height: '50px', borderRadius: '15px' }}
                    >
                      Proceed to Secure Payment <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </>
            )}

            {/* STEP 2: SHIPPING & CREDIT CARD FORM */}
            {step === 2 && (
              <form onSubmit={handlePaySubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Header */}
                <div style={{ padding: '24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF' }}>Secure Cyber Checkout</h3>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer' }}
                  >
                    Back
                  </button>
                </div>

                {/* Shipping & Payment Fields */}
                <div style={{ flexGrow: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-cyan)', fontSize: '0.8rem', background: 'rgba(0, 229, 255, 0.05)', border: '1px solid rgba(0, 229, 255, 0.15)', padding: '8px 12px', borderRadius: '10px' }}>
                    <ShieldCheck size={16} />
                    <span>Multi-layered cryptographic pipeline active.</span>
                  </div>

                  {/* Section Title */}
                  <div>
                    <h4 style={{ color: '#FFFFFF', fontSize: '0.95rem', fontWeight: 600, marginBottom: '12px' }}>1. Shipping Information</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <input
                        type="text"
                        placeholder="Full Name"
                        required
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        style={{
                          width: '100%',
                          height: '42px',
                          background: 'rgba(255,255,255,0.02)',
                          border: '1px solid var(--glass-border)',
                          borderRadius: '10px',
                          padding: '0 12px',
                          color: '#FFFFFF',
                          fontSize: '0.85rem',
                          outline: 'none',
                        }}
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        required
                        value={shippingEmail}
                        onChange={(e) => setShippingEmail(e.target.value)}
                        style={{
                          width: '100%',
                          height: '42px',
                          background: 'rgba(255,255,255,0.02)',
                          border: '1px solid var(--glass-border)',
                          borderRadius: '10px',
                          padding: '0 12px',
                          color: '#FFFFFF',
                          fontSize: '0.85rem',
                          outline: 'none',
                        }}
                      />
                    </div>
                  </div>

                  {/* Payment Title */}
                  <div>
                    <h4 style={{ color: '#FFFFFF', fontSize: '0.95rem', fontWeight: 600, marginBottom: '12px' }}>2. Mock Credit Card</h4>
                    
                    {/* Simulated Card Graphic */}
                    <div
                      style={{
                        background: 'linear-gradient(135deg, var(--accent-violet) 0%, var(--accent-cyan) 100%)',
                        borderRadius: '16px',
                        padding: '20px',
                        color: 'var(--bg-primary)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        height: '160px',
                        marginBottom: '15px',
                        boxShadow: '0 8px 24px rgba(0, 229, 255, 0.2)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <CreditCard size={32} />
                        <span style={{ fontSize: '0.9rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)' }}>LIVENTRA</span>
                      </div>
                      
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold', letterSpacing: '0.15em', fontFamily: 'monospace' }}>
                        {cardNumber || '•••• •••• •••• ••••'}
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <p style={{ fontSize: '0.6rem', textTransform: 'uppercase', opacity: 0.7 }}>Card Holder</p>
                          <p style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{shippingName.toUpperCase() || 'YOUR NAME'}</p>
                        </div>
                        <div>
                          <p style={{ fontSize: '0.6rem', textTransform: 'uppercase', opacity: 0.7 }}>Expiry</p>
                          <p style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{cardExpiry || 'MM/YY'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <input
                        type="text"
                        placeholder="Card Number"
                        required
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        style={{
                          width: '100%',
                          height: '42px',
                          background: 'rgba(255,255,255,0.02)',
                          border: '1px solid var(--glass-border)',
                          borderRadius: '10px',
                          padding: '0 12px',
                          color: '#FFFFFF',
                          fontSize: '0.85rem',
                          outline: 'none',
                        }}
                      />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          required
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          style={{
                            width: '100%',
                            height: '42px',
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '10px',
                            padding: '0 12px',
                            color: '#FFFFFF',
                            fontSize: '0.85rem',
                            outline: 'none',
                          }}
                        />
                        <input
                          type="password"
                          placeholder="CVC"
                          required
                          maxLength={3}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value.replace(/[^0-9]/g, ''))}
                          style={{
                            width: '100%',
                            height: '42px',
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '10px',
                            padding: '0 12px',
                            color: '#FFFFFF',
                            fontSize: '0.85rem',
                            outline: 'none',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final Cost & Pay Button */}
                <div style={{ borderTop: '1px solid var(--glass-border)', padding: '24px', background: 'rgba(5, 5, 5, 0.4)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', color: '#FFFFFF', fontWeight: 'bold', marginBottom: '20px' }}>
                    <span>Total Cost</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-glow"
                    style={{ width: '100%', height: '50px', borderRadius: '15px' }}
                  >
                    Pay & Complete Curated Order
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: ORDER SUCCESS */}
            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', alignItems: 'center', padding: '40px', textAlign: 'center' }}>
                <div
                  style={{
                    background: 'rgba(0, 229, 255, 0.05)',
                    border: '1px solid rgba(0, 229, 255, 0.2)',
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)',
                    marginBottom: '30px',
                    boxShadow: '0 0 25px rgba(0, 229, 255, 0.2)',
                  }}
                >
                  <Check size={48} />
                </div>

                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '10px' }}>
                  Purchase Complete
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '30px', maxWidth: '300px', lineHeight: 1.6 }}>
                  Order **#LIV-88204** has been successfully registered. A confirmation blueprint has been transmitted to **{shippingEmail}**.
                </p>

                {/* Summary Box */}
                <div className="glass-panel" style={{ padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--glass-border)', width: '100%', marginBottom: '40px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    <span>Fulfillment Status</span>
                    <span style={{ color: 'var(--accent-cyan)' }}>Processing</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span>Est. Courier Delivery</span>
                    <span style={{ color: '#FFFFFF' }}>2-3 Business Days</span>
                  </div>
                </div>

                <button
                  onClick={handleCloseSuccess}
                  className="btn btn-primary btn-glow"
                  style={{ width: '100%', height: '50px', borderRadius: '15px' }}
                >
                  Return to Store
                </button>
              </div>
            )}
          </motion>
        </div>
      )}
    </AnimatePresence>
  );
}
