import React from 'react';
import { ChefHat } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image Side */}
          <div className="w-full md:w-1/2 relative">
             <div className="absolute top-0 -left-4 w-24 h-24 bg-brand-primary/10 rounded-full z-0"></div>
             <div className="absolute bottom-0 -right-4 w-32 h-32 bg-brand-secondary/10 rounded-full z-0"></div>
             <img 
               src="https://picsum.photos/600/500?random=88" 
               alt="Baker kneading dough" 
               className="relative z-10 rounded-2xl shadow-2xl w-full object-cover h-[400px] hover:scale-[1.02] transition-transform duration-500"
             />
             <div className="absolute -bottom-6 left-10 z-20 bg-white p-6 rounded-xl shadow-xl border-l-4 border-brand-primary hidden md:block">
               <div className="flex items-center gap-3">
                 <div className="bg-brand-light p-3 rounded-full">
                    <ChefHat className="w-8 h-8 text-brand-primary" />
                 </div>
                 <div>
                   <p className="font-bold text-brand-dark text-lg">Master Chefs</p>
                   <p className="text-xs text-stone-500">Professional Team</p>
                 </div>
               </div>
             </div>
          </div>

          {/* Text Side */}
          <div className="w-full md:w-1/2">
            <span className="text-brand-primary font-bold uppercase tracking-wider text-sm">About Us</span>
            <h2 className="text-4xl font-extrabold text-brand-dark mt-2 mb-6">
              Baking with Love, <br/>Serving with Passion.
            </h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              At Crave & Bake, we believe that food is not just about hunger, it's about an experience. Started in 2015 as a small family bakery, we have grown into a beloved destination for both sweet cravings and savory delights.
            </p>
            <p className="text-stone-600 leading-relaxed mb-8">
              We source our flour from local mills and our vegetables from nearby farms to ensure that every bite you take is fresh, healthy, and absolutely delicious. Whether you are grabbing a quick burger or enjoying a slow Sunday coffee, we promise perfection.
            </p>
            <button className="px-8 py-3 border-2 border-brand-dark text-brand-dark font-bold rounded-lg hover:bg-brand-dark hover:text-white transition-all">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;