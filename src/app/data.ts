// All page content lives here so it is easy to update without touching layout code.

export const profile = {
  name: "Neil Gualiza",
  role: "Full-stack web developer",
  location: "Talisay City, Cebu, Philippines",
  email: "Neil.traya78@gmail.com",
  phone: "+63 945 391 8053",
  github: "https://github.com/NELSNEAKO",
  facebook: "https://www.facebook.com/neil.traya.1",
  resume: "/neil-gualiza-resume.pdf",
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  youGet: string[];
};

export const services: Service[] = [
  {
    id: "web-app",
    title: "Web apps and admin dashboards",
    summary:
      "A web app your customers or staff can use from any phone or computer, with an admin side to manage the data.",
    youGet: [
      "Mobile-first screens that work on any phone",
      "Login, roles and an admin dashboard",
      "Hosted and live, with the code handed over",
    ],
  },
  {
    id: "ai-assistant",
    title: "AI receptionists and assistants",
    summary:
      "An AI assistant that answers your customers by voice or chat, knows your business, and saves every conversation for you.",
    youGet: [
      "Answers questions about your services and hours",
      "Takes the customer's details and books a time",
      "Emails you a summary of every call",
    ],
  },
  {
    id: "capstone",
    title: "Capstone and school systems",
    summary:
      "A working system for your capstone or thesis, built with you so you can explain every part to your panel.",
    youGet: [
      "Planning from your title and requirements",
      "A deployed system you can demo live",
      "A walkthrough so you can defend it",
    ],
  },
  {
    id: "fix",
    title: "Fix and improve your website",
    summary:
      "Something broken, slow or hard to use? I find the root cause and fix it, front end or back end.",
    youGet: [
      "Bug fixes with a plain explanation of the cause",
      "Faster pages and a cleaner mobile layout",
      "Deploys and CI/CD set up properly",
    ],
  },
];

export type CaseStudy = {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  built: string[];
  stack: string[];
  live?: string;
  code?: string;
  image?: { src: string; alt: string; width: number; height: number; phone?: boolean };
  video?: { src: string; captions: string; poster: string; title: string; length: string };
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "ai-receptionist",
    name: "AI Receptionist for auto shops",
    tagline: "Diana answers the phone so the mechanics can keep working",
    problem:
      "Small auto repair shops miss calls while everyone is under a car, and every missed call is a lost job.",
    built: [
      "Customers call from the shop's website and talk to Diana, an AI receptionist with a natural voice",
      "Diana knows the shop's services and hours and takes the customer's name, car and problem",
      "Every call is saved as a call log and the owner gets an email summary",
      "Diana checks the shop's calendar and books the visit during the call",
      "An owner page to read every call",
    ],
    stack: ["Vue 3", "Express", "Groq AI", "Orpheus voice", "Cal.com", "Mailtrap", "Render"],
    live: "https://auto-shop-receptionist.onrender.com",
    image: {
      src: "/work/receptionist-phone.jpg",
      alt: "The auto shop website on a phone with the Call the shop now button",
      width: 780,
      height: 1688,
      phone: true,
    },
    video: {
      src: "/work/receptionist-demo.mp4",
      captions: "/work/receptionist-demo.vtt",
      poster: "/work/receptionist-demo.jpg",
      title: "See how Diana takes a call",
      length: "1:23, with sound",
    },
    note: "The demo runs on a free server, so the first visit can take up to a minute to wake up.",
  },
  {
    id: "tcc-navigator",
    name: "TCC Campus Navigator",
    tagline: "Turn-by-turn walking directions inside Talisay City College",
    problem:
      "New students and visitors get lost between the campus buildings, and there was no free map that shows the buildings, floors and rooms. The budget was zero.",
    built: [
      "Visitors scan a QR code, see where they are and search any building or room",
      "Shortest walking route, then live turn-by-turn navigation with an optional voice",
      "A drawn campus map and an admin editor for buildings, walkways, photos and events",
      "An optional AI campus guide that answers \"where is…\" questions and starts the route",
      "Works offline once opened, as an installable web app",
    ],
    stack: ["Vue 3", "Tailwind", "Leaflet", "MapLibre", "Express", "Prisma", "MongoDB", "Groq AI"],
    live: "https://smart-navigation-fe-tau.vercel.app",
  },
  {
    id: "pickleball-booking",
    name: "Pickleball court booking",
    tagline: "Players book and pay for a court from their phone, no phone calls",
    problem:
      "Court owners took bookings by chat and kept the schedule by hand, which led to double bookings, unpaid holds and no-shows.",
    built: [
      "A tap-to-pick grid of courts and hours, with peak-hour pricing",
      "Sign in with a mobile number and 6-digit PIN, then pay by GCash, Maya or any QR and upload the proof",
      "Double bookings are impossible: each court hour can only be locked once",
      "Unpaid holds expire after 15 minutes, and players get email receipts and reminders",
      "An owner panel for approvals, counter check-in, courts, hours, blocked times and players",
    ],
    stack: ["Vue 3", "Tailwind", "Pinia", "Express", "Prisma", "MongoDB", "Brevo email", "Vercel", "Render"],
    live: "https://pickle-booknow.vercel.app",
  },
];

