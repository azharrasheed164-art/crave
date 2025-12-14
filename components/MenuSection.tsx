import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { Star, ShoppingCart } from 'lucide-react';

interface MenuSectionProps {
  addToCart: (productId: string) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ addToCart }) => {
  const [activeTab, setActiveTab] = useState('All');

  // Filter products based on active tab
  // If 'All', show everything, otherwise filter by exact category string match
  const filteredProducts = activeTab === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category.includes(activeTab));

  const tabs = ['All', ...CATEGORIES.map(c => c.name)];

  return (
    <section id="menu" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-brand-dark mb-4">Today's Best Sellers</h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Explore our customer favorites and freshly baked goods.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${
                activeTab === tab
                  ? 'bg-brand-primary text-white shadow-lg scale-105'
                  : 'bg-white text-stone-600 border border-stone-200 hover:border-brand-primary hover:text-brand-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-stone-100 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                {product.isPopular && (
                  <span className="absolute top-3 left-3 bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    Best Seller
                  </span>
                )}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold text-stone-800">{product.rating || 4.5}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-stone-500 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-100">
                  <span className="text-xl font-extrabold text-brand-dark">
                    Rs. {product.price}
                  </span>
                  <button 
                    onClick={() => addToCart(product.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-brand-primary transition-colors text-sm font-semibold active:scale-95"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-stone-400">
                <p>No products found in this category yet.</p>
            </div>
        )}

      </div>
    </section>
  );
};

export default MenuSection;