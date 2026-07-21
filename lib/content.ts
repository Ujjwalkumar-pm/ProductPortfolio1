// All portfolio copy lives here so J can edit content without touching components.

export const PROFILE = {
  name: "Ujjwal Kumar",
  handle: "ujjwal.exe",
  role: "Product Manager",
  experience: "6+ years",
  location: "Bengaluru, India",
  status: "🟢 online · open to opportunities",
  mood: "shipping",
  bio: [
    "I'm a product manager who ships. For 6+ years I've built products across AI/ML, IoT, healthcare, and B2B lending — and lately, the workspace-tech stack at Smartworks: meeting-room booking, operations platforms, vendor commerce, and access management.",
    "My favourite way to spec a product is to build a working version of it. Most of the case studies on this desktop are live software you can click around, not slideware.",
  ],
  skills: [
    "Product strategy & roadmaps",
    "0→1 product builds",
    "AI/ML products",
    "IoT & hardware ops",
    "B2B SaaS",
    "Data & analytics dashboards",
    "PRDs that engineers like",
    "Prototype-to-code (Next.js)",
    "SQL & data modelling",
    "QA & release discipline",
  ],
  timeline: [
    {
      org: "Smartworks",
      what: "Workspace-tech PM — meeting rooms, Nexus ops platform, vendor & stores, access management. Owner of the FY27 four-pillar product roadmap.",
    },
    {
      org: "Earlier: Humannindia · Earth Fokus",
      what: "Product roles across healthcare and IoT water-tech — sensors in the field, humans in the loop.",
    },
    {
      org: "Also",
      what: "B2B lending product work, plus a steady stream of personal tools, Chrome extensions, and AI experiments.",
    },
  ],
  likes: "clean funnels, ugly-but-honest dashboards, door PINs that reach the right inbox",
  song: "dial-up modem handshake (extended mix)",
};

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  emoji: string;
  tagline: string;
  context: string;
  problem: string[];
  whatIDid: string[];
  outcome: string[];
  stack: string[];
  links?: { label: string; href: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "mice",
    title: "MICE — Meeting Room Console",
    subtitle: "Central booking console for 53 centres · 178 rooms",
    emoji: "🏢",
    tagline: "Booking integrity enforced by the database, not by hope.",
    context:
      "Smartworks centre managers booked external clients for meeting and conference rooms. The broken step: a manager would book under their own name — so occupancy was mis-attributed, the room door PIN went to the wrong inbox, and billing was reconciled by hand.",
    problem: [
      "Double-bookings were possible whenever two people raced for the same room-hour.",
      "Big rupee discounts could slip past approval because the gate checked the wrong number.",
      "Multi-day bookings failed at confirm because availability looked per-day, not across the range.",
      "No audit trail: who booked, who approved, who cancelled, and why.",
    ],
    whatIDid: [
      "Designed and shipped the console end-to-end: availability grid → booking drawer → approval queue → analytics dashboard.",
      "Made double-booking impossible at the database layer (a partial unique index on room + date + hour; cancellations release slots by stamping, never deleting) — proven under truly parallel writers.",
      "Rebuilt the discount approval gate on the resolved discount percent, recomputed server-side, so a large ₹ discount can't dodge the 15% threshold.",
      "Availability across a date range is the intersection of every day — an hour shows free only if the whole booking can actually commit.",
      "Added a booking cart (multi-room, multi-date, one approval decision), block holds with auto-expiry crons, door PINs on confirmation, cancellation cutoffs with reasons, Excel export, and a role-scoped analytics dashboard.",
      "Perf pass: pinned compute next to the database and parallelised queries — availability page went 1552ms → 237ms.",
    ],
    outcome: [
      "Live in production and shareable — the demo below is the real app.",
      "All page loads under 0.5s median; booking integrity holds under parallel load.",
      "One console now answers occupancy, revenue attribution, approvals, and collections.",
    ],
    stack: ["Next.js", "Postgres (Neon)", "Drizzle", "Vercel crons", "Playwright + Vitest"],
    links: [{ label: "🌐 Live demo", href: "https://mice-meeting-room.vercel.app" }],
  },
  {
    slug: "nexus-ops",
    title: "Nexus Operations Portal",
    subtitle: "After-hours ops & energy platform · 32 centres, 14 cities",
    emoji: "⚡",
    tagline: "Every after-hours hour classified: client billable or on us.",
    context:
      "Smartworks operations teams manage extended work hours (EWH), after-hours incidents, AC schedules, and electricity consumption across 32 centres in 14 cities. Before Nexus, this lived in badge-swipe logs, IoT alerts, and WhatsApp.",
    problem: [
      "After-hours usage was detected (badge swipes, unauthorized power-on) but not classified — so client-billable hours leaked into operating cost.",
      "AC schedules synced from CRM had no operational override, and EWH could silently overlap existing bookings.",
      "Consumption spikes were noticed on the bill, a month later.",
    ],
    whatIDid: [
      "Wrote the functional spec for the five-module platform: Dashboard, After-Hours Activity, Default Schedule, Book Extended Hours, and Meter Analytics.",
      "Defined the billing classification model — booking reasons drive money: client requests are billable, security/maintenance/cleaning are internal; holidays suppress the schedule and flip EWH to fully billable.",
      "Specced the incident → classification → billing pipeline from ACS badge data and IoT power events, with overlap-blocking against existing bookings.",
      "Designed meter analytics with spike detection that auto-raises support tickets, and a two-a-day hierarchical reporting digest (GRE → centre manager → regional head → founders).",
    ],
    outcome: [
      "A single system of record for after-hours operations across all 32 centres.",
      "Billable EWH is captured at the moment it happens, not reconstructed at month-end.",
      "Founders see org-wide KPIs; every level of the hierarchy sees exactly their scope.",
    ],
    stack: ["Functional design", "IoT + ACS integration", "Billing rules engine", "Reporting hierarchy"],
  },
  {
    slug: "cafe-feedback",
    title: "Smartworks Cafe Feedback",
    subtitle: "Wireframe → working product, one sitting",
    emoji: "☕",
    tagline: "The admin console genuinely drives the cafe tablet.",
    context:
      "Cafe vendors at Smartworks centres needed a feedback loop: a tablet at the counter for customers, and an admin console for the ops team to configure centres, stores, and questions.",
    problem: [
      "The design existed only as a static wireframe — nothing behind the buttons.",
      "Feedback kiosks are spam magnets: one grumpy customer can tank a vendor's score in a minute of tapping.",
    ],
    whatIDid: [
      "Rebuilt the wireframe as a functional product: the two-tab shell and inspector preserved verbatim, but every admin setting is database-backed and actually drives what the cafe tablet shows.",
      "Modelled centres → stores → config → feedback in Postgres.",
      "Added anti-spam: one submission per vendor per device per 15 minutes.",
    ],
    outcome: [
      "Live in production — the demo below is the real app.",
      "Design-to-working-software in a single build cycle: the wireframe review became a product review.",
    ],
    stack: ["Next.js", "Postgres (Neon)", "Drizzle", "Vercel"],
    links: [{ label: "🌐 Live demo", href: "https://smartworks-cafe-feedback.vercel.app" }],
  },
  {
    slug: "jobpilot",
    title: "JobPilot — AI Job Assistant",
    subtitle: "Chrome extension · resume tailoring · job pipeline",
    emoji: "✈️",
    tagline: "The job hunt, with an autopilot and a co-pilot.",
    context:
      "Applying well is a volume game played one tailored application at a time. JobPilot is a Chrome extension that sits inside LinkedIn, Indeed, Naukri and five other job sites and does the tedious parts.",
    problem: [
      "Tailoring a resume per job is the highest-leverage step and the first one people skip.",
      "Job-match judgment ('should I even apply?') takes longer than the application itself.",
      "Tracking applications across eight job sites means a spreadsheet nobody updates.",
    ],
    whatIDid: [
      "Built the full extension: side panel that analyses the job you're reading, match score with strengths and gaps, and an AI resume tailor with inline accept/reject per change and a live match ring.",
      "Cover-letter generator with tone control, auto-fill for application forms, and a saved → applied → interview → offer pipeline tracker.",
      "Architected it on Manifest V3 with Supabase auth + sync and support for both OpenAI and Anthropic models.",
    ],
    outcome: [
      "Every application ships with a tailored resume — the step that was always skipped is now the default.",
      "One side panel replaces the tab-juggling ritual across eight job boards.",
    ],
    stack: ["Chrome Manifest V3", "Supabase", "OpenAI + Anthropic APIs", "Vanilla JS"],
    links: [{ label: "📦 GitHub", href: "https://github.com/Ujjwalkumar-pm/AI-Job-Pilot" }],
  },
  {
    slug: "fy27-roadmap",
    title: "FY27 Product Roadmap",
    subtitle: "Four pillars · 15 bets · founder-facing",
    emoji: "🗺️",
    tagline: "Every bet ties back to yield, experience, intelligence, or trust.",
    context:
      "Smartworks runs 66 premium campuses across 15 cities with 770+ enterprise clients. The FY27 roadmap had to turn a sprawl of product ideas into a story founders could fund.",
    problem: [
      "Fifteen initiatives across four product lines, each pitched separately, none comparable.",
      "No shared language for why a bet matters — revenue, retention, and risk arguments were mixed freely.",
    ],
    whatIDid: [
      "Structured everything into four pillars — Workctrl (the flagship workspace OS), Meeting Room, Vendor & Stores, and Access Management — with 15 sub-bets under them.",
      "Gave every bet a strategic theme as a decoder ring: Yield (squeeze ₹ from every sqft-hour), Experience (retention & referrals), Intelligence (AI-first ops), Trust (enterprise-grade access & audit).",
      "Wrote the founder deck — ~32 slides covering rollout sequencing from Day Pass and calendar integration through AI meeting assistants, vendor PWA point-of-sale, and RFID attendance.",
    ],
    outcome: [
      "One narrative connects every product conversation — each sub-bet knows its pillar and its theme.",
      "The deck is the reference artifact for FY27 prioritisation discussions.",
    ],
    stack: ["Product strategy", "Roadmapping", "Founder communication"],
  },
];

export interface SideProject {
  emoji: string;
  name: string;
  desc: string;
  tags: string[];
  href?: string;
}

export const SIDE_PROJECTS: SideProject[] = [
  {
    emoji: "🖥️",
    name: "UjjwalOS (this site)",
    desc: "The Y2K desktop you're inside right now — Figma Make design ported to Next.js, with a database-backed guestbook.",
    tags: ["Next.js", "Y2K", "meta"],
  },
  {
    emoji: "🎬",
    name: "HyperFrames AI Video",
    desc: "AI video pipeline that turns a topic into a narrated YouTube Short — script, Kokoro TTS voiceover, word-synced captions, rendered composition.",
    tags: ["AI video", "TTS", "automation"],
  },
  {
    emoji: "🏋️",
    name: "Amenities QA Suite",
    desc: "206-case QA suite for gym/play/pod native amenities plus admin service gating — the unglamorous work that keeps launches boring.",
    tags: ["QA", "206 cases", "release discipline"],
  },
  {
    emoji: "🧠",
    name: "PM Brain Vault",
    desc: "An Obsidian knowledge vault with an AI ingestion crew — meeting transcripts and docs get filed into a linked product wiki automatically.",
    tags: ["Obsidian", "AI agents", "knowledge mgmt"],
  },
  {
    emoji: "🗳️",
    name: "Grassroots Org PWA",
    desc: "Work-in-progress PWA for a four-tier volunteer organisation (ward → district → state → national) with onboarding approvals and agenda tracking.",
    tags: ["PWA", "Supabase", "WIP"],
  },
  {
    emoji: "📼",
    name: "Product Demo Skill",
    desc: "A Claude skill that turns a screen recording plus a flow diagram into a narrated, Apple-style product demo video.",
    tags: ["AI", "demo videos", "tooling"],
  },
];

export const LINKS = [
  {
    emoji: "💼",
    label: "LinkedIn",
    sub: "linkedin.com/in/ujjwalkumarpm",
    href: "https://www.linkedin.com/in/ujjwalkumarpm",
  },
  {
    emoji: "🐙",
    label: "GitHub",
    sub: "github.com/Ujjwalkumar-pm",
    href: "https://github.com/Ujjwalkumar-pm",
  },
  {
    emoji: "🎨",
    label: "Designfolio",
    sub: "ujjwalkumar.designfolio.me",
    href: "https://ujjwalkumar.designfolio.me",
  },
  {
    emoji: "📧",
    label: "Email me",
    sub: "ujjwalkumarjob1@gmail.com",
    href: "mailto:ujjwalkumarjob1@gmail.com",
  },
];

export const BIN_ITEMS = [
  {
    file: "blockchain_attendance.pptx",
    note: "Deleted after one meeting. The problem was a missing RFID reader, not a missing ledger.",
  },
  {
    file: "one_more_dashboard.xlsx",
    note: "Deprecated in favour of answering the actual question.",
  },
  {
    file: "feature_creep_v2.psd",
    note: "Everything we said no to. The roadmap sends its regards.",
  },
  {
    file: "meeting_that_could_be_email.wav",
    note: "47 minutes. The decision was in the first two.",
  },
  {
    file: "urgent_but_not_important.doc",
    note: "Moved here every Monday. Restored by someone every Tuesday.",
  },
  {
    file: "v1_scope.txt",
    note: "Contains the phrase 'just a small tweak'. Quarantined for everyone's safety.",
  },
];
