// All site content lives here so it can be edited without touching the layout.

export const profile = {
  name: "Sherif Taha",
  role: "Odoo Functional Consultant & Developer",
  location: "Cairo, Egypt",
  email: "Sherif.taha.hamed@gmail.com",
  github: "https://github.com/sherifftaha",
  // Leave empty to hide the matching button until the link or file is ready.
  linkedin: "https://www.linkedin.com/in/sherifhassan2",
  cv: "/Sherif-Taha-CV.pdf",
};

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "case-studies", label: "Case studies" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const label = [
  { term: "Role", value: "Functional Consultant & Developer" },
  { term: "Versions", value: "Odoo 18 & 20, Odoo.sh" },
  { term: "Builds with", value: "Python, XML" },
  { term: "Training", value: "B.Pharm · ITI diploma in BA & automation" },
  { term: "Location", value: "Cairo, Egypt" },
];

export const services = [
  {
    step: "01 · Diagnose",
    title: "Requirements & analysis",
    summary: "Understand how the business really runs before anything is configured.",
    points: [
      "Stakeholder interviews and workshops",
      "Current-state and target-state process maps",
      "Clear scope and implementation plan",
    ],
  },
  {
    step: "02 · Treat",
    title: "Implementation",
    summary: "Set up standard Odoo so it fits the process, not the other way round.",
    points: [
      "Sales, Purchase, Inventory, Accounting, Website",
      "Products, price lists, users and approval rules",
      "Data import, user training and go-live support",
    ],
  },
  {
    step: "03 · Follow up",
    title: "Custom development",
    summary: "Build what standard Odoo doesn't cover, and keep it maintainable.",
    points: [
      "Custom modules in Python and XML",
      "B2B portals and website themes",
      "Automations and integrations, deployed on Odoo.sh",
    ],
  },
];

export const caseStudies = [
  {
    tag: "Client project",
    status: "Built · pre-launch",
    title: "B2B wholesale portal for a fashion brand",
    client: "BlueBee · children's and maternity apparel",
    problem:
      "Wholesale merchants placed orders through chat apps. Orders, payments and stock were hard to track, and every order needed manual follow-up.",
    work: [
      "Interviewed the owners and documented the business rules and ordering flows before building",
      "Built an invite-only wholesale store on Odoo 18 with a custom wholesale module and an Arabic-first theme",
      "Added an invoice lifecycle with payment deadlines, payment-receipt upload and accountant approval",
      "Showed stock as availability levels instead of exact quantities, as the owners required",
    ],
    result:
      "The complete store is built on Odoo.sh and under owner review ahead of launch.",
    stack: ["Odoo 18", "Odoo.sh", "Python", "XML / QWeb", "B2B eCommerce"],
  },
  {
    tag: "Hospital",
    status: "In use",
    title: "Digital tools for a hospital pharmacy department",
    client: "Mansoura University Children's Hospital",
    problem:
      "The pharmacy department relied on manual calculations and paper files, which cost time and left room for error.",
    work: [
      "Built a calculation program for parenteral nutrition orders",
      "Created spreadsheet tools for recurring pharmacy tasks",
      "Moved department files to an organised cloud archive",
      "Handled day-to-day requests and support for pharmacy staff",
    ],
    result:
      "The work led to a formal role as Clinical Pharmacist for Digital Health in October 2026.",
    stack: ["Process analysis", "Automation", "Excel", "Healthcare"],
  },
  {
    tag: "Implementation project",
    status: "Oct 2026",
    title: "Full Odoo implementation for a multi-branch coffee roastery",
    client: "Odoo 20 · central warehouse and two branches · 9 user roles",
    problem:
      "The business had no accounting and no view of each branch's profit. Roasting, blending, branch supply and sales all ran on separate, manual processes.",
    work: [
      "Purchasing: owner approval on every order, lot and expiry tracking (FEFO), 3-way matching, payment and bank reconciliation",
      "Manufacturing: roasting orders with yield loss, and blend recipes that open automatically when a branch requests a blend, so no blend is stocked",
      "Inventory and point of sale: branch resupply through a transit location, min/max reordering, one register per branch with cashier and manager roles, cash in EGP, USD and EUR",
      "Accounting: per-branch revenue and cost of goods sold through fiscal positions and analytic distribution, giving a profit and loss column per branch with no manual tagging",
      "Documented the gaps between standard Odoo and the business process, with a proposed fix for each",
    ],
    result:
      "Mapped from the to-be process to a working end-to-end setup: purchase, roast, blend, resupply, sell and report profit per branch.",
    stack: ["Odoo 20", "Purchase", "Manufacturing", "Inventory", "Point of Sale", "Accounting"],
  },
];

export const experience = [
  {
    period: "May 2026 – Present",
    title: "Odoo Consultant & Developer",
    place: "Freelance · Remote",
    text: "Focused on Odoo since May 2026: end-to-end implementations, custom modules and themes, and a B2B wholesale portal built and maintained for BlueBee as a freelancer.",
  },
  {
    period: "Oct 2020 – Present",
    title: "Clinical Pharmacist for Digital Health",
    place: "Mansoura University Children's Hospital",
    text: "Run the pharmacy department's digital work: calculation tools, cloud archiving and day-to-day support. Title formalised in October 2026.",
  },
  {
    period: "Sep 2019 – Oct 2020",
    title: "Hospital Pharmacist",
    place: "Mansoura University Children's Hospital",
    text: "Dispensed medications, reviewed regimens with the clinical team and counselled patients.",
  },
  {
    period: "Jul 2017 – Sep 2019",
    title: "Community Pharmacist",
    place: "Al Tarshouby Pharmacy · Al Halawany Pharmacy",
    text: "Dispensing, patient advice and stock management in busy community pharmacies.",
  },
];

export const education = [
  { title: "Postgraduate Diploma in Business Analysis & Intelligent Automation Development", text: "Information Technology Institute (ITI), Mansoura University · 2025" },
  { title: "Bachelor of Pharmacy (Clinical Pharmacy)", text: "Faculty of Pharmacy, Mansoura University · 2012 – 2017" },
];

export const skills = [
  {
    group: "Odoo functional",
    primary: true,
    items: ["Purchase", "Inventory (multi-warehouse, routes, lots & expiry)", "Manufacturing", "Point of Sale", "Accounting (analytic, fiscal positions, reconciliation)", "Loyalty", "Users & access rights"],
  },
  {
    group: "Odoo development",
    primary: true,
    items: ["Python", "XML", "Custom modules & themes", "Integrations", "Scheduled actions", "Odoo.sh"],
  },
  {
    group: "Analysis & automation",
    items: ["Business analysis", "Process mapping", "Requirements", "UML", "Agile", "RPA (UiPath)"],
  },
  {
    group: "Web & data",
    items: ["JavaScript", "TypeScript", "React", "Angular", "Node.js", ".NET Core", "SQL Server", "MongoDB"],
  },
  {
    group: "Tools",
    items: ["Git", "Jira", "VS Code", "Figma", "Excel"],
  },
  {
    group: "Languages",
    items: ["Arabic (native)", "English (proficient)"],
  },
];

export const earlierWork = [
  { label: "Admin dashboard (React)", url: "https://sh-dashboard-syncfusion.netlify.app" },
  { label: "Restaurant booking site (React)", url: "https://sh-little-lemon.netlify.app" },
  { label: "All repositories on GitHub", url: "https://github.com/sherifftaha" },
];
