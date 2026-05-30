import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Heart, Compass, Shield } from 'lucide-react';

export default function CategoryBento() {
  const categories = [
    {
      id: 'pet',
      title: 'Pet Essentials',
      desc: 'Smart collars, GPS collars, tracking accessories and comfort essentials.',
      image: '/images/pet_essentials_category.png',
      size: 'large',
      glow: 'cyan',
    },
    {
      id: 'beauty',
      title: 'Beauty & Self-Care',
      desc: 'Ultrasonic massagers, facial rollers, and electric tools.',
      image: '/images/beauty_self_care_category.png',
      size: 'small',
      glow: 'violet',
    },
    {
      id: 'travel',
      title: 'Travel Smart',
      desc: 'Modular backpacks, tech organizers, and adapters.',
      image: '/images/travel_smart_category.png',
      size: 'small',
      glow: 'cyan',
    },
    {
      id: 'home',
      title: 'Home Organization',
      desc: 'Sleek geometric desktop tidies, cable bins, and storage devices.',
      image: '/images/home_organization_category.png',
      size: 'large',
      glow: 'violet',
    },
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="categories" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-cyan)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Collections
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '10px', color: '#FFFFFF' }}>
            Interactive Category Bento
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '15px auto 0' }}>
            Explore our curated ranges meticulously engineered to optimize and stylize your day-to-day routines.
          </p>
        </div>

        {/* Bento Grid */}
        <motion.div 
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="bento-grid"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              variants={itemVariants}
              className={`bento-card bento-card-${cat.size} glass-card glass-card-${cat.glow}`}
              style={{
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                borderRadius: '24px',
                height: cat.size === 'large' ? '420px' : '280px',
              }}
            >
              {/* Background Image with zoom on hover */}
              <div 
                className="bento-image-wrapper"
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 0,
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  backgroundImage: `url(${cat.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

              {/* Tint Overlay */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.4) 50%, rgba(5,5,5,0.1) 100%)',
                  zIndex: 1,
                }}
              />

              {/* Card Content */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  padding: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'end',
                  zIndex: 2,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                  <div style={{ maxWidth: cat.size === 'large' ? '70%' : '100%' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
                      {cat.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {cat.desc}
                    </p>
                  </div>
                  <div 
                    className="bento-icon-btn"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--glass-border)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      transition: 'all 0.3s',
                      flexShrink: 0,
                    }}
                  >
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bento Layout Styling */}
      <style>{`
        .bento-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        .bento-card:hover .bento-image-wrapper {
          transform: scale(1.05);
        }

        .bento-card:hover .bento-icon-btn {
          background: #FFFFFF !important;
          color: var(--bg-primary) !important;
          transform: rotate(45deg);
        }

        @media (min-width: 768px) {
          .bento-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .bento-card-large {
            grid-column: span 1;
          }
        }

        @media (min-width: 992px) {
          .bento-grid {
            grid-template-columns: repeat(6, 1fr);
          }
          .bento-card-large {
            grid-column: span 3;
          }
          .bento-card-small {
            grid-column: span 3;
          }
        }
      `}</style>
    </section>
  );
}
