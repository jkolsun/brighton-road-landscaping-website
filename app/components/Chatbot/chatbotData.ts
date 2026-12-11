// Brighton Road Landscaping - Comprehensive Knowledge Base
// This file contains ALL information about the company for the AI chatbot

export const businessInfo = {
  name: "Brighton Road Landscaping LLC",
  tagline: "Built from the base up.",
  phone: "(484) 535-1936",
  phoneLink: "tel:+14845351936",
  email: "brightonroadlandscaping@gmail.com",
  hours: "24/7, 7 days a week",
  location: "Plymouth Meeting, PA",
  founded: "2022",
  founderStory: "Brighton Road Landscaping was founded in 2022 by Declan O'Brien when he was just a rising freshman in high school. What started as a small neighborhood lawn mowing service has grown into a landscape design, hardscaping and masonry company serving Montgomery County and the Main Line.",
  responseTime: "Within 24 hours",
  formspreeEndpoint: "https://formspree.io/f/myzpnepd",
  formspreeQuestionEndpoint: "https://formspree.io/f/myzpnepd",
  customerCount: "100+",
  rating: "4.9 stars from 143 Google reviews",
  yearsExperience: "Since 2022",
  social: {
    facebook: "https://www.facebook.com/BrightonRoadLandscaping",
    instagram: "https://www.instagram.com/brightonroadlandscaping/",
    linkedin: "https://www.linkedin.com/in/brighton-road-landscaping-0b6b45378/",
    google: "https://www.google.com/search?q=brighton+road+landscaping"
  }
};

export const serviceAreas = [
  "Plymouth Meeting",
  "Conshohocken",
  "Blue Bell",
  "King of Prussia",
  "Audubon",
  "Lafayette Hill",
  "Fort Washington",
  "Whitemarsh",
  "Norristown",
  "Ambler",
  "Flourtown",
  "Oreland",
  "Wyndmoor",
  "Chestnut Hill",
  "Wayne",
  "Bryn Mawr",
  "Ardmore",
  "Villanova",
  "Radnor",
  "Gladwyne",
  "Devon",
  "Berwyn",
  "Wynnewood",
  "Greater Montgomery County, PA"
];

export const paymentMethods = [
  { name: "Cash", description: "Pay in person after service" },
  { name: "Check", description: "Make payable to Brighton Road Landscaping LLC" },
  { name: "Venmo", description: "Quick and easy mobile payment" },
  { name: "Zelle", description: "Direct bank transfer" },
  { name: "Cash App", description: "Mobile payment option" },
  { name: "Apple Pay", description: "Contactless payment" },
  { name: "Monthly billing", description: "Available for recurring services" }
];

