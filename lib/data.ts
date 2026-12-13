// Edit this file to customize the portfolio content.
// Most of the site reads from here.

export const profile = {
  name: "Ralph Javen Beso",
  role: "AI Product Specialist",
  // One short line for the hero subtitle
  tagline:
    "I turn messy business problems into AI products and automations that run themselves, backed by real full-stack engineering. Open to remote roles.",
  location: "Open to work · 2026",
  email: "rjbeso@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/rj-beso/",
    github: "https://github.com/rjbeso-dev",
    twitter: "",
  },
};

export const about = [
  "I build AI automation systems: agents and pipelines that take manual, error-prone business processes and turn them into software that runs itself. It's backed by full-stack engineering (React, Node.js, PostgreSQL) and a habit of designing for the cases that break. Based in the Philippines, open to remote roles.",
  "I like owning a problem end-to-end, from understanding what people actually need through to a system that runs without someone watching it. I care most about the unglamorous parts that decide whether an automation can be trusted: confidence thresholds, defensive parsing, and knowing when the system should stop and ask a human instead of guessing.",
  "Lately I've been building agents and workflows both in code and in n8n: a freight-exception agent in TypeScript that decides remedies and escalates the calls it shouldn't make on its own, plus inbox-triage and project-kickoff pipelines that draft, route, and flag their own uncertain output. Before that I built a full project management platform for an Australian logistics company, wearing three hats as Product Developer, Project Manager, and Scrum Master, and deployed it to production. Full-stack is the foundation; automation is where I'm focused now.",
];

export const aboutMeta = {
  location: "Philippines · Remote",
  role: "AI Product Specialist",
  status: "Open to work",
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  stack?: string[];
};

