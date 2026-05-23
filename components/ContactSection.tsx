'use client';

import React, { useState } from 'react';
import { Contact } from '../lib/content';

interface ContactSectionProps {
  contactContent: Contact;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ contactContent }) => {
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
    <section 
      id="contact" 
      className="bg-blue text-white relative py-24 px-6 md:px-12 scroll-mt-12 overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), 
          linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px'
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        
        {/* Left Column: Heading and Coordinates */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          
          <div className="flex flex-col text-left">
            <span className="font-mono text-xs tracking-[0.2em] text-cream/70 uppercase mb-3 block">
              ESTIMATE REQUEST
            </span>
            <h2 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              GET IN <br />
              TOUCH
            </h2>
          </div>

          <address className="not-italic flex flex-col gap-6 font-mono text-xs text-cream/95 border-l-2 border-cream/20 pl-6">
            <div className="flex flex-col">
              <span className="text-[10px] text-cream/50 uppercase tracking-widest mb-1">// VISIT THE OFFICE</span>
              <span className="text-sm font-bold uppercase">{contactContent.address}</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-[10px] text-cream/50 uppercase tracking-widest mb-1">// DIAL DIRECT</span>
              <a href={`tel:${contactContent.phone.replace(/\D/g, '')}`} className="text-sm font-bold hover:text-white hover:underline outline-none">
                {contactContent.phone}
              </a>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] text-cream/50 uppercase tracking-widest mb-1">// SEND EMAIL</span>
              <a href={`mailto:${contactContent.email}`} className="text-sm font-bold hover:text-white hover:underline outline-none">
                {contactContent.email}
              </a>
            </div>
          </address>

        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7 flex flex-col justify-center bg-blue/10 backdrop-blur-xs border border-white/10 p-8 md:p-12">
          
          {isSubmitted ? (
            <div className="p-6 flex flex-col items-center justify-center text-center gap-6">
              <div className="w-16 h-16 rounded-full border border-cream flex items-center justify-center text-cream font-mono text-2xl font-bold">
                ✓
              </div>
              <span className="font-display text-3xl font-black uppercase text-cream">
                SPECIFICATION RECEIVED
              </span>
              <p className="font-mono text-xs text-white/80 leading-relaxed max-w-md">
                Thank you for reaching out. We have logged your request and our estimators will follow up within 48 hours to discuss project details.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)} 
                className="px-6 py-3 border border-white hover:bg-white hover:text-blue rounded-full font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 outline-none"
              >
                SUBMIT ANOTHER REQUEST
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-mono text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name Field */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="form-name" className="text-[9px] text-cream/60 tracking-wider">// NAME</label>
                  <input 
                    id="form-name"
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="YOUR FULL NAME" 
                    className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white placeholder-white/30 transition-colors"
                    required
                  />
                </div>

                {/* Email Field */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="form-email" className="text-[9px] text-cream/60 tracking-wider">// EMAIL</label>
                  <input 
                    id="form-email"
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="EMAIL ADDRESS" 
                    className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white placeholder-white/30 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Project Type Dropdown */}
              <div className="flex flex-col gap-1">
                <label htmlFor="form-project-type" className="text-[9px] text-cream/60 tracking-wider">// PROJECT TYPE</label>
                <select 
                  id="form-project-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white transition-colors appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='square' stroke-linejoin='miter'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                    backgroundPosition: 'right 1rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1rem',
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
              </div>

              {/* Message Textarea */}
              <div className="flex flex-col gap-1">
                <label htmlFor="form-message" className="text-[9px] text-cream/60 tracking-wider">// SPECIFICATIONS / DETAILS</label>
                <textarea 
                  id="form-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="PROVIDE ANY SPECIFICS (ESTIMATED SQ FT, LOCATION, TIMELINE)" 
                  rows={4}
                  className="bg-transparent text-white border border-white/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-white placeholder-white/30 transition-colors resize-none"
                  required
                />
              </div>

              {/* Submit button */}
              <button 
                type="submit" 
                className="bg-white text-blue font-mono text-xs font-bold py-4 hover:bg-cream active:scale-98 transition-all outline-none uppercase tracking-widest mt-2"
              >
                SUBMIT PROJECT SPECIFICATION
              </button>
            </form>
          )}

        </div>

      </div>
    </section>
  );
};
