import React from 'react';
import { content } from '../content';

const Demo: React.FC = () => {
  const { demo } = content;

  return (
    <section className="bg-white py-32 border-y border-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid sm:grid-cols-3 gap-12 sm:gap-20">
          {demo.steps.map((step, idx) => (
            <div key={idx} className="relative group text-center">
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-[32px] bg-gray-50 border border-gray-100 group-hover:scale-105 transition-transform">
                <span className="text-3xl">{step.icon}</span>
              </div>
              <h4 className="text-lg font-black text-black mb-1 italic">{step.text}</h4>
              <p className="text-sm font-bold text-gray-300 uppercase tracking-widest">{step.desc}</p>
              
              {idx < 2 && (
                <div className="hidden sm:block absolute top-10 -right-10 text-gray-100">
                  <i className="fas fa-chevron-right text-xl"></i>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-24 text-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-3xl shadow-xl">
             <i className="fas fa-shield-check text-[#2ECC71]"></i>
             <p className="text-xs font-black uppercase tracking-widest">{demo.badge}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demo;