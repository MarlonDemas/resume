// Single source of truth for all CV/portfolio content.
// Edit this file to update both the portfolio and recruiter CV simultaneously.

export const person = {
  name: "Marlon Demas",
  role: "Senior Full-Stack Engineer",
  location: "Cape Town, SA",
  timezone: "GMT+2",
  email: "demasmarlon@gmail.com",
  github: "github.com/marlondemas",
  githubUrl: "https://github.com/marlondemas",
  linkedin: "linkedin.com/in/marlondemas",
  linkedinUrl: "https://linkedin.com/in/marlondemas",
};

export const stack = {
  Frontend: ["Angular", "Vue 3", "React", "React Native", "Expo", "Skia", "Ionic", "Capacitor", "NgRx", "Zustand", "TanStack Query", "Tailwind", "SASS"],
  Backend: [".NET", "NestJS", "Node", "Express", "Java / Vert.x", "Laravel", "PostgreSQL", "Firebase", "REST", "GraphQL"],
  Blockchain: ["Solidity", "Web3", "NFT contracts"],
  Infrastructure: ["Docker", "Azure", "GCP", "Firebase", "CI/CD", "Microservices"],
  Testing: ["Jest", "Puppeteer", "Mockito", "Selenium"],
  Tooling: ["Git", "Figma", "Jira", "Xcode", "Android Studio"],
};

export const philosophy = [
  {
    n: "01",
    title: "Understand before solving.",
    desc: "Most failed projects solved the wrong problem confidently. I'd rather spend a week understanding than a quarter rebuilding.",
  },
  {
    n: "02",
    title: "Break it down to the real issue.",
    desc: "The brief is rarely the problem. The work is finding out what's actually blocking the user or the business.",
  },
  {
    n: "03",
    title: "Build what matters.",
    desc: "Technical correctness is table stakes. I'd rather build the thing users feel the benefit of than the thing that's clever.",
  },
  {
    n: "04",
    title: "Ask the awkward questions.",
    desc: "If a decision feels off, I say so before the code gets written. Going along quietly tends to cost far more later.",
  },
  {
    n: "05",
    title: "Push back with reasons.",
    desc: "Strong opinions, loosely held, and only when I can name the trade-off. If I can't offer an alternative, I hold off until I can.",
  },
  {
    n: "06",
    title: "Ship, then own it.",
    desc: "Code only counts once it's in production. After launch I stick around for the bugs and keep iterating on the metrics.",
  },
];

