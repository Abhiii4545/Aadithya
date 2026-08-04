// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO CONTENT LIVES HERE — edit this file to update copy.
//  Sourced from Aadithya's resume. Anything marked TODO is a guess
//  or placeholder to confirm.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aadithya Ram Durga Moravineni',
  firstName: 'Aadithya',
  shortName: 'Aadithya Moravineni',
  initials: 'A',
  role: 'Full-Stack & AI Developer',
  location: 'India',
  email: 'aadithya.moravineni@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aadithya-ram-durga-moravineni-275b4b34a',
  github: 'https://github.com/Abhiii4545',
  resumeUrl: '/Aadithya_Resume.pdf', // drop your PDF into /public with this name to enable the download button
  available: true,
  tagline:
    'I build autonomous AI systems, AI-security platforms, and full-stack products — from scratch, end to end.',
  heroLead: 'Full-Stack & AI Developer',
  heroHeadline: ['Turning bold ideas', 'into intelligent,', 'shippable software.'],
  heroRotating: ['shippable software.', 'autonomous agents.', 'AI that ships itself.', 'secure systems.'],
  heroSub:
    'I’m Aadithya — a full-stack & AI developer who builds autonomous agents, AI-driven security platforms, and production web apps. From a hand-rolled vector-search engine to an AI that ships its own code, I like taking hard problems all the way to a working product.',
}

export const stats = [
  { value: '10+', label: 'Projects shipped' },
  { value: '1,000+', label: 'DSA problems solved' },
  { value: 'Top 20', label: 'of 3,000+ at Hack with AI' },
  { value: '8.33', label: 'CGPA · B.Tech IT' },
]

// Scrolling marquee strip — tech I work with
export const marquee = [
  'Python', 'React', 'Node.js', 'FastAPI', 'LangChain', 'LLM APIs',
  'Multi-Agent Systems', 'RAG', 'Vision AI', 'Voice AI', 'Firebase',
  'MongoDB', 'PostgreSQL', 'Docker', 'Azure', 'AWS', 'Java', 'C', 'Vite',
  'Tailwind', 'Vercel', 'Git', 'CI/CD',
]

export const about = {
  heading: 'The developer behind the builds',
  paragraphs: [
    'I’m a third-year Information Technology student at KL University and a freelance full-stack & AI developer. I care about one thing above all: taking an idea and driving it to a real, working, deployed product — no shortcuts, no “it works on my machine.”',
    'My range runs from low-level to product: I implemented the HNSW nearest-neighbor algorithm from scratch (98% recall, 6.5× faster than brute force), built an AI software engineer that writes and runs its own code, and shipped Vanguard AI — a security platform that actively hunts real vulnerabilities on live targets.',
    'Alongside client work, I founded Tap N Go, an NFC smart-business-card startup. I’ve solved 1,000+ DSA problems, placed Top 20 of 3,000+ at the Hack with AI hackathon, and led tech events for 3,000+ students.',
  ],
  cards: [
    { k: 'Now', v: 'Freelance Full-Stack & AI Developer · Founder @ Tap N Go' },
    { k: 'Studying', v: 'B.Tech Information Technology, KL University (2028)' },
    { k: 'Focus', v: 'AI agents · Full-stack · Applied security' },
    { k: 'English', v: 'Linguaskill B2 — professional proficiency' },
  ],
}

// Year-by-year journey (heynesh-style timeline)
export const timeline = [
  {
    year: '2023',
    title: 'Foundations & first 500 problems',
    body: 'Went deep on DSA and CS fundamentals in Java, Python and C — building the problem-solving base that everything since has stood on.',
  },
  {
    year: '2024',
    title: 'Freelancing + founding Tap N Go',
    body: 'Started delivering full-stack apps and AI tools for clients end-to-end, and founded Tap N Go — an NFC smart-business-card platform on Firebase serverless infrastructure.',
  },
  {
    year: '2025',
    title: 'Agents, from scratch',
    body: 'Built an autonomous AI Software Engineer — writing code, running terminal commands, browsing, fixing bugs, orchestrating multi-agent workflows with RAG, Vision & Voice AI. Also shipped Vecsearch, an HNSW vector engine with no ANN library.',
  },
  {
    year: '2026',
    title: 'Vanguard AI & the hackathon circuit',
    body: 'Reached the IdeaToImpact finals with Vanguard AI, an autonomous security-engineering platform, and placed Top 20 of 3,000+ at Hack with AI — turning research-grade ideas into products under real time pressure.',
  },
]

