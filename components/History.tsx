import React from 'react';
import Image from 'next/image';
import { HistoryContent } from '../lib/content';

interface HistoryProps {
  historyContent: HistoryContent;
}

export const History: React.FC<HistoryProps> = ({ historyContent }) => {
  return (
    <section id="history" className="bg-cream text-ink py-24 px-6 md:px-12 scroll-mt-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Centered Heading */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-4">
          <span className="font-mono text-xs tracking-[0.25em] text-blue/70 uppercase">
            OUR STORY
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95] text-center">
            {historyContent.heading}
          </h2>
        </div>

        {/* Two-Column Grid: Materials Photo + Crew Photo with Mono Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Column 1: Materials Photo (Lumber Framing) + First Body Paragraph */}
          <div className="flex flex-col gap-6">
            <div className="relative w-full aspect-[4/5] overflow-hidden group border border-ink/5">
              <div className="absolute inset-0 bg-ink/5 mix-blend-multiply z-10" />
              <Image
                src={historyContent.images[0]}
                alt="Construction lumber materials framing site"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                loading="lazy"
              />
            </div>
            <div className="border-l-2 border-blue pl-4 py-1">
              <p className="font-mono text-xs md:text-sm text-ink/80 leading-relaxed">
                {historyContent.body[0]}
              </p>
            </div>
          </div>

          {/* Column 2: Crew/Jobsite Photo + Second Body Paragraph */}
          <div className="flex flex-col gap-6 md:mt-12">
            <div className="relative w-full aspect-[4/5] overflow-hidden group border border-ink/5">
              <div className="absolute inset-0 bg-ink/5 mix-blend-multiply z-10" />
              <Image
                src={historyContent.images[1]}
                alt="Meridian Build project job site"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
                loading="lazy"
              />
            </div>
            <div className="border-l-2 border-ink pl-4 py-1">
              <p className="font-mono text-xs md:text-sm text-ink/80 leading-relaxed">
                {historyContent.body[1]}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
