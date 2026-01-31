import React from 'react';
import { content } from '../content';

const Navbar: React.FC = () => {
  const { navbar, common } = content;
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] glass border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold tracking-tightest">{common.brand}</span>
          <span className="h-4 w-px bg-gray-200"></span>
          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">{navbar.tagline}</span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#pricing" className="hidden sm:block text-[12px] font-medium text-gray-500 hover:text-black transition-colors">{navbar.links.pricing}</a>
          <a 
            href={navbar.ctaUrl} 
            target="_blank"
            rel="noopener noreferrer"
            className="apple-btn text-[12px] font-semibold bg-black text-white px-5 py-2 rounded-full shadow-sm"
          >
            {navbar.cta}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;