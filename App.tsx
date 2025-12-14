import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCards from './components/CategoryCards';
import MenuSection from './components/MenuSection';
import ComboSection from './components/ComboSection';
import Features from './components/Features';
import AboutSection from './components/AboutSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Request location access when the app loads
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log("Location granted:", position);
        },
        (error) => {
          console.log("Location denied or error:", error);
        }
      );
    }
  }, []);

  const handleAddToCart = (productId: string) => {
    // In a real app, this would update a complex cart state
    setCartCount(prev => prev + 1);
    
    // Simple visual feedback
    const btn = document.activeElement as HTMLButtonElement;
    if(btn) {
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Added!';
      btn.classList.add('bg-brand-primary');
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.remove('bg-brand-primary');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800 bg-stone-50 selection:bg-brand-primary selection:text-white">
      <Navbar cartCount={cartCount} />
      
      <main className="flex-grow">
        <Hero />
        <CategoryCards />
        <MenuSection addToCart={handleAddToCart} />
        <ComboSection />
        <Features />
        <AboutSection />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}

export default App;