export const services = [
  {
    id: "landscape-design",
    name: "Landscape Design",
    shortDesc: "Planting plans drawn to scale, then planted by our crew",
    fullDesc: "Landscape design drawn to scale with professional landscaping software, custom plant selection for the Montgomery County climate, and complete installation including bed preparation, planting and mulching.",
    features: [
      "To-scale design before any work starts",
      "Custom plant selection for your property",
      "Privacy screens, shrubs and perennials",
      "Complete bed preparation and excavation",
      "Professional planting",
      "Fresh edging and mulch",
      "Seasonal color planning"
    ],
    keywords: ["landscape", "landscaping", "design", "plants", "planting", "flowers", "shrubs", "bushes", "garden", "bed", "beds", "mulch", "installation", "renovate", "renovation", "beautify", "curb appeal", "front yard", "makeover", "redo", "new plants"],
    priceRange: "Custom quotes based on project scope",
    process: "Consultation → Design → Approval → Installation",
    link: "/services/landscape-design"
  },
  {
    id: "hardscaping",
    name: "Hardscaping",
    shortDesc: "Paver patios, walkways, retaining walls and drainage",
    fullDesc: "Design and installation of paver, brick and natural stone patios, walkways, retaining walls, seat walls and steps, built on a compacted stone base, with channel drains, French drains and grading built in where water needs somewhere to go.",
    features: [
      "Custom patio design and installation",
      "Walkways and front entries",
      "Retaining walls and seat walls",
      "Natural stone and paver steps",
      "Channel drains, French drains and grading",
      "Pavers, brick and natural stone"
    ],
    keywords: ["hardscape", "hardscaping", "patio", "patios", "walkway", "walkways", "retaining wall", "pavers", "stone", "fireplace", "fire pit", "stairs", "outdoor living", "backyard", "entertaining", "outdoor space", "drainage", "drain", "french drain", "channel drain", "standing water", "puddle", "puddles", "flooding", "runoff", "grading", "regrade", "wet yard", "soggy", "water pooling", "erosion"],
    priceRange: "Custom quotes based on project scope",
    link: "/services/hardscaping"
  },
  {
    id: "concrete-masonry",
    name: "Concrete & Masonry",
    shortDesc: "Belgian block, concrete aprons, brick steps and walls",
    fullDesc: "Belgian block driveway aprons, curbs and bed borders set in concrete, concrete driveways, aprons, pads and walkways, brick and paver steps set in mortar, and block seat walls and retaining walls.",
    features: [
      "Belgian block driveway aprons and curbs",
      "Belgian block bed and walkway borders",
      "Concrete driveways, aprons, pads and walkways",
      "Brick steps and landings set in mortar",
      "Seat walls and retaining walls"
    ],
    keywords: ["concrete", "masonry", "mason", "belgian", "belgian block", "cobble", "cobblestone", "curb", "curbing", "apron", "driveway", "pour", "slab", "pad", "brick", "steps", "stoop", "mortar", "block wall", "seat wall"],
    priceRange: "Custom quotes based on project scope",
    link: "/services/concrete-masonry"
  },
  {
    id: "seasonal-cleanups",
    name: "Seasonal Cleanups",
    shortDesc: "Spring and fall cleanup services",
    fullDesc: "Complete seasonal cleanups to prepare your property for each season. Spring cleanup gets your yard ready for growth, while fall cleanup prepares it for winter.",
    features: [
      "Spring debris removal",
      "Fall leaf removal (multiple visits available)",
      "Stick and branch cleanup",
      "Bed cleanup and edging",
      "Shrub and ornamental grass cutback",
      "Gutter cleaning",
      "Mulch refresh",
      "Hauling services included"
    ],
    keywords: ["cleanup", "clean up", "cleanups", "leaves", "leaf", "fall", "autumn", "spring", "seasonal", "debris", "sticks", "branches", "gutter", "gutters", "messy yard", "yard waste", "mess"],
    priceRange: "One-time or recurring cleanup packages",
    timing: "Spring (March-May) and Fall (October-December)",
    link: "/services/seasonal-cleanups"
  },
  {
    id: "commercial-snow-removal",
    name: "Commercial Snow Removal",
    shortDesc: "Plowing, salting & sidewalk clearing for commercial properties",
    fullDesc: "Commercial snow removal including plowing, salting/de-icing, and sidewalk clearing for parking lots, HOA communities, office parks, and retail centers. Seasonal contracts and per-storm service available.",
    features: [
      "Snow plowing for parking lots and drive lanes",
      "Salting and de-icing treatment",
      "Sidewalk and walkway clearing",
      "HOA communities, office parks, and retail centers",
      "Seasonal contracts or per-storm service"
    ],
    keywords: ["snow", "snow removal", "plow", "plowing", "salt", "salting", "de-ice", "deice", "ice", "winter", "shovel", "shoveling", "sidewalk", "parking lot", "storm", "commercial snow"],
    priceRange: "Varies by property - contact for a quote",
    frequency: "Seasonal contracts and per-storm service",
    link: "/services/commercial-snow-removal"
  }
];

