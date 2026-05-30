import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

export default function Hero() {
  // Parallax Tilt effect on Hero card
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform coordinates into rotation angles
  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section 
      id="home" 
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        paddingTop: '120px',
        background: 'radial-gradient(circle at 50% 100%, var(--bg-tertiary) 0%, var(--bg-primary) 70%)',
      }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
    >
      {/* Auroras */}
      <div className="aurora-container">
        <div className="aurora-blob aurora-blob-cyan" />
        <div className="aurora-blob aurora-blob-violet" />
      </div>

      <div className="container" style={{ width: '100%', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '50px', alignItems: 'center' }} className="hero-grid">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Tagline */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '6px 14px', borderRadius: '20px', marginBottom: '20px' }}>
              <Sparkles size={14} style={{ color: 'var(--accent-cyan)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em', color: '#FFFFFF', textTransform: 'uppercase' }}>Next-Gen Lifestyle Curation</span>
            </div>

            {/* Headline */}
            <h1 
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: '20px',
              }}
            >
              Elevate <br />
              <span className="text-gradient-cyan-violet" style={{ filter: 'drop-shadow(0 0 30px rgba(139, 92, 246, 0.2))' }}>
                Everyday Living
              </span>
            </h1>

            {/* Subheadline */}
            <p 
              style={{
                color: 'var(--text-secondary)',
                fontSize: 'clamp(1rem, 1.2vw, 1.25rem)',
                maxWidth: '540px',
                marginBottom: '40px',
              }}
            >
              Discover innovative products curated to simplify, organize, and enhance your lifestyle. Engineered for those who appreciate premium quality and futuristic design.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <a href="#products" className="btn btn-primary btn-glow">
                Shop Now <ArrowRight size={18} />
              </a>
              <a href="#categories" className="btn btn-secondary">
                Explore Collections
              </a>
            </div>

            {/* Stats Badge */}
            <div style={{ display: 'flex', gap: '30px', marginTop: '60px', borderTop: '1px solid var(--glass-border)', paddingTop: '30px' }}>
              <div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#FFFFFF' }}>15k+</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Premium orders shipped</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>4.9★</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average customer rating</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent-violet)' }}>100%</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quality satisfaction guarantee</p>
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', justifyContent: 'center', perspective: 1000 }}
          >
            <motion.div
              style={{
                width: '100%',
                maxWidth: '460px',
                aspectRatio: '4/5',
                rotateX: rotateX,
                rotateY: rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="glass-card float-element"
            >
              {/* Card Inner elements */}
              <div 
                style={{
                  position: 'absolute',
                  inset: '20px',
                  borderRadius: '15px',
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0.05) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transform: 'translateZ(50px)', /* Moves elements forward for 3D depth */
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Top Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-cyan)', background: 'rgba(0, 229, 255, 0.1)', padding: '4px 10px', borderRadius: '10px' }}>
                    FEATURED INNOVATION
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>LIV-909</span>
                </div>

                {/* Floating Product Image Container */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '240px', transform: 'translateZ(30px)' }}>
                  <img
                    src="/images/pet_essentials_category.png"
                    alt="AeroCollar Product"
                    style={{
                      maxHeight: '100%',
                      maxWidth: '100%',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 15px 30px rgba(0, 229, 255, 0.3))',
                      borderRadius: '15px',
                    }}
                  />
                </div>

                {/* Card Details */}
                <div style={{ transform: 'translateZ(40px)' }}>
                  <h2 style={{ fontSize: '1.6rem', color: '#FFFFFF', marginBottom: '8px' }}>AeroCollar™</h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>
                    Sleek cybernetic tracker and smart pet accessory with active neon guidance.
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>$129.00</span>
                    <a href="#products" className="btn btn-primary" style={{ padding: '8px 18px', borderRadius: '15px', fontSize: '0.8rem' }}>
                      Quick Add
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </section>
  );
}
