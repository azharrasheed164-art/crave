import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-stone-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-brand-primary font-bold uppercase tracking-wider text-sm">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mt-2">What Our Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-lg relative">
              <div className="absolute -top-4 right-8 bg-brand-primary text-white p-2 rounded-full">
                <Quote className="w-5 h-5 fill-current" />
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-stone-300'}`} 
                  />
                ))}
              </div>
              
              <p className="text-stone-600 mb-6 italic leading-relaxed">"{review.comment}"</p>
              
              <div className="flex items-center gap-4 border-t border-stone-100 pt-4">
                 <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center text-stone-500 font-bold">
                    {review.name.charAt(0)}
                 </div>
                 <div>
                   <h4 className="font-bold text-brand-dark">{review.name}</h4>
                   <span className="text-xs text-stone-400">{review.date}</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;