// Comprehensive FAQ database - covers every likely customer question
export const faqs = [
  // Service Area Questions
  {
    category: "service-area",
    question: "What areas do you service?",
    answer: `We proudly serve Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Audubon, Lafayette Hill, Fort Washington, Whitemarsh, Wayne, Bryn Mawr, Ardmore, Radnor, the Main Line, and the greater Montgomery County, PA area. If you're unsure if we service your area, just ask!`,
    keywords: ["area", "areas", "service", "location", "where", "come to", "cover", "serve"]
  },
  {
    category: "service-area",
    question: "Do you service my neighborhood?",
    answer: `We service most of Montgomery County, PA including Plymouth Meeting, Conshohocken, Blue Bell, King of Prussia, Wayne, Bryn Mawr, Ardmore, Radnor, the Main Line, and surrounding areas. Tell me your location and I'll confirm!`,
    keywords: ["neighborhood", "town", "city", "zip", "zipcode"]
  },

  // Pricing Questions
  {
    category: "pricing",
    question: "How much does snow removal cost?",
    answer: `Commercial snow removal pricing depends on your property size, lot layout, and whether you want a seasonal contract or per-storm service. The best way to get an accurate price is to request a free quote - we'll assess your property and put together a plan!`,
    keywords: ["price", "pricing", "cost", "much", "rate", "rates", "charge", "fee", "expensive", "cheap", "affordable"]
  },
  {
    category: "pricing",
    question: "Do you offer free estimates?",
    answer: `Yes! All our estimates are completely free with no obligation. We typically respond within 24 hours and can often provide same-day quotes. Just share your address and the service you need!`,
    keywords: ["free", "estimate", "estimates", "quote", "quotes", "obligation"]
  },
  {
    category: "pricing",
    question: "Do you have package deals or discounts?",
    answer: `We offer competitive pricing and can create custom packages for multiple services. Recurring customers often receive preferred rates. Contact us to discuss your needs and we'll put together the best value package for you.`,
    keywords: ["package", "packages", "deal", "deals", "discount", "discounts", "bundle", "save", "savings"]
  },

  // Scheduling Questions
  {
    category: "scheduling",
    question: "Can I schedule a specific day?",
    answer: `We try to accommodate day preferences when possible. While we can't always guarantee exact times, we work with you to find a schedule that works. Regular customers get consistent weekly slots.`,
    keywords: ["specific", "day", "time", "when", "schedule", "appointment", "book", "available", "availability"]
  },
  {
    category: "scheduling",
    question: "Do I need to be home during service?",
    answer: `No, you don't need to be home! As long as we have access to the property, we'll take care of everything. Many of our customers are at work when we service their lawns. We'll text or call when we're finished.`,
    keywords: ["home", "present", "there", "access", "gate", "key", "let in"]
  },
  {
    category: "scheduling",
    question: "What if it rains on my scheduled day?",
    answer: `If rain prevents us from completing your service, we'll reschedule as soon as conditions allow - typically the next dry day. We'll communicate any changes via text or phone call.`,
    keywords: ["rain", "rains", "weather", "storm", "wet", "reschedule", "cancel"]
  },
  {
    category: "scheduling",
    question: "How quickly can you start?",
    answer: `We can often start within a few days of receiving your request! For urgent needs, give us a call and we'll do our best to accommodate you as soon as possible.`,
    keywords: ["quickly", "soon", "fast", "start", "begin", "asap", "urgent", "right away", "immediately"]
  },

  // Payment Questions
  {
    category: "payment",
    question: "What payment methods do you accept?",
    answer: `We accept Cash, Check, Venmo, Zelle, Cash App, and Apple Pay. Monthly billing is also available for recurring services. We're flexible and want to make payment easy for you!`,
    keywords: ["payment", "pay", "accept", "venmo", "zelle", "cash", "check", "credit", "card", "apple pay", "cashapp"]
  },
  {
    category: "payment",
    question: "When is payment due?",
    answer: `For one-time services, payment is due upon completion. For recurring services, we offer weekly, bi-weekly, or monthly billing options. We'll work with you to find the most convenient arrangement.`,
    keywords: ["due", "when pay", "invoice", "bill", "billing"]
  },

  // Contract Questions
  {
    category: "contracts",
    question: "Do I need to sign a contract?",
    answer: `No contracts required! We offer flexible, pay-as-you-go services with no cancellation fees. You can adjust or cancel anytime - we believe in earning your business with great service, not locking you in.`,
    keywords: ["contract", "contracts", "sign", "agreement", "commitment", "lock", "cancel", "cancellation"]
  },
  {
    category: "contracts",
    question: "What if I need to cancel?",
    answer: `No problem at all! We have no cancellation fees. Just let us know and we'll remove you from the schedule. If you ever want to come back, we'd be happy to have you!`,
    keywords: ["cancel", "stop", "pause", "hold", "skip", "end", "quit"]
  },

  // Service Details
  {
    category: "service-details",
    question: "What's included in commercial snow removal?",
    answer: `Our commercial snow service covers plowing for parking lots and drive lanes, salting and de-icing treatment, and sidewalk and walkway clearing. We offer seasonal contracts or per-storm service - whatever fits your property best.`,
    keywords: ["included", "include", "comes with", "what do you do", "plowing", "salting", "sidewalks"]
  },
  {
    category: "service-details",
    question: "What equipment do you use?",
    answer: `We use professional-grade equipment including Scag zero-turn mowers for efficiency, Dewalt push mowers for detailed areas, and Echo outdoor power equipment for trimming and blowing. Quality equipment means quality results!`,
    keywords: ["equipment", "mower", "mowers", "tools", "machine", "brand", "scag", "echo", "dewalt"]
  },

  // Business Questions
  {
    category: "business",
    question: "Are you licensed and insured?",
    answer: `Yes! Brighton Road Landscaping LLC is fully licensed and insured. You can trust that your property is protected and you're working with a legitimate, professional business.`,
    keywords: ["license", "licensed", "insured", "insurance", "legitimate", "legal", "registered", "llc"]
  },
  {
    category: "business",
    question: "How long have you been in business?",
    answer: `Brighton Road Landscaping was founded in 2022 by Declan O'Brien. We've grown from a small neighborhood service to serving 100+ happy customers across Montgomery County with a 4.9-star rating from 143 Google reviews.`,
    keywords: ["long", "years", "experience", "established", "founded", "history", "background", "started", "new"]
  },
  {
    category: "business",
    question: "Who owns Brighton Road Landscaping?",
    answer: `Brighton Road Landscaping is a family-owned business founded by Declan O'Brien in 2022 when he was a rising freshman. Declan and his brothers Aiden and Tristan own it together, and Aiden runs it full time. We're young, hardworking, and passionate about what we do!`,
    keywords: ["owner", "owners", "who", "founded", "family", "run", "operates"]
  },

  // Reviews & Trust
  {
    category: "trust",
    question: "Do you have reviews?",
    answer: `Absolutely! We have a 4.9-star rating from 143 reviews on Google. Check out our testimonials page to see what our customers say, or find us on Google and Facebook!`,
    keywords: ["review", "reviews", "testimonial", "testimonials", "rating", "ratings", "feedback", "reputation"]
  },
  {
    category: "trust",
    question: "Can I see examples of your work?",
    answer: `Yes! Check out our Instagram (@brightonroadlandscaping) and Facebook page for photos of our recent projects. We're proud of our work and love showing it off!`,
    keywords: ["example", "examples", "photos", "pictures", "portfolio", "work", "projects", "before", "after"]
  },
  {
    category: "trust",
    question: "Are you any good?",
    answer: `We take great pride in our work! With a 4.9-star rating from 143 Google reviews and crews working since 2022, we consistently deliver quality results. Check our testimonials to see what customers say about us!`,
    keywords: ["good", "quality", "reliable", "trust", "recommend", "worth"]
  },

  // Specific Services
  {
    category: "specific",
    question: "Do you remove leaves?",
    answer: `Yes! Leaf removal is part of our fall cleanup services. We offer single cleanups or multiple visits throughout the fall season to keep your property looking great. We haul away all debris.`,
    keywords: ["leaf", "leaves", "fall cleanup", "autumn"]
  },
  {
    category: "specific",
    question: "Do you install mulch?",
    answer: `Absolutely! We offer mulch installation as part of our landscape services and spring cleanups. We use premium mulch and can handle beds of any size. Request a quote and let us know how many beds you have!`,
    keywords: ["mulch", "mulching", "beds", "flower beds"]
  },
  {
    category: "specific",
    question: "Can you fix my sprinklers?",
    answer: `Yes! We offer irrigation system installation, repair, and maintenance. This includes spring start-ups, winterization, head replacements, and troubleshooting. Let us know what issues you're experiencing.`,
    keywords: ["sprinkler", "sprinklers", "irrigation", "water", "watering", "fix", "repair", "broken"]
  },
  {
    category: "specific",
    question: "Do you trim hedges and shrubs?",
    answer: `Yes! Hedge and shrub trimming is available as a standalone service or as part of our cleanup packages. We'll shape them professionally and clean up all the trimmings.`,
    keywords: ["hedge", "hedges", "shrub", "shrubs", "bush", "bushes", "trim", "trimming", "shape", "shaping"]
  },
  {
    category: "specific",
    question: "Do you do snow removal?",
    answer: `Yes! We offer commercial snow removal - plowing, salting/de-icing, and sidewalk clearing for parking lots, HOA communities, office parks, and retail centers. Seasonal contracts and per-storm service available. Want a quote for your property?`,
    keywords: ["snow", "ice", "winter", "plow", "plowing", "shovel", "shoveling", "salt", "salting"]
  },
  {
    category: "specific",
    question: "Do you offer lawn mowing?",
    answer: `We no longer offer recurring lawn mowing service. Our focus is landscape design, hardscaping, concrete and masonry, seasonal cleanups - and commercial snow removal in the winter. If your yard needs a one-time cut-back or cleanup, our seasonal cleanup crew can absolutely help!`,
    keywords: ["mow", "mowing", "lawn mowing", "grass cutting", "weekly mowing", "cut my grass", "lawn care"]
  },
  // Employment
  {
    category: "employment",
    question: "Are you hiring?",
    answer: `We're always looking for hardworking team members! We offer flexible scheduling, competitive pay, and a great team environment. Visit our Join page to apply - no experience necessary, we'll train you!`,
    keywords: ["hiring", "job", "jobs", "work", "employment", "position", "career", "apply", "application"]
  },

  // Common Problem Scenarios (Vague Questions)
  {
    category: "problems",
    question: "I need help with my yard",
    answer: `I'd be happy to help! We offer a full range of services including landscape design, hardscaping, concrete and masonry, seasonal cleanups, and commercial snow removal. What's going on with your yard that you'd like to address?`,
    keywords: ["help", "yard", "need", "want", "looking"]
  },
  {
    category: "problems",
    question: "My grass is overgrown",
    answer: `We can help get that back under control! Our seasonal cleanup crew handles overgrown and neglected yards - cutting everything back, clearing debris, and leaving the property looking sharp. Want me to set up a quote for you?`,
    keywords: ["overgrown", "too long", "tall", "jungle", "out of control", "neglected"]
  },
  {
    category: "problems",
    question: "I want to improve my curb appeal",
    answer: `Great goal! There are several ways to boost curb appeal: fresh mulch, new plantings, a clean lawn, trimmed hedges, or even hardscaping like a new walkway. Our landscape design service can help create a plan. Would you like a free consultation?`,
    keywords: ["curb appeal", "front yard", "looks better", "improve", "upgrade", "nice", "beautiful", "attractive"]
  },
  {
    category: "problems",
    question: "I'm moving and need the yard cleaned up",
    answer: `We can definitely help get your property ready for sale or move-in! We offer one-time cleanups, mulching, and more to make your yard look its best. How soon do you need it done?`,
    keywords: ["moving", "selling", "sale", "real estate", "move in", "new house", "new home"]
  },
  {
    category: "problems",
    question: "My old landscaper stopped showing up",
    answer: `That's frustrating! Reliability is the foundation of our business - we show up when we say we will and communicate if anything changes. We'd be happy to take over your landscaping. Would you like a quote?`,
    keywords: ["old landscaper", "previous", "stopped", "unreliable", "didn't show", "ghosted", "new landscaper", "switch"]
  },
  {
    category: "problems",
    question: "I just bought a house",
    answer: `Congratulations on the new home! We'd love to help you get your new property in shape. Whether you need regular mowing, a cleanup, new landscaping, or just want to maintain what's there, we can help. What does the yard currently look like?`,
    keywords: ["bought", "new house", "new home", "just moved", "homeowner", "first time"]
  },
  {
    category: "problems",
    question: "My neighbor recommended you",
    answer: `That's great to hear! We love referrals from happy customers. We'd be honored to help you too! What services are you interested in, or would you like to know what we offer?`,
    keywords: ["neighbor", "friend", "recommended", "referred", "heard about", "told me"]
  }
];