// Selected work — numbered project cards
export const projects = [
  {
    id: '01',
    name: 'Vanguard AI — Autonomous Security Engineer',
    kicker: 'Full-Stack · AI · Security',
    description:
      'A full-stack AI security platform that runs real HTTP and deep application scans — security headers, TLS, cookies, CORS, JS-bundle analysis — and actively tests auth & access control, shipping every finding with reproducible proof.',
    detail:
      'FastAPI + React/Vite/Tailwind, integrating Groq (Llama 3.3 70B) for vulnerability explanations, multi-language code fixes and an interactive security assistant. Firebase Auth, PostgreSQL persistence, deployed on Render via IaC. Uncovered real client-exposed credentials and privilege-escalation flaws on live targets.',
    tags: ['FastAPI', 'React', 'Groq · Llama 3.3', 'Firebase', 'PostgreSQL', 'Security'],
    year: '2026',
    link: 'https://vanguard-frontend-ozau.onrender.com',
    linkLabel: 'Live demo',
    image: '/work-vanguard.jpg',
  },
  {
    id: '02',
    name: 'SkillBridge AI — Career Intelligence',
    kicker: 'AI · Full-Stack · Product',
    description:
      'An AI “career operating system” that analyzes your resume, generates personalized roadmaps, matches internships, runs mock interviews and builds your portfolio — everything in one platform.',
    detail:
      'Seven AI engines behind a single resume upload — ATS analysis, roadmap generation, internship matching, JD decoding, mock interviews and portfolio building — aimed at Tier-2 and rural students. React SPA deployed on Vercel.',
    tags: ['React', 'LLM APIs', 'ATS / Resume AI', 'RAG', 'Vercel', 'Product'],
    year: '2026',
    link: 'https://skill-bridgeai-nxtwave.vercel.app/',
    linkLabel: 'Live demo',
    image: '/work-skillbridge.jpg',
  },
  {
    id: '03',
    name: 'AI Software Engineer Agent',
    kicker: 'Autonomous · Multi-Agent · From Scratch',
    description:
      'A fully autonomous AI software engineer that writes code, executes terminal commands, browses the web, fixes its own bugs, plans tasks and manages Docker containers — built entirely from scratch.',
    detail:
      'Implemented collaborating multi-agent workflows (Research, Email, Financial, Coding and Voice agents) with RAG pipelines and Vision AI so agents can reason over documents, images and live web data autonomously.',
    tags: ['Multi-Agent', 'RAG', 'Vision AI', 'Voice AI', 'Docker', 'LLM APIs'],
    year: '2025',
    link: 'https://github.com/Abhiii4545',
    linkLabel: 'GitHub',
    image: '',
  },
  {
    id: '04',
    name: 'Vecsearch — Vector Search Engine',
    kicker: 'HNSW · From Scratch · Systems',
    description:
      'The HNSW approximate-nearest-neighbor algorithm implemented from scratch in Python/NumPy — probabilistic multi-layer graph construction, heuristic neighbor selection and ef-tunable beam search, with no ANN library.',
    detail:
      'Achieved 98% recall@10 while computing 6.7× fewer distances than brute force, validated against exact ground truth with a 12-test suite. Compiled the hot path to a Numba JIT kernel over a CSR graph for a 6.5× throughput gain (~6,000 QPS) at identical recall.',
    tags: ['Python', 'NumPy', 'Numba JIT', 'Algorithms', 'Performance'],
    year: '2025',
    link: 'https://github.com/Abhiii4545/vecsearch',
    linkLabel: 'GitHub',
    image: '',
  },
  {
    id: '05',
    name: 'Tap N Go — NFC Smart Business Cards',
    kicker: 'Startup · Founder · Product',
    description:
      'An NFC-based smart business-card platform replacing paper visiting cards with dynamic digital profiles — customizable client pages with Shopify-based ordering and printing workflows.',
    detail:
      'Architected on Firebase serverless infrastructure to scale to concurrent users with zero additional configuration. Founded and built end-to-end, from product and platform to client onboarding.',
    tags: ['Firebase', 'Serverless', 'Shopify', 'Product', 'NFC'],
    year: '2024',
    link: '',
    linkLabel: '',
    image: '',
  },
]