export type Project = { name: string; summary: string; stack: string[] };

export const internshipWork: Project[] = [
  {
    name: "EDSTACK: multi-tenant SaaS for colleges",
    summary:
      "Each college gets its own isolated data. I worked on role-based access, document generation, audit logs, notifications and analytics dashboards.",
    stack: ["Vue.js", "Node.js", "Prisma", "MongoDB", "Google Cloud Run"],
  },
  {
    name: "E-signing platform",
    summary:
      "Send, sign and track documents online: PDF signature placement, signer forms and an audit trail. I fixed bugs and built features with the senior developers.",
    stack: ["Vue.js", "Node.js", "Supabase", "PDF.js"],
  },
  {
    name: "Mortgage broker CRM",
    summary:
      "Client management features, workflow automation and reporting for a mortgage broker team.",
    stack: ["Vue.js", "Node.js", "MongoDB", "Chart.js"],
  },
];

export const schoolProjects: Project[] = [
  {
    name: "TCC OnTrack: OJT tracking system",
    summary: "Capstone I led: trainee hours, progress journals, supervisor views and reports.",
    stack: ["React", "TypeScript", "Supabase"],
  },
  {
    name: "SmartCanteen",
    summary: "Students reserve meals; vendors manage orders and stock.",
    stack: ["React", "Express", "MongoDB"],
  },
  {
    name: "Inventory system",
    summary: "Stock control, item movement and reports.",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "Car rental system",
    summary: "Vehicle bookings, customer records and rental operations.",
    stack: ["React", "Express", "MongoDB"],
  },
];

export type Job = { role: string; company: string; companyNote?: string; period: string; points: string[] };

export const experience: Job[] = [
  {
    role: "SEO Developer",
    company: "Proweaver",
    companyNote: "Digital marketing agency",
    period: "Current",
    points: [
      "Implement on-page SEO on client websites: title tags, meta descriptions, headings and keyword-ready content",
      "Add structured data such as FAQ schema, and check robots.txt, sitemaps and llms.txt for search and AI crawlers",
      "QA every change against the client's brief before it goes live",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "zaneCoder LLC",
    period: "2026 · 900-hour internship · Remote",
    points: [
      "Built features for a multi-tenant SaaS platform while keeping each tenant's data isolated",
      "Built client-management features for a mortgage broker CRM",
      "Debugged and maintained a web-based e-signing application with senior developers",
    ],
  },
];

export const education = [
  {
    title: "BS Industrial Technology",
    place: "Talisay City College, Cebu",
    period: "2021 to present",
    detail: "Dean's Lister · Lead developer and capstone leader for TCC OnTrack",
  },
  {
    title: "Senior High School, CSS strand",
    place: "Jaclupan Senior High School",
    period: "2019 to 2021",
    detail: "Started building IT projects for other students",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Front end", items: ["Vue 3", "Nuxt", "React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { group: "Back end", items: ["Node.js", "Express", "REST APIs", "Auth and roles"] },
  { group: "Data", items: ["MongoDB", "MySQL", "Prisma", "Supabase", "Firebase"] },
  { group: "AI", items: ["Groq", "Claude", "Tool calling", "Voice (speech to text, text to speech)"] },
  { group: "SEO", items: ["On-page SEO", "Schema markup", "robots.txt and sitemaps", "llms.txt"] },
  { group: "Shipping", items: ["Git", "GitHub Actions", "Docker", "Vercel", "Render", "Google Cloud Run"] },
];
