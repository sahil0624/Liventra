import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Menu, X, ShoppingCart, Heart, Search, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { cartCount, wishlist, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Categories', href: '#categories' },
    { label: 'Featured Products', href: '#products' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Reviews', href: '#reviews' },
  ];

  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: '20px',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 100,
          pointerEvents: 'none',
        }}
      >
        <motion.nav 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel"
          style={{
            width: '90%',
            maxWidth: '1200px',
            height: '70px',
            borderRadius: '35px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 30px',
            pointerEvents: 'auto',
          }}
        >
          {/* Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', gap: '8px' }}>
            <span 
              className="text-glow-cyan"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.6rem',
                fontWeight: 800,
                background: 'linear-gradient(90deg, #FFFFFF, var(--accent-cyan))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.1em'
              }}
            >
              LIVENTRA
            </span>
          </a>

          {/* Desktop Links */}
          <div style={{ display: 'none', gap: '30px', alignItems: 'center' }} className="md-flex-layout">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => e.target.style.color = '#FFFFFF'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            {/* Search bar */}
            <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
              <motion.input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                animate={{ width: isSearchExpanded ? '180px' : '0px', opacity: isSearchExpanded ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '15px',
                  padding: isSearchExpanded ? '6px 12px 6px 32px' : '0px',
                  color: '#FFFFFF',
                  outline: 'none',
                  fontSize: '0.85rem',
                }}
              />
              <button
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: '5px',
                  position: isSearchExpanded ? 'absolute' : 'static',
                  left: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Search size={18} style={{ color: isSearchExpanded ? 'var(--accent-cyan)' : 'inherit' }} />
              </button>
            </div>

            {/* Wishlist Indicator */}
            <div style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              <Heart size={20} style={{ color: wishlist.length > 0 ? 'var(--accent-violet)' : 'var(--text-secondary)' }} />
              {wishlist.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: 'var(--accent-violet)',
                    color: '#FFFFFF',
                    fontSize: '0.65rem',
                    fontWeight: 'bold',
                    borderRadius: '50%',
                    width: '14px',
                    height: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {wishlist.length}
                </span>
              )}
            </div>

            {/* Cart Icon */}
            <div 
              onClick={() => setIsCartOpen(true)}
              style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              <ShoppingCart size={20} style={{ color: 'var(--text-secondary)' }} />
              {cartCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: 'var(--accent-cyan)',
                    color: 'var(--bg-primary)',
                    fontSize: '0.65rem',
                    fontWeight: 'bold',
                    borderRadius: '50%',
                    width: '14px',
                    height: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {cartCount}
                </span>
              )}
            </div>

            {/* Hamburger (Mobile) */}
            <button
              className="md-none-layout"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* CSS Helper for Responsive Navbar */}
      <style>{`
        .md-flex-layout {
          display: none;
        }
        .md-none-layout {
          display: block;
        }
        @media (min-width: 768px) {
          .md-flex-layout {
            display: flex !important;
          }
          .md-none-layout {
            display: none !important;
          }
        }
      `}</style>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-panel"
            style={{
              position: 'fixed',
              top: '100px',
              left: '5%',
              width: '90%',
              borderRadius: '20px',
              zIndex: 99,
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  borderRadius: '10px',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
              >
                {link.label}
                <ChevronRight size={16} />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
