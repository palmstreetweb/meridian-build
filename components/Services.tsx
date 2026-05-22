import React from 'react';
import { ServiceIcon } from './icons';
import { Services as ServicesType } from '../lib/content';

interface ServicesProps {
  servicesContent: ServicesType;
}

export const Services: React.FC<ServicesProps> = ({ servicesContent }) => {
  return (
    <section id="services" className="bg-ink text-white py-24 px-6 md:px-12 scroll-mt-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Stacked Heading */}
        <div className="flex flex-col text-left">
          <span className="font-mono text-xs tracking-[0.2em] text-cream/60 uppercase mb-3 block">
            WHAT WE DO
          </span>
          <h2 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
            OUR <br />
            SERVICES
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesContent.items.map((service, idx) => (
            <div
              key={service.title}
              className="bg-white text-ink p-8 border border-white/10 flex flex-col justify-between min-h-[320px] group hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              {/* Top part: Icon */}
              <div className="text-blue group-hover:rotate-6 transition-transform duration-300">
                <ServiceIcon name={service.icon} size={40} />
              </div>

              {/* Bottom part: Title and Description */}
              <div className="flex flex-col gap-4 mt-8">
                <span className="font-mono text-[10px] text-blue/60 tracking-wider">
                  0{idx + 1} //
                </span>
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight leading-none">
                  {service.title}
                </h3>
                <p className="font-mono text-xs text-ink/75 leading-relaxed">
                  {service.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Outline Button */}
        <div className="flex justify-start mt-4">
          <a
            href="#contact"
            className="px-8 py-4 border border-white/20 hover:border-white hover:bg-white hover:text-ink active:scale-95 rounded-full font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 outline-none"
          >
            {servicesContent.cta}
          </a>
        </div>

      </div>
    </section>
  );
};
