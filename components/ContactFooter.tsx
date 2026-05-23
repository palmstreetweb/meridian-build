'use client';

import React, { useState } from 'react';
import { SocialIcon } from './icons';
import { Contact, Footer } from '../lib/content';

interface ContactFooterProps {
  contactContent: Contact;
  footerContent: Footer;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ contactContent, footerContent }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API request
    setIsSubmitted(true);
    setFormData({ name: '', email: '', projectType: '', message: '' });
  };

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

          {/* Blueprint Contact Form Col */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-cream">
              GET IN TOUCH
            </h3>
            
            {isSubmitted ? (
              <div className="border border-white/20 p-6 flex flex-col items-center justify-center text-center gap-4 bg-white/5">
                <span className="font-display text-2xl font-black uppercase text-cream">MESSAGE SENT</span>
                <p className="font-mono text-[11px] text-white/80 leading-relaxed">
                  Thank you. Your build request has been received. Our team will review the specifications and reach out within 48 hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)} 
                  className="underline font-mono text-[9px] tracking-wider text-cream/70 hover:text-white uppercase mt-2 outline-none"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 font-mono text-xs">
                
                {/* Name Field */}
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="YOUR NAME" 
                  aria-label="Your Name"
                  className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white placeholder-white/30 transition-colors"
                  required
                />

                {/* Email Field */}
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="EMAIL ADDRESS" 
                  aria-label="Email Address"
                  className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white placeholder-white/30 transition-colors"
                  required
                />

                {/* Project Type Dropdown */}
                <select 
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  aria-label="Project Type"
                  className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white transition-colors appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='square' stroke-linejoin='miter'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                    backgroundPosition: 'right 1rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1em',
                    paddingRight: '2.5rem'
                  }}
                  required
                >
                  <option value="" className="bg-blue text-white">SELECT PROJECT TYPE</option>
                  <option value="custom-home" className="bg-blue text-white">CUSTOM HOME</option>
                  <option value="deck-outdoor" className="bg-blue text-white">DECKS & OUTDOOR</option>
                  <option value="additions-renos" className="bg-blue text-white">ADDITIONS & RENOS</option>
                  <option value="green-building" className="bg-blue text-white">GREEN BUILDING</option>
                  <option value="other" className="bg-blue text-white">OTHER</option>
                </select>

                {/* Message Textarea */}
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="PROJECT DETAILS / MESSAGE" 
                  aria-label="Message Details"
                  rows={3}
                  className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white placeholder-white/30 transition-colors resize-none"
                  required
                />

                {/* Submit button */}
                <button 
                  type="submit" 
                  className="bg-white text-blue font-mono text-xs font-bold py-3 hover:bg-cream active:scale-98 transition-all outline-none uppercase"
                >
                  SUBMIT SPECIFICATION
                </button>
              </form>
            )}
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