// "What I do" capability blocks
export const capabilities = [
  {
    title: 'AI Agents & LLM Systems',
    body: 'Autonomous and multi-agent systems, RAG pipelines, tool-use, Vision & Voice AI — architected around LLM APIs, LangChain and solid prompt engineering.',
    items: ['Multi-agent orchestration', 'RAG', 'Vision & Voice AI', 'LangChain'],
  },
  {
    title: 'Full-Stack Web Development',
    body: 'End-to-end products in React, Node.js and FastAPI — from requirement gathering to deployment, with clean handoffs and reliable uptime.',
    items: ['React / Vite', 'Node.js · FastAPI', 'Firebase / MongoDB', 'REST APIs'],
  },
  {
    title: 'Applied Security',
    body: 'Real HTTP & deep application scanning, active auth and access-control testing — every finding backed by reproducible proof, not false-positive noise.',
    items: ['HTTP / TLS / CORS', 'Auth & access control', 'JS-bundle analysis', 'OWASP mindset'],
  },
  {
    title: 'Systems & Performance',
    body: 'Algorithms from first principles and performance engineering — from HNSW graphs and JIT kernels to CI/CD and containerized deployment.',
    items: ['DSA · Algorithms', 'Numba / performance', 'Docker · CI/CD', 'Azure / AWS'],
  },
]

// Grouped skills for the skills section
export const skillGroups = [
  { label: 'Languages', skills: ['Java', 'Python', 'C', 'JavaScript', 'SQL'] },
  { label: 'Web', skills: ['React', 'Node.js', 'FastAPI', 'HTML', 'CSS', 'Tailwind', 'Vite'] },
  { label: 'AI & Agents', skills: ['LLM APIs', 'LangChain', 'Multi-Agent', 'RAG', 'Vision AI', 'Voice AI', 'Prompt Eng.'] },
  { label: 'Data', skills: ['MySQL', 'MongoDB', 'Firebase Firestore', 'PostgreSQL'] },
  { label: 'Cloud & DevOps', skills: ['Azure', 'AWS', 'Docker', 'Vercel', 'Render', 'Git', 'CI/CD'] },
  { label: 'Systems', skills: ['TCP/IP', 'HTTP/HTTPS', 'REST', 'DNS', 'Linux CLI', 'OS concepts'] },
  { label: 'Tools & Testing', skills: ['Postman', 'Selenium', 'Unit Testing', 'Jupyter', 'DevTools'] },
]

export const achievements = [
  {
    title: 'Top 20 — Hack with AI',
    detail: 'Ranked in the top 20 of 700+ teams among 3,000+ participants for AI problem-solving and rapid prototyping.',
  },
  {
    title: 'Finalist — IdeaToImpact (NxtWave)',
    detail: 'Reached the finals building Vanguard AI, an autonomous AI security-engineering platform, under competitive time constraints.',
  },
  {
    title: '1,000+ problems solved',
    detail: 'Across LeetCode and CodeChef — a strong foundation in DSA, algorithms and CS fundamentals.',
  },
  {
    title: 'Led events for 3,000+ students',
    detail: 'Organized and led technical events at KL University tech fests reaching 3,000+ student participants.',
  },
]

export const certifications = [
  { name: 'Azure Fundamentals', issuer: 'Microsoft' },
  { name: 'Generative AI Applications', issuer: 'Coursera' },
  { name: 'Generative AI Foundations', issuer: 'Coursera' },
  { name: 'Generative AI Agents', issuer: 'Coursera' },
  { name: 'Networking Basics (TCP/IP)', issuer: 'Coursera' },
  { name: 'Ansible Automation', issuer: 'Coursera' },
  { name: 'Git & GitHub', issuer: 'Coursera' },
  { name: 'Static Website Development', issuer: 'NxtWave CCBP' },
  { name: 'Responsive Website', issuer: 'NxtWave CCBP' },
]

export const experience = [
  {
    role: 'Freelance Full-Stack & AI Developer',
    org: 'Self-employed',
    period: '2024 — Present',
    points: [
      'Delivered full-stack web apps and AI-integrated tools for clients, owning end-to-end delivery from requirements to deployment.',
      'Built and shipped React + Node.js projects on Vercel with CI/CD pipelines for reliable uptime and smooth handoffs.',
      'Integrated LLM APIs and automation workflows into client projects, cutting manual effort and improving efficiency.',
    ],
  },
  {
    role: 'Founder & Developer',
    org: 'Tap N Go (Startup)',
    period: '2024 — Present',
    points: [
      'Founded and built an NFC-based smart business-card platform replacing paper cards with dynamic digital profiles.',
      'Built customizable client pages with Shopify-based ordering and printing workflows.',
      'Architected on Firebase serverless infrastructure for effortless scaling to concurrent users.',
    ],
  },
]

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Abhiii4545' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aadithya-ram-durga-moravineni-275b4b34a' },
  { label: 'Email', href: 'mailto:aadithya.moravineni@gmail.com' },
]

