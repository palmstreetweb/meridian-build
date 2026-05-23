import React from 'react';
import { siteContent } from '../lib/content';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Projects } from '../components/Projects';
import { CtaBand } from '../components/CtaBand';
import { History } from '../components/History';
import { Team } from '../components/Team';
import { Testimonials } from '../components/Testimonials';
import { ContactSection } from '../components/ContactSection';
import { ContactFooter } from '../components/ContactFooter';

export default function Home() {
  return (
    <>
      <Navbar navContent={siteContent.nav} brandName={siteContent.brand.name} />
      
      <main className="flex-1">
        <Hero heroContent={siteContent.hero} />
        <Services servicesContent={siteContent.services} />
        <Projects projectsContent={siteContent.projects} />
        <CtaBand ctaContent={siteContent.ctaBand} />
        <History historyContent={siteContent.history} />
        <Team teamContent={siteContent.team} />
        <Testimonials testimonialsContent={siteContent.testimonials} />
        <ContactSection contactContent={siteContent.contact} />
      </main>

      <ContactFooter footerContent={siteContent.footer} />
    </>
  );
}
