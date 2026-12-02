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
      { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/riyajraju7/" },
      { id: "behance", name: "Behance", href: "https://www.behance.net/riyajraju7" },
      { id: "pinterest", name: "Pinterest", href: "https://www.pinterest.com/riyaj_raju7/_created/" },
      { id: "instagram", name: "Instagram", href: "https://www.instagram.com/riyaj_raju7/" },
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
        projects: [
          {
            id: "creative-01",
            title: "400K Subscribers Milestone",
            subtitle: "Tarteel Network • Social Banner",
            image: "/creatives/tarteel-400k-milestone.jpeg",
          },
          {
            id: "creative-02",
            title: "From Bean to Cup",
            subtitle: "Jacobs Monarch • Ad Campaign",
            image: "/creatives/jacobs-bean-to-cup.jpeg",
          },
          {
            id: "creative-03",
            title: "Eid-al-Adha Mubarak",
            subtitle: "Tarteel Network • Digital Compositing",
            image: "/creatives/tarteel-eid-al-adha.jpeg",
          },
          {
            id: "creative-04",
            title: "Admission Open Feb 2025",
            subtitle: "BITHM • Campaign Post",
            image: "/creatives/bithm-admission-open.jpeg",
          },
          {
            id: "creative-05",
            title: "Rule Your Day",
            subtitle: "Jacobs Monarch • Ad Campaign",
            image: "/creatives/jacobs-rule-your-day.jpeg",
          },
          {
            id: "creative-06",
            title: "Shape Your Future",
            subtitle: "BITHM • Brand Visual",
            image: "/creatives/bithm-shape-your-future.jpeg",
          },
          {
            id: "creative-07",
            title: "A New Beginning in Every Cup",
            subtitle: "Jacobs Monarch • Conceptual Ad",
            image: "/creatives/jacobs-new-beginning.jpeg",
          },
          {
            id: "creative-08",
            title: "Wake Up to Golden Moments",
            subtitle: "Jacobs Cronat Gold • Ad Campaign",
            image: "/creatives/jacobs-golden-moments.jpeg",
          },
          {
            id: "creative-09",
            title: "Walking Toward a Brighter Tomorrow",
            subtitle: "BITHM • Key Visual",
            image: "/creatives/bithm-brighter-tomorrow.jpeg",
          },
          {
            id: "creative-10",
            title: "Happy Eid-al-Adha Mubarak",
            subtitle: "Fytobyte • Festive Creative",
            image: "/creatives/fytobyte-eid-al-adha.jpeg",
          },
          {
            id: "creative-11",
            title: "Majestic Morning",
            subtitle: "Jacobs Monarch • Ad Campaign",
            image: "/creatives/jacobs-majestic-morning.jpeg",
          },
          {
            id: "creative-12",
            title: "Crowned Flavor in Every Bean",
            subtitle: "Jacobs Monarch • Product Manipulation",
            image: "/creatives/jacobs-crowned-flavor.jpeg",
          },
          {
            id: "creative-13",
            title: "Choose Your Craving",
            subtitle: "Ladhidh • Traditional Food Poster",
            image: "/creatives/ladhidh-choose-craving.jpeg",
          },
          {
            id: "creative-14",
            title: "The UK Advantage in 2026",
            subtitle: "Merit Apex • Education Ad",
            image: "/creatives/merit-apex-uk-advantage.jpeg",
          },
          {
            id: "creative-15",
            title: "Find Peace in Every Detail",
            subtitle: "HATIL Furniture • Ad Campaign",
            image: "/creatives/hatil-find-peace.jpeg",
          },
          {
            id: "creative-16",
            title: "Study Destination Guide",
            subtitle: "Merit Apex • Consultation Post",
            image: "/creatives/merit-apex-study-destination.jpeg",
          },
          {
            id: "creative-17",
            title: "16 Taka Delivery Offer",
            subtitle: "Ladhidh • Food Delivery Ad",
            image: "/creatives/ladhidh-delivery-charge.jpeg",
          },
          {
            id: "creative-18",
            title: "A Chair Like a Vacation",
            subtitle: "HATIL Furniture • Product Compositing",
            image: "/creatives/hatil-vacation-chair.jpeg",
          },
          {
            id: "creative-19",
            title: "Affordable MBBS in Europe",
            subtitle: "Merit Apex • Medical Study Ad",
            image: "/creatives/merit-apex-mbbs-europe.jpeg",
          },
          {
            id: "creative-20",
            title: "Eid Mubarak Social Poster",
            subtitle: "Merit Apex • Festive Creative",
            image: "/creatives/merit-apex-eid-mubarak.jpeg",
          },
          {
            id: "creative-21",
            title: "Designed to Live More",
            subtitle: "HATIL Furniture • Campaign Visual",
            image: "/creatives/hatil-live-more.jpeg",
          },
          {
            id: "creative-22",
            title: "100K Subscribers Milestone",
            subtitle: "Tarteel Network Bangla • Social Post",
            image: "/creatives/tarteel-100k-milestone.jpeg",
          },
          {
            id: "creative-23",
            title: "10% Full Menu Discount",
            subtitle: "Ladhidh • Promo Layout",
            image: "/creatives/ladhidh-discount-10.jpeg",
          },
          {
            id: "creative-24",
            title: "Comfort Across Paris",
            subtitle: "HATIL Furniture • Product Manipulation",
            image: "/creatives/hatil-comfort-paris.jpeg",
          },
          {
            id: "creative-25",
            title: "Study in Australia",
            subtitle: "Merit Apex • Study Abroad Ad",
            image: "/creatives/merit-apex-study-australia.jpeg",
          },
          {
            id: "creative-26",
            title: "Beef Tehari — Port Edition",
            subtitle: "Ladhidh • Restaurant Poster",
            image: "/creatives/ladhidh-beef-tehari-port.jpeg",
          },
          {
            id: "creative-27",
            title: "Comfort in the City",
            subtitle: "HATIL Furniture • Urban Ad Campaign",
            image: "/creatives/hatil-comfort-city.jpeg",
          },
          {
            id: "creative-28",
            title: "Beef Tehari Spice Medley",
            subtitle: "Ladhidh • Minimal Food Ad",
            image: "/creatives/ladhidh-beef-tehari-medley.jpeg",
          },
          {
            id: "creative-29",
            title: "Chicken Polao Special",
            subtitle: "Ladhidh • Modern Food Layout",
            image: "/creatives/ladhidh-chicken-polao.jpeg",
          },
          {
            id: "creative-30",
            title: "Turn Your Space Into Art",
            subtitle: "HATIL Furniture • Interior Campaign",
            image: "/creatives/hatil-piece-of-art.jpeg",
          },
        ],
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
        projects: [
          {
            id: "illustration-01",
            title: "Cultural Food Wall Mural",
            subtitle: "Ladhidh • Restaurant Wall Art",
            image: "/illustrations/ladhidh-cultural-wall-mural.jpeg",
          },
          {
            id: "illustration-02",
            title: "Make Some Fun — Skater Girl",
            subtitle: "Character Illustration • Motion & Glow",
            image: "/illustrations/make-some-fun-skater-girl.jpeg",
          },
          {
            id: "illustration-03",
            title: "Urban Skateboard Kickflip",
            subtitle: "Character Art • Cityscape Illustration",
            image: "/illustrations/urban-skateboard-illustration.jpeg",
          },
        ],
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
        projects: [
          {
            id: "others-01",
            title: "Eid Mubarak Social Cover",
            subtitle: "Merit Apex • Facebook Cover",
            image: "/others/merit-apex-eid-cover.jpeg",
          },
          {
            id: "others-02",
            title: "Ramadan Mubarak Poster",
            subtitle: "Tarteel Network • Motion & Poster",
            image: "/others/tarteel-ramadan-mubarak.jpeg",
          },
          {
            id: "others-03",
            title: "400K Family Channel Art",
            subtitle: "Tarteel Network • YouTube Banner",
            image: "/others/tarteel-400k-banner.jpeg",
          },
          {
            id: "others-04",
            title: "The Light — Album Visual",
            subtitle: "Believer Motion • Nasheed Cover Art",
            image: "/others/believer-the-light-cover.jpeg",
          },
          {
            id: "others-05",
            title: "My Guide — Album Artwork",
            subtitle: "Believer Motion • Nasheed Cover Art",
            image: "/others/believer-my-guide-cover.jpeg",
          },
          {
            id: "others-06",
            title: "Study Abroad 2026 Banner",
            subtitle: "Merit Apex • Academic Session Cover",
            image: "/others/merit-apex-study-abroad-banner.jpg",
          },
        ],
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
