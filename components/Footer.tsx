import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-dark text-stone-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold">
                C
              </div>
              <span className="text-2xl font-bold text-white">
                Crave <span className="text-brand-primary">&</span> Bake
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-stone-400">
              Freshly baked goods and savory fast food served with passion. We bring the best flavors to your table, every single day.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#hero" className="hover:text-brand-primary transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-brand-primary transition-colors">Full Menu</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-brand-primary transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0" />
                <span>123 Baker Street, Foodie Lane, NY 10012</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-primary shrink-0" />
                <span>hello@craveandbake.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
             <h3 className="text-white font-bold text-lg mb-6">Stay Updated</h3>
             <p className="text-sm mb-4">Subscribe for exclusive deals and offers.</p>
             <form className="flex flex-col gap-2">
               <input 
                 type="email" 
                 placeholder="Your Email" 
                 className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-brand-primary text-white"
               />
               <button type="submit" className="px-4 py-3 bg-brand-primary text-white font-bold rounded-lg hover:bg-brand-secondary transition-colors">
                 Subscribe
               </button>
             </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-stone-500">
          &copy; {new Date().getFullYear()} Crave & Bake. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;