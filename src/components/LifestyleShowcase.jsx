import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, ChevronRight, Eye } from 'lucide-react';

export default function LifestyleShowcase() {
  const [activeHotspot, setActiveHotspot] = useState(null);

  const hotspots = [
    {
      id: 1,
      x: '35%',
      y: '45%',
      title: 'Ultrasonic Wellness',
      desc: 'Ambient spaces demand premium facial care. Lumina integrates on glass stands.',
    },
    {
      id: 2,
      x: '65%',
      y: '30%',
      title: 'Geometric Desktop Hubs',
      desc: 'SpaceGrid aligns all tech essentials and wires in transparent acrylic trays.',
    },
    {
      id: 3,
      x: '48%',
      y: '70%',
      title: 'Cybernetic Tracker',
      desc: 'AeroCollar rests in charging bays ready for outdoor excursions.',
    },
  ];

  return (
    <section id="about" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '50px', alignItems: 'center' }} className="lifestyle-grid">
          {/* Visual Showcase Panel with Hotspots */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              height: '480px',
              border: '1px solid var(--glass-border)',
              boxShadow: 'var(--glass-shadow)',
            }}
          >
            {/* Background Image */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url("/images/lifestyle_showcase_banner.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            {/* Gradient Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgba(5,5,5,0.4) 0%, rgba(5,5,5,0.05) 100%)',
              }}
            />

            {/* Hotspots */}
            {hotspots.map((spot) => (
              <div
                key={spot.id}
                style={{
                  position: 'absolute',
                  left: spot.x,
                  top: spot.y,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                }}
              >
                {/* Glowing Dot Button */}
                <button
                  onMouseEnter={() => setActiveHotspot(spot.id)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
                  style={{
                    background: 'var(--accent-cyan)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--bg-primary)',
                    cursor: 'pointer',
                    boxShadow: '0 0 15px var(--accent-cyan)',
                    position: 'relative',
                  }}
                >
                  <Eye size={14} style={{ animation: 'pulse 2s infinite' }} />

                  {/* Pulsing ring */}
                  <span
                    style={{
                      position: 'absolute',
                      inset: '-6px',
                      borderRadius: '50%',
                      border: '1px solid var(--accent-cyan)',
                      opacity: 0.5,
                      animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
                    }}
                  />
                </button>

                {/* Hotspot Floating Tooltip */}
                {activeHotspot === spot.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="glass-panel"
                    style={{
                      position: 'absolute',
                      bottom: '35px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '220px',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      pointerEvents: 'none',
                      textAlign: 'left',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                    }}
                  >
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '4px' }}>
                      {spot.title}
                    </h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      {spot.desc}
                    </p>
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Copy Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-cyan)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Spatial Design
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '10px', color: '#FFFFFF', marginBottom: '20px', lineHeight: 1.2 }}>
              Engineered for the Modern Cyber Home
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '25px', lineHeight: 1.7 }}>
              Our design philosophy centers on integrating intelligent utility into gorgeous minimalist shapes. A Liventra product doesn't just fill a space; it redefines it, turning clutter into visual symmetry and manual tasks into modern automations.
            </p>

            {/* List items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {[
                { title: 'Harmonious Aesthetics', text: 'Sleek geometric structures blend naturally with dark mode workstation setups and ambient rooms.' },
                { title: 'Zero Waste Operations', text: 'Modular builds allow parts replacement, keeping materials outside local landfill networks.' },
                { title: 'Smarter Routines', text: 'Integrate wireless capabilities and active tracking solutions to save minutes every single day.' },
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '15px' }}>
                  <div style={{ color: 'var(--accent-cyan)', display: 'flex', alignItems: 'start', paddingTop: '4px' }}>
                    <ChevronRight size={18} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '2px' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .lifestyle-grid {
          grid-template-columns: 1fr;
        }

        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @media (min-width: 992px) {
          .lifestyle-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
