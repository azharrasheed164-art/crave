import React from 'react';
import { Clock, Truck, Award, ShieldCheck } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    { icon: <Clock className="w-8 h-8" />, title: 'Fast Delivery', desc: 'Hot & fresh at your door in under 30 minutes.' },
    { icon: <Award className="w-8 h-8" />, title: 'Quality Food', desc: 'Premium ingredients sourced daily for the best taste.' },
    { icon: <ShieldCheck className="w-8 h-8" />, title: 'Fresh Guarantee', desc: 'If it’s not fresh, we replace it immediately.' },
    { icon: <Truck className="w-8 h-8" />, title: 'Free Shipping', desc: 'Free delivery on all orders above $50.' },
  ];

  return (
    <section className="py-16 bg-brand-primary text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors">
              <div className="mb-4 bg-white text-brand-primary p-3 rounded-full shadow-lg">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-orange-50 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;