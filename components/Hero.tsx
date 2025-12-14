import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://picsum.photos/1920/1080?random=99')` }} // Using a large random image
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center md:text-left md:flex md:items-center md:justify-between">
        <div className="md:w-1/2 space-y-6 animate-in slide-in-from-left duration-700 fade-in">
          <span className="inline-block px-4 py-1 bg-brand-primary/20 text-brand-primary border border-brand-primary rounded-full text-sm font-bold uppercase tracking-wide backdrop-blur-sm">
            Welcome to Crave & Bake
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Freshly Baked. <br/>
            <span className="text-brand-primary">Perfectly Craved.</span>
          </h1>
          <p className="text-stone-300 text-lg md:text-xl max-w-lg">
            Where artisanal bakery meets modern fast food. Experience the crunch, the melt, and the taste of perfection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <a href="#menu" className="px-8 py-3 bg-brand-primary hover:bg-brand-secondary text-white font-bold rounded-lg transition-transform transform hover:scale-105 shadow-lg shadow-brand-primary/30 text-center">
              Order Now
            </a>
            <a href="#menu" className="px-8 py-3 bg-white hover:bg-stone-100 text-brand-dark font-bold rounded-lg transition-transform transform hover:scale-105 shadow-lg text-center">
              View Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;