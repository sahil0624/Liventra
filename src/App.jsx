import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryBento from './components/CategoryBento';
import WhyChoose from './components/WhyChoose';
import TrendingProducts from './components/TrendingProducts';
import LifestyleShowcase from './components/LifestyleShowcase';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import LivyChatbot from './components/LivyChatbot';

function App() {
  return (
    <>
      {/* Floating Glass Navigation */}
      <Navbar />

      {/* Main Page Sections */}
      <Hero />
      <CategoryBento />
      <TrendingProducts />
      <WhyChoose />
      <LifestyleShowcase />
      <Reviews />
      <Newsletter />

      {/* Footer */}
      <Footer />

      {/* Slide-out Shopping Cart & Mock Checkout */}
      <CartDrawer />

      {/* Floating AI Shopping Assistant "Livy" */}
      <LivyChatbot />
    </>
  );
}

export default App;
