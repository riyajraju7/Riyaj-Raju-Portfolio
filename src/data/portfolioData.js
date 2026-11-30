/**
 * PORTFOLIO DATA CONFIGURATION
 * Single source of truth for text, links, skills, and services.
 */

export const portfolioData = {
  personal: {
    name: "Riyaj",
    firstName: "I'm",
    greeting: "Hello There!",
    title: "Creative Designer",
    quote: {
      mark: "“",
      line1: "Passion for transforming",
      line2: "ideas into visually striking",
      line3: "realities",
    },
    images: {
      portrait: "./assets/images/hero-portrait.png",
      orbitRing: "./assets/images/hero-orbit.png",
      titleLogo: "./assets/images/im-riyaj.png",
      navLogo: "./assets/images/riyaj-logo.png",
    },
    socials: [
      { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/" },
      { id: "behance", name: "Behance", href: "https://www.behance.net/" },
      { id: "pinterest", name: "Pinterest", href: "https://www.pinterest.com/riyaj_raju7/_created/" },
      { id: "instagram", name: "Instagram", href: "https://www.instagram.com/" },
    ],
  },

  navigation: {
    logoImage: "./assets/images/riyaj-logo.png",
    logoText: "Riyaj",
    links: [
      { name: "Home", href: "#home", active: true },
      { name: "Services", href: "#services" },
      { name: "About", href: "#about" },
      { name: "Projects", href: "https://www.pinterest.com/riyaj_raju7/_created/", external: true },
      { name: "Blogs", href: "#blogs" },
    ],
    ctaText: "Contact Me",
    ctaLink: "#contact",
  },

  cta: {
    portfolioText: "Portfolio",
    portfolioLink: "https://www.pinterest.com/riyaj_raju7/_created/",
    hireMeText: "Hire Me",
    hireMeLink: "#contact",
  },

  skillPills: [
    { name: "Graphic Design", variant: "dark" },
    { name: "Motion Design", variant: "orange" },
    { name: "Illustration", variant: "dark" },
    { name: "Branding", variant: "orange" },
    { name: "Story Telling", variant: "dark" },
  ],

  marqueeItems: [
    "Creative Design",
    "Story Telling",
    "Branding",
    "Motion Design",
    "Illustration",
    "Visual Identity",
  ],

  // ==========================================
  // PAGE 2: SERVICES SECTION ("Service I Provide")
  // ==========================================
  servicesSection: {
    eyebrow: "My Specialization",
    titleHighlight: "Service",
    titleMain: "I Provide",
    services: [
      {
        id: "01",
        number: "01.",
        title: "Graphic Design",
        tags: [
          "Social Media Graphics",
          "Marketing & Ad Creatives",
          "Print & Digital Assets",
          "Layout & Poster Design",
        ],
        description:
          "Crafting sharp, eye-catching visuals for digital campaigns and print materials that communicate your message clearly and leave a lasting impression.",
      },
      {
        id: "02",
        number: "02.",
        title: "Illustration",
        tags: [
          "Conceptual Illustration",
          "Digital Character Design",
          "Editorial Artwork",
        ],
        description:
          "Transforming ideas into captivating visual stories with bespoke conceptual illustrations, memorable characters, and detailed artwork tailored to your brand.",
      },
      {
        id: "03",
        number: "03.",
        title: "Branding",
        tags: [
          "Logo & Visual Identity",
          "Brand Guidelines & Style",
          "Rebranding",
          "Typography & Color Systems",
        ],
        description:
          "Building cohesive, recognizable brand identities from the ground up with distinct logos, thoughtful visual systems, and consistent touchpoints.",
      },
      {
        id: "04",
        number: "04.",
        title: "Motion Graphic",
        tags: [
          "2D Animation",
          "Explainer Videos",
          "Social & Reel Animations",
          "Logo & UI Motion",
        ],
        description:
          "Bringing static visuals to life with smooth animations, dynamic typography, and engaging motion pieces that capture attention in seconds.",
      },
    ],
  },

  // ==========================================
  // PAGE 3: ABOUT ME SECTION ("About Me")
  // ==========================================
  aboutSection: {
    heading: "About Me",
    subheading: "I AM RIYAJ UDDIN RAJU",
    paragraphs: [
      "Creating has never felt like just a job to me—it’s how I bring clarity and intention to ideas.",
      "I enjoy exploring how different mediums work together, whether I’m building a clean brand identity, animating graphics, editing video, or laying out a website",
      "Today, I work across brand and digital design, collaborating with clients and creative teams to turn concepts into clear visual stories.",
    ],
    skillsHeading: "Software Skill",
    softwareTools: [
      { name: "Adobe Illustrator", icon: "./assets/images/tool-ai.png" },
      { name: "Adobe Photoshop", icon: "./assets/images/tool-ps.png" },
      { name: "Adobe After Effects", icon: "./assets/images/tool-ae.png" },
      { name: "Adobe Premiere Pro", icon: "./assets/images/tool-pr.png" },
      { name: "Procreate", icon: "./assets/images/tool-procreate.png" },
      { name: "DaVinci Resolve", icon: "./assets/images/tool-davinci.png" },
    ],
    portraitImage: "./assets/images/about-portrait.png",
    portraitAlt: "Riyaj Uddin Raju Portrait",
  },

  // ==========================================
  // FOOTER SECTION
  // ==========================================
  footerSection: {
    statusText: "Available for Freelance & Collaborations",
    headlineStart: "Let's Create",
    headlineAccent: "Something",
    headlineEnd: "Striking.",
    subtitle: "Brand identity, illustration & motion design crafted with clarity and intention.",
    primaryCtaText: "Get in Touch",
    secondaryCtaText: "View Portfolio",
    copyrightName: "Riyaj Uddin Raju",
  },
};
