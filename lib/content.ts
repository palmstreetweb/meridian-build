export interface Brand {
  name: string;
  tagline: string;
}

export interface Nav {
  socials: string[];
  cta: string;
}

export interface Hero {
  kicker: string;
  headline: string;
  slideshow: boolean;
  images: string[];
}

export interface ServiceItem {
  icon: 'beams' | 'frame' | 'addition' | 'leaf';
  title: string;
  text: string;
}

export interface Services {
  heading: string;
  items: ServiceItem[];
  cta: string;
}

export interface ProjectItem {
  title: string;
  img: string;
}

export interface Projects {
  heading: string;
  slideshow: boolean;
  items: ProjectItem[];
}

export interface CtaBand {
  heading: string;
  body: string;
  cta: string;
  img: string;
}

export interface HistoryContent {
  heading: string;
  body: string[];
  images: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  img: string;
  slug: string;
  experience: string;
  keyProject: string;
  specialties: string[];
  bio: string[];
}

export interface Team {
  heading: string;
  members: TeamMember[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
}

export interface Testimonials {
  heading: string;
  items: TestimonialItem[];
}

export interface Contact {
  heading: string;
  address: string;
  phone: string;
  email: string;
}

export interface Footer {
  brand: string;
  tagline: string;
  socials: string[];
}

export interface SiteContent {
  brand: Brand;
  nav: Nav;
  hero: Hero;
  services: Services;
  projects: Projects;
  ctaBand: CtaBand;
  history: HistoryContent;
  team: Team;
  testimonials: Testimonials;
  contact: Contact;
  footer: Footer;
}

export const siteContent: SiteContent = {
  brand: {
    name: "MERIDIAN BUILD",
    tagline: "New homes, built right since 1985."
  },
  nav: {
    socials: ["Instagram", "YouTube", "Facebook"],
    cta: "Get in touch"
  },
  hero: {
    kicker: "MERIDIAN BUILD",
    headline: "NEW HOME BUILDERS",
    slideshow: true,
    images: [
      "/images/hero/hero-01.jpg", // source: Pexels (free commercial)
      "/images/hero/hero-02.jpg", // source: Pexels (free commercial)
      "/images/hero/hero-03.jpg", // source: Pexels (free commercial)
      "/images/hero/hero-04.jpg"  // source: Pexels (free commercial)
    ]
  },
  services: {
    heading: "Our Services",
    items: [
      {
        icon: "beams",
        title: "Custom Homes",
        text: "Ground-up builds designed around how you actually live — no cookie-cutter floor plans."
      },
      {
        icon: "frame",
        title: "Decks & Outdoor",
        text: "Outdoor spaces built to last: decks, patios, and the views that come with them."
      },
      {
        icon: "addition",
        title: "Additions & Renos",
        text: "More room without the move — additions and remodels that match the original build."
      },
      {
        icon: "leaf",
        title: "Green Building",
        text: "Energy-efficient construction that meets modern standards and lowers your bills."
      }
    ],
    cta: "Get in touch"
  },
  projects: {
    heading: "Our Projects",
    slideshow: true,
    items: [
      { title: "STUDIO SHED", img: "/images/projects/project-01.jpg" }, // source: Pexels (free commercial)
      { title: "ROOF EXPANSION", img: "/images/projects/project-02.jpg" }, // source: Pexels (free commercial)
      { title: "WRAPAROUND DECK", img: "/images/projects/project-03.jpg" }, // source: Pexels (free commercial)
      { title: "PASSIVE HOUSE", img: "/images/projects/project-04.jpg" }    // source: Pexels (free commercial)
    ]
  },
  ctaBand: {
    heading: "Ready to Build Your Vision?",
    body: "Every home starts as an idea — a sketch on a napkin, a what-if. Bring us yours and we'll turn it into something you'll live in for decades.",
    cta: "Get in touch",
    img: "/images/cta/cta-builder.jpg" // source: Pexels (free commercial)
  },
  history: {
    heading: "Building New Homes Since 1985",
    body: [
      "Four decades, hundreds of homes, and one rule that hasn't changed: build it like we're going to live in it.",
      "We're a family crew that grew into a full-service builder. Same hands-on standards, bigger toolbox. We'd rather do it right than do it twice."
    ],
    images: [
      "/images/history/history-01.jpg", // source: Pexels (free commercial)
      "/images/history/history-02.jpg"  // source: Pexels (free commercial)
    ]
  },
  team: {
    heading: "Our Team",
    members: [
      { 
        name: "DREW WEBER", 
        role: "Founder", 
        img: "/images/team/team-01.jpg", // source: Pexels (free commercial)
        slug: "drew-weber",
        experience: "41 Years",
        keyProject: "PASSIVE HOUSE",
        specialties: ["Custom Framing", "Traditional Joinery", "Timber Sourcing"],
        bio: [
          "Drew started building in 1985 with a hand saw, a tool belt, and a simple premise: a house is only as good as the frame underneath.",
          "Over four decades, he has guided Meridian Build from a two-man crew into a full-scale custom home operation. He still spends three days a week on-site, checking studs and double-checking joints. If it isn't plumb, Drew will have it torn down and rebuilt before the concrete cures."
        ]
      },
      { 
        name: "JAYA DIXON", 
        role: "Project Manager", 
        img: "/images/team/team-02.jpg", // source: Pexels (free commercial)
        slug: "jaya-dixon",
        experience: "12 Years",
        keyProject: "STUDIO SHED",
        specialties: ["Project Scheduling", "Vendor Relations", "Sustainability Compliance"],
        bio: [
          "Jaya coordinates all materials, subcontractors, and timelines across our builds. She keeps the jobsite running smoothly and coordinates directly with architectural teams.",
          "With a background in civil engineering, Jaya ensures that every structural calculation matches real-world execution. She specializes in scheduling complex projects and maintaining budget compliance without compromising on craftsmanship."
        ]
      },
      { 
        name: "REESE PLATT", 
        role: "General Contractor", 
        img: "/images/team/team-03.jpg", // source: Pexels (free commercial)
        slug: "reese-platt",
        experience: "18 Years",
        keyProject: "WRAPAROUND DECK",
        specialties: ["Concrete Pouring", "Roof Framing", "Exterior Finishes"],
        bio: [
          "Reese is our boots-on-the-ground general contractor. He leads the framing crew and translates architectural blueprints into solid wood structures.",
          "Known for his work ethic and problem-solving, Reese has spent his entire career in residential construction. He believes in hands-on work and mentors our apprentice carpenters on-site."
        ]
      },
      { 
        name: "JAMIE KOKOT", 
        role: "Site Engineer", 
        img: "/images/team/team-04.jpg", // source: Pexels (free commercial)
        slug: "jamie-kokot",
        experience: "8 Years",
        keyProject: "ROOF EXPANSION",
        specialties: ["Structural Engineering", "CAD Drafting", "Energy Modeling"],
        bio: [
          "Jamie calculates structural loads, designs joint connections, and runs energy efficiency simulations for our green builds.",
          "She bridges the gap between digital blueprint design and practical jobsite engineering. Jamie makes sure our builds exceed municipal environmental codes while maintaining the raw, industrial aesthetic our clients expect."
        ]
      }
    ]
  },
  testimonials: {
    heading: "What Our Clients Say",
    items: [
      {
        quote: "They made sure our house hit every energy-efficiency target our town required — and came in on schedule. We love our new home.",
        name: "Emmett Marsh"
      },
      {
        quote: "Honest crew, clean job site, zero surprises on the invoice. Rare these days.",
        name: "Carla Boon"
      },
      {
        quote: "The addition looks like it was always part of the house. You can't tell where old meets new.",
        name: "Theo Park"
      }
    ]
  },
  contact: {
    heading: "Contact Us",
    address: "123 Demo Street, New York, NY 12345",
    phone: "(555) 555-5555",
    email: "hello@meridianbuild.com"
  },
  footer: {
    brand: "MERIDIAN BUILD",
    tagline: "New homes, built right since 1985.",
    socials: ["Instagram", "YouTube", "Facebook"]
  }
};
