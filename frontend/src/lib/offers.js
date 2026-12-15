export const OFFERS = {
  customers: {
    slug: "get-more-customers",
    key: "customers",
    num: "01",
    name: "Get More Customers",
    tagline: "Turn Your Online Presence Into a Customer Generation System.",
    problem: "You are not getting enough enquiries, and the customers who do visit your website leave without contacting you. Referrals alone cannot be planned around.",
    solution: "A conversion-focused website system built to capture, qualify and convert enquiries — clear messaging, fast pages, enquiry forms and lead capture designed around how your customers actually buy.",
    benefits: ["A professional online presence that builds trust instantly", "More qualified enquiries through clear calls-to-action and lead capture", "Visitors guided towards enquiry instead of leaving quietly"],
    cta: "Get More Customers",
    services: ["Business Website Development", "Landing Page Design", "Lead Generation Websites", "Conversion Optimization", "Website Redesign", "Enquiry Forms & Lead Capture Systems"],
    tint: "from-brand-blue/25",
  },
  automation: {
    slug: "save-time-with-automation",
    key: "automation",
    num: "02",
    name: "Save Time With Automation",
    tagline: "Stop Repeating Manual Tasks. Let Technology Handle Them.",
    problem: "Your team spends hours every week on repetitive manual work — copying enquiries into spreadsheets, chasing follow-ups, sending the same messages again and again, and still missing customers.",
    solution: "AI-powered automation that connects your tools, follows up with every enquiry, notifies the right people, and removes the repetitive admin work from your day.",
    benefits: ["Enquiries followed up automatically — nothing slips through", "Hours of manual work returned to your team every week", "Faster customer responses without extra headcount"],
    cta: "Automate My Business",
    services: ["AI Automation", "Business Workflow Automation", "CRM Integration", "Lead Follow-up Automation", "AI Chatbot Development", "WhatsApp Workflow Integration", "Appointment Notifications"],
    tint: "from-brand-electric/25",
  },
  systems: {
    slug: "build-your-business-system",
    key: "systems",
    num: "03",
    name: "Build Your Business System",
    tagline: "Get Custom Digital Systems Designed Around Your Operations.",
    problem: "Your business information lives in scattered spreadsheets, WhatsApp chats and disconnected apps. Nobody has one clear picture of what is happening.",
    solution: "A custom digital system — CRM, dashboard, internal tool or database-driven application — designed around how your business actually runs, so every part of your operation finally works from one place.",
    benefits: ["One organized system instead of scattered spreadsheets", "Clear visibility of customers, operations and performance", "Software that fits your process, not the other way around"],
    cta: "Build My Business System",
    services: ["Custom Software Development", "Business Dashboards", "CRM Systems", "Customer Management Systems", "Internal Business Tools", "Database-Driven Applications", "System Integrations"],
    tint: "from-brand-violet/25",
  },
};

export const OFFER_ORDER = ["customers", "automation", "systems"];
export const OFFER_LIST = OFFER_ORDER.map((k) => OFFERS[k]);
export const BUDGETS = ["Under ₹5,000", "₹5,000–₹15,000", "₹15,000–₹30,000", "₹30,000–₹50,000", "Above ₹50,000", "Not Decided"];
export const INDUSTRY_OPTIONS = ["Healthcare & Clinics", "Real Estate", "Coaching & Education", "Restaurants", "Retail & E-commerce", "Professional Services", "Other"];
