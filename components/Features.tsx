import React from 'react';
import { content } from '../content';

const Features: React.FC = () => {
  const { features } = content;

  return (
    <section className="bg-white py-24 border-t border-gray-50">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-black text-black mb-16 text-center tracking-tight">
          {features.title}
        </h2>
        <div className="space-y-8">
          {features.items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-5 group">
              <div className="w-6 h-6 bg-[#2ECC71] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <i className="fas fa-check text-[10px] text-black"></i>
              </div>
              <div>
                <p className="text-lg font-black text-black leading-tight">
                  <span className="underline decoration-[#2ECC71] decoration-2 underline-offset-4 mr-1">{item.label}</span> : {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;