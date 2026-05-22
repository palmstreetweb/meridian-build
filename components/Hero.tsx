'use client';

import React, { useState, TouchEvent } from 'react';
import Image from 'next/image';
import { ArrowLeftIcon, ArrowRightIcon } from './icons';
import { Hero as HeroType } from '../lib/content';

interface HeroProps {
  heroContent: HeroType;
}

export const Hero: React.FC<HeroProps> = ({ heroContent }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const images = heroContent.images;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  // Touch Swipe Handlers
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
    <section className="bg-blue text-white w-full flex flex-col justify-between pt-8 pb-16 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-12">
        
        {/* Header Branding Kicker + Heading */}
        <div className="flex flex-col items-end text-right w-full mt-4 md:mt-8">
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-cream mb-2 block">
            {heroContent.kicker}
          </span>
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] max-w-4xl">
            {heroContent.headline}
          </h1>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden group select-none cursor-grab active:cursor-grabbing"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {images.map((imgSrc, index) => (
            <div
              key={imgSrc}
              className={`absolute inset-0 transition-transform duration-700 ease-out-quint ${
                index === currentIndex 
                  ? 'translate-x-0 scale-100 opacity-100 z-10' 
                  : index < currentIndex 
                    ? '-translate-x-full scale-95 opacity-0 z-0' 
                    : 'translate-x-full scale-95 opacity-0 z-0'
              }`}
            >
              {/* Overlay for blueprint blueprints grid texture / dark vibes */}
              <div className="absolute inset-0 bg-ink/10 mix-blend-multiply z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-ink/20 z-10" />
              
              <Image
                src={imgSrc}
                alt={`Jobsite Construction Slide ${index + 1}`}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover transform group-hover:scale-105 transition-transform duration-[4000ms] ease-out"
                loading={index === 0 ? undefined : 'lazy'}
              />
            </div>
          ))}

          {/* Carousel Circular Control Buttons */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-12 h-12 rounded-full border border-white bg-blue/10 backdrop-blur-xs flex items-center justify-center text-white hover:bg-white hover:text-blue active:scale-95 transition-all outline-none"
            >
              <ArrowLeftIcon size={20} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-12 h-12 rounded-full border border-white bg-blue/10 backdrop-blur-xs flex items-center justify-center text-white hover:bg-white hover:text-blue active:scale-95 transition-all outline-none"
            >
              <ArrowRightIcon size={20} />
            </button>
          </div>

          {/* Slide Indicator Numbers */}
          <div className="absolute bottom-9 left-6 z-20 font-mono text-[10px] tracking-widest text-white/80 bg-ink/50 px-3 py-1.5 border border-white/10 rounded-full">
            {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </div>
        </div>
      </div>
    </section>
  );
};
