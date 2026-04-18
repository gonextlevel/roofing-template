export const site = {
  name: "Million Dollar Roofing",
  tagline: "Million Dollar Results. Honest Prices.",
  description: "Tampa Bay's premier roofing contractor. Licensed, insured, and backed by a 5-year workmanship warranty. Roof replacement, repair, and hurricane damage specialists serving Tampa, St. Petersburg, Clearwater & beyond.",
  url: "https://yourdomain.com",
  phone: "(555) 123-4567",
  phonePlain: "5551234567",
  email: "info@milliondollarroofing.com",
  address: {
    street: "123 Main Street",
    city: "Tampa",
    state: "FL",
    zip: "33601",
    full: "123 Main Street, Tampa, FL 33601",
  },
  serviceArea: ["Tampa", "St. Petersburg", "Clearwater", "Brandon", "Wesley Chapel", "Largo"],
  founded: 2008,
  roofsCompleted: 2400,
  rating: 4.9,
  reviewCount: 312,
  license: "FL-CGC-044821",
  warranty: "5-Year Workmanship",
  emergency: true,
  web3formsKey: import.meta.env.WEB3FORMS_KEY ?? "",
  ogImage: "/og-image.jpg",
  social: {
    facebook: "https://facebook.com/milliondollarroofing",
    google: "",
    instagram: "",
  },
  colors: {
    primary: "#CC1720",
    secondary: "#0A2447",
  },
};

export const services = [
  {
    slug: "roof-replacement",
    title: "Roof Replacement",
    short: "Full tear-off and new roof installation with premium materials and a 5-year workmanship warranty.",
    long: "Whether your roof is at the end of its life or suffered hurricane damage, our crews deliver complete, clean replacements using GAF, Owens Corning, and CertainTeed materials.",
    icon: "home",
  },
  {
    slug: "roof-repair",
    title: "Roof Repair",
    short: "Fast, lasting repairs for leaks, missing shingles, flashing failures, and storm damage.",
    long: "From a single missing shingle to multi-area repairs, we diagnose the root cause and fix it right the first time — backed by a written warranty on all repair work.",
    icon: "wrench",
  },
  {
    slug: "storm-damage",
    title: "Hurricane Damage",
    short: "Emergency response within 24 hours. We work directly with your insurance adjuster.",
    long: "Hurricane winds, tropical storms, fallen trees — we've seen it all. Our team responds fast, documents damage thoroughly, and works your insurance claim from start to finish.",
    icon: "bolt",
  },
  {
    slug: "gutters",
    title: "Gutters & Drainage",
    short: "Custom gutters, guards, and downspout systems that protect your foundation.",
    long: "Florida's heavy rainfall demands properly sized, pitched gutters. We fabricate custom seamless gutters on-site and install leaf guard systems built to handle Tampa Bay's storm season.",
    icon: "water",
  },
  {
    slug: "inspections",
    title: "Roof Inspections",
    short: "Detailed inspection reports with photos. Required for real estate and insurance claims.",
    long: "Our drone-assisted inspections cover every inch of your roof and deliver a full photo report within 24 hours — essential for home sales, refinancing, wind mitigation credits, and insurance claims.",
    icon: "search",
  },
  {
    slug: "commercial",
    title: "Commercial Roofing",
    short: "Flat roof systems, TPO, and metal roofing for commercial and multi-family properties.",
    long: "We install and maintain TPO, EPDM, modified bitumen, and standing-seam metal roofing systems for warehouses, office parks, retail strips, and apartment complexes across Tampa Bay.",
    icon: "building",
  },
];

export const faqs = [
  {
    q: "How long does a roof replacement take?",
    a: "Most residential roof replacements in the Tampa area are completed in 1–2 days. Larger or more complex roofs may take 3 days. We clean up completely each day before leaving.",
  },
  {
    q: "Do you work with insurance companies?",
    a: "Yes. We have extensive experience with hurricane and storm insurance claims and work directly with adjusters. We'll document the damage and advocate for a fair settlement on your behalf.",
  },
  {
    q: "What roofing materials do you install?",
    a: "We install architectural shingles (GAF, Owens Corning, CertainTeed), metal roofing, flat/TPO systems, and tile roofing. We'll recommend the best material for Florida's climate and your budget.",
  },
  {
    q: "What does your warranty cover?",
    a: "Our 5-year workmanship warranty covers any installation-related issues. Most materials also carry manufacturer warranties of 25–50 years. We'll walk you through all coverage before signing.",
  },
  {
    q: "Do you offer wind mitigation inspections?",
    a: "Yes. We provide certified wind mitigation inspections that can significantly reduce your Florida homeowner's insurance premium. Most homeowners save $500–$2,000 per year.",
  },
  {
    q: "Are you licensed and insured in Florida?",
    a: "Absolutely. We are fully licensed in Florida (FL-CGC-044821), carry $2M general liability insurance, and maintain workers' compensation coverage for all crew members.",
  },
];
