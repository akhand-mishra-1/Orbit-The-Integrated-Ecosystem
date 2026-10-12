import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function TrustedInstitutions() {
  const institutions = [
    {
      name: 'IIT Delhi',
      // Cogwheel emblem SVG
      crest: (
        <svg viewBox="0 0 32 32" className="w-6 h-6 text-gray-500 fill-current opacity-80" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 9v14M9 16h14M11 11l10 10M11 21l10-10" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: 'NIT Trichy',
      // Temple/sun emblem SVG
      crest: (
        <svg viewBox="0 0 32 32" className="w-6 h-6 text-gray-500 fill-current opacity-80" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16 6l3 7h-6zM10 15h12v9H10zM13 18h2v6h-2zM17 18h2v6h-2z" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: 'VIT',
      // Serif VIT mark
      crest: (
        <span className="font-serif font-black text-xl tracking-tight text-gray-700 opacity-90">
          VIT
        </span>
      ),
      isTextOnly: true,
    },
    {
      name: 'BITS Pilani',
      // Crest emblem SVG
      crest: (
        <svg viewBox="0 0 32 32" className="w-6 h-6 text-gray-500 fill-current opacity-80" aria-hidden="true">
          <path d="M16 4l10 5v8c0 7-10 12-10 12S6 24 6 17V9z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16 8l5 3v5c0 4-5 7-5 7s-5-3-5-7v-5z" fill="currentColor" opacity="0.6" />
        </svg>
      ),
    },
    {
      name: 'Manipal',
      // Flame crest SVG
      crest: (
        <svg viewBox="0 0 32 32" className="w-6 h-6 text-gray-500 fill-current opacity-80" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16 8c2 3 5 5 2 9 0 0-1-2-2-1 0 3-3 5-3 5s2-5-1-6c-2-1 0-4 4-7z" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full border-y border-[#F1F1F1] bg-white py-6 sm:py-7 my-4 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
          
          {/* Section Heading Label */}
          <div className="flex-shrink-0">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-gray-400 uppercase font-sans">
              TRUSTED BY LEADING INSTITUTIONS
            </span>
          </div>

          {/* Logos List (Scrollable on mobile/tablet, flex on desktop) */}
          <div className="w-full lg:w-auto flex items-center justify-start sm:justify-center lg:justify-end gap-7 sm:gap-10 md:gap-12 overflow-x-auto pb-2 lg:pb-0 scrollbar-none no-scrollbar">
            {institutions.map((item) => (
              <div 
                key={item.name} 
                className="flex items-center gap-2.5 flex-shrink-0 text-gray-600 hover:text-gray-900 transition-colors duration-200 cursor-pointer group"
              >
                <div className="flex-shrink-0 group-hover:scale-105 transition-transform">
                  {item.crest}
                </div>
                {!item.isTextOnly && (
                  <span className="text-sm sm:text-[15px] font-bold tracking-tight text-gray-700 group-hover:text-gray-900 font-sans">
                    {item.name}
                  </span>
                )}
              </div>
            ))}

            {/* "And 50+ more →" Link */}
            <a 
              href="#about" 
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-500 hover:text-[#FF6500] transition-colors duration-200 flex-shrink-0 pl-2 group"
            >
              <span>And 50+ more</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
