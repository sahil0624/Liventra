import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Sparkles, Headset } from 'lucide-react';

export default function WhyChoose() {
  const pillars = [
    {
      icon: Sparkles,
      title: 'Curated Quality',
      desc: 'Every product undergoes strict inspection, assuring peak durability and premium quality controls.',
      glow: 'cyan',
    },
    {
      icon: Truck,
      title: 'Worldwide Shipping',
      desc: 'Free, trackable global delivery utilizing elite carbon-neutral distribution networks.',
      glow: 'violet',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Payments',
      desc: 'Futuristic multi-layered cryptography protecting checkout pipelines and buyer info.',
      glow: 'cyan',
    },
    {
      icon: Headset,
      title: 'Customer First',
      desc: 'Support technicians online 24/7 including AI-powered instant support responses.',
      glow: 'violet',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="why-us" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-violet)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Why Liventra
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '10px', color: '#FFFFFF' }}>
            Elevated Brand Pillars
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '15px auto 0' }}>
            We rewrite the rules of modern retail by combining high-end utility with premium user experiences.
          </p>
        </div>

        {/* Pillars Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '30px',
          }}
        >
          {pillars.map((p, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className={`glass-card glass-card-${p.glow}`}
              style={{
                padding: '40px 30px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'start',
                gap: '20px',
              }}
            >
              {/* Animated Icon Ring */}
              <div
                style={{
                  background: p.glow === 'cyan' ? 'rgba(0, 229, 255, 0.05)' : 'rgba(139, 92, 246, 0.05)',
                  border: `1px solid ${p.glow === 'cyan' ? 'rgba(0, 229, 255, 0.2)' : 'rgba(139, 92, 246, 0.2)'}`,
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: p.glow === 'cyan' ? 'var(--accent-cyan)' : 'var(--accent-violet)',
                  boxShadow: p.glow === 'cyan' ? '0 0 15px rgba(0, 229, 255, 0.1)' : '0 0 15px rgba(139, 92, 246, 0.1)',
                }}
              >
                <p.icon size={26} />
              </div>

              {/* Title & Desc */}
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '10px' }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