// Team member profiles
export const teamInfo = {
  description: "Brighton Road Landscaping is a family-owned business founded in 2022 by Declan O'Brien. Our young, hardworking team is dedicated to providing quality service at reasonable prices. We take pride in our work and treat every property like it's our own.",
  members: [
    {
      name: "Declan O'Brien",
      role: "Founder & Co-Owner",
      bio: "Started Brighton Road in 2022, the summer before his freshman year of high school, and built it into the company it is today."
    },
    {
      name: "Aiden O'Brien",
      role: "Co-Owner",
      bio: "Runs Brighton Road full time. Most customers meet Aiden first: he walks the property, writes the estimate and checks in while the crew works."
    },
    {
      name: "Tristan O'Brien",
      role: "Co-Owner",
      bio: "Joined his brothers in 2024 and works on the crew whenever he's not on the football field."
    },
    {
      name: "Jared Kolsun",
      role: "Marketing & IT",
      bio: "Joined in 2025 and runs the website, social media and the systems behind the scenes."
    }
  ]
};

// Key selling points for emphasis
export const keySellingPoints = [
  "No contracts, no cancellation fees",
  "24/7 customer support",
  "Free estimates within 24 hours",
  "Flexible scheduling",
  "Competitive, transparent pricing",
  "Young, hardworking team",
  "Licensed and insured",
  "100+ happy customers",
  "4.9-star rating from 143 Google reviews",
  "Family-owned and operated",
  "Professional equipment",
  "Reliable and dependable"
];