// ── What I offer (heynesh "What You Get" equivalent) — real, from skills ──
export const services = [
  {
    no: '01',
    title: 'Full-Stack Web Development',
    body: 'End-to-end products in React, Node.js and FastAPI — from requirement gathering to a deployed app with CI/CD, clean handoffs and reliable uptime.',
  },
  {
    no: '02',
    title: 'AI Agents & Automation',
    body: 'Autonomous and multi-agent systems, RAG pipelines, Vision/Voice AI and LLM integrations that cut manual effort and add real intelligence to your product.',
  },
  {
    no: '03',
    title: 'Applied Security Audits',
    body: 'Real HTTP & deep application scans, active auth and access-control testing — every finding shipped with reproducible proof, not false-positive noise.',
  },
  {
    no: '04',
    title: 'Systems & Performance',
    body: 'Algorithms from first principles and performance engineering — from custom data structures and JIT kernels to Dockerized, cloud-deployed services.',
  },
]

// ── Engagement tiers. PLACEHOLDER prices — replace `price` with your rates. ──
export const pricing = [
  {
    name: 'Hourly',
    price: 'On request',
    tagline: 'Consulting, fixes & small tasks',
    features: ['Ad-hoc development', 'Code review & debugging', 'Technical consulting', 'Flexible, no minimum'],
    highlight: false,
    cta: 'Get a quote',
  },
  {
    name: 'Project Build',
    price: 'On request',
    tagline: 'Fixed-scope build, start to ship',
    features: ['Full-stack or AI app', 'Requirements → deployment', 'CI/CD + docs', 'Post-launch support'],
    highlight: true,
    cta: 'Start a project',
  },
  {
    name: 'Retainer',
    price: 'On request',
    tagline: 'Ongoing development & support',
    features: ['Monthly hour bank', 'Priority availability', 'Feature work & maintenance', 'Rolling roadmap'],
    highlight: false,
    cta: 'Let’s talk',
  },
]

export const faq = [
  {
    q: 'What kind of projects do you take on?',
    a: 'Full-stack web apps, AI agents & automation, and security-focused builds — from quick prototypes to end-to-end, deployed products.',
  },
  {
    q: 'Are you available for work right now?',
    a: 'Yes — I’m open to freelance projects and internship opportunities alongside my B.Tech. I’ll always be upfront about timelines around coursework.',
  },
  {
    q: 'What does working with you look like?',
    a: 'Short, transparent iterations: requirements → design → build → testing → deploy with CI/CD → handoff. You’ll see progress continuously, not just at the end.',
  },
  {
    q: 'Which technologies do you work with?',
    a: 'React, Node.js, FastAPI and Python on the core stack, plus LLM/agent tooling (LangChain, RAG, Vision/Voice AI) and cloud (Azure/AWS, Docker, Vercel/Render).',
  },
  {
    q: 'Do you work remotely and across time zones?',
    a: 'Yes — fully remote. I’m based in India (IST) and regularly collaborate asynchronously with people in other time zones.',
  },
  {
    q: 'How do we get started?',
    a: 'Email me or reach out on LinkedIn with a short brief. I’ll come back with scope, a rough timeline and clear next steps.',
  },
]

// ── Testimonials: PLACEHOLDERS. Replace with real client quotes + names,
//    or delete entries — the section hides itself when the array is empty. ──
export const testimonials = [
  {
    quote: 'Add a real quote from a client or teammate here — what you built, how it went, and the impact it had.',
    name: 'Client name',
    role: 'Role, Company',
  },
  {
    quote: 'A second short testimonial goes here. Two or three sentences focused on results and how you work is ideal.',
    name: 'Client name',
    role: 'Role, Company',
  },
  {
    quote: 'One more here. Real names and roles make these far more credible — swap this placeholder when you have them.',
    name: 'Client name',
    role: 'Role, Company',
  },
]
