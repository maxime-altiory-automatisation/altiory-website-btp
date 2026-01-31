import React from 'react';
import { content } from '../content';

const Hero: React.FC = () => {
  const { hero, common } = content;
  return (
    <section className="bg-white pt-32 pb-20 sm:pt-64 sm:pb-48 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 sm:mb-12 border border-gray-100 rounded-full bg-gray-50/50">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34C759] animate-pulse"></span>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{hero.badge}</span>
        </div>
        
        <h1 className="text-5xl sm:text-[120px] font-extrabold text-black leading-[1.1] sm:leading-[0.95] tracking-tightest mb-8 sm:mb-12">
          {hero.title[0]}<br />
          <span className="text-gray-200">{hero.title[1]}</span>
        </h1>
        
        <p className="text-lg sm:text-3xl text-gray-400 font-medium mb-12 sm:mb-16 max-w-2xl mx-auto leading-snug tracking-tight px-4 sm:px-0">
          {hero.subtitle} <span className="text-black">{hero.highlight}</span>
        </p>
        
        <div className="flex flex-col items-center gap-10">
          <a 
            href={common.whatsappLink}
            className="apple-btn w-full sm:w-auto bg-[#34C759] text-white font-bold px-10 py-5 sm:px-12 sm:py-6 rounded-2xl sm:rounded-full text-lg sm:text-2xl shadow-[0_20px_40px_-10px_rgba(52,199,89,0.3)]"
          >
            {common.ctaMain}
          </a>
          
          <div className="flex flex-col items-center gap-4">
            <div className="flex -space-x-2 sm:-space-x-3">
               {[1,2,3,4].map(i => <div key={i} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white bg-gray-100 overflow-hidden shadow-sm">
                  <img src={`https://i.pravatar.cc/100?u=alt${i}`} alt="user" />
               </div>)}
            </div>
            <span className="text-[10px] sm:text-[11px] font-bold text-gray-300 uppercase tracking-widest">
              {hero.socialProof}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;