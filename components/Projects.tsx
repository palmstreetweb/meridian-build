'use client';

import React, { useState, TouchEvent } from 'react';
import Image from 'next/image';
import { ArrowLeftIcon, ArrowRightIcon } from './icons';
import { Projects as ProjectsType } from '../lib/content';

interface ProjectsProps {
  projectsContent: ProjectsType;
}

export const Projects: React.FC<ProjectsProps> = ({ projectsContent }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const items = projectsContent.items;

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
    <section id="projects" className="bg-white text-ink py-24 px-6 md:px-12 scroll-mt-12">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Section Header with Arrows */}
        <div className="flex justify-between items-end">
          <div className="flex flex-col text-left">
            <span className="font-mono text-xs tracking-[0.2em] text-blue/60 uppercase mb-3 block">
              PORTFOLIO
            </span>
            <h2 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              OUR <br />
              PROJECTS
            </h2>
          </div>

          {/* Navigation Controls (Desktop) */}
          <div className="hidden sm:flex gap-3 mb-2">
            <button
              onClick={prevSlide}
              aria-label="Previous project"
              className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-white active:scale-95 transition-all outline-none"
            >
              <ArrowLeftIcon size={20} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next project"
              className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-white active:scale-95 transition-all outline-none"
            >
              <ArrowRightIcon size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Viewport */}
        <div 
          className="relative w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slider Track */}
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {items.map((project, idx) => (
              <div 
                key={project.title} 
                className="w-full flex-shrink-0 flex flex-col gap-4 pr-0 md:pr-4"
              >
                {/* Large Project Image Container */}
                <div className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden group">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1 border border-ink/10 text-xs font-mono font-bold">
                    PROJECT_0{idx + 1}
                  </div>
                </div>

                {/* Uppercase project label under image */}
                <div className="flex justify-between items-center py-2 border-b border-ink/10">
                  <h3 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tight">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-ink/60 uppercase">
                    // MERIDIAN STANDARD
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Controls (Mobile) */}
        <div className="flex sm:hidden justify-center gap-4 mt-4">
          <button
            onClick={prevSlide}
            aria-label="Previous project"
            className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-white active:scale-95 transition-all outline-none"
          >
            <ArrowLeftIcon size={20} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next project"
            className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-white active:scale-95 transition-all outline-none"
          >
            <ArrowRightIcon size={20} />
          </button>
        </div>

      </div>
    </section>
  );
};
