import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Marcus K.',
    role: 'Tech Lead',
    text: 'The AeroCollar has completely changed night walks with my husky. The GPS tracking is responsive, and the neon cyan light is highly visible. Superb construction!',
    product: 'AeroCollar™',
    rating: 5,
    initials: 'MK',
  },
  {
    id: 2,
    name: 'Elena R.',
    role: 'Creative Director',
    text: 'Lumina feels like an Apple product designed for skincare. The build quality, metal accents, and wireless charging dock are top-tier. My skin has never looked healthier.',
    product: 'Lumina™ Ultrasonic Massager',
    rating: 5,
    initials: 'ER',
  },
  {
    id: 3,
    name: 'David L.',
    role: 'Software Architect',
    text: 'SpaceGrid cleared my desk clutter in five minutes. The smoky acrylic panels fit my geometric keyboard setup, and the integrated Qi charger works perfectly. Masterful design.',
    product: 'SpaceGrid™ Desk Organizer',
    rating: 5,
    initials: 'DL',
  },
  {
    id: 4,
    name: 'Sarah T.',
    role: 'Product Designer',
    text: 'I travel constantly and the NomadPack organizes my adapters, cables, iPad, and batteries in secure magnetic layouts. The carbon-fiber shell is incredibly light and waterproof.',
    product: 'NomadPack™ Tech Organizer',
    rating: 5,
    initials: 'ST',
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const t = testimonials[index];

  return (
    <section id="reviews" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-violet)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Testimonials
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '10px', color: '#FFFFFF' }}>
            Verified Client Reviews
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '15px auto 0' }}>
            Read how Liventra innovations elevate the daily routines of creators and professionals worldwide.
          </p>
        </div>

        {/* Testimonial Box */}
        <div style={{ position: 'relative', maxWidth: '780px', margin: '0 auto', minHeight: '340px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card"
              style={{
                padding: '40px 50px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '24px',
                minHeight: '260px',
              }}
            >
              <div>
                {/* Rating & Verified Tag */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', color: '#F59E0B', gap: '4px' }}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#F59E0B" />
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-cyan)', fontSize: '0.8rem', fontWeight: 500 }}>
                    <ShieldCheck size={16} />
                    <span>VERIFIED PURCHASE</span>
                  </div>
                </div>

                {/* Quote Text */}
                <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.25rem)', color: '#FFFFFF', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '30px' }}>
                  "{t.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  {/* Initials Circle */}
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--bg-primary)',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      boxShadow: '0 0 10px rgba(0, 229, 255, 0.2)',
                    }}
                  >
                    {t.initials}
                  </div>

                  <div>
                    <h4 style={{ fontSize: '1rem', color: '#FFFFFF', fontWeight: 600 }}>{t.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.role}</p>
                  </div>
                </div>

                {/* Purchased product reference */}
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    padding: '6px 14px',
                    borderRadius: '12px',
                  }}
                >
                  Purchased: {t.product}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
            <button
              onClick={handlePrev}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--glass-border)',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                cursor: 'pointer',
                transition: 'background 0.3s',
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.08)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.03)'}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--glass-border)',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                cursor: 'pointer',
                transition: 'background 0.3s',
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.08)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.03)'}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
