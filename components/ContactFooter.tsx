'use client';

import React from 'react';
import Link from 'next/link';
import { SocialIcon } from './icons';
import { Footer } from '../lib/content';

interface ContactFooterProps {
  footerContent: Footer;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ footerContent }) => {
  return (
    <footer className="bg-ink text-white py-12 px-6 md:px-12 border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Side: Brand Logo and Tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link 
            href="/" 
            className="font-display text-2xl font-black uppercase tracking-tighter hover:text-cream transition-colors duration-200 outline-none"
          >
            {footerContent.brand}
          </Link>
          <p className="font-mono text-[10px] text-white/50 tracking-wider text-center md:text-left">
            {footerContent.tagline}
          </p>
        </div>

        {/* Middle/Right Side: Socials and Copyright */}
        <div className="flex flex-col items-center md:items-end gap-4">
          
          {/* Socials */}
          <div className="flex gap-3">
            {footerContent.socials.map((social) => (
              <a
                key={social}
                href="#"
                aria-label={`Visit our ${social} page`}
                className="p-2.5 border border-white/10 hover:border-white/40 hover:bg-white/5 rounded-full hover:scale-105 active:scale-95 transition-all outline-none inline-flex items-center justify-center min-w-[36px] min-h-[36px]"
              >
                <SocialIcon name={social} size={14} />
              </a>
            ))}
          </div>

          {/* Copyright Metadata */}
          <div className="flex flex-col items-center md:items-end gap-1 font-mono text-[9px] text-white/40 tracking-widest text-center">
            <span>&copy; {new Date().getFullYear()} {footerContent.brand.toUpperCase()}. ALL RIGHTS RESERVED.</span>
            <span>
              TEMPLATE BY // <a href="https://palmstreetweb.design" target="_blank" rel="noopener noreferrer" className="underline hover:text-white outline-none">PALMSTREETWEB.DESIGN</a>
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
};
