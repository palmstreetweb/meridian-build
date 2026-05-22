'use client';

import React from 'react';
import { SocialIcon } from './icons';
import { Contact, Footer } from '../lib/content';

interface ContactFooterProps {
  contactContent: Contact;
  footerContent: Footer;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ contactContent, footerContent }) => {
  return (
    <footer 
      id="contact" 
      className="bg-blue text-white relative py-20 px-6 md:px-12 border-t border-white/10 scroll-mt-12 overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), 
          linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px'
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Top Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          
          {/* Brand Info Col */}
          <div className="flex flex-col gap-4">
            <span className="font-display text-3xl font-black uppercase tracking-tighter">
              {footerContent.brand}
            </span>
            <p className="font-mono text-xs text-cream/80 max-w-xs leading-relaxed">
              {footerContent.tagline}
            </p>
            <div className="flex gap-3 mt-2">
              {footerContent.socials.map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={`Visit our ${social} page`}
                  className="p-3 border border-white/20 hover:border-white/50 hover:bg-white/5 rounded-full hover:scale-105 active:scale-95 transition-all outline-none inline-flex items-center justify-center min-w-[44px] min-h-[44px]"
                >
                  <SocialIcon name={social} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Coordinates Col */}
          <div className="flex flex-col gap-4 text-left">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-cream">
              {contactContent.heading}
            </h3>
            
            <address className="not-italic flex flex-col gap-3 font-mono text-xs text-white/80">
              <div className="flex flex-col">
                <span className="text-[10px] text-cream/50 uppercase tracking-widest mb-0.5">// ADDRESS</span>
                <span>{contactContent.address}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-[10px] text-cream/50 uppercase tracking-widest mb-0.5">// PHONE</span>
                <a href={`tel:${contactContent.phone.replace(/\D/g, '')}`} className="hover:text-cream hover:underline outline-none">
                  {contactContent.phone}
                </a>
              </div>

              <div className="flex flex-col">
                <span className="text-[10px] text-cream/50 uppercase tracking-widest mb-0.5">// EMAIL</span>
                <a href={`mailto:${contactContent.email}`} className="hover:text-cream hover:underline outline-none">
                  {contactContent.email}
                </a>
              </div>
            </address>
          </div>

          {/* Blueprint Newsletter / Quick links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-cream">
              NEWSLETTER
            </h3>
            <p className="font-mono text-xs text-white/70 leading-relaxed">
              Get monthly updates on framing specs, timber design, and construction guides.
            </p>
            <form 
              onSubmit={(e) => e.preventDefault()} 
              className="flex border border-white/20 hover:border-white/40 focus-within:border-white transition-colors"
            >
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                aria-label="Email Address for newsletter"
                className="bg-transparent text-white px-4 py-3 text-xs font-mono w-full focus:outline-none placeholder-white/30"
                required
              />
              <button 
                type="submit" 
                className="bg-white text-blue font-mono text-xs font-bold px-6 hover:bg-cream active:scale-95 transition-all outline-none"
              >
                SUBMIT
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4 text-center sm:text-left">
          <p className="font-mono text-[10px] text-cream/60 tracking-wider">
            &copy; {new Date().getFullYear()} {footerContent.brand}. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-[10px] text-cream/60 tracking-wider">
            TEMPLATE DIRECTORY // <a href="https://palmstreetweb.design" target="_blank" rel="noopener noreferrer" className="underline hover:text-white outline-none">PALMSTREETWEB.DESIGN</a>
          </p>
        </div>

      </div>
    </footer>
  );
};
