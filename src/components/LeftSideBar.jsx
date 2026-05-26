import React from 'react';

export default function LeftSidebar() {
  return (
    <div className="fixed left-0 top-1/3 z-50 bg-white border border-gray-100 shadow-sm rounded-r-xl py-4 px-2.5 flex flex-col items-center gap-5 text-gray-500 text-sm">
      {/* Rotated Vertical Offer Text Badge */}
      <div className="whitespace-nowrap font-semibold text-[10px] tracking-wider uppercase text-gray-700 [writing-mode:vertical-lr] rotate-180 mb-2 border-b border-gray-100 pb-2">
        Get 20% Off OFFER
      </div>

      {/* Social Media Link Array */}
      <a href="#" className="hover:text-blue-600 transition-colors" aria-label="Facebook">f</a>
      <a href="#" className="hover:text-black transition-colors" aria-label="X (Twitter)">𝕏</a>
      <a href="#" className="hover:text-pink-600 transition-colors" aria-label="Instagram">📸</a>
      <a href="#" className="hover:text-red-600 transition-colors" aria-label="YouTube">▶</a>
    </div>
  );
}
