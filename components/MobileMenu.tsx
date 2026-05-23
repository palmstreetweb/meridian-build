'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { XIcon, SocialIcon } from './icons';
import { Nav } from '../lib/content';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navContent: Nav;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, navContent }) => {
  const menuRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Trap focus inside menu
  useEffect(() => {
    const menuEl = menuRef.current;
    if (!isOpen || !menuEl) return;

    const focusableElements = menuEl.querySelectorAll<HTMLElement>(
      'a[href], button, input, textarea, [tabindex="0"]'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Focus on the first element (e.g., Close button)
    firstElement?.focus();

    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        // Shift + Tab: if on first element, wrap to last
        if (document.activeElement === firstElement) {
          lastElement?.focus();
          e.preventDefault();
        }
      } else {
        // Tab: if on last element, wrap to first
        if (document.activeElement === lastElement) {
          firstElement?.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleTabTrap);
    return () => {
      window.removeEventListener('keydown', handleTabTrap);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const pathname = usePathname();
  const isHome = pathname === '/';

  const links = [
    { label: 'SERVICES', href: isHome ? '#services' : '/#services' },
    { label: 'PROJECTS', href: isHome ? '#projects' : '/#projects' },
    { label: 'HISTORY', href: isHome ? '#history' : '/#history' },
    { label: 'TEAM', href: isHome ? '#team' : '/#team' },
    { label: 'TESTIMONIALS', href: isHome ? '#testimonials' : '/#testimonials' },
    { label: 'CONTACT', href: isHome ? '#contact' : '/#contact' },
  ];

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 min-h-[100dvh] w-full bg-blue text-white z-[60] flex flex-col justify-between p-6 md:hidden motion-safe:transition-all motion-safe:duration-300"
    >
      {/* Top Header Row inside Mobile Menu */}
      <div className="flex justify-between items-center w-full">
        <Link 
          href="/" 
          onClick={onClose}
          className="font-display text-2xl font-black tracking-tight hover:text-cream outline-none"
        >
          MERIDIAN BUILD
        </Link>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 border border-white/20 rounded-full hover:bg-white/10 active:scale-95 transition-all outline-none"
        >
          <XIcon size={24} />
        </button>
      </div>

      {/* Main Stack of Navigation Links */}
      <nav className="flex flex-col gap-6 my-auto text-left">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onClose}
            className="font-display text-4xl font-extrabold tracking-tight hover:text-cream active:text-cream py-2 border-b border-white/10 block leading-none transition-colors outline-none"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Footer Info / Socials & CTA inside Mobile Menu */}
      <div className="flex flex-col gap-6 w-full border-t border-white/10 pt-6">
        <div className="flex justify-between items-center">
          <div className="flex gap-4">
            {navContent.socials.map((social) => (
              <a
                key={social}
                href="#"
                aria-label={`Visit our ${social} page`}
                className="p-3 border border-white/20 rounded-full hover:bg-white/10 transition-colors outline-none inline-flex items-center justify-center min-w-[44px] min-h-[44px]"
              >
                <SocialIcon name={social} size={20} />
              </a>
            ))}
          </div>
          <a
            href={isHome ? '#contact' : '/#contact'}
            onClick={onClose}
            className="px-6 py-3 border border-white rounded-full font-mono text-xs tracking-wider uppercase hover:bg-white hover:text-blue active:scale-95 transition-all text-center min-w-[140px] inline-block outline-none"
          >
            {navContent.cta}
          </a>
        </div>
        <p className="text-center font-mono text-[10px] text-white/60 tracking-wider">
          &copy; {new Date().getFullYear()} MERIDIAN BUILD. ALL RIGHTS RESERVED.
        </p>
      </div>
    </div>
  );
};
