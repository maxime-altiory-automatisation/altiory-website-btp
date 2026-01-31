import React from 'react';
import { content } from '../content';

const Pricing: React.FC = () => {
  const { pricing, common } = content;

  return (
    <section id="pricing" className="bg-white py-24 sm:py-48 border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 sm:mb-32">
          <span className="inline-block px-4 py-1.5 mb-8 border border-gray-100 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {pricing.badge}
          </span>
          <h2 className="text-4xl sm:text-7xl font-bold tracking-tightest leading-tight">
            Le bon outil.<br />Au bon format.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.packs.map((pack, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col p-10 sm:p-12 rounded-[40px] transition-all duration-500 hover:scale-[1.02] ${
                pack.highlight 
                ? 'bg-black text-white shadow-2xl scale-105 z-10' 
                : 'bg-gray-50 text-black border border-gray-100'
              }`}
            >
              <div className="mb-12">
                <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-4 ${pack.highlight ? 'text-[#34C759]' : 'text-gray-400'}`}>
                  {pack.name}
                </p>
                <h3 className="text-2xl font-bold mb-2 tracking-tight">{pack.range}</h3>
                <div className="flex items-baseline gap-2">
                  <span className={`text-5xl font-bold tracking-tighter ${pack.price === 'Sur devis' ? 'text-4xl' : ''}`}>
                    {pack.price}
                  </span>
                  {pack.price !== 'Sur devis' && <span className={`text-sm font-semibold opacity-50`}>/mois</span>}
                </div>
                <p className={`mt-4 text-sm font-medium ${pack.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                  {pack.installation}
                </p>
              </div>

              <div className="space-y-5 mb-16 flex-grow">
                {pricing.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <i className={`fas fa-check-circle text-lg ${pack.highlight ? 'text-[#34C759]' : 'text-gray-200'}`}></i>
                    <span className="text-sm font-medium opacity-80">{feat}</span>
                  </div>
                ))}
              </div>

              <a 
                href={common.whatsappLink}
                className={`apple-btn block w-full text-center font-bold py-5 rounded-2xl text-base shadow-sm ${
                  pack.highlight 
                  ? 'bg-white text-black' 
                  : 'bg-black text-white'
                }`}
              >
                {pricing.cta}
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-24 text-center">
          <p className="text-sm sm:text-lg font-semibold text-gray-500 tracking-tight px-4">
            {pricing.secondary}
          </p>
          <p className="mt-4 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
            {pricing.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;