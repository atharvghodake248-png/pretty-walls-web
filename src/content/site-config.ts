export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: string; // Will map to Lucide icons dynamically
  benefits: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string; // Matches categories exactly
  location: string;
  status: string; // e.g. "Completed", "In Progress"
  image: string;
  beforeImage?: string; // For comparison slider
  afterImage?: string; // For comparison slider
  details: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  projectType: string;
  date: string;
  text: string;
  verified: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  companyName: string;
  legalName: string;
  tagline: string;
  description: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    fullAddress: string;
  };
  contacts: {
    primaryPhone: string;
    primaryPhoneFormatted: string;
    altPhone: string;
    altPhoneFormatted: string;
    whatsapp: string;
    whatsappLink: string;
    email: string;
  };
  socials: {
    instagramHandle: string;
    instagramUrl: string;
    facebookUrl?: string;
  };
  serviceAreas: string[];
  stats: {
    value: string;
    numericValue: number;
    suffix: string;
    label: string;
  }[];
  services: Service[];
  portfolio: PortfolioItem[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
    canonicalUrl: string;
  };
}

export const siteConfig: SiteConfig = {
  companyName: "Pretty Walls Interior Designing Studio",
  legalName: "Pretty Walls Interior Designing Studio",
  tagline: "Crafting Beautiful Spaces That Inspire Everyday Living",
  description: "Premium interior design, 3D visualization, renovation and turnkey execution services in Dhule. Transform your home or commercial space with Pretty Walls Interior Designing Studio.",
  address: {
    street: "Dhule Road, Opp. Studio Lane",
    city: "Dhule",
    state: "Maharashtra",
    zip: "424005",
    country: "India",
    fullAddress: "Dhule, Maharashtra, India 424005",
  },
  contacts: {
    primaryPhone: "+919130962810",
    primaryPhoneFormatted: "+91 91309 62810",
    altPhone: "+917030006741",
    altPhoneFormatted: "+91 70300 06741",
    whatsapp: "+919130962810",
    whatsappLink: "https://wa.me/919130962810?text=Hello%20Pretty%20Walls%20Interior%20Designing%20Studio%2C%20I%20would%20like%20a%20consultation%20regarding%20my%20interior%20design%20project.",
    email: "contact@prettywalls.in",
  },
  socials: {
    instagramHandle: "@_pretty_walls",
    instagramUrl: "https://www.instagram.com/_pretty_walls",
  },
  serviceAreas: ["Dhule", "Chopda", "Shirpur", "Jalgaon", "Nandurbar", "Nearby Maharashtra Regions"],
  stats: [
    { value: "100+", numericValue: 100, suffix: "+", label: "Design Concepts Created" },
    { value: "50+", numericValue: 50, suffix: "+", label: "Happy Clients Served" },
    { value: "5★", numericValue: 5, suffix: "★", label: "Customer Satisfaction" },
    { value: "3D", numericValue: 100, suffix: "%", label: "Design & Visualization Expertise" }
  ],
  services: [
    {
      id: "residential-design",
      title: "Residential Interior Design",
      shortDesc: "Complete living spaces designed for comfort, luxury, and functionality.",
      longDesc: "We craft modern homes that reflect your personal story. From space allocation, luxury lighting plans, modular kitchens, to master bedroom layouts, we transform residential structures into luxury living experiences.",
      iconName: "Home",
      benefits: ["Custom floor layouts", "Modern space maximization", "Premium material styling", "Luxurious themes"]
    },
    {
      id: "commercial-design",
      title: "Commercial Interior Design",
      shortDesc: "Optimized workspaces, corporate offices, and boutique retail designs.",
      longDesc: "Enhance brand values and elevate productivity with custom layouts. We design functional offices, corporate suites, luxury cabins, and retail zones optimized for user traffic, workflows, and high conversions.",
      iconName: "Briefcase",
      benefits: ["Brand-centric concepts", "High-efficiency space planning", "Smart acoustic & lighting designs", "Ergonomic furniture layouts"]
    },
    {
      id: "architectural-consultation",
      title: "Architectural Consultation",
      shortDesc: "Structural space planning, elevations, and design consulting.",
      longDesc: "Professional structural consulting covering modern facades, spatial distribution, structural safety planning, and ventilation. We blend architecture with interiors for seamless structural transitions.",
      iconName: "Compass",
      benefits: ["Facade elevation plans", "Ventilation analysis", "Vastu-compliant configurations", "Structural layout blueprints"]
    },
    {
      id: "space-planning",
      title: "Space Planning",
      shortDesc: "Strategic blueprint configurations to unlock full square footage efficiency.",
      longDesc: "Do not let square footage limit your lifestyle. We map exact movement patterns, select precise furniture dimensions, and layout walls to maximize traffic flow, storage capacity, and air circulation.",
      iconName: "Maximize",
      benefits: ["Accurate layout zoning", "Ergonomic flow mapping", "Smart storage solutions", "Traffic flow optimization"]
    },
    {
      id: "3d-visualization",
      title: "3D Visualization",
      shortDesc: "Photorealistic 3D rendering and virtual interior walkthroughs.",
      longDesc: "See your dream design before single brick is laid. We create ultra-realistic 3D computer visualizations showing exact textures, paint shades, ceiling structures, lighting shadows, and furniture sizes.",
      iconName: "Layers",
      benefits: ["Photorealistic rendering", "VR walkthrough models", "Texture & lighting previews", "Zero design surprises"]
    },
    {
      id: "modular-furniture",
      title: "Modular Furniture Design",
      shortDesc: "Custom modular kitchens, wardrobe units, and space-saving systems.",
      longDesc: "Engineered wardrobes, sleek modular kitchen units, multi-functional drop-down tables, and custom TV units. Fully water-resistant, termite-proof, and fitted with premium soft-close hardware.",
      iconName: "Boxes",
      benefits: ["Termite-proof marine plywood", "Hafele/Hettich luxury fittings", "Sleek handleless designs", "Custom space configurations"]
    },
    {
      id: "pop-false-ceiling",
      title: "POP & False Ceiling Design",
      shortDesc: "Architectural ceilings with luxury LED cove lighting systems.",
      longDesc: "Turn simple ceilings into masterpieces. We construct custom false ceilings using high-grade Plaster of Paris and gypsum boards, incorporating ambient hidden LED cove lights, direct spotlights, and designer panels.",
      iconName: "Sparkles",
      benefits: ["Elegant hidden cove lighting", "High acoustic insulation", "Heat resistance profiles", "Custom modular profiles"]
    },
    {
      id: "tv-unit-design",
      title: "TV Unit Design",
      shortDesc: "Bespoke media consoles, louvers, and feature accent backdrops.",
      longDesc: "We build premium TV unit backdrops incorporating marble sheets, charcoal panels, fluted louvers, integrated LED strips, floating storage shelves, and hidden wire management ports.",
      iconName: "Tv",
      benefits: ["No-visible-wire routing", "Premium marble/wood backdrops", "Floating drawer designs", "Integrated warm LED strips"]
    },
    {
      id: "bedroom-interior",
      title: "Bedroom Interior Design",
      shortDesc: "Serene bedroom designs with custom headboards and layout planning.",
      longDesc: "Your private sanctuary. We design cozy, luxurious master bedrooms, children's study bedrooms, and guest chambers featuring padded accent headboards, walk-in closets, and mood lighting.",
      iconName: "Bed",
      benefits: ["Upholstered accent headboards", "Walk-in wardrobe systems", "Automated bedside lighting", "Integrated storage designs"]
    },
    {
      id: "dining-area",
      title: "Dining Area Design",
      shortDesc: "Inviting dining layouts, modern table settings, and vanity mirrors.",
      longDesc: "Establish a welcoming environment for meals. We construct modern dining areas with mirror highlights, bar counters, washbasin consoles, and comfortable table layouts integrated with natural light.",
      iconName: "Utensils",
      benefits: ["Designer washbasin vanity setups", "Mirror accent back walls", "Ambient chandelier positioning", "Integrated bar counters"]
    },
    {
      id: "salon-parlour-interiors",
      title: "Salon & Parlour Interiors",
      shortDesc: "High-converting boutique beauty salons and luxury salon layouts.",
      longDesc: "We design premium commercial salons and hair bars with specialized task lighting, gold-accented mirrors, storage for products, and comfy waiting areas that enhance the beauty treatment experience.",
      iconName: "Scissors",
      benefits: ["Gold-accented vanity frames", "Optimal salon chair layout", "Smart product display shelves", "Wash station plumbing planning"]
    },
    {
      id: "renovation-remodeling",
      title: "Renovation & Remodeling",
      shortDesc: "Complete transformation of old rooms, kitchens, or workspaces.",
      longDesc: "Upgrade your existing layout without building from scratch. We strip old paint, tear down unwanted partition walls, update plumbing/electrical paths, and install modern finishes to rejuvenate spaces.",
      iconName: "Hammer",
      benefits: ["Structural upgrades", "Updated wiring and plumbing", "Modern luxury tiles/floors", "Zero-hassle wall removals"]
    },
    {
      id: "turnkey-execution",
      title: "Turnkey Interior Projects",
      shortDesc: "Stress-free design-to-handover execution including materials and labor.",
      longDesc: "Leave the stress to us. Our turnkey service handles everything: custom 3D blueprints, high-quality material sourcing, vendor coordination, daily site supervision, carpenter supervision, paint, and final polishing.",
      iconName: "Wrench",
      benefits: ["Single point of contact", "Fixed budgets - no surprises", "On-schedule execution guarantee", "Quality-checked materials"]
    }
  ],
  portfolio: [
    {
      id: "project-1",
      title: "The Gold Accent Living Room",
      category: "Living Room",
      location: "Dhule",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      details: "A high-end luxury living space styled with golden metal trims, Italian marble wall backings, custom velvet sofa seating, and integrated warm LED ceiling lights to create an opulent ambiance."
    },
    {
      id: "project-2",
      title: "Modern Minimalist Bedroom",
      category: "Bedroom",
      location: "Shirpur",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
      details: "A soothing sanctuary bedroom featuring customized charcoal fluted panel walling, a plush king bed with an integrated leather headboard, and hidden bedside drawer slots."
    },
    {
      id: "project-3",
      title: "Bespoke Louver TV Console",
      category: "TV Unit",
      location: "Dhule",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      details: "A floating charcoal console accented with warm under-cabinet LED strip lights, complete with a white statuario marble back panel and vertical gold-gilded louvers."
    },
    {
      id: "project-4",
      title: "Geometric False Ceiling",
      category: "POP Design",
      location: "Jalgaon",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      details: "A double-layered gypsum board ceiling with cross-intersecting lines, featuring premium ambient cove lights and golden spot lamps for a majestic ceiling look."
    },
    {
      id: "project-5",
      title: "Grand Dining Console & Mirror",
      category: "Dining Area",
      location: "Nandurbar",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
      details: "An elegant dining room highlighting an 8-seater stone-topped dining table, complete with a floor-to-ceiling tinted glass mirror wall to double the visual space."
    },
    {
      id: "project-6",
      title: "Vogue Beauty Salon",
      category: "Salon Interior",
      location: "Dhule",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80",
      details: "A commercial salon interior utilizing dynamic gold frames, modern circular back-lit mirrors, luxury leather styling seats, and a sleek product display wall."
    },
    {
      id: "project-7",
      title: "Executive Director Cabin",
      category: "Commercial Interior",
      location: "Dhule",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      details: "A corporate office director's room designed with rich walnut veneer cladding, matte-black highlights, ergonomic seating layouts, and a dedicated presentation screen board."
    },
    {
      id: "project-8",
      title: "Old House Turnkey Remodel",
      category: "Renovation",
      location: "Chopda",
      status: "Completed",
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80",
      beforeImage: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80",
      details: "Complete redesign of a 20-year-old duplex home in Chopda. We redid flooring, restructured partitions, created modular storage, and updated all false ceilings."
    }
  ],
  testimonials: [
    {
      id: "review-1",
      name: "Amit Patil",
      rating: 5,
      projectType: "Full Turnkey Residential",
      date: "May 2026",
      text: "Pretty Walls did an amazing job with our home. From the initial 3D models to final carpentry execution in Dhule, everything was top-notch. The gold finish in the living room is exactly what we wanted!",
      verified: true
    },
    {
      id: "review-2",
      name: "Sneha Mahajan",
      rating: 5,
      projectType: "Modular Kitchen & Wardrobes",
      date: "April 2026",
      text: "Highly professional interior designers. They completed my modern kitchen in Shirpur on schedule. The soft-close modular drawers are high quality. Highly recommended for affordable luxury!",
      verified: true
    },
    {
      id: "review-3",
      name: "Rajesh Shinde",
      rating: 5,
      projectType: "Salon Commercial Interior",
      date: "March 2026",
      text: "They designed my unisex beauty parlour in Dhule. Our clients constantly praise the lighting and mirror layouts. Excellent space planning within budget.",
      verified: true
    },
    {
      id: "review-4",
      name: "Dr. K. P. Sonawane",
      rating: 5,
      projectType: "False Ceiling & Renovation",
      date: "January 2026",
      text: "The 3D design preview matched the final execution 100%. Professional handling of labor, timely handovers, and clean design work.",
      verified: true
    }
  ],
  faqs: [
    {
      id: "faq-1",
      question: "How much does interior design cost?",
      answer: "The cost depends entirely on the carpet area and scope of work (design-only consultation vs. complete turnkey execution). We offer highly competitive rates for premium quality materials. We provide custom quotations based on your specific requirements."
    },
    {
      id: "faq-2",
      question: "Do you provide 3D designs?",
      answer: "Yes, 3D visualization is our specialty. We create photorealistic 3D drawings of your rooms, kitchens, or offices showing exact color paints, light placements, and modular cabinets so you see the final layout before installation."
    },
    {
      id: "faq-3",
      question: "Do you handle complete execution?",
      answer: "Absolutely. We specialize in Turnkey Interior Projects. We supply materials, manage skilled carpenters, coordinate ceiling installers, electricians, painters, and deliver a fully finished space ready to move in."
    },
    {
      id: "faq-4",
      question: "Do you work outside Dhule?",
      answer: "Yes, we handle residential and commercial projects across Dhule, Shirpur, Chopda, Jalgaon, Nandurbar, and neighboring Maharashtra regions."
    },
    {
      id: "faq-5",
      question: "How long does a project take?",
      answer: "Individual rooms or TV units take 15 to 20 days. Complete 2BHK/3BHK turnkey home interior designs take between 45 to 60 days from final design approval to complete installation."
    },
    {
      id: "faq-6",
      question: "Can you renovate existing interiors?",
      answer: "Yes. We offer complete renovation and remodeling services. We strip old modular units, update plumbing/electrical layouts, reconstruct false ceilings, and modernize your existing layout."
    }
  ],
  seo: {
    title: "Pretty Walls Interior Designing Studio | Interior Designer in Dhule",
    description: "Premium interior design, 3D visualization, renovation and turnkey execution services in Dhule. Transform your home or commercial space with Pretty Walls Interior Designing Studio.",
    keywords: [
      "Interior Designer in Dhule",
      "Best Interior Designer in Dhule",
      "Home Interior Design Dhule",
      "Commercial Interior Designer Dhule",
      "3D Interior Design Dhule",
      "Renovation Services Dhule",
      "Turnkey Interior Projects Dhule",
      "Modular Furniture Design Dhule",
      "Modern Interior Design Maharashtra"
    ],
    canonicalUrl: "https://www.prettywalls.in",
  }
};
