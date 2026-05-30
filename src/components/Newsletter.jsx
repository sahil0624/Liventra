import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Sparkles, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#00E5FF', '#8B5CF6', '#FFFFFF'],
    });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText('LIVENTRA10');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card"
            style={{
              padding: '60px 40px',
              borderRadius: '30px',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              background: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.08) 0%, rgba(255, 255, 255, 0.02) 80%)',
            }}
          >
            {/* Background glowing blob */}
            <div
              style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '180px',
                height: '180px',
                background: 'var(--accent-violet)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                opacity: 0.2,
                pointerEvents: 'none',
              }}
            />

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(0, 229, 255, 0.08)', border: '1px solid rgba(0, 229, 255, 0.15)', padding: '6px 14px', borderRadius: '20px', marginBottom: '20px', color: 'var(--accent-cyan)' }}>
                    <Sparkles size={14} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Join the community</span>
                  </div>

                  <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '15px' }}>
                    Join the Liventra Community
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto 40px', fontSize: '0.95rem' }}>
                    Subscribe to receive early access notifications for new collections, developer blueprints, and exclusive VIP campaigns.
                  </p>

                  {/* Signup Input */}
                  <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', maxWidth: '480px', margin: '0 auto', flexWrap: 'wrap' }} className="newsletter-form">
                    <div style={{ position: 'relative', flexGrow: 1, minWidth: '240px' }}>
                      <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                          width: '100%',
                          height: '52px',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid var(--glass-border)',
                          borderRadius: '26px',
                          padding: '0 20px 0 46px',
                          color: '#FFFFFF',
                          outline: 'none',
                          fontSize: '0.95rem',
                          transition: 'border-color 0.3s',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary btn-glow"
                      style={{ height: '52px', borderRadius: '26px', padding: '0 30px', flexShrink: 0, width: '100%' }}
                    >
                      Subscribe
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    style={{
                      background: 'rgba(0, 229, 255, 0.05)',
                      border: '1px solid rgba(0, 229, 255, 0.2)',
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-cyan)',
                      margin: '0 auto 24px',
                      boxShadow: '0 0 20px rgba(0, 229, 255, 0.1)',
                    }}
                  >
                    <Mail size={36} />
                  </div>

                  <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '10px' }}>
                    Welcome to the Circle!
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', margin: '0 auto 30px', fontSize: '0.9rem' }}>
                    Your subscription is verified. As a special thank you, use this code at checkout to claim your starter package.
                  </p>

                  {/* Revealed Code Card */}
                  <div
                    className="glass-panel"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '20px',
                      padding: '16px 24px',
                      borderRadius: '16px',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      boxShadow: '0 0 20px rgba(139, 92, 246, 0.1)',
                      marginBottom: '20px',
                    }}
                  >
                    <div>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Welcome discount code
                      </p>
                      <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-violet)', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}>
                        LIVENTRA10
                      </span>
                    </div>

                    <button
                      onClick={handleCopyCode}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '10px',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: copied ? 'var(--accent-cyan)' : '#FFFFFF',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                      }}
                    >
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </div>

                  {copied && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>Copied code to clipboard!</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <style>{`
        .newsletter-form {
          flex-direction: column;
        }
        @media (min-width: 576px) {
          .newsletter-form {
            flex-direction: row !important;
          }
          .newsletter-form button {
            width: auto !important;
          }
        }
      `}</style>
    </section>
  );
}
