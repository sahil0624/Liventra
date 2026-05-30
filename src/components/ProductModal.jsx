import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingCart, Heart, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import confetti from 'canvas-confetti';

export default function ProductModal({ product, onClose }) {
  const { addToCart, wishlist, toggleWishlist, setIsCartOpen } = useCart();

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#00E5FF', '#8B5CF6', '#FFFFFF'],
    });
    setIsCartOpen(true);
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)',
          }}
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '850px',
            borderRadius: '24px',
            overflow: 'hidden',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--glass-border)',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'background 0.3s',
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
          >
            <X size={20} />
          </button>

          {/* Scrollable Container */}
          <div style={{ overflowY: 'auto', padding: '40px', display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }} className="modal-grid">
            {/* Product Image */}
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--glass-border)',
                borderRadius: '16px',
                height: '350px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  maxHeight: '90%',
                  maxWidth: '90%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 10px 20px rgba(0, 229, 255, 0.25))',
                }}
              />
            </div>

            {/* Product Details */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  {product.category}
                </span>
                <h2 style={{ fontSize: '2rem', color: '#FFFFFF', margin: '8px 0 15px' }}>
                  {product.title}
                </h2>

                {/* Rating and Reviews */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', color: '#F59E0B' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < Math.floor(product.rating) ? '#F59E0B' : 'none'} />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.9rem', color: '#FFFFFF', fontWeight: 'bold' }}>{product.rating}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>({product.reviews} customer reviews)</span>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '25px', lineHeight: 1.6 }}>
                  {product.desc}
                </p>

                {/* Specifications */}
                <div style={{ marginBottom: '30px' }}>
                  <h4 style={{ color: '#FFFFFF', fontSize: '0.95rem', fontWeight: 600, marginBottom: '12px' }}>Product Features:</h4>
                  <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }} className="specs-list">
                    {product.specs.map((spec, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-cyan)' }} />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                {/* Price and Actions */}
                <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '15px' }}>
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Unit Price</p>
                    <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>${product.price.toFixed(2)}</span>
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        width: '50px',
                        height: '50px',
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isWishlisted ? 'var(--accent-violet)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
                      onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
                    >
                      <Heart size={20} fill={isWishlisted ? 'var(--accent-violet)' : 'none'} />
                    </button>

                    {/* Add to Cart */}
                    <button
                      onClick={handleAddToCart}
                      className="btn btn-primary btn-glow"
                      style={{ height: '50px', borderRadius: '16px', padding: '0 25px' }}
                    >
                      <ShoppingCart size={18} /> Add to Cart
                    </button>
                  </div>
                </div>

                {/* Cyber Trust badge */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '15px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                  <ShieldCheck size={14} style={{ color: 'var(--accent-cyan)' }} />
                  <span>30-Day Futuristic Return Guarantee & 1-Year Warranty Included.</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .modal-grid {
          grid-template-columns: 1fr;
        }
        .specs-list {
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .modal-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .specs-list {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </AnimatePresence>
  );
}
