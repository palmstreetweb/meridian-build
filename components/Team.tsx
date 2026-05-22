import React from 'react';
import Image from 'next/image';
import { Team as TeamType } from '../lib/content';

interface TeamProps {
  teamContent: TeamType;
}

export const Team: React.FC<TeamProps> = ({ teamContent }) => {
  return (
    <section id="team" className="bg-white text-ink py-24 px-6 md:px-12 scroll-mt-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Stacked Title */}
        <div className="flex flex-col text-left">
          <span className="font-mono text-xs tracking-[0.2em] text-blue/60 uppercase mb-3 block">
            CREW
          </span>
          <h2 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
            OUR <br />
            TEAM
          </h2>
        </div>

        {/* 4-up Grid of Portraits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamContent.members.map((member, idx) => (
            <div 
              key={member.name}
              className="flex flex-col gap-4 group"
            >
              {/* Tall portrait image */}
              <div className="relative w-full aspect-[3/4] overflow-hidden border border-ink/5 bg-cream">
                <div className="absolute inset-0 bg-ink/5 mix-blend-multiply z-10" />
                <Image
                  src={member.img}
                  alt={`${member.name} - ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4 z-20 bg-ink text-white font-mono text-[9px] px-2 py-1 tracking-wider">
                  M_BUILD // 0{idx + 1}
                </div>
              </div>

              {/* Text label underneath */}
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-lg font-black uppercase tracking-tight text-ink">
                  {member.name}
                </h3>
                <span className="font-mono text-xs text-blue font-semibold tracking-wider">
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