// Quick reply options for different scenarios
export const quickReplies = {
  greeting: ["Get a Free Quote", "View Services", "Service Areas", "Contact Info"],
  services: ["Landscape Design", "Hardscaping", "Concrete & Masonry", "Seasonal Cleanups", "Commercial Snow Removal"],
  afterQuote: ["View Services", "Service Areas", "FAQs"],
  afterService: ["Get a Quote", "Other Services", "Contact Info"],
  fallback: ["Get a Quote", "Call Us", "View Services", "FAQs"],
  problem: ["Get a Quote", "Describe the Issue", "Call Us"]
};

// Response variations for more natural conversation
export const responseVariations = {
  greeting: [
    "Hi there! I'm Brighton, your landscaping assistant. How can I help you today?",
    "Hello! I'm Brighton. Thanks for reaching out! What can I do for you?",
    "Hey! I'm Brighton. Great to hear from you - I'm here to help with any landscaping questions!"
  ],
  thanks: [
    "You're welcome! Is there anything else I can help you with?",
    "Happy to help! Let me know if you have any other questions.",
    "Glad I could help! Feel free to ask anything else."
  ],
  bye: [
    "Thanks for chatting! Feel free to reach out anytime. Have a great day!",
    "Take care! We're here whenever you need us.",
    "Goodbye! Don't hesitate to contact us if you have more questions."
  ],
  clarify: [
    "I want to make sure I help you with the right thing. Could you tell me a bit more about what you need?",
    "I'd be happy to help! Can you give me a few more details about what you're looking for?",
    "Let me help you find the right solution. What's going on with your property?"
  ]
};

