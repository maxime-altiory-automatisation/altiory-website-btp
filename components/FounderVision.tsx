
import React from 'react';

const FounderVision: React.FC = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-shrink-0 relative">
            <div className="w-48 h-48 rounded-full border-4 border-[#2ECC71] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/400/400?portrait" 
                alt="Maxime & Valentin" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-black text-white p-3 rounded-full flex items-center justify-center">
              <i className="fas fa-quote-right"></i>
            </div>
          </div>
          
          <div>
            <span className="text-xs font-black text-[#2ECC71] uppercase tracking-[0.2em] mb-4 block">Notre Mission</span>
            <h2 className="text-3xl sm:text-4xl font-black text-black mb-6 italic">"Fils d'artisans."</h2>
            <div className="space-y-4 text-gray-600 text-lg font-medium leading-relaxed">
              <p>
                On a vu nos pères perdre leurs dimanches soirs et leur argent sur de l'administratif. 
              </p>
              <p>
                On a créé <span className="text-black font-extrabold">Altiory</span> pour que ça s'arrête. Pas de blabla startup. Du concret.
              </p>
              <div className="pt-4">
                <p className="text-black font-black uppercase text-sm tracking-widest">Maxime & Valentin.</p>
                <div className="w-12 h-1 bg-[#2ECC71] mt-2 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderVision;
