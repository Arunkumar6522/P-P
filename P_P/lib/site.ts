export const site = {
  name: "P&P Prime Exim",
  legalName: "P&P Prime Exim Pvt. Ltd.",
  tagline: "Passion & Perfection",
  headline: "Quality Products. Global Connections.",
  email: "info@ppexim.com",
  phone: "+91 95974 78049",
  address: "Your office address here",
  hours: "Mon – Sat, 9:30 AM – 6:30 PM",
  googleAnalyticsId: "G-73VEVKCNN1",
  blogUrl: "https://ppexim.blogspot.com/",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality & Sourcing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const heroFeatures = [
  { icon: "fa-leaf", label: ["Quality", "Commitment"] },
  { icon: "fa-truck-fast", label: ["Timely", "Delivery"] },
  { icon: "fa-seedling", label: ["Sustainable", "Sourcing"] },
  { icon: "fa-handshake", label: ["Trust &", "Transparency"] },
];

export const whyChoose = [
  { icon: "fa-medal", title: "Quality Commitment", text: "We never compromise on quality. Every product is carefully selected and inspected." },
  { icon: "fa-clock", title: "Reliability", text: "Consistent service, dependable partnerships and commitments we always honour." },
  { icon: "fa-truck-fast", title: "Timely Delivery", text: "We plan buffers and respect delivery timelines, shipment after shipment." },
  { icon: "fa-seedling", title: "Sustainable Sourcing", text: "Direct sourcing from farmers and trusted suppliers with responsible practices." },
];

export const values = [
  { icon: "fa-eye", title: "Transparency", text: "Clear communication, honest updates and no hidden surprises." },
  { icon: "fa-shield-halved", title: "Trust", text: "Trust is earned through actions — we keep every promise we make." },
  { icon: "fa-award", title: "Quality", text: "Quality is never compromised, from sourcing to final delivery." },
  { icon: "fa-user-group", title: "Partnership", text: "Long-term relationships built on mutual respect and shared success." },
];

export const faqs = [
  { q: "What products do you export?", a: "We export premium Indian spices including turmeric, red chilli, fresh mangoes and other agricultural products. Our range includes various forms like whole, dried, powder and processed products." },
  { q: "Which countries do you export to?", a: "We export to markets worldwide including the Middle East, Europe, Asia-Pacific, Africa and the Americas. We handle all documentation and compliance requirements for each destination." },
  { q: "Do you provide samples before bulk orders?", a: "Yes, we can arrange product samples for quality evaluation before you commit to bulk orders. This helps ensure the product meets your specifications." },
  { q: "What quality certifications do you have?", a: "We arrange laboratory testing through accredited laboratories for quality parameters, moisture content, pesticide residues and other specifications as required by buyers and destination markets." },
  { q: "What is your minimum order quantity?", a: "Minimum order quantities vary by product and form. Please contact us with your requirements and we'll provide specific details for your chosen products." },
  { q: "How do you ensure product quality?", a: "We source directly from farmers and trusted suppliers, conduct pre-shipment inspections, arrange laboratory testing and follow proper grading, packaging and export standards." },
];

export type Product = {
  id: string;
  name: string;
  description: string;
  details: string;
  forms: string[];
  varieties?: string[];
  image: string;
};

export const products: Product[] = [
  {
    id: "turmeric",
    name: "Turmeric",
    description: "Indian turmeric is valued for its natural colour, flavour and curcumin content.",
    details: "We offer turmeric in different forms to meet various food, commercial and industrial requirements. Our product range includes turmeric fingers, turmeric bulbs, dried turmeric and turmeric powder. We also cater to pharmaceutical and industrial applications with products selected according to specific requirements, curcumin levels and applicable quality standards.",
    forms: ["Turmeric Fingers", "Turmeric Bulbs", "Dried Turmeric", "Turmeric Powder", "Turmeric for Pharmaceutical & Industrial Applications"],
    image: "/images/hero-bg.png",
  },
  {
    id: "red-chilli",
    name: "Red Chilli",
    description: "Indian red chilli is widely used in food processing, spice manufacturing and culinary applications.",
    details: "We offer selected varieties of dried whole red chilli and red chilli powder, with different levels of colour, pungency, size and other quality characteristics. Product selection can be based on buyer preferences and required specifications.",
    varieties: ["Guntur Sannam – S4 Type", "Ellachipuram Sannam – S4 Type", "Byadgi", "Hindupur – S7"],
    forms: ["Whole Dried Red Chilli", "Red Chilli Powder"],
    image: "/images/hero-bg.png",
  },
  {
    id: "mango",
    name: "Mango",
    description: "India is known for its diverse mango varieties, distinctive taste and rich flavour.",
    details: "We offer fresh mangoes as well as processed and value-added mango products for different international market requirements. Our range includes fresh mangoes, mango slices preserved in brine, sun-dried mango slices and dehydrated mango products.",
    varieties: ["Banganapalli", "Imam Pasand", "Rumani", "Malgova", "Sendhoora", "Other varieties based on availability"],
    forms: ["Fresh Mangoes", "Mango Slices in Brine", "Sun-Dried Mango", "Dehydrated Mango"],
    image: "/images/hero-bg.png",
  },
  {
    id: "other",
    name: "Other Agricultural Products",
    description: "Beyond spices and mangoes, we aim to expand our agricultural product portfolio.",
    details: "We source quality Indian agricultural commodities based on market demand, buyer specifications and supplier capabilities. Product availability and sourcing will be tailored to meet your specific requirements.",
    forms: ["Various agricultural products based on buyer requirements"],
    image: "/images/hero-bg.png",
  },
];

export const sourcingRegions = [
  { product: "Turmeric", regions: "Erode and Salem (Tamil Nadu)" },
  { product: "Red Chilli", regions: "Andhra Pradesh, Telangana and Karnataka" },
  { product: "Mangoes", regions: "Tamil Nadu and other suitable regions" },
  { product: "Other Products", regions: "Sourced from suitable regions across India" },
];
