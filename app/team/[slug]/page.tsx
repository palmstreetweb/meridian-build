import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteContent } from '../../../lib/content';
import { Navbar } from '../../../components/Navbar';
import { ContactFooter } from '../../../components/ContactFooter';
import { Metadata } from 'next';

type PageParams = Promise<{ slug: string }>;

interface PageProps {
  params: PageParams;
}

// Generate dynamic metadata for search engines
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = siteContent.team.members.find((m) => m.slug === slug);

  if (!member) {
    return {
      title: 'Member Not Found',
    };
  }

  const title = `${member.name} | ${member.role}`;
  const description = `${member.name} is the ${member.role} at ${siteContent.brand.name}. Experience: ${member.experience}. Specialties: ${member.specialties.join(', ')}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: member.img,
          width: 800,
          height: 1000,
          alt: member.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [member.img],
    },
  };
}

// Pre-build pages for instant loading
export async function generateStaticParams() {
  return siteContent.team.members.map((member) => ({
    slug: member.slug,
  }));
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { slug } = await params;
  const member = siteContent.team.members.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  return (
    <>
      {/* Header Layout */}
      <Navbar navContent={siteContent.nav} brandName={siteContent.brand.name} />

      <main className="flex-1 bg-cream text-ink min-h-screen py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* Back Navigation Button */}
          <div>
            <Link
              href="/#team"
              className="inline-flex items-center gap-2 px-6 py-3 border border-ink/20 hover:border-ink hover:bg-ink hover:text-white rounded-full font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 outline-none"
            >
              &larr; BACK TO TEAM
            </Link>
          </div>

          {/* Dynamic Spec Sheet Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Left Column: Portrait image (Span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative w-full aspect-[3/4] overflow-hidden border border-ink/10 bg-white">
                <div className="absolute inset-0 bg-ink/5 mix-blend-multiply z-10" />
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover"
                />
              </div>
              <div className="flex justify-between items-center py-2 border-b border-ink/15 font-mono text-[10px] text-ink/60">
                <span>SYSTEM FILE // M_BUILD_PRFL_{member.slug.toUpperCase().replace('-', '_')}</span>
                <span>VERIFIED</span>
              </div>
            </div>

            {/* Right Column: Spec metrics + bios (Span 7) */}
            <div className="lg:col-span-7 flex flex-col gap-8 text-left">
              
              {/* Header Titles */}
              <div className="flex flex-col border-b border-ink/15 pb-6">
                <span className="font-mono text-xs tracking-[0.25em] text-blue font-bold uppercase mb-2">
                  {member.role}
                </span>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.95] text-ink">
                  {member.name}
                </h1>
              </div>

              {/* Spec sheet parameters list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-ink/15 pb-8 font-mono">
                
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-ink/40 tracking-widest uppercase font-bold">
                    // 01. EXPERIENCE TALLY
                  </span>
                  <span className="text-sm font-bold text-ink uppercase">
                    {member.experience} IN TRADES
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] text-ink/40 tracking-widest uppercase font-bold">
                    // 02. REPRESENTATIVE WORK
                  </span>
                  <span className="text-sm font-bold text-ink uppercase">
                    {member.keyProject}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-[10px] text-ink/40 tracking-widest uppercase font-bold">
                    // 03. SPECIALTIES SPECIFICATION
                  </span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 border border-ink/15 bg-white text-[10px] text-ink font-bold uppercase tracking-wider rounded-sm"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Monospace bios narrative */}
              <div className="flex flex-col gap-6 font-mono text-xs md:text-sm text-ink/80 leading-relaxed max-w-2xl">
                {member.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

            </div>

          </div>

        </div>
      </main>

      {/* Footer Layout */}
      <ContactFooter 
        contactContent={siteContent.contact} 
        footerContent={siteContent.footer} 
      />
    </>
  );
}
