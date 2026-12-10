export const site = {
  name: "P&P Prime Exim",
  legalName: "P&P Prime Exim Private Limited",
  tagline: "Passion & Perfection",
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
  { href: "/import", label: "Import" },
  { href: "/export", label: "Export" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
] as const;

export type Service = { icon: string; title: string; text: string };

export const importServices: Service[] = [
  { icon: "fa-magnifying-glass-location", title: "Supplier Sourcing", text: "Find and shortlist reliable manufacturers and traders, compare quotes and negotiate terms." },
  { icon: "fa-clipboard-check", title: "Quality Inspection", text: "Pre-shipment checks on quantity, specification and packaging before cargo leaves origin." },
  { icon: "fa-ship", title: "Freight Forwarding", text: "Ocean and air freight booking, consolidation and cargo insurance on the best available routes." },
  { icon: "fa-landmark", title: "Customs Clearance", text: "Bill of entry, duty calculation, HS classification and port formalities handled for you." },
  { icon: "fa-warehouse", title: "Warehousing", text: "Short-term storage and de-stuffing at the port or nearby facilities when you need it." },
  { icon: "fa-truck-fast", title: "Last-Mile Delivery", text: "Inland transport from port to your factory, warehouse or store." },
];

export const exportServices: Service[] = [
  { icon: "fa-bullseye", title: "Market & Buyer Matching", text: "Identify target markets and connect with qualified overseas buyers." },
  { icon: "fa-file-signature", title: "Export Documentation", text: "Invoices, packing lists, certificates of origin, shipping bills and any product-specific certificates." },
  { icon: "fa-box-open", title: "Export-Grade Packing", text: "Packaging and labelling that protects cargo and meets destination rules." },
  { icon: "fa-boxes-stacked", title: "Containerisation", text: "FCL and LCL loading, lashing and supervised stuffing at your premises or port." },
  { icon: "fa-anchor", title: "Freight & Booking", text: "Sea and air bookings with major carriers, with schedules that fit your delivery commitments." },
  { icon: "fa-money-check-dollar", title: "Payment Security", text: "Guidance on letters of credit, advance payment and other secure payment methods." },
];

export const heroFeatures = [
  { icon: "fa-globe", label: ["Global Trade", "Expertise"] },
  { icon: "fa-shield-halved", label: ["Quality", "Assurance"] },
  { icon: "fa-handshake", label: ["Trusted", "Partnership"] },
  { icon: "fa-ship", label: ["On-Time", "Delivery"] },
];

export const whyChoose = [
  { icon: "fa-handshake", title: "Verified Partners", text: "Suppliers and buyers are screened before any order is placed." },
  { icon: "fa-tags", title: "Clear Pricing", text: "Itemised quotes — freight, duty, handling — with no hidden charges." },
  { icon: "fa-location-crosshairs", title: "Shipment Visibility", text: "Milestone updates from booking to delivery, straight from your account manager." },
  { icon: "fa-scale-balanced", title: "Regulatory Know-How", text: "HS codes, licences, duties and incoterms handled correctly the first time." },
];

export const processSteps = [
  { title: "Enquiry & Quote", text: "Share product, quantity and lane. Get an itemised quote." },
  { title: "Sourcing / Buyer Match", text: "We confirm the supplier or buyer and lock the terms." },
  { title: "Inspection & Packing", text: "Quality checked, packed and containerised for transit." },
  { title: "Shipping & Customs", text: "Freight booked, documents filed, customs cleared." },
  { title: "Delivery", text: "Cargo reaches the final destination with full paperwork." },
];

export const values = [
  { icon: "fa-eye", title: "Transparency", text: "Clear costs, clear timelines, honest updates." },
  { icon: "fa-shield-halved", title: "Compliance", text: "Every shipment meets applicable trade regulations." },
  { icon: "fa-gauge-high", title: "Reliability", text: "We plan buffers so schedules hold." },
  { icon: "fa-user-group", title: "Partnership", text: "Long-term relationships over one-off deals." },
];

export const faqs = [
  { q: "Which trade terms (Incoterms) do you support?", a: "We work with EXW, FOB, CIF, CFR, DAP and DDP, and help you choose the one that suits your risk and cost preferences." },
  { q: "Do you handle customs clearance?", a: "Yes. We prepare and file the required documents, classify goods under the correct HS codes and coordinate with customs brokers at origin and destination." },
  { q: "Can you ship small or partial loads?", a: "Yes — we arrange both full container loads (FCL) and consolidated shipments (LCL), as well as air freight for urgent cargo." },
  { q: "How quickly will I get a quote?", a: "Usually within one working day of receiving your product, quantity and route details." },
];

export const importSteps = [
  { title: "Requirement & Sourcing", text: "Share specs and target price; we shortlist suppliers." },
  { title: "Order & Payment Terms", text: "Proforma invoice, LC or advance terms agreed and documented." },
  { title: "Inspection & Dispatch", text: "Goods inspected, loaded and sailed with a full document set." },
  { title: "Clearance & Delivery", text: "Duties paid, cargo cleared and delivered to your address." },
];

export const importDocuments = [
  "Commercial Invoice",
  "Packing List",
  "Bill of Lading / AWB",
  "Certificate of Origin",
  "Bill of Entry",
  "Insurance Certificate",
];

export const regions = [
  { id: "middle-east", name: "Middle East", text: "Short sea lanes and frequent sailings to Gulf ports make this one of the fastest corridors.", sea: "5–10 days", air: "1–3 days" },
  { id: "europe", name: "Europe", text: "Regular services to major North European and Mediterranean ports, with attention to EU product and labelling rules.", sea: "18–28 days", air: "2–5 days" },
  { id: "africa", name: "Africa", text: "East and West African ports with inland trucking coordinated through trusted local partners.", sea: "14–30 days", air: "2–5 days" },
  { id: "americas", name: "Americas", text: "East and West coast services to North America and select South American ports.", sea: "28–45 days", air: "3–6 days" },
  { id: "asia", name: "Asia-Pacific", text: "Direct and feeder services to South-East Asia, East Asia and Oceania.", sea: "10–25 days", air: "2–4 days" },
];