export const experience: Experience[] = [
  {
    company: "The Professional Builder",
    role: "Operations Tech Specialist (Tech DevOps)",
    period: "Sept 2026 — Present",
    location: "New Zealand · Remote",
    description:
      "Own internal tech operations for a New Zealand coaching company's global team, building tools and automations that replace manual, error-prone processes. Authored the company AI Acceptable Use Policy and a P1–P5 support SLA, administer core SaaS (Zoom, Circle, Vimeo), audit and fix HubSpot CRM automations, and build internal data-migration, reporting, and automation scripts against vendor APIs.",
    stack: ["Next.js", "Supabase", "n8n", "HubSpot", "LLM APIs", "Systems Admin"],
  },
  {
    company: "ouvar®",
    role: "Product Developer (also Project Manager & Scrum Master)",
    period: "Feb 2025 — May 2026",
    location: "Australia · Remote",
    description:
      "Wore three hats end-to-end — ran sprint planning, daily standups, and backlog grooming as Scrum Master; owned roadmap, ticket flow, and stakeholder updates in Jira and Confluence as Project Manager; and translated business requirements into shipped product as Product Developer, owning UI design in Figma and the daily loop with developers and QA. Designed and built a full-stack project management SaaS (React, Node.js, Express, Prisma, PostgreSQL) deployed to production.",
    stack: ["React", "Node.js", "PostgreSQL", "Figma", "Jira", "Confluence", "Scrum"],
  },
  {
    company: "ouvar®",
    role: "Platform Support",
    period: "Sept 2024 — Feb 2025",
    location: "Australia · Remote",
    description:
      "Provided second-line technical support for an internal logistics platform. Diagnosed user issues, reproduced bugs and escalated to engineering with full repro steps, and maintained internal documentation and operational runbooks.",
    stack: ["Jira", "Confluence", "Freshchat"],
  },
  {
    company: "ouvar®",
    role: "Onboarding & QA",
    period: "May 2024 — Sept 2024",
    location: "Australia · Remote",
    description:
      "Onboarded new clients onto the ouvar® logistics platform with structured training and documentation. Performed QA across platform features prior to release; logged and verified defect fixes.",
    stack: ["Jira", "Confluence"],
  },
  {
    company: "Hacktiv Colab Inc",
    role: "Microsoft PowerApps Developer",
    period: "Mar 2023 — Sept 2023",
    location: "Philippines",
    description:
      "Built business applications on the Microsoft Power Platform for enterprise clients. Designed PowerApps interfaces and Power Automate workflows integrated with SharePoint, Dataverse, and Office 365.",
    stack: ["PowerApps", "Power Automate", "SharePoint", "Dataverse"],
  },
];

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  name: string;
  category: "Full-Stack" | "Full-Stack SaaS" | "AI Automation" | "Email Marketing" | "Site";
  problem: string;
  approach: string;
  outcome: string;
  year: string;
  status?: "Live" | "In progress" | "Case study";
  href?: string;
  tags: string[];
  screenshots?: ProjectScreenshot[];
  /** Marks the project shown as the large featured card in its track. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Freight Exception Agent",
    category: "AI Automation",
    problem:
      "When a freight delivery goes wrong — delayed, damaged, short-delivered, lost — a human has to read the carrier's notification, work out what actually happened, decide who is at fault, check the customer's contract, choose a remedy, and lodge any claim. It is high-volume, high-judgment work, and it bleeds money in two directions at once: unclaimed carrier credits, and customers who churn because nobody told them. Most 'AI automation' can't touch it, because a fixed trigger-to-prompt chain can't investigate, branch on judgment, or remember what it already did.",
    approach:
      "Built a genuine agent in TypeScript on Claude, not a linear pipeline. It runs a real tool loop: twelve tools split into free reads (consignment, customer, SLA, carrier performance, prior actions) and money-touching actions (notify, credit, reship, carrier claim, escalate), and the agent decides which to call and in what order. It separates two independent decisions that most systems conflate — what the customer gets versus whether we claim against the carrier. It persists state in SQLite, so re-processing the same exception reuses the open claim instead of lodging a duplicate. And it knows when not to act: above a dollar threshold, or when the facts are too thin, it escalates to a human with the investigation already done and a recommendation attached. The whole thing is validated by a seven-scenario evaluation harness where each scenario is a deliberate trap: an SLA whose guarantee secretly excludes regional runs, a carrier calling a $41,500 cold-chain total loss a 'minor deviation', a shortage that was actually our own warehouse's fault, a notification too vague to identify.",
    outcome:
      "Passes the eval 26 of 26 assertions, seven scenarios clean plus an idempotency test, at roughly $1.50 per full run. Two of the scenarios were written after the agent surfaced the bugs itself during the build: on its first run it caught a late-delivery breach that was not the reported problem, which exposed that the data model only allowed one remedy per exception. It reads carrier notifications as claims to verify rather than truth, correctly overriding a carrier's own 'it's fine' framing on a total loss. A local operations console (Node, server-sent events, no framework) streams the agent's investigation live and renders each decision as a disposition docket. This is the step up from workflow-tool automation to agent engineering: a real loop, real state, real self-evaluation.",
    year: "2026",
    status: "Case study",
    href: "https://github.com/rjbeso-dev/freight-agent",
    tags: ["AI Agent", "TypeScript", "Claude Opus 4.8", "Tool use", "SQLite", "Eval harness", "Server-sent events", "Agent architecture"],
    screenshots: [
      {
        src: "/case-studies/freight-agent/01-console-overview.jpg",
        alt: "The freight exceptions-desk console — an industrial dark operations UI with a masthead reading MERIDIAN FREIGHT CO / EXCEPTIONS DESK, a left inbound queue of seven carrier notifications, a central inbound wire showing an Allied Express exception report for consignment CON-88431, and a right disposition panel awaiting a decision",
        caption: "The operations console — an inbound queue of carrier notifications, the raw wire, and a disposition panel. Built to look like dispatch software, not a demo.",
      },
      {
        src: "/case-studies/freight-agent/02-triage-resolved.jpg",
        alt: "The console after resolving consignment CON-88431 — the investigation log shows the agent's analysis and its amber action ledger (issue_credit $420, create_reship 1 pallet, open_carrier_claim $9,620), and the disposition docket on the right shows RESOLVED AUTONOMOUSLY, DAMAGED and DELAYED chips, CARRIER fault, a $420 credit and $9,200 reship, and a $9,620 carrier claim",
        caption: "The compound case, resolved — one notification, two exceptions caught: a reship for the damage AND a $420 credit for a late-delivery breach the carrier never reported, plus the claim lodged. The full trace on the left, the decision on the right.",
      },
      {
        src: "/case-studies/freight-agent/03-escalation.jpg",
        alt: "The console handling a Followmont cold-chain incident on consignment CON-88712 — the disposition docket shows a red ESCALATED TO HUMAN banner, a $41,500 reship and $41,500 carrier claim marked as recommendations pending human approval, and the log shows the agent recognising a total loss above the $25,000 threshold and calling escalate_to_human",
        caption: "Knows when not to act — a $41,500 cold-chain total loss the carrier called 'minor' is escalated to a human, above the threshold, with the investigation done and a recommendation attached rather than executed.",
      },
      {
        src: "/case-studies/freight-agent/04-eval-harness.jpg",
        alt: "Terminal output of the evaluation harness — seven scenarios S1 through S7 all marked PASS with their assertion counts, an idempotency test marked PASS, and a final score of 26 out of 26 assertions, 7 of 7 scenarios fully clean, at about $1.46 per full run on Claude Opus 4.8",
        caption: "The eval harness — seven traps plus an idempotency test, graded on specific assertions. 26/26. This is how you prove an agent's judgment instead of claiming it.",
      },
    ],
  },
  {
    name: "Linden — Project Tracker",
    category: "Full-Stack SaaS",
    problem:
      "An Australian logistics technology company needed a project management platform that no off-the-shelf SaaS could fit — 12 distinct user roles, three project types, and a hierarchical company → segment → brand scoping model that required custom multi-tenancy from the ground up.",
    approach:
      "Designed a multi-tenant Postgres schema across ~18 entities with company → segment → brand isolation, then built a React + Express + Prisma SaaS from scratch. Implemented role-based access control with permission flags, Gantt scheduling with task dependencies, time logging, comments with @mentions, a notification system, and parallel Kanban / Gantt / List / Calendar views. Used AI tooling as a build multiplier, owning every architectural decision and reviewing every line.",
    outcome:
      "Shipped a production-ready SaaS replacement for the planned ClickUp rollout as sole developer, owning every layer from the Postgres schema to deployment. Validated against 92 documented UAT cases. Deployed to production on Vercel + Railway with separate staging environments. Case-study screenshots use anonymized branding (Linden) out of respect for the original client.",
    year: "2026",
    status: "Case study",
    href: "#",
    tags: ["SaaS", "Multi-tenant", "React 19", "Node.js", "Express", "Prisma", "PostgreSQL", "JWT", "Docker", "Vercel", "Railway"],
    screenshots: [
      {
        src: "/case-studies/linden-project-tracker/01-hero-login.jpg",
        alt: "Linden Project Tracker login page — split-panel layout with serif wordmark on a dark green hero panel and a clean sign-in card on the right",
        caption: "Login — split-panel hero with the Linden serif wordmark and leaf mark",
      },
      {
        src: "/case-studies/linden-project-tracker/02-dashboard.jpg",
        alt: "Operations Dashboard showing portfolio health 38/100, active projects, on-time delivery rate, at-risk count, project pipeline by stage, and risks/blockers list",
        caption: "Operations Dashboard — KPIs, project pipeline by stage, risks & blockers panel",
      },
      {
        src: "/case-studies/linden-project-tracker/03-dashboard-dark.jpg",
        alt: "Same Operations Dashboard rendered in dark mode — proves the theming system, not a one-off design",
        caption: "Dashboard — dark mode (full theming system, not a single design)",
      },
      {
        src: "/case-studies/linden-project-tracker/04-gantt.jpg",
        alt: "Gantt chart view with Briefing & Planning and Production milestones, sub-tasks, task dependency arrows, and a week/month/quarter/year timescale switcher",
        caption: "Gantt — milestones, sub-tasks, dependency arrows, multi-scale timeline",
      },
      {
        src: "/case-studies/linden-project-tracker/05-gantt-dark.jpg",
        alt: "Gantt view in dark mode showing the same project structure with dependency arrows visible against the dark canvas",
        caption: "Gantt — dark mode (same dependency logic, full theme parity)",
      },
      {
        src: "/case-studies/linden-project-tracker/06-kanban.jpg",
        alt: "Kanban board with Briefing, Planning, Production, Shipping, and Warehouse columns; project cards show client, brand, activation date, delivery date, assignee, and priority",
        caption: "Kanban — five-column workflow with project cards and inline priority cues",
      },
      {
        src: "/case-studies/linden-project-tracker/07-project-detail.jpg",
        alt: "Project detail modal showing breadcrumbs, properties sidebar (assignee, status, priority, container status, project stage), tabs (Overview, Items, Attachments, Activity), core information section, bulk order details, and comments thread",
        caption: "Project detail — properties sidebar, tabbed sections, comments, full activity log",
      },
      {
        src: "/case-studies/linden-project-tracker/08-my-tasks.jpg",
        alt: "My Tasks page with role badge, daily summary banner, stat cards (Total, To Do, In Progress, Overdue, Done), search and filters, and an overdue task list with project tags, due dates, statuses, and time-logged progress bars",
        caption: "My Tasks — personal view with daily summary, stat cards, and time-logged progress",
      },
      {
        src: "/case-studies/linden-project-tracker/10-user-management.jpg",
        alt: "User Management table showing user avatars, names, emails, roles (Super Admin, Brand Manager, Operations Manager, Account Manager), six permission flags per user (Form Access, Dashboard Access, Edit Projects, etc.), brand assignment, and Edit/Delete actions",
        caption: "User Management — RBAC with 12 roles and 6 permission flags per user",
      },
    ],
  },
  {
    name: "Otoke? — Live Audience Q&A",
    category: "Full-Stack SaaS",
    problem:
      "Paid audience tools like Mentimeter and Slido cap how much a person can write, charge per presenter, and split basic interaction types across pricing tiers. For live sessions, workshops, and church events the need was simpler and broader: open-ended questions people answer at length from their phones, quick polls, and fast quizzes, with every open response private to the host and the host deciding exactly what appears on the big screen. No existing tool did all of that without a per-seat subscription.",
    approach:
      "Built a full-stack, multi-room web app on Next.js (App Router) and Supabase Postgres. Every database read and write goes through server API routes using the service-role key with row-level security on, so participants physically cannot read anyone else's answers, only the host can. Each room is self-managed: the creator sets a room name and password, stored as a salted scrypt hash and proven with a per-room httpOnly cookie, so there is no shared global password. A room supports three question types: open-ended questions people answer in their own words, live polls rendered as real-time bar charts, and timed quizzes that score each answer by speed and correctness and roll up into a live leaderboard. The host runs the session from a console, locking the room, starting a question, and revealing one or many answers at once, while a separate presentation screen shows results and the leaderboard for the projector. Participants join by code or QR, and the whole app ships with a light and dark theme. Along the way I diagnosed and fixed a subtle Next.js data-cache bug that was serving stale reads to the projector, by forcing uncached queries.",
    outcome:
      "A live product with three distinct surfaces (participant, host console, presentation screen) and three question types (open-ended, polls, quizzes), verified end to end: per-room passwords enforce access, locked rooms hold participants out until the host opens them, and revealed answers appear on the screen within about two seconds. Deployed on Vercel with a private GitHub repo and continuous deploys. Now being extended toward a subscription and licensing model with owner accounts and billing.",
    year: "2026",
    status: "Live",
    href: "https://otoke.vercel.app",
    tags: ["Next.js", "React", "Supabase", "PostgreSQL", "API routes", "scrypt auth", "Live quizzes", "Polls", "Leaderboard", "Multi-tenant", "QR", "Vercel"],
    screenshots: [
      {
        src: "/case-studies/otoke/01-landing.jpg",
        alt: "Otoke marketing landing page in dark mode, with a green hero reading 'Ask the room. You decide what goes on the screen.', a top nav of Product, How it works, Features and Pricing, and Log in and Create a room buttons",
        caption: "The landing page, a full marketing site with the core promise: ask the room, you decide what goes on the screen.",
      },
      {
        src: "/case-studies/otoke/04-host.jpg",
        alt: "Otoke host console showing room 'Team Retro' with code MEAR8, a join QR code and link, and three questions (an open-ended question, a Live poll with four options, and a Quiz with a 20s timer and the correct answer marked), plus a Responses panel below",
        caption: "The host console, one room with three question types (open-ended, live poll, quiz), a join QR, and per-answer reveal controls.",
      },
      {
        src: "/case-studies/otoke/02-presentation.jpg",
        alt: "Otoke presentation screen in dark mode, the question 'What should we keep doing as a team next quarter?' in mint with three revealed answers from Priya, Marcus and Lena, each separated by a divider",
        caption: "The presentation screen, the host reveals open-ended answers one or many at a time for the projector.",
      },
      {
        src: "/case-studies/otoke/05-poll.jpg",
        alt: "Otoke live poll results on the presentation screen, the question 'Which should we prioritize first?' with four horizontal bars: Faster onboarding 40 percent, Better documentation 30 percent, More automation 20 percent, Team training 10 percent, over 10 answers",
        caption: "Live poll results, real-time bar charts with the leading option highlighted, shown to the room on the big screen.",
      },
      {
        src: "/case-studies/otoke/06-leaderboard.jpg",
        alt: "Otoke quiz leaderboard on the presentation screen, a ranked top five (Priya 808, Marcus 773, Lena 730, Sam 647, Noa 579) with first place highlighted in mint",
        caption: "The quiz leaderboard, answers are scored by speed and correctness and ranked live for the room.",
      },
      {
        src: "/case-studies/otoke/03-participant.jpg",
        alt: "Otoke participant view on a phone, room 'Team Retro', question 1 of 3, an answer box with no character limit, an optional name field, a Share answer button, and previous and next navigation",
        caption: "The participant view, answer from your phone; only the host sees responses, never the rest of the room.",
      },
    ],
  },
  {
    name: "PASA: Student Marketplace App",
    category: "Full-Stack",
    problem:
      "College students in Santa Rosa, Laguna find tutors and sell used books and calculators through Facebook groups and group chats, with no way to tell who is credible and no protection once money changes hands. My group's feasibility study needed more than mockups: a working app that proved a marketplace just for students could run safely and earn a commission.",
    approach:
      "Built PASA from one codebase in Expo (React Native) and Supabase, shipped as an Android app, an installable web app for iPhone, and a web version on Vercel. Students sign up with their school and verify with a school ID or COR, and tutors are approved with their CV. Students book online tutoring sessions over Zoom, Meet or Teams, and buy and sell academic items, while PASA holds the payment in a wallet and only releases it when the session is done or the buyer confirms they got the item. The money rules live in Postgres, not just the app: guard triggers on orders, bookings and payments stop a seller cancelling after delivery is confirmed, stop a student cancelling a paid session within 15 minutes of the start, and only allow a release after completion or a refund after cancellation. Around that sit live chat with read receipts, ratings and reviews, report and block, a wallet PIN, PASA Plus subscriptions with boosts and a lower commission, and an admin dashboard for approvals, moderation, payments and revenue, where fees and commission are set in settings instead of code. I also made the launch promo video in Remotion.",
    outcome:
      "A working prototype with real accounts, a shared database and live chat, built for the feasibility study defense, with dummy payments only so no real money moves. Testing paid off: a tester found that a buyer could cancel and get refunded after receiving an item, so I closed it with delivery confirmation from both sides, enforced in the database, then applied the same rule to tutoring sessions. Distributed as an Android APK with over the air updates through Expo Updates, plus the live web app.",
    year: "2026",
    status: "Live",
    href: "https://pasaph.vercel.app",
    tags: ["React Native", "Expo", "Supabase", "PostgreSQL", "Database triggers", "Realtime chat", "Marketplace", "Admin dashboard", "Remotion", "Vercel"],
    screenshots: [
      {
        src: "/case-studies/pasa/01-landing-hero.jpg",
        alt: "PASA landing page in light mode with the headline 'Pass the subject. Pass on the book.', the tagline Turn Potential Into PASAbilities, Create a free account and See how it works buttons, Google Play and App Store badges, sticky note cards showing a tutoring request, a tutor's earnings breakdown with a 10% app commission, and a Casio calculator listing, above stats for 100% protected, 0 hidden fees, 1 centralized hub and 55+ programs",
        caption: "The landing page, a student marketplace for tutoring and secondhand school items in Santa Rosa, Laguna.",
      },
      {
        src: "/case-studies/pasa/02-how-it-works.jpg",
        alt: "PASA How it works section in light mode, two columns of three numbered steps: If you need help (sign up and verify, post or browse, book and pay) and If you can help (apply to tutor, accept bookings, get paid)",
        caption: "How it works, both sides of the marketplace: students who need help and students who can give it.",
      },
      {
        src: "/case-studies/pasa/03-tutors.jpg",
        alt: "PASA Tutors section in light mode with the headline 'Learn from someone who just passed it.' beside three sample tutor cards showing year and program, subjects, hourly rate from 150 to 180 pesos, online platform (Zoom, Google Meet, MS Teams) and star rating",
        caption: "Tutors are students who did well in the subject, reviewed by the PASA team and rated after every session.",
      },
      {
        src: "/case-studies/pasa/04-assets.jpg",
        alt: "PASA Assets section in light mode, four item cards (Casio fx-991EX ClassWiz 900 pesos, Cost Accounting by Guerrero 420 pesos, a notebook set 90 pesos, and a drafting set with T-square 250 pesos) beside the headline 'The calculator you needed for one sem, someone else needs next sem.'",
        caption: "Assets, buy and sell academic items. The money is released only once the buyer confirms they got the item.",
      },
      {
        src: "/case-studies/pasa/05-payments.jpg",
        alt: "PASA Payments section in light mode with the headline 'Nobody gets paid until you say it went well.' and four connected steps: You pay, PASA holds it, You confirm, They get paid, followed by the Safety section listing school ID verification and the partner colleges",
        caption: "Held payments, enforced by database triggers so neither side can cancel once delivery or a session is confirmed.",
      },
      {
        src: "/case-studies/pasa/06-pasa-plus.jpg",
        alt: "PASA Plus section in light mode, 'For tutors and sellers who want to be seen first', with four plans: 1 month 49 pesos, 3 months 129 pesos, 6 months 239 pesos, and 1 year 449 pesos marked Best value, above the Questions FAQ",
        caption: "PASA Plus, a subscription with monthly boosts, a lower commission and a Plus badge. Prices are set by an admin, not in code.",
      },
    ],
  },
  {
    name: "Bible Buddy — Reading & Study App",
    category: "Full-Stack",
    problem:
      "Most Bible apps are cluttered, ad-heavy, or push you to create an account before you can read. The goal was a calm, editorial reading and study experience: the full canon, clean typography, private notes and highlights, and no sign-up, with a person's markups staying on their own device.",
    approach:
      "Built a Next.js web app covering the 66-book Protestant canon with grouped English translations (including optional ESV and NLT pulled through server-side API keys so the keys never reach the browser). Readers can compare two translations side by side, highlight verses in five theme-aware colours, and add personal notes. Everything a reader creates is stored privately in their own browser, no accounts and no data leaving the device. A custom light and dark editorial theme carries the whole app, with a home dashboard that surfaces continue-reading, a verse of the day, and simple reading stats.",
    outcome:
      "A live, self-contained study app at biblebuddy.rjbeso.com: an editorial home dashboard, distraction-free chapter reading, side-by-side translation compare, and private highlights and notes that persist locally. Deployed on Vercel with a custom domain.",
    year: "2026",
    status: "Live",
    href: "https://biblebuddy.rjbeso.com",
    tags: ["Next.js", "React", "TypeScript", "Local-first", "Server-side API keys", "Editorial UI", "Vercel"],
    screenshots: [
      {
        src: "/case-studies/bible-buddy/01-home.jpg",
        alt: "Bible Buddy home dashboard in dark mode — a 'Good morning' greeting, a Continue Reading card for John 1 with a Resume button, a Verse of the Day (1 Corinthians 13:4), reading stats (chapters read, notes, highlights), Jump back in, recent notes and highlights, and a Browse the Bible selector",
        caption: "The home dashboard — continue reading, verse of the day, reading stats, and quick browse, in a calm editorial theme.",
      },
      {
        src: "/case-studies/bible-buddy/02-overview.jpg",
        alt: "Bible Buddy book overview for John — author, date written, where, genre, audience, themes, purpose, key themes, a structure outline (chapters 1 to 12, 13 to 17, 18 to 21), and a key verse (John 3:16), shown as a study card before the chapter text",
        caption: "The book overview — author, date, themes, structure, and a key verse for each book, so reading starts with context.",
      },
      {
        src: "/case-studies/bible-buddy/03-reading.jpg",
        alt: "Bible Buddy reading view — John 3 with a large drop cap, elegant serif typography, verse numbers, a translation selector, and an inline study panel prompting to select a verse",
        caption: "The reading view — distraction-free chapter reading with editorial typography and an inline study panel.",
      },
      {
        src: "/case-studies/bible-buddy/04-psalm23.jpg",
        alt: "Bible Buddy reading Psalm 23 — poetic line breaks preserved, a drop cap Y, and clean verse numbering in the World English Bible",
        caption: "Poetry reads as poetry — Psalm 23 with line breaks preserved, not flattened into a paragraph.",
      },
      {
        src: "/case-studies/bible-buddy/07-parallel.jpg",
        alt: "Bible Buddy parallel view — John 3 shown in two columns, World English Bible (Modern) beside King James Version (Classic), verse-aligned for comparison",
        caption: "Parallel translations — compare two versions side by side, verse aligned.",
      },
      {
        src: "/case-studies/bible-buddy/08-study.jpg",
        alt: "Bible Buddy study panel open on John 3:2 — highlight colour swatches, an Add note action, a parallel translation of the verse, and a cross-references list (John 5:36, Acts 10:38, and more)",
        caption: "The study panel — per-verse highlights, private notes, a parallel rendering, and cross-references, all inline.",
      },
      {
        src: "/case-studies/bible-buddy/06-typography.jpg",
        alt: "Bible Buddy display settings — a Typeface picker (Serif, Sans, Comfort, Mono) and a text-size control, with the labeled left navigation (Home, Read, Search, Notes, Sound, Display, Theme, Sign in) expanded",
        caption: "Reader controls — choose the typeface and text size; the whole app is built for comfortable reading.",
      },
      {
        src: "/case-studies/bible-buddy/09-light.jpg",
        alt: "Bible Buddy in light mode — a warm paper theme showing John 3 in parallel translations, proving a full light and dark theming system",
        caption: "Light mode — a warm paper theme, the same reading experience with full theme parity.",
      },
    ],
  },
  {
    name: "Edith: Self Hosted Design Editor",
    category: "Full-Stack",
    problem:
      "I was paying for Canva every month just to make social graphics, simple posters and one page docs. The core of what I used is a canvas, text, shapes, images and a few exports, so I wanted my own editor that does the same job for free, keeps my designs on my own device and costs nothing to host.",
    approach:
      "Built Edith in Next.js, TypeScript and Tailwind with Fabric.js as the canvas engine and Zustand for editor state. Everything runs in the browser: designs are saved to IndexedDB, uploads are stored as blobs, and export goes to PNG (transparent or solid), JPG, a multi page PDF through pdf-lib, or a video (MP4 or WebM) with page transitions. Background removal runs on device with the U2Net model on ONNX Runtime Web, so no image ever leaves the machine. Around the canvas sit a properties panel, a layers panel with grouping and locking, a selection toolbar, rulers and zoom, multi page designs with a grid view and present mode, starter templates, Google Fonts on demand, stock photos and videos from Pexels and Unsplash, and a QR code generator. I planned and built it with Claude Code and four focused subagents (canvas engine, editor UI, feature builder and image AI), each owning one layer of the app.",
    outcome:
      "A working design editor with no accounts, no backend and no running cost, covering the Canva features I actually used: templates, text and shapes, image editing with background removal, multi page designs, and export to images, PDF and video. It builds cleanly with type checks passing, and the source is public on GitHub.",
    year: "2026",
    status: "In progress",
    href: "https://github.com/rjbeso-dev/Edith",
    tags: ["Next.js", "React", "TypeScript", "Fabric.js", "Zustand", "IndexedDB", "ONNX Runtime Web", "pdf-lib", "Claude Code subagents"],
    screenshots: [
      {
        src: "/case-studies/edith/01-editor.jpg",
        alt: "Edith editor in light mode with a Sale Poster template on the canvas, the SALE headline selected with resize handles, a text toolbar along the top (font, size, bold, italic, alignment, Effects, Position), a Properties panel on the right with fill, opacity, outline, shadow, font and letter spacing, and a Layers panel listing Text 2, Text 1, Circle and Rectangle",
        caption: "The editor, a template on the canvas with a text layer selected: a text toolbar on top, properties and layers on the right.",
      },
      {
        src: "/case-studies/edith/02-elements.jpg",
        alt: "Edith with the Elements panel open on the left, showing Shapes, Graphics, Tables, Stock photos, Stock videos and QR code tiles with a search box, beside a 1920 by 1080 Title Slide template reading Presentation Title",
        caption: "The Elements panel: shapes, graphics, tables, stock photos and videos, and a QR code generator.",
      },
      {
        src: "/case-studies/edith/03-export.jpg",
        alt: "Edith Export design dialog listing PNG (transparent), PNG (solid background), JPG, PDF and Video (MP4 / WebM), with Cancel and Export buttons",
        caption: "Export to PNG, JPG, a multi page PDF or a video, all rendered in the browser.",
      },
    ],
  },
  {
    name: "AI Inbox & Meeting Automation",
    category: "AI Automation",
    problem:
      "Founders lose hours a day to two things: triaging a flooded inbox, and turning meetings into decisions and action items that don't get lost. Both are ideal for AI, but only if the system is reliable. Most automations misclassify silently or mangle output, and people quietly stop trusting them. This is a multi-pipeline operator system that handles both, with confidence-aware routing and defensive design at every layer.",
    approach:
      "Two n8n pipelines. The INBOX workflow (9 nodes) takes inbound email, Claude Haiku 4.5 classifies each into 5 categories with confidence and reasoning, a Switch routes Respond Needed items through a second Claude call that drafts three reply variations (formal, casual, direct), and structured rows are written to Notion. The MEETING workflow turns a meeting into structured output: OpenAI Whisper transcribes the audio, then a single Claude extraction call produces decisions and action items that fan out in parallel into a Notion Decisions Log and an Action Items database (task, owner, due date, priority). Both are wrapped in five layers of defensive design: HTTP rate-limit batching, markdown code-fence stripping on every LLM response, a confidence-threshold fallback, cross-branch data preservation via n8n pairing, and Notion select-option normalisation. Synthetic fixtures with ground-truth labels validate accuracy on every run.",
    outcome:
      "On the inbox side: 20 emails processed in about 50 seconds at roughly $0.015 per run, with three sendable reply variations per item in the founder's voice. On the meeting side: a recording goes in and a structured Decisions Log plus assigned Action Items come out, so follow-ups stop falling through the cracks. Eight distinct n8n quirks debugged from production-style errors during the build, each captured as a worked example of senior-level diagnosis. Nudge Bot and Weekly Brief in progress.",
    year: "2026",
    status: "Case study",
    href: "https://github.com/rjbeso-dev/operator-os",
    tags: ["n8n", "Claude Haiku 4.5", "OpenAI Whisper", "Notion API", "JavaScript", "Meeting automation", "Multi-LLM orchestration", "Defensive design"],
    screenshots: [
      {
        src: "/case-studies/briarworks-operator-os/01-w1-workflow-canvas.jpg",
        alt: "n8n workflow canvas for Workflow 1 (Inbox Triage) — 9 named nodes: Email Webhook, Normalize Email Fields, Claude Classifier, Defensive Parser, Route by Category switch, Claude Drafter, Merge Branches, Assemble Notion Payload, and Notion — Inbox Log",
        caption: "Workflow 1: Inbox Triage — Email Webhook through Claude Classifier and Defensive Parser, with Route by Category sending Respond Needed items through the Claude Drafter before everything lands in Notion",
      },
      {
        src: "/case-studies/briarworks-operator-os/02-w1-claude-classifier.jpg",
        alt: "Claude Classifier node open in n8n — HTTP POST to the Anthropic Messages API with header auth and anthropic-version header, input email from Normalize Email Fields, and output panel showing Claude Haiku 4.5's structured JSON response with category and confidence",
        caption: "Claude Classifier (Haiku 4.5) — direct Anthropic API call returning structured JSON with category, confidence, and reasoning per email",
      },
      {
        src: "/case-studies/briarworks-operator-os/03-w1-code-defensive-parser.jpg",
        alt: "Defensive Parser code node — ALLOWED_CATEGORIES allow-list, CONFIDENCE_THRESHOLD of 0.7, markdown code-fence stripping regex, and first-JSON-block extraction so malformed Claude output never reaches downstream nodes",
        caption: "Defensive Parser — category allow-list, 0.7 confidence threshold, and code-fence stripping on every LLM response",
      },
      {
        src: "/case-studies/briarworks-operator-os/04-w1-code-final-merger.jpg",
        alt: "Assemble Notion Payload code node — detects Drafter responses, reaches back to the Defensive Parser for the original email data (cross-branch data preservation), parses the three draft variations, and builds the typed Notion row",
        caption: "Assemble Notion Payload — cross-branch reach-back to the Defensive Parser plus draft parsing, merging both branches into one typed Notion row",
      },
      {
        src: "/case-studies/briarworks-operator-os/05-w1-notion-inbox-log.jpg",
        alt: "Notion Inbox Log database with fresh triage output — Urgent Action rows with 0.92–0.98 confidence, a Respond Needed row with Has Draft checked, full reasoning and body previews, timestamped July 2026",
        caption: "Inbox Log in Notion — categories, confidence scores, reasoning, and draft flags written per email",
      },
      {
        src: "/case-studies/briarworks-operator-os/06-w2-workflow-canvas.jpg",
        alt: "n8n workflow canvas for Workflow 2 (Meeting Processor) — Meeting Webhook, Normalize Meeting Fields, Claude Extractor, and Parse & Validate Extraction fanning out into two parallel branches: Split Decisions into Notion — Decisions Log, and Split Action Items into Notion — Action Items followed by Draft Follow-up Email",
        caption: "Workflow 2: Meeting Processor — one extraction call fanning out to parallel Decisions and Action Items branches, with a follow-up email drafter on the tail",
      },
      {
        src: "/case-studies/briarworks-operator-os/07-w2-claude-extractor.jpg",
        alt: "Claude Extractor node open in n8n — meeting transcript input from Normalize Meeting Fields, Anthropic API call configuration, and output panel showing structured JSON with decisions and action_items arrays extracted in a single call",
        caption: "Claude Extractor — a single structured-output call turns a raw meeting transcript into decisions and action_items arrays",
      },
      {
        src: "/case-studies/briarworks-operator-os/08-w2-notion-decisions-log.jpg",
        alt: "Notion Decisions Log populated by the Meeting Processor — decision text, source meeting title, meeting date, rationale, and alternatives considered per row, including hiring and engineering-process decisions from the synthetic meetings",
        caption: "Decisions Log in Notion — decision, meeting context, rationale, and alternatives considered per row",
      },
      {
        src: "/case-studies/briarworks-operator-os/09-w2-notion-action-items.jpg",
        alt: "Notion Action Items database populated by the Meeting Processor — Task, Owner, Due Date, Source Meeting, Status, and Priority columns with extracted items assigned to named owners",
        caption: "Action Items in Notion — task, owner, due date, source meeting, and priority for every extracted item",
      },
    ],
  },
  {
    name: "AI Project Kickoff Automation",
    category: "AI Automation",
    featured: true,
    problem:
      "A boutique hospitality design studio runs the same manual grind on every won project: read the discovery-call notes, set up a project workspace, and hand-write a kickoff brief and meeting agenda. It's slow, inconsistent, and the output quality depends entirely on who did it — and on how good the notes were.",
    approach:
      "Built a two-agent n8n pipeline triggered by a 'deal won' webhook. Claude Haiku 4.5 drafts a structured kickoff brief and a separate kickoff agenda from the raw discovery notes; both gather into a single Notion project workspace. Every LLM response passes a defensive parser — code-fence stripping, validated JSON, Notion block-limit handling, and select-option normalisation. Crucially, the brief drafter judges its own confidence: rich notes produce a Complete brief, while notes too thin to work from are flagged Needs Review with the missing information listed. The system does less when it knows less — routing uncertain cases to a human instead of inventing details.",
    outcome:
      "One deal in → a project workspace with a tailored brief and a venue-specific agenda out, in about 10 seconds. Tested against three synthetic deals of decreasing note quality: the two rich ones produce Complete briefs with specific agendas; the vague 10-minute intro call correctly flags Needs Review on every run, listing exactly what's missing instead of guessing. Built to mirror an AI-architect assessment for an Australian hospitality-design group — designed on paper, then shipped as working software.",
    year: "2026",
    status: "Case study",
    href: "https://github.com/rjbeso-dev/studio-ops",
    tags: ["n8n", "Claude Haiku 4.5", "Notion API", "JavaScript", "Multi-agent", "Human-in-the-loop", "Defensive design"],
    screenshots: [
      {
        src: "/case-studies/studio-ops/01-workflow-canvas.jpg",
        alt: "n8n workflow canvas — 8 nodes: Deal Won Webhook, Normalize Fields, Claude Brief Drafter, Defensive Parser, Claude Agenda Drafter, Agenda Parser, and Notion — Create Project",
        caption: "The pipeline — a 'deal won' webhook through two Claude drafters (brief + agenda), each with a defensive parser, gathering into one Notion project workspace",
      },
      {
        src: "/case-studies/studio-ops/02-normalize-fields.jpg",
        alt: "Normalize Fields node — the webhook payload (deal id, project, client, venue, budget, discovery notes) mapped to a flat, stable schema in the output panel",
        caption: "Normalize Fields — the contract layer: the raw webhook is flattened to stable field names every downstream node reads from",
      },
      {
        src: "/case-studies/studio-ops/03-claude-brief-drafter.jpg",
        alt: "Claude Brief Drafter HTTP node — POST to the Anthropic Messages API with header auth, output showing the structured kickoff brief JSON (summary, objectives, scope) from Haiku 4.5",
        caption: "Claude Brief Drafter — Haiku 4.5 turns raw discovery notes into a structured brief and judges its own confidence",
      },
      {
        src: "/case-studies/studio-ops/04-defensive-parser.jpg",
        alt: "Defensive Parser code node — strips code fences, validates JSON, splits the brief into two blocks each capped at 1900 chars for Notion's limit, and reaches back to Normalize Fields for the deal data",
        caption: "Defensive Parser — code-fence stripping, JSON validation, and block-limit handling so a malformed or oversized response never breaks the write",
      },
      {
        src: "/case-studies/studio-ops/05-agenda-parser.jpg",
        alt: "Agenda Parser code node — parses the agenda JSON, builds the agenda block, and spreads the brief parser's output through so both drafts reach Notion in one item",
        caption: "Agenda Parser — gathers the second agent's output alongside the brief, so both land in one project page",
      },
      {
        src: "/case-studies/studio-ops/06-notion-create-project.jpg",
        alt: "Notion — Create Project node — creates a page in the Projects database with typed properties and the brief plus agenda as page blocks; output shows the created Fable Wine Bar page with its Notion URL",
        caption: "Notion — Create Project — writes the workspace: typed properties plus the brief and agenda in the page body",
      },
      {
        src: "/case-studies/studio-ops/07-project-page-brief-agenda.jpg",
        alt: "Fable Wine Bar Notion page — the drafted brief (timeline, stakeholders, open questions) followed by a tailored 75-minute kickoff agenda with suggested attendees, all specific to the wine bar's heritage shopfront, budget, and open items",
        caption: "The output — Fable Wine Bar's workspace with a tailored brief AND a venue-specific kickoff agenda, both drafted from the discovery notes",
      },
      {
        src: "/case-studies/studio-ops/08-project-page-complete.jpg",
        alt: "Ovenbird Café Notion page — Brief Quality 'Complete', with a full brief: summary, objectives, and scope highlights drawn from the notes (full strip-out, grease trap and exhaust MEP, exposed-brick investigation)",
        caption: "Ovenbird Café — a Complete brief drawn entirely from the notes: strip-out, MEP rough-in, exposed-brick investigation",
      },
      {
        src: "/case-studies/studio-ops/09-projects-table-contrast.jpg",
        alt: "Notion Projects database — three rows with the Brief Quality column showing Needs Review (New restaurant Bondi), Complete (Ovenbird Café), and Complete (Fable Wine Bar)",
        caption: "The flag discriminates — two rich deals land Complete, the thin one lands Needs Review",
      },
      {
        src: "/case-studies/studio-ops/10-needs-review-flag.jpg",
        alt: "New restaurant Bondi Notion page — from a vague 10-minute intro call, the system produced a minimal brief and a long Open Questions list of missing information (client name, site address, budget, timeline, decision-makers) instead of inventing a brief",
        caption: "Needs Review in action — from a 10-minute intro call, the system refuses to invent a brief and lists exactly what's missing for a human to chase",
      },
    ],
  },
  {
    name: "AI Job Search Assistant",
    category: "AI Automation",
    problem:
      "Manually scrolling through LinkedIn, WeWorkRemotely, RemoteOK, and Hacker News is hours of work to surface a few relevant roles — and most listings are a 30-second skim before moving on. Worse, the same job posted across multiple boards turns into duplicate noise.",
    approach:
      "Built a production-grade n8n workflow that aggregates live job listings from 4 RSS sources (WeWorkRemotely, RemoteOK, Jobicy, HN Jobs) in parallel, deduplicates within and across runs by querying my Notion database for already-scored jobs, scores each new role 1–10 against my CV via the Claude API (Haiku 4.5), drafts a personalised cover letter for the top matches, filters by score, and writes each strong match into Notion with status, link, and reasoning. Throttled with HTTP batching to respect API rate limits.",
    outcome:
      "Multi-source, self-deduplicating pipeline that runs every morning. About 250 jobs aggregated and filtered down to 10 new ones scored per run at roughly $0.015 per run. Notion-backed memory means the system never re-scores the same job twice — costs stay flat as the database grows. Turns 2+ hours of daily job-hunting noise into a 5-minute morning review of pre-vetted, highest-fit roles with cover letters already drafted.",
    year: "2026",
    status: "Case study",
    href: "#",
    tags: [
      "n8n",
      "Claude API",
      "Notion API",
      "RSS",
      "JavaScript",
      "Rate limiting",
      "Multi-source dedup",
    ],
    screenshots: [
      {
        src: "/case-studies/job-search-assistant/01-workflow-canvas.jpg",
        alt: "n8n workflow canvas showing 4 parallel RSS sources merging into a dedup + Claude scoring pipeline that writes filtered matches to Notion",
        caption: "Production architecture: 4 parallel RSS feeds → dedup against Notion → Claude scores 10 new jobs → top matches stored",
      },
      {
        src: "/case-studies/job-search-assistant/02-claude-api.jpg",
        alt: "HTTP Request node configuration calling Claude API with the system prompt and three Claude responses returned",
        caption: "Claude API call (Haiku 4.5) — system prompt embeds the CV; per-job scoring returns structured JSON",
      },
      {
        src: "/case-studies/job-search-assistant/03-scored-output.jpg",
        alt: "Parsed scoring output table showing three jobs with scores 2, 7, and 3, each with reasoning and cover letter",
        caption: "Parse node output — Claude's JSON extracted into structured fields with score, reasoning, and cover letter",
      },
      {
        src: "/case-studies/job-search-assistant/04-notion-database.jpg",
        alt: "Notion database view showing scored jobs with company, score, reasoning, cover letter, and status columns",
        caption: "Notion 'Scored Jobs' database — every score-7+ match logged automatically with status 'To Apply'",
      },
      {
        src: "/case-studies/job-search-assistant/05-notion-detail.jpg",
        alt: "Notion page for a single scored job showing full cover letter, reasoning, score, and status",
        caption: "Per-job detail view in Notion — ready-to-send cover letter generated against the CV",
      },
    ],
  },
  {
    name: "ouvar® Customer Communications",
    category: "Email Marketing",
    problem:
      "ouvar's customer base needed clear, consistent comms across multiple high-stakes moments: a V1 → V2 product migration that risked confusion and churn, ongoing feature releases that had to land without overwhelming users, and transactional moments where tone mattered. One-template-fits-all email design wasn't going to clear the bar.",
    approach:
      "Designed and built a multi-purpose email campaign system in Klaviyo, with each email type matched to a layout that fit its job. Product launches used a hero + features grid + FAQ structure to address migration anxieties upfront; single-feature releases used a 'what this means for you' benefit-translation pattern with embedded UI screenshots; transactional moments used a stripped-down centre-aligned layout with a single named contact CTA. Maintained brand-system consistency across ouvar standalone and ouvar × MARS co-branded variants.",
    outcome:
      "Three production campaigns shipped: V2 launch announcement with V1 → V2 migration FAQ, MoveMentum single-feature release ('Include zero availability toggle') with embedded UI screenshots and three-column benefit framing, and a post-survey thank-you with restrained transactional warmth. Each email landed in the register its purpose required — promotional energy for launches, restrained warmth for follow-ups — without compromising the brand system.",
    year: "2025–2026",
    status: "Live",
    href: "#",
    tags: ["Klaviyo", "Email marketing", "Campaign design", "Brand systems", "Information architecture", "UX writing"],
    screenshots: [
      {
        src: "/case-studies/ouvar-emails/01-v2-launch.jpg",
        alt: "ouvar V2 launch email — co-branded header with ouvar and MARS logos, hero with laptop dashboard mockup and Login Here CTA, six-feature grid (Multiple Catalogue Order, Detailed Stock Movements, Notification Preferences, Flexible Reports, Faster Bulk Imports, Training Resources), and a V1 → V2 migration FAQ section addressing data retention, login transition, and the new platform URL",
        caption: "V2 launch announcement — co-branded with MARS, hero + features grid + V1 → V2 migration FAQ",
      },
      {
        src: "/case-studies/ouvar-emails/02-movementum-feature.jpg",
        alt: "ouvar MoveMentum feature release email — hero with 'You asked. We delivered.' tagline, single-feature focus on 'Include zero availability toggle', two embedded UI screenshots of the V2 catalogue view, and a three-column 'What this means for you?' benefit grid (Transparency, Forecasting, Control)",
        caption: "MoveMentum feature release — single-feature narrative with embedded UI and benefit-translation framing",
      },
      {
        src: "/case-studies/ouvar-emails/03-survey-thank-you.jpg",
        alt: "ouvar Customer Survey thank-you email — large centred 'Thank you!' headline in brand green, body thanking participants for feedback on the POSM supply chain, a named contact CTA (Brew Hardinge at brew@ouvar.com) for additional feedback, and a clean restrained layout",
        caption: "Customer Survey thank-you — restrained transactional layout with a single named contact CTA",
      },
    ],
  },
  {
    name: "Mountain View Anilao: Guesthouse Landing Page",
    category: "Site",
    problem:
      "A 3 room guesthouse in Mabini, Batangas was listed on Airbnb and took bookings over Facebook Messenger, but had no page of its own that showed why to stay there: a sunrise hike up Mt. Gulugod Baboy and the Anilao reef, both minutes from the gate. Guests also asked the same booking questions over and over in chat.",
    approach:
      "Designed the page as a descent from the summit (525 m) to the reef (30 m below), with an altitude meter on the side that drops as you scroll. A two night itinerary is drawn as an elevation profile from the summit to below the surface, the three rooms each get a photo carousel and a per person price, and the location section uses an illustrated contour map with walking times. Instead of a booking backend, guests fill in a short inquiry builder that writes the owner's booking message, copies it and opens Messenger, so nothing is sent from the page. Built in Next.js 16, React 19, TypeScript and Tailwind CSS 4 as a static page, with a copy check script that keeps the text day neutral because guests can book any day of the week.",
    outcome:
      "A live, static landing page on Vercel that sells the stay (under PHP 900 per person, per night when the room is full) and turns a booking into one pasted message the owner can answer right away. No backend, no running cost, and the owner can swap in new photos without touching the layout.",
    year: "2026",
    status: "Live",
    href: "https://mountain-view-anilao.vercel.app",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Static site", "Editorial design", "Vercel"],
    screenshots: [
      {
        src: "/case-studies/mountain-view-anilao/01-hero.jpg",
        alt: "Mountain View Anilao hero with the headline Sleep between the ridge and the reef, a Mabini, Batangas location chip, Plan your trip and See the rooms buttons, an illustrated green mountain with a summit flag at 525 m, a gold Under PHP 900 badge, contour lines and an altitude meter down the right edge",
        caption: "The hero, the page starts at the summit and an altitude meter on the right tracks the descent as you scroll.",
      },
      {
        src: "/case-studies/mountain-view-anilao/02-trip.jpg",
        alt: "Your trip section headed Summit at sunrise. Reef by ten., with an elevation profile across three days rising to the summit at stop 5 and dipping below sea level at stop 7, above a timed itinerary for Day 1, Day 2 and Day 3",
        caption: "A two night itinerary drawn as an elevation profile, from the summit at sunrise to below the surface by mid morning.",
      },
      {
        src: "/case-studies/mountain-view-anilao/03-rooms.jpg",
        alt: "Rooms section headed A room for every kind of group, three room cards with photo carousels, nightly prices, an under PHP 900 per person chip, bed diagrams and a Check dates button for each room",
        caption: "Three rooms, each with a photo carousel, the per person price and a bed diagram so groups can pick fast.",
      },
      {
        src: "/case-studies/mountain-view-anilao/04-location.jpg",
        alt: "Location section headed Minutes from everything you came for, listing 5 min sunrise hike, 4 min freediving, 2 min coffee and 1 min snacks, beside an illustrated contour map with the guesthouse pin, the trail jump off and the freediving site",
        caption: "Where it is, walking times and an illustrated contour map instead of an embedded map.",
      },
      {
        src: "/case-studies/mountain-view-anilao/05-booking.jpg",
        alt: "Book your stay section in deep ocean blue headed Your trip starts with one message, a form for name, arrival and departure dates, adults, kids and preferred room, beside a live Messenger style preview of the booking message and a Copy message and open Messenger button",
        caption: "The booking builder writes the message, copies it and opens Messenger. Nothing is sent from the page.",
      },
    ],
  },
  {
    name: "Portfolio (this site)",
    category: "Site",
    problem:
      "Most developer portfolios are template-shaped or undersell the work. I wanted one that reads like the way I actually think — clean, opinionated, and honest about how I use AI.",
    approach:
      "Built with Next.js 16, TypeScript, Tailwind, and Framer Motion. Custom theme system with light/dark, scroll-driven animations, marquee tech stack, and a process section that tells the truth about my workflow.",
    outcome:
      "A site that doubles as both a portfolio and a working code sample.",
    year: "2026",
    status: "Live",
    href: "https://github.com/rjbeso-dev/portfolio",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    screenshots: [
      {
        src: "/case-studies/portfolio-site/01-hero.jpg",
        alt: "The portfolio hero — a dark landing page with a sticky nav (About, Experience, Process, Case Studies, Stack, Contact) and an Open to work · 2026 status, a large 'Ralph Javen Beso' wordmark, the tagline 'AI Product Specialist', a short intro about turning messy business problems into working products, and View work / Get in touch buttons",
        caption: "The landing page — clean, opinionated, and built from scratch in Next.js with a custom theme system and scroll-driven motion.",
      },
    ],
  },
];

/**
 * Case studies are grouped into tracks so the AI automation work leads and is
 * not overshadowed by the full-stack build. Order here is the order on the page;
 * the first project of the first track gets the featured treatment. Every
 * project category must map to exactly one track.
 */
