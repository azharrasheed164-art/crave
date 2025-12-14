import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
            C
          </div>
          <span className="text-2xl font-bold text-brand-dark tracking-tight">
            Crave <span className="text-brand-primary">&</span> Bake
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-medium text-stone-600">
          <a href="#hero" className="hover:text-brand-primary transition-colors">Home</a>
          <a href="#menu" className="hover:text-brand-primary transition-colors">Menu</a>
          <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
          <a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <div className="relative cursor-pointer group">
            <ShoppingBag className="w-6 h-6 text-stone-700 group-hover:text-brand-primary transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </div>
          <button 
            className="md:hidden text-stone-700 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 absolute w-full left-0 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col p-4 space-y-4 font-medium text-stone-600">
            <a href="#hero" onClick={() => setIsOpen(false)} className="hover:text-brand-primary">Home</a>
            <a href="#menu" onClick={() => setIsOpen(false)} className="hover:text-brand-primary">Menu</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-brand-primary">About</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-brand-primary">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;