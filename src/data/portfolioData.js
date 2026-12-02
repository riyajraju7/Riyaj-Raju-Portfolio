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
      portrait: "/hero-portrait.png",
      orbitRing: "/hero-orbit.png",
      titleLogo: "/im-riyaj.png",
      navLogo: "/riyaj-logo.png",
    },
    socials: [
      { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/" },
      { id: "behance", name: "Behance", href: "https://www.behance.net/" },
      { id: "pinterest", name: "Pinterest", href: "https://www.pinterest.com/riyaj_raju7/_created/" },
      { id: "instagram", name: "Instagram", href: "https://www.instagram.com/" },
    ],
  },

  navigation: {
    logoImage: "/riyaj-logo.png",
    logoText: "Riyaj",
    links: [
      { name: "Home", href: "#home", active: true },
      { name: "Services", href: "#services" },
      { name: "About", href: "#about" },
      { name: "Projects", href: "#projects" },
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
      { name: "Adobe Illustrator", icon: "/tool-ai.png" },
      { name: "Adobe Photoshop", icon: "/tool-ps.png" },
      { name: "Adobe After Effects", icon: "/tool-ae.png" },
      { name: "Adobe Premiere Pro", icon: "/tool-pr.png" },
      { name: "Procreate", icon: "/tool-procreate.png" },
      { name: "DaVinci Resolve", icon: "/tool-davinci.png" },
    ],
    portraitImage: "/about-portrait.png",
    portraitAlt: "Riyaj Uddin Raju Portrait",
  },

  // ==========================================
  // PAGE 4: PROJECTS SECTION ("Projects")
  // ==========================================
  projectsSection: {
    headerImage: "/projects-header.png",
    wireImage: "/projects-wire.png",
    eyebrow: "Selected Works",
    subtitle: "Explore curated works across brand identity, campaign creatives, illustration, and motion.",
    categories: [
      {
        id: "logo-design",
        slug: "logo-design",
        number: "01",
        title: "Logo Design",
        titleHighlight: "Logo",
        titleRest: "Design",
        tagline: "Distinctive marks, monograms & complete visual identity systems.",
        description:
          "Memorable brand marks crafted with geometric balance, timeless typography, and clear visual storytelling that scale seamlessly from app icons to billboards.",
        tags: ["Brand Marks", "Monograms", "Wordmarks", "Identity Systems"],
        featuredThumbnail: "",
        wirePositionPct: 12.2,
        wireAnchorYRatio: 0.506,
        pendulumDelay: "0s",
        projects: [],
      },
      {
        id: "creatives",
        slug: "creatives",
        number: "02",
        title: "Creatives",
        titleHighlight: "Brand",
        titleRest: "Creatives",
        tagline: "High-impact social campaigns, ad visuals & poster layouts.",
        description:
          "Scroll-stopping marketing creatives, campaign key visuals, and editorial social designs engineered to capture attention and elevate brand presence.",
        tags: ["Social Media", "Ad Campaigns", "Poster Design", "Key Visuals"],
        featuredThumbnail: "",
        wirePositionPct: 37.3,
        wireAnchorYRatio: 0.925,
        pendulumDelay: "0.7s",
        projects: [],
      },
      {
        id: "illustration",
        slug: "illustration",
        number: "03",
        title: "Illustration",
        titleHighlight: "Custom",
        titleRest: "Illustration",
        tagline: "Conceptual artwork, character design & expressive editorial pieces.",
        description:
          "Bespoke digital illustrations and stylized character worlds that turn abstract concepts into rich, unmistakable visual narratives.",
        tags: ["Character Art", "Editorial", "Concept Art", "Vector Craft"],
        featuredThumbnail: "",
        wirePositionPct: 62.7,
        wireAnchorYRatio: 0.948,
        pendulumDelay: "1.4s",
        projects: [],
      },
      {
        id: "others",
        slug: "others",
        number: "04",
        title: "Others",
        titleHighlight: "Other",
        titleRest: "Explorations",
        tagline: "Motion experiments, UI concepts, packaging & multidisciplinary work.",
        description:
          "A playground for motion graphics, interactive prototypes, experimental layouts, and cross-medium visual explorations.",
        tags: ["Motion Design", "UI Concepts", "Packaging", "Experiments"],
        featuredThumbnail: "",
        wirePositionPct: 87.8,
        wireAnchorYRatio: 0.608,
        pendulumDelay: "2.1s",
        projects: [],
      },
    ],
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
