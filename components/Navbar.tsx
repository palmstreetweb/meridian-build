'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuIcon, SocialIcon } from './icons';
import { MobileMenu } from './MobileMenu';
import { Nav } from '../lib/content';

interface NavbarProps {
  navContent: Nav;
  brandName: string;
}

export const Navbar: React.FC<NavbarProps> = ({ navContent, brandName }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  const desktopLinks = [
    { label: 'SERVICES', href: isHome ? '#services' : '/#services' },
    { label: 'PROJECTS', href: isHome ? '#projects' : '/#projects' },
    { label: 'HISTORY', href: isHome ? '#history' : '/#history' },
    { label: 'TEAM', href: isHome ? '#team' : '/#team' },
    { label: 'TESTIMONIALS', href: isHome ? '#testimonials' : '/#testimonials' },
  ];

  return (
    <header className="w-full bg-blue text-white py-6 px-6 md:px-12 relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Name / Logo */}
        <Link 
          href="/" 
          className="font-display text-2xl md:text-3xl font-black tracking-tighter hover:text-cream transition-colors duration-200 outline-none"
        >
          {brandName}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-6" aria-label="Main Navigation">
            {desktopLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-xs font-bold tracking-widest hover:text-cream border-b border-transparent hover:border-cream transition-all duration-200 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <span className="h-6 w-px bg-white/20" aria-hidden="true" />

          {/* Socials */}
          <div className="flex items-center gap-3">
            {navContent.socials.map((social) => (
              <a
                key={social}
                href="#"
                aria-label={`Visit our ${social} page`}
                className="p-2 border border-white/10 hover:border-white/40 hover:bg-white/5 rounded-full hover:scale-105 active:scale-95 transition-all outline-none"
              >
                <SocialIcon name={social} size={16} />
              </a>
            ))}
          </div>

          {/* Get In Touch Button */}
          <a
            href={isHome ? '#contact' : '/#contact'}
            className="px-6 py-2.5 border border-white hover:bg-white hover:text-blue hover:scale-105 active:scale-95 rounded-full font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 outline-none"
          >
            {navContent.cta}
          </a>
        </div>

        {/* Mobile Navigation Trigger */}
        <div className="flex lg:hidden items-center gap-4">
          <a
            href={isHome ? '#contact' : '/#contact'}
            className="px-4 py-2 border border-white hover:bg-white hover:text-blue rounded-full font-mono text-[10px] font-bold tracking-wider uppercase transition-all outline-none"
          >
            {navContent.cta}
          </a>
          <button
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label="Open navigation menu"
            className="p-2 border border-white/20 rounded-full hover:bg-white/10 active:scale-95 transition-colors outline-none"
          >
            <MenuIcon size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        navContent={navContent}
      />
    </header>
  );
};
