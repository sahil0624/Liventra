import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductModal from './ProductModal';
import confetti from 'canvas-confetti';

export const productsList = [
  {
    id: 1,
    title: "AeroCollar™ - Smart GPS Pet Collar",
    price: 129.00,
    rating: 4.9,
    reviews: 124,
    image: "/images/pet_essentials_category.png",
    category: "Pet Essentials",
    desc: "Track your pet in real time and illuminate their path with a custom LED glow controlled via smartphone.",
    specs: ["Real-time GPS Tracking", "Cyber-Glow Neon Strip", "USB-C Rechargeable", "Waterproof IP68"]
  },
  {
    id: 2,
    title: "Lumina™ - Ultrasonic Facial Massager",
    price: 89.00,
    rating: 4.8,
    reviews: 98,
    image: "/images/beauty_self_care_category.png",
    category: "Beauty & Self-Care",
    desc: "Harness ultrasonic vibrations and light therapy to revitalize skin, increase collagen, and refresh facial tone.",
    specs: ["Ultrasonic Micro-vibrations", "Red/Blue Light Therapy", "Cordless Induction Charge", "Ergonomic Sculpted Grip"]
  },
  {
    id: 3,
    title: "NomadPack™ - Modular Tech Organizer",
    price: 65.00,
    rating: 4.7,
    reviews: 180,
    image: "/images/travel_smart_category.png",
    category: "Travel Smart",
    desc: "Pack smarter with customizable magnetic grids, weather-resistant fabric, and dedicated slots for all tech devices.",
    specs: ["Waterproof Carbon Shell", "Custom Magnetic Dividers", "External USB Access", "RFID Protection Pocket"]
  },
  {
    id: 4,
    title: "SpaceGrid™ - Modular Desktop Organizer",
    price: 49.00,
    rating: 4.9,
    reviews: 85,
    image: "/images/home_organization_category.png",
    category: "Home Organization",
    desc: "Organize keys, phones, wallets, and pens in a premium geometric acrylic frame featuring built-in charging pads.",
    specs: ["Smoky Acrylic Panels", "Integrated Wireless Charger", "Magnetic Cable Docking", "Modular Sliding Slots"]
  }
];

export default function TrendingProducts() {
  const { addToCart, wishlist, toggleWishlist, setIsCartOpen } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleQuickAdd = (product, e) => {
    e.stopPropagation();
    addToCart(product);
    
    // Confetti effect from the cursor region
    const rect = e.target.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    confetti({
      particleCount: 50,
      spread: 45,
      origin: { x, y },
      colors: ['#00E5FF', '#8B5CF6', '#FFFFFF'],
    });

    setIsCartOpen(true);
  };

  const handleWishlist = (id, e) => {
    e.stopPropagation();
    toggleWishlist(id);
  };

  return (
    <section id="products" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-cyan)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Curated
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '10px', color: '#FFFFFF' }}>
            Trending Innovations
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '15px auto 0' }}>
            Explore state-of-the-art products chosen by our lifestyle engineers for durability, aesthetics, and smart utility.
          </p>
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '30px',
          }}
        >
          {productsList.map((product, idx) => {
            const isWishlisted = wishlist.includes(product.id);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`glass-card glass-card-${product.id % 2 === 0 ? 'violet' : 'cyan'}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                }}
                onClick={() => setSelectedProduct(product)}
              >
                {/* Product Image Panel */}
                <div
                  style={{
                    position: 'relative',
                    height: '240px',
                    background: 'rgba(255, 255, 255, 0.01)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    borderBottom: '1px solid var(--glass-border)',
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                    style={{
                      maxHeight: '80%',
                      maxWidth: '80%',
                      objectFit: 'contain',
                      transition: 'transform 0.5s ease',
                    }}
                  />

                  {/* Overlays */}
                  <div
                    className="product-overlay"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(5, 5, 5, 0.4)',
                      opacity: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'opacity 0.3s ease',
                      backdropFilter: 'blur(4px)',
                    }}
                  >
                    <div
                      style={{
                        background: '#FFFFFF',
                        color: 'var(--bg-primary)',
                        padding: '10px 20px',
                        borderRadius: '25px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                      }}
                    >
                      <Eye size={16} /> Quick View
                    </div>
                  </div>

                  {/* Wishlist Heart Toggle */}
                  <button
                    onClick={(e) => handleWishlist(product.id, e)}
                    style={{
                      position: 'absolute',
                      top: '15px',
                      right: '15px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '50%',
                      width: '38px',
                      height: '38px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 3,
                      color: isWishlisted ? 'var(--accent-violet)' : '#FFFFFF',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.08)'}
                    onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.03)'}
                  >
                    <Heart size={18} fill={isWishlisted ? 'var(--accent-violet)' : 'none'} />
                  </button>
                </div>

                {/* Content Panel */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                  <div>
                    {/* Category Tag */}
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      {product.category}
                    </span>

                    {/* Product Title */}
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#FFFFFF', margin: '6px 0 12px', height: '2.5em', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                      {product.title}
                    </h3>

                    {/* Rating */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '15px' }}>
                      <Star size={14} fill="#F59E0B" color="#F59E0B" />
                      <span style={{ fontSize: '0.85rem', color: '#FFFFFF', fontWeight: 'bold' }}>{product.rating}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>({product.reviews})</span>
                    </div>
                  </div>

                  {/* Pricing and Actions Row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '15px' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                      ${product.price.toFixed(2)}
                    </span>

                    <button
                      onClick={(e) => handleQuickAdd(product, e)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '12px',
                        width: '38px',
                        height: '38px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent-cyan)',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'var(--accent-cyan)';
                        e.target.style.color = 'var(--bg-primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                        e.target.style.color = 'var(--accent-cyan)';
                      }}
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick View Modal Overlay */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Style for hover overlay */}
      <style>{`
        .glass-card:hover .product-overlay {
          opacity: 1 !important;
        }
        .glass-card:hover .product-image {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
}
