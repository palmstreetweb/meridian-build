'use client';

import React, { useState, TouchEvent } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from './icons';
import { Testimonials as TestimonialsType } from '../lib/content';

interface TestimonialsProps {
  testimonialsContent: TestimonialsType;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonialsContent }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const items = testimonialsContent.items;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  // Swipe support
  const minSwipeDistance = 50;

  const handleTouchStart = (e: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  return (
    <section id="testimonials" className="bg-blue text-white py-24 px-6 md:px-12 scroll-mt-12 overflow-hidden select-none">
      <div 
        className="max-w-4xl mx-auto flex flex-col gap-12 items-center text-center cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-cream/70 uppercase">
            REVIEWS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95]">
            {testimonialsContent.heading}
          </h2>
        </div>

        {/* Testimonial Active Slide Viewport */}
        <div className="relative w-full min-h-[180px] flex items-center justify-center">
          {items.map((item, idx) => (
            <div
              key={item.name}
              className={`transition-all duration-500 absolute w-full flex flex-col items-center gap-6 ${
                idx === currentIndex
                  ? 'opacity-100 scale-100 translate-y-0 z-10'
                  : 'opacity-0 scale-95 translate-y-4 z-0 pointer-events-none'
              }`}
            >
              {/* Giant quote */}
              <blockquote className="font-display text-xl sm:text-2xl md:text-3xl font-extrabold uppercase italic tracking-tight max-w-3xl leading-snug px-4">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              
              {/* Client Name */}
              <cite className="font-mono text-xs sm:text-sm tracking-widest text-cream uppercase not-italic">
                // {item.name}
              </cite>
            </div>
          ))}
        </div>

        {/* Circular Navigation Controls centered below */}
        <div className="flex gap-4 mt-6 z-20">
          <button
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="w-12 h-12 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-blue active:scale-95 transition-all outline-none"
          >
            <ArrowLeftIcon size={20} />
          </button>
          
          <div className="flex items-center justify-center min-w-[60px] font-mono text-xs text-white/50 tracking-wider">
            {currentIndex + 1} / {items.length}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="w-12 h-12 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-blue active:scale-95 transition-all outline-none"
          >
            <ArrowRightIcon size={20} />
          </button>
        </div>

      </div>
    </section>
  );
};
