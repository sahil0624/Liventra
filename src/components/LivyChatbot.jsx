import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, ShoppingCart, HelpCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { productsList } from './TrendingProducts';
import confetti from 'canvas-confetti';

export default function LivyChatbot() {
  const { addToCart, setIsCartOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'livy',
      text: "Welcome to Liventra! I'm Livy, your spatial lifestyle advisor. I can recommend premium tools, guide you through categories, or unlock active brand codes. What can I help you elevate today?",
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const presetQuestions = [
    { text: '🐕 Recommend for Pets', action: 'pet_rec' },
    { text: '✨ Suggest Self-Care', action: 'beauty_rec' },
    { text: '🏷️ Get Discount Code', action: 'discount' },
    { text: '📦 Track My Order', action: 'tracking' },
  ];

  const handleSend = (text, isPreset = false) => {
    if (!text.trim()) return;

    // Add user message
    const userMsgId = Date.now();
    setMessages((prev) => [...prev, { id: userMsgId, sender: 'user', text }]);
    setInputText('');
    setIsTyping(true);

    // Simulate response delay
    setTimeout(() => {
      let replyText = '';
      let replyProduct = null;

      const lowerText = text.toLowerCase();

      // Simple keyword matching rules
      if (isPreset && text.includes('Pets') || lowerText.includes('pet') || lowerText.includes('dog') || lowerText.includes('cat')) {
        replyProduct = productsList.find((p) => p.id === 1);
        replyText = `For pets, I highly recommend our **AeroCollar™**. It is an elegant GPS tracker with active neon light strips to guarantee safety during night walks. Plus, it charges via USB-C!`;
      } else if (isPreset && text.includes('Self-Care') || lowerText.includes('beauty') || lowerText.includes('care') || lowerText.includes('skin') || lowerText.includes('massage')) {
        replyProduct = productsList.find((p) => p.id === 2);
        replyText = `Our premium self-care tool is the **Lumina™ Ultrasonic Facial Massager**. It uses micro-vibrations and phototherapy (red/blue LEDs) to restore collagen levels and refresh skin cells.`;
      } else if (isPreset && text.includes('Discount') || lowerText.includes('discount') || lowerText.includes('code') || lowerText.includes('coupon') || lowerText.includes('promo')) {
        replyText = `You've unlocked exclusive early access! Use code **LIVENTRA10** at checkout to claim **10% OFF** your first curated purchase.`;
      } else if (isPreset && text.includes('Track') || lowerText.includes('track') || lowerText.includes('order') || lowerText.includes('shipping') || lowerText.includes('delivery')) {
        replyText = `Liventra products ship via carbon-neutral express networks. Processing takes 24 hours, and transit takes 2-5 business days depending on location. Tracking links are emailed automatically upon dispatch.`;
      } else {
        replyText = `I hear you! To elevate your everyday routines, why not check out our Bento collections? We carry premium Pet Accessories, Beauty Tools, Travel Essentials, and Home Organizers. Let me know if you would like a product recommendation!`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: 'livy',
          text: replyText,
          product: replyProduct,
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleProductAdd = (product, e) => {
    addToCart(product);
    confetti({
      particleCount: 60,
      spread: 45,
      colors: ['#00E5FF', '#8B5CF6'],
    });
    setIsCartOpen(true);
  };

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1000 }}>
      {/* Floating Chat Bubble Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: 'linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)',
          border: 'none',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--bg-primary)',
          cursor: 'pointer',
          boxShadow: '0 0 20px rgba(0, 229, 255, 0.4)',
        }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>

      {/* Chat Window Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="glass-panel"
            style={{
              position: 'absolute',
              bottom: '75px',
              right: '0',
              width: '380px',
              height: '520px',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '20px',
                borderBottom: '1px solid var(--glass-border)',
                background: 'linear-gradient(135deg, rgba(16, 24, 40, 0.6) 0%, rgba(5, 5, 5, 0.8) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {/* Active Indicator */}
                <div style={{ position: 'relative' }}>
                  <div
                    style={{
                      background: 'var(--accent-cyan)',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      boxShadow: '0 0 8px var(--accent-cyan)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      inset: '-2px',
                      borderRadius: '50%',
                      border: '1px solid var(--accent-cyan)',
                      animation: 'ping 1.5s infinite',
                      opacity: 0.4,
                    }}
                  />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFFFFF' }}>Livy</h4>
                  <p style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)' }}>Liventra Shopping Guide</p>
                </div>
              </div>
              <Sparkles size={16} style={{ color: 'var(--accent-violet)' }} />
            </div>

            {/* Messages Body */}
            <div style={{ flexGrow: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '80%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  {/* Bubble */}
                  <div
                    style={{
                      background: msg.sender === 'user' ? 'var(--accent-cyan)' : 'rgba(255, 255, 255, 0.04)',
                      border: msg.sender === 'user' ? 'none' : '1px solid var(--glass-border)',
                      color: msg.sender === 'user' ? 'var(--bg-primary)' : '#FFFFFF',
                      padding: '12px 16px',
                      borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                      fontSize: '0.85rem',
                      lineHeight: 1.4,
                    }}
                  >
                    {msg.text}
                  </div>

                  {/* Recommendation Card */}
                  {msg.product && (
                    <div
                      className="glass-panel"
                      style={{
                        marginTop: '10px',
                        borderRadius: '16px',
                        padding: '12px',
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                        width: '100%',
                        border: '1px solid rgba(0, 229, 255, 0.2)',
                      }}
                    >
                      <img
                        src={msg.product.image}
                        alt={msg.product.title}
                        style={{ width: '50px', height: '50px', objectFit: 'contain', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}
                      />
                      <div style={{ flexGrow: 1 }}>
                        <h5 style={{ fontSize: '0.8rem', fontWeight: 600, color: '#FFFFFF' }}>{msg.product.title}</h5>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>${msg.product.price}</span>
                          <button
                            onClick={(e) => handleProductAdd(msg.product, e)}
                            style={{
                              background: 'var(--accent-cyan)',
                              border: 'none',
                              color: 'var(--bg-primary)',
                              borderRadius: '8px',
                              padding: '4px 8px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 600,
                            }}
                          >
                            <ShoppingCart size={12} /> Add
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Loader Indicator */}
              {isTyping && (
                <div style={{ alignSelf: 'flex-start', background: 'rgba(255, 255, 255, 0.04)', border: '1px solid var(--glass-border)', padding: '10px 18px', borderRadius: '18px 18px 18px 4px', display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FFFFFF', animation: 'typing-bounce 1s infinite', animationDelay: '0s' }} />
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FFFFFF', animation: 'typing-bounce 1s infinite', animationDelay: '0.2s' }} />
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FFFFFF', animation: 'typing-bounce 1s infinite', animationDelay: '0.4s' }} />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Chips */}
            <div style={{ padding: '0 20px 10px', display: 'flex', gap: '8px', overflowX: 'auto', flexShrink: 0, scrollbarWidth: 'none' }}>
              {presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q.text, true)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '15px',
                    padding: '6px 12px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.06)';
                    e.target.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.target.style.color = 'var(--text-secondary)';
                  }}
                >
                  {q.text}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputText);
              }}
              style={{
                padding: '15px 20px',
                borderTop: '1px solid var(--glass-border)',
                display: 'flex',
                gap: '10px',
                background: 'rgba(5,5,5,0.6)',
              }}
            >
              <input
                type="text"
                placeholder="Ask Livy anything..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                style={{
                  flexGrow: 1,
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '15px',
                  padding: '10px 15px',
                  color: '#FFFFFF',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'var(--accent-cyan)',
                  border: 'none',
                  borderRadius: '15px',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--bg-primary)',
                  cursor: 'pointer',
                  boxShadow: '0 0 10px rgba(0, 229, 255, 0.2)',
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes typing-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </div>
  );
}
