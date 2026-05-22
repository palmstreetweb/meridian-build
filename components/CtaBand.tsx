import React from 'react';
import Image from 'next/image';
import { CtaBand as CtaBandType } from '../lib/content';

interface CtaBandProps {
  ctaContent: CtaBandType;
}

export const CtaBand: React.FC<CtaBandProps> = ({ ctaContent }) => {
  return (
    <section className="bg-blue text-white w-full overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
        
        {/* Left Side: Tall Jobsite Photo */}
        <div className="relative min-h-[350px] lg:min-h-full w-full group">
          <div className="absolute inset-0 bg-ink/10 mix-blend-multiply z-10" />
          <Image
            src={ctaContent.img}
            alt="Real jobsite contractor on roof"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
            loading="lazy"
          />
        </div>

        {/* Right Side: Text content */}
        <div className="flex flex-col justify-center items-start p-8 md:p-16 lg:p-24 bg-blue gap-8">
          <span className="font-mono text-xs tracking-[0.25em] text-cream/70 uppercase">
            GET STARTED
          </span>
          
          <h2 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95] max-w-lg">
            {ctaContent.heading}
          </h2>

          <p className="font-mono text-xs md:text-sm text-white/80 leading-relaxed max-w-md">
            {ctaContent.body}
          </p>

          <a
            href="#contact"
            className="px-8 py-4 border border-white hover:bg-white hover:text-blue hover:scale-105 active:scale-95 rounded-full font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 outline-none"
          >
            {ctaContent.cta}
          </a>
        </div>

      </div>
    </section>
  );
};
