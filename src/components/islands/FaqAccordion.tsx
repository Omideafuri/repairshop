import React, { useState } from 'react';

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="py-5">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full min-h-[48px] flex items-center justify-between gap-4 text-left font-display font-bold text-lg md:text-xl text-[#0F0F10] cursor-pointer"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-full border border-black/15 flex items-center justify-center shrink-0 text-sm transition-transform duration-200 ${
                    isOpen ? 'rotate-45 bg-[#0B1220] text-white' : 'bg-white'
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 pt-3' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden pr-10 text-sm md:text-base text-[#52525B] leading-relaxed">
                {item.a}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
