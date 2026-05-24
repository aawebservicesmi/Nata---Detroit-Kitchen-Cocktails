// ============================================================
// BUSINESS CONFIG — NATA - DETROIT KITCHEN & COCKTAILS
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "restaurant",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Nata - Detroit Kitchen & Cocktails",
    shortName: "Nata",
    tagline: "Modern upscale Detroit-inspired dining & cocktails",
    description:
      "Nata offers a contemporary dining experience in Troy, Michigan, blending Detroit-inspired cuisine with a sophisticated cocktail program. Ideal for business lunches, intimate dinners, and evening gatherings.",
    type: "restaurant",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#800020", // deep burgundy
    secondaryColor: "#DAA520", // gold
    accentColor: "#FFC107", // amber accent
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#fff5f5",
    fontHeading: "Playfair Display",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "(248) 247-7962",
    phoneRaw: "2482477962",
    email: "info@nata.com",
    address: {
      street: "3946 Rochester Rd",
      city: "Troy",
      state: "MI",
      zip: "48083",
    },
    website: "",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "11:00 AM – 10:00 PM" },
    { days: "Saturday", time: "12:00 PM – 10:00 PM" },
    { days: "Sunday", time: "12:00 PM – 9:00 PM" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: { text: "Preparing your dining experience...", logoText: "Nata" },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Menu", href: "#menu", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Modern", "Detroit", "Flavors", "Cocktails"],
    title: "Nata - Detroit Kitchen & Cocktails",
    titleEmoji: "🍽️",
    description:
      "Experience upscale Detroit-inspired cuisine paired with handcrafted cocktails in a stylish setting.",
    stats: [
      { number: 0, label: "Reviews" },
      { number: 0, label: "Rating" },
    ],
    primaryBtn: { label: "Reserve a Table", href: "#contact" },
    secondaryBtn: { label: "View Menu", href: "#menu" },
    scrollText: "Scroll to discover",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Highlights",
    heading: "Seasonal Menu & Craft Cocktails",
    description:
      "From locally sourced ingredients to expertly mixed drinks, Nata delivers a memorable dining experience.",
    ctaLabel: "Explore Menu →",
    ctaHref: "#menu",
    items: [
      {
        name: "Seasonal Menu",
        description: "Rotating dishes highlighting Detroit flavors.",
        badge: "Chef's Choice",
      },
      {
        name: "Craft Cocktails",
        description: "Handcrafted cocktails using premium spirits.",
        badge: "Signature",
      },
      {
        name: "Private Dining",
        description: "Elegant space for events and celebrations.",
        badge: "Reserve",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Approach",
    heading: "Quality, Creativity, Community",
    badgeNumber: "01",
    badgeText: "Chef Driven",
    imageAlt: "Nata dining area",
    features: [
      {
        icon: "🌿",
        title: "Locally Sourced",
        description: "Fresh ingredients from regional farms and producers.",
      },
      {
        icon: "👨‍🍳",
        title: "Chef's Innovation",
        description: "Creative dishes that reinterpret Detroit classics.",
      },
      {
        icon: "🍸",
        title: "Cocktail Craft",
        description: "Seasonal cocktail program curated by expert mixologists.",
      },
      {
        icon: "✨",
        title: "Elegant Ambiance",
        description: "Modern interior design with comfortable seating.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "From Detroit Roots to Modern Tables",
    paragraphs: [
      "Nata was founded to celebrate Detroit's rich culinary heritage while offering a contemporary dining experience. Our menu blends traditional flavors with modern techniques.",
      "The cocktail program showcases local distilleries and unique flavor pairings, making every visit a new adventure.",
    ],
    quote: "'Food is the bridge between tradition and innovation.'",
    quoteTranslation: "Our dishes honor the past while looking forward.",
    pullQuote: "We don’t just serve meals; we create experiences.",
    pullQuoteAuthor: "Nata Team",
    ctaLabel: "Book a Table",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Dining, Takeout & Events",
    cards: [
      {
        emoji: "🍴",
        title: "Dine-In",
        body: "Enjoy our full menu in a refined atmosphere.",
        ctaLabel: "Reserve →",
        ctaHref: "#contact",
      },
      {
        emoji: "📦",
        title: "Takeout",
        body: "Order ahead for pickup or delivery.",
        ctaLabel: "Order Now →",
        ctaHref: "#menu",
      },
      {
        emoji: "🎉",
        title: "Private Events",
        body: "Host celebrations with custom menus and service.",
        ctaLabel: "Plan Event →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote: "Exceptional food, superb cocktails, and attentive service.",
    source: "Local Food Reviewer",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",
    items: [
      { label: "Happy Hour", detail: "4‑7 PM – 20% off cocktails" },
      { label: "Chef's Tasting Menu", detail: "Limited seats, $45 per person" },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Nata — Detroit Kitchen & Cocktails",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Menu", href: "#menu" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

// ============================================================
// END OF CONFIG
// ============================================================