export const work = [
  {
    id: "raptor",
    client: "Raptor Technologies",
    role: "Software Engineer · Platform",
    year: "2024 — 2026",
    via: "via Specno",
    tag: "Platform / SaaS",
    problem: "Scale a school-safety platform across 60,000+ schools and 55 countries while keeping shared microservices stable for multiple product teams.",
    contribution: "Platform engineering on shared services. Cross-team systems, technical direction, code review across squads.",
    stack: ["Vue 3", ".NET", "Docker", "Azure", "Microservices"],
    featured: true,
  },
  {
    id: "iq",
    client: "Tiger Trucks",
    role: "Senior Full-Stack Engineer",
    year: "2026 — Present",
    via: "via Specno",
    tag: "Insurtech / Quoting",
    problem: "Truck-damage quoting platform for assessors, insurers and repair shops. Quotes needed real manufacturer part prices, and the feature to supply them was stuck mid-build in an inherited system.",
    contribution: "Shipped the pricing pipeline that maps manufacturer parts to catalogue parts and prices live quotes, across four codebases. Fixed data-integrity problems found on the way. Brought in short-term for one feature, then kept on.",
    stack: ["Laravel", "Livewire", "NestJS", "Angular", "PostgreSQL", "GCP"],
    featured: false,
  },
  {
    id: "mirai",
    client: "Mirai",
    role: "Lead Software Engineer",
    year: "2024 — 2025",
    via: "via Specno",
    tag: "Mobile / AI",
    problem: "Build a goal-setting and habit-tracking app that actually feels rewarding to use, with AI-assisted goal breakdowns and animated progress.",
    contribution: "Led mobile build end-to-end. AI goal suggestions, Skia-driven progress visuals, subscription billing, offline-first state.",
    stack: ["React Native", "Expo", "Skia", "Firebase", "OpenAI"],
    featured: false,
  },
  {
    id: "momint",
    client: "Momint",
    role: "Senior Full-Stack Engineer",
    year: "2023 — 2024",
    via: undefined,
    tag: "Web3 / Fintech",
    problem: "Make fractional solar-panel investment feel as straightforward as buying a normal product, while everything underneath runs on smart contracts.",
    contribution: "Started on frontend (NFT minting, wallet UX, energy-returns dashboard), then became backend lead and main MongoDB developer. Wrote Solidity contracts and rebuilt the payment flow so users could buy several NFTs in one payment instead of one at a time.",
    stack: ["Angular", "Ionic", "NestJS", "MongoDB", "Solidity", "Web3"],
    featured: false,
  },
  {
    id: "sba",
    client: "SBA Reading",
    role: "Lead Fullstack Developer",
    year: "2022 — 2023",
    via: undefined,
    tag: "EdTech / PWA",
    problem: "Children's reading PWA in three South African languages, with a coloring-book layer. Accessibility-first and low-bandwidth-friendly.",
    contribution: "Architecture, state design, offline behavior, multilingual content pipeline.",
    stack: ["Angular", "NgRx", "Firebase", "PWA"],
    featured: false,
  },
  {
    id: "andthis",
    client: "Old Mutual ANDTHIS",
    role: "Frontend Developer",
    year: "2021 — 2022",
    via: undefined,
    tag: "Consumer / Hybrid",
    problem: "Bring a mall shopping experience into a hybrid app for a major financial services brand.",
    contribution: "Frontend across the consumer app: flows, state, performance work on lower-end Android.",
    stack: ["Angular", "NgRx", "Ionic", "Capacitor"],
    featured: false,
  },
];

export const experience = [
  {
    role: "Software Engineer",
    org: "Specno — An Innovation Agency",
    where: "Cape Town, SA",
    when: "Nov 2021 — Present",
    bullets: [
      "Lead and contribute on flagship client projects: Raptor, Tiger Trucks, Mirai, Momint, SBA Reading, ANDTHIS.",
      "Code review and standards across squads. Mentor junior engineers.",
      "Cross-functional with design, product and QA, from sprint planning to release.",
    ],
  },
  {
    role: "Lead Frontend Developer",
    org: "Adept ICT",
    where: "Stellenbosch, SA",
    when: "Mar 2019 — Nov 2021",
    bullets: [
      "Led migration of internal dashboards from legacy Vaadin to Vue 2 + Composition API.",
      "Built client-facing dashboards on Vue, SASS, Bootstrap; backend touches in Java/Vert.x.",
      "Co-organised VueConfSA with Shailen Naidoo (cancelled due to COVID).",
    ],
  },
  {
    role: "Frontend Developer (concurrent)",
    org: "Longbeard",
    where: "Remote · Rome, IT",
    when: "Mar 2021 — Oct 2021",
    bullets: [
      "International client websites on React, Gatsby, GraphQL, WordPress.",
      "Investigation and resolution of complex frontend bugs across the portfolio.",
    ],
  },
];

export const testimonials = [
  {
    quote: "Marlon excels in delivering high-quality work and committing fully to tasks. His strong problem-solving skills and ability to generate advanced scalable solutions significantly contributed to Momint's success.",
    from: "CTO, Momint",
  },
  {
    quote: "The clients were very impressed with the work, saying the team was working hard, delivering well, and doing a great job.",
    from: "Product Owner, Specno · Trulyt",
  },
  {
    quote: "The client was incredibly happy with the product. The team went far above expectations, and the app looked, felt, and functioned well.",
    from: "Product Owner, Specno · iSolveRisk",
  },
  {
    quote: "Marlon went above and beyond supporting the client and product owner, helping bring Mirai back to a level of quality the team could be proud of.",
    from: "Product Owner, Specno · Mirai",
  },
  {
    quote: "Marlon stepped up on technical assessments and brought valuable insights.",
    from: "Senior Developer, Specno",
  },
  {
    quote: "The service provided was high quality, and we were happy with the results.",
    from: "Founder, Mirai",
  },
];