// Synonyms for better intent matching
export const synonyms: Record<string, string[]> = {
  "price": ["cost", "pricing", "rate", "charge", "fee", "expensive", "cheap", "afford", "budget", "money", "dollar", "pay", "spend"],
  "quote": ["estimate", "bid", "proposal", "pricing", "price out"],
  "mow": ["cut", "mowing", "cutting", "trim lawn", "grass cutting"],
  "schedule": ["book", "appointment", "available", "availability", "when", "time", "day", "set up"],
  "contact": ["call", "phone", "reach", "talk", "speak", "email", "message", "get in touch"],
  "area": ["location", "serve", "service", "come to", "cover", "town", "city", "neighborhood", "zip"],
  "fast": ["quick", "soon", "asap", "urgent", "rush", "emergency", "today", "tomorrow", "right away"],
  "good": ["great", "best", "quality", "professional", "reliable", "trusted", "nice", "excellent"],
  "help": ["assist", "support", "need", "want", "looking for", "question", "fix", "solve"],
  "bad": ["terrible", "awful", "ugly", "poor", "wrong", "issue", "problem", "dead", "dying"],
  "lawn": ["yard", "grass", "turf", "property", "front yard", "back yard", "backyard"]
};

// Vague question patterns that need clarification
export const vaguePatterns = [
  { pattern: /^(help|hey|hi|hello)$/i, needsClarification: true },
  { pattern: /^i need/i, needsClarification: true },
  { pattern: /^can you/i, needsClarification: false },
  { pattern: /^do you/i, needsClarification: false },
  { pattern: /^what about/i, needsClarification: true },
  { pattern: /^how about/i, needsClarification: true },
  { pattern: /^i want/i, needsClarification: true },
  { pattern: /^i have a/i, needsClarification: true },
  { pattern: /^my (lawn|yard|property|grass)/i, needsClarification: true },
  { pattern: /^something/i, needsClarification: true },
  { pattern: /^anything/i, needsClarification: true }
];

// Common misspellings and corrections
export const commonMisspellings: Record<string, string> = {
  "lown": "lawn",
  "gras": "grass",
  "mowwing": "mowing",
  "moweing": "mowing",
  "landscapeing": "landscaping",
  "triming": "trimming",
  "prunning": "pruning",
  "areation": "aeration",
  "sprinker": "sprinkler",
  "sprinkelers": "sprinklers",
  "hardscape": "hardscaping",
  "pateio": "patio",
  "pateo": "patio",
  "walkeway": "walkway",
  "esitmate": "estimate",
  "qoute": "quote"
};
