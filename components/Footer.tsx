import React from 'react';
import { content } from '../content';

const Footer: React.FC = () => {
  const { footer, common } = content;

  return (
    <footer className="bg-white pt-24 sm:pt-48 pb-12 border-t border-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl sm:text-[100px] font-bold text-black mb-16 sm:mb-24 tracking-tightest leading-[1.1] sm:leading-none">
          {footer.headline[0]}<br />
          <span className="text-gray-200">{footer.headline[1]}</span>
        </h2>
        
        <div className="flex flex-col items-center mb-24 sm:mb-48">
          <a 
            href={common.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-btn w-full sm:w-auto bg-black text-white font-bold px-10 py-6 sm:px-16 sm:py-8 rounded-2xl sm:rounded-full text-lg sm:text-2xl shadow-2xl mb-16 sm:mb-24"
          >
            {common.ctaTalk}
          </a>
          
          <div className="flex flex-col items-center max-w-2xl px-4">
            {/* Founders - Responsive grid */}
            <div className="flex gap-4 sm:gap-8 mb-12 sm:mb-16">
              {[
                { data: footer.founders.maxime, name: "Maxime" },
                { data: footer.founders.valentin, name: "Valentin" }
              ].map((f, i) => (
                <a 
                  key={i} 
                  href={f.data.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group transition-transform hover:scale-105 active:scale-95"
                >
                  <div className="w-24 h-24 sm:w-40 sm:h-40 overflow-hidden rounded-full border-4 sm:border-[6px] border-white shadow-xl sm:shadow-2xl ring-1 ring-gray-100 transition-all duration-500 group-hover:ring-[#34C759]">
                    <img src={f.data.img} alt={f.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
               <div className="w-8 sm:w-10 h-px bg-gray-200"></div>
               <p className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] sm:tracking-[0.4em]">{footer.story.tag}</p>
               <div className="w-8 sm:w-10 h-px bg-gray-200"></div>
            </div>
            
            <p className="text-gray-500 text-lg sm:text-2xl font-medium leading-relaxed italic tracking-tight mb-4">
              {footer.story.quote}
            </p>
          </div>
        </div>
        
        <div className="pt-10 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-8">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-black font-bold text-xl sm:text-2xl tracking-tightest">{common.brand}</span>
            <span className="text-[9px] sm:text-[10px] font-bold text-gray-300 uppercase tracking-widest">{footer.copyright}</span>
          </div>
          <div className="flex gap-6 sm:gap-8 text-[9px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            <a href="#" className="hover:text-black transition-colors">{footer.links.privacy}</a>
            <a href="#" className="hover:text-black transition-colors">{footer.links.legal}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;