import React from 'react';
import { content } from '../content';

const Promise: React.FC = () => {
  const { promise } = content;
  
  if (!promise) return null;

  return (
    <section className="bg-white py-16 sm:py-48">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-16 sm:gap-24">
          {promise.items.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left group">
              <div className="mb-6 sm:mb-8 text-3xl sm:text-4xl opacity-80 group-hover:opacity-100 transition-opacity">
                {item.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4 tracking-tight">{item.label}</h3>
              <p className="text-gray-400 text-base sm:text-lg font-medium leading-relaxed tracking-tight max-w-xs">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promise;