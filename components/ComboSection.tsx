import React from 'react';
import { Plus } from 'lucide-react';

const ComboSection: React.FC = () => {
  return (
    <section className="py-16 bg-brand-light/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10">
           <div>
             <h2 className="text-3xl font-bold text-brand-dark">Perfect Combos</h2>
             <p className="text-stone-500 mt-2">Recommended for you to save more.</p>
           </div>
           <a href="#menu" className="text-brand-primary font-bold hover:underline mt-4 md:mt-0">View All Deals</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Combo 1 */}
           <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 md:p-8 flex items-center relative overflow-hidden shadow-lg group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10"></div>
              
              <div className="w-2/3 pr-4 z-10 text-white">
                <span className="bg-white text-brand-primary text-xs font-bold px-2 py-1 rounded mb-2 inline-block">20% OFF</span>
                <h3 className="text-2xl font-bold mb-2">Pizza & Coke</h3>
                <p className="text-white/90 text-sm mb-4">Large Pepperoni Pizza with a 1.5L Coke. Perfect for sharing.</p>
                <div className="flex items-center gap-3">
                   <span className="text-2xl font-bold">Rs. 1899</span>
                   <span className="text-white/70 line-through text-sm">Rs. 2400</span>
                </div>
                <button className="mt-4 px-5 py-2 bg-white text-brand-primary font-bold rounded-lg hover:bg-stone-100 transition shadow-sm">Order Deal</button>
              </div>
              
              <div className="w-1/3 relative z-10">
                 <img src="https://loremflickr.com/300/300/pizza,coke" alt="Pizza" className="w-full h-full object-cover rounded-full border-4 border-white/30 shadow-md group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute top-1/2 left-0 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-1 shadow-md">
                   <Plus className="w-4 h-4 text-brand-primary" />
                 </div>
              </div>
           </div>

           {/* Combo 2 */}
           <div className="bg-white rounded-2xl p-6 md:p-8 flex items-center relative overflow-hidden shadow-lg border border-stone-200 group">
              <div className="w-2/3 pr-4 z-10">
                <span className="bg-stone-900 text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">Best Value</span>
                <h3 className="text-2xl font-bold mb-2 text-stone-800">Burger Meal</h3>
                <p className="text-stone-500 text-sm mb-4">Zinger Burger + Fries + Drink. The ultimate lunch break.</p>
                <div className="flex items-center gap-3">
                   <span className="text-2xl font-bold text-brand-primary">Rs. 1299</span>
                   <span className="text-stone-400 line-through text-sm">Rs. 1650</span>
                </div>
                <button className="mt-4 px-5 py-2 bg-stone-900 text-white font-bold rounded-lg hover:bg-stone-800 transition shadow-sm">Order Deal</button>
              </div>
              
              <div className="w-1/3 relative z-10">
                 <img src="https://loremflickr.com/300/300/burger,fries" alt="Burger" className="w-full h-full object-cover rounded-full border-4 border-brand-primary/20 shadow-md group-hover:scale-110 transition-transform duration-500" />
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default ComboSection;