export const projectTracks: { label: string; categories: Project["category"][] }[] = [
  { label: "AI Automation & Agents", categories: ["AI Automation"] },
  { label: "Full-Stack & SaaS", categories: ["Full-Stack SaaS", "Full-Stack"] },
  { label: "Design & Brand", categories: ["Email Marketing", "Site"] },
];

export type ProcessStep = {
  title: string;
  description: string;
};

export const process: ProcessStep[] = [
  {
    title: "Understand the problem",
    description:
      "Talk to the people who'll actually use it. Read what already exists. Write down what success looks like in plain language — before any code. Most software fails here.",
  },
  {
    title: "Design the solution",
    description:
      "Sketch the data model first, then the UI. Decide what's in scope and what's deliberately not. Boring, well-understood tech that works beats clever tech that doesn't.",
  },
  {
    title: "Use AI to write code",
    description:
      "AI is a productivity multiplier, not a replacement for engineering judgement. I prompt deliberately, review every line, and rewrite what doesn't fit the design. The architecture and the decisions stay mine.",
  },
  {
    title: "Test & connect parts",
    description:
      "Wire things together early. Click through every flow end-to-end. Find what breaks before users do — then write down the cases worth keeping.",
  },
  {
    title: "Think about edge cases",
    description:
      "What happens with no data? With wrong data? With a slow connection? Who else needs this to work, and how? The product isn't finished until the unhappy paths are.",
  },
];

export const stack = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Prisma",
  "PostgreSQL",
  "n8n",
  "Claude API",
  "OpenAI API",
  "Whisper",
  "Notion API",
  "Klaviyo",
  "Webhooks",
  "Tailwind CSS",
  "Framer Motion",
  "Vite",
  "Docker",
  "Vercel",
  "Railway",
  "Git",
  "GitHub",
  "Figma",
  "Jira",
  "PowerApps",
];

export const stackGroups: { label: string; tools: string[] }[] = [
  {
    label: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion", "Vite"],
  },
  {
    label: "Backend",
    tools: ["Node.js", "Express", "Prisma", "PostgreSQL", "Webhooks"],
  },
  {
    label: "AI & Automation",
    tools: ["n8n", "Claude API", "OpenAI API", "Whisper", "Notion API", "Klaviyo"],
  },
  {
    label: "DevOps",
    tools: ["Docker", "Vercel", "Railway", "Git", "GitHub"],
  },
  {
    label: "Design & PM",
    tools: ["Figma", "Jira"],
  },
];


export const sections = [
  { id: "about", label: "About", number: "01" },
  { id: "experience", label: "Experience", number: "02" },
  { id: "process", label: "Process", number: "03" },
  { id: "projects", label: "Case Studies", number: "04" },
  { id: "stack", label: "Stack", number: "05" },
  { id: "contact", label: "Contact", number: "06" },
] as const;
