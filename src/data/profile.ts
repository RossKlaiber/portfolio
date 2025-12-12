export type Profile = {
  name: string
  headline: string
  location: string
  email: string
  phone?: string
  website: string
  summary: string
  avatarUrl?: string
}

export type Link = {
  label: string
  href: string
}

export type ExperienceItem = {
  company: string
  title: string
  location?: string
  start: string
  end: string
  highlights: string[]
}

export type EducationItem = {
  school: string
  degree: string
  location?: string
  start: string
  end: string
  highlights?: string[]
}

export type SkillGroup = {
  label: string
  items: string[]
}

export type ProjectLinkSet = {
  github?: string
  live?: string
  demo?: string
  writeup?: string
}

export type ProjectScreenshot = {
  src: string
  alt: string
}

export type Project = {
  slug: string
  title: string
  oneLiner: string
  description: string
  role?: string
  timeline?: string
  whatIBuilt: string[]
  challenges: string[]
  techStack: string[]
  links: ProjectLinkSet
  screenshots?: ProjectScreenshot[]
  featured?: boolean
}

export const profile: Profile = {
  name: "Ross Klaiber",
  headline:
    "CS @ Georgia Tech (AI • Cybersecurity & Privacy • Public Policy) — Product-minded builder.",
  location: "Atlanta, GA",
  email: "rklaiber3@gatech.edu",
  phone: "508-648-8760",
  // TODO: replace with your real domain once you buy it (e.g., https://rossklaiber.com)
  website: "https://github.com/rossklaiber",
  summary:
    "I’m a Computer Science student at Georgia Tech with a 4.0 GPA, focused on building products that are both user-centered and technically rigorous. I’ve led Agile teams on mobile app projects, and I do research at the intersection of privacy policy, requirements engineering, and compliance—turning complex stakeholder needs into clear, shippable work.",
  // TODO: drop a headshot in /public and update this path (or delete this field)
  avatarUrl: "/avatar.jpg",
}

export const links: Link[] = [
  { label: "Email", href: "mailto:rklaiber3@gatech.edu" },
  { label: "GitHub", href: "https://github.com/rossklaiber" },
  { label: "LinkedIn", href: "https://linkedin.com/in/rossklaiber" },
  // If you place your PDF in /public as `Ross_Klaiber_Resume.pdf`, this will work as-is.
  // Many templates prefer `public/resume.pdf`—either is fine as long as the link matches.
  { label: "Resume (PDF)", href: "/Ross_Klaiber_Resume.pdf" },
]

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: [
      "Java",
      "Python",
      "Swift",
      "C",
      "SQL (MySQL & SQLite)",
      "JavaScript",
      "HTML/CSS",
      "R",
      "Assembly",
    ],
  },
  {
    label: "Frameworks & Libraries",
    items: ["React", "Node.js", "Django", "TensorFlow", "PyTorch"],
  },
  {
    label: "Developer Tools",
    items: ["Git", "Docker", "Google Cloud Platform", "Excel", "PowerPoint"],
  },
  {
    label: "Relevant Coursework",
    items: [
      "Privacy Policy and Law",
      "Theory of AI",
      "Data Structures and Algorithms",
      "Psychology of Cybersecurity",
    ],
  },
  {
    label: "Spoken Languages",
    items: ["English", "Functional Spanish"],
  },
]

export const education: EducationItem[] = [
  {
    school: "Georgia Institute of Technology",
    degree:
      "B.S. in Computer Science (Minor in Business) — Concentrations: AI; Cybersecurity & Privacy; Public Policy",
    location: "Atlanta, GA",
    start: "2023",
    end: "May 2027 (Expected)",
    highlights: ["GPA: 4.0"],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: "Georgia Tech Research Operations and Infrastructure",
    title: "Product Manager — Georgia Tech App",
    location: "Atlanta, GA",
    start: "Dec 2025",
    end: "Present",
    highlights: [
      "Leading student engineers and designers using Agile to build the official Georgia Tech app for 60K+ users",
      "Translating stakeholder requirements into a prioritized roadmap, user stories, and clear engineering tickets",
      "Conducting user interviews, surveys, and prototype tests to define MVP scope and prioritize high-impact features",
    ],
  },
  {
    company: "SafeInsights Research Hub",
    title: "Privacy Policy Research Assistant",
    location: "Atlanta, GA",
    start: "Aug 2025",
    end: "Present",
    highlights: [
      "Extracting software requirements from data sharing agreements (DSAs) to ensure software compliance",
      "Designing enhanced guidelines for DSAs, reducing millions of dollars in lawyer fees for researchers",
      "Conducting literature reviews on requirements engineering and regulatory compliance frameworks",
      "Designing prompt engineering methods to increase LLM efficacy for extracting software requirements",
      "Authoring an IEEE International Requirements Engineering Conference research paper",
    ],
  },
  {
    company: "GT Enterprise Innovation Institute",
    title: "Cyber Compliance Analyst",
    location: "Atlanta, GA",
    start: "Jan 2025",
    end: "Present",
    highlights: [
      "Assisting Defense Industrial Base organizations with meeting Cybersecurity Maturity Model Certification (CMMC) requirements",
      "Designing frameworks to detect, mitigate, and recover from cyber threats targeting essential DoD classified data",
      "Applying CMMC Level 1 requirements in mock-assessments of anonymized Georgia companies",
      "CMMC Certified Professional certification projected by 2026",
    ],
  },
]

export const projects: Project[] = [
  {
    slug: "reverie",
    title: "Reverie",
    oneLiner:
      "Award-winning dream logging app with science-backed analysis and a clean iOS experience.",
    description:
      "Reverie is a dream logging app built for Georgia Tech iOS Club. I helped lead the Dream Analysis workstream to extract meaningful insights grounded in dream science, and we won Best App and Best Design when presented to an audience of 1,000+ people.",
    role: "Senior Developer",
    timeline: "Jul 2025 – Nov 2025",
    whatIBuilt: [
      "Led Dream Analysis subgroup of 8 developers to turn dream science into app features",
      "Designed the dream-insight experience to surface patterns and useful reflections",
      "Helped onboard and train new recruits as a guest speaker for iOS Club",
    ],
    challenges: [
      "Turning qualitative dream content into repeatable, science-aligned insights",
      "Keeping the analysis experience helpful without feeling “over-automated”",
    ],
    techStack: ["Swift", "Apple Foundation Model", "Firebase", "Git"],
    links: {
      // TODO: link to the specific repo/demo if public
      github: "https://github.com/rossklaiber",
    },
    featured: true,
  },
  {
    slug: "rescuesnake",
    title: "RescueSnake",
    oneLiner:
      "Search-and-rescue snake robot prototype led with Agile—higher simulated success vs. conventional methods.",
    description:
      "RescueSnake is a multidisciplinary project exploring snake-robot concepts for post-disaster search and rescue. As Product Manager, I led planning and execution with Agile workflows, coordinated CAD prototyping, and helped secure funding for builds and simulations.",
    role: "Product Manager",
    timeline: "Aug 2024 – May 2025",
    whatIBuilt: [
      "Led a multidisciplinary team using Agile methodology to address search-and-rescue constraints after disasters",
      "Coordinated CAD prototyping and iteration cycles across the team",
      "Secured $500 in funding for prototyping and simulations",
    ],
    challenges: [
      "Balancing ambitious mechanical goals with student-team time constraints",
      "Keeping requirements and scope aligned across hardware and software workstreams",
    ],
    techStack: ["AutoCAD", "Jira", "Trello"],
    links: {
      // TODO: add a repo, demo video, or writeup if available
    },
    featured: true,
  },
  {
    slug: "nomad",
    title: "Nomad",
    oneLiner:
      "Road trip planning app design with award-winning UX and an AI itinerary chatbot.",
    description:
      "Nomad is a road trip planning application designed for Georgia Tech iOS Club. I owned the end-to-end product design, ran user research, and built an AI chatbot prototype integrating OpenAI + Mapbox + Yelp to generate itineraries.",
    role: "Senior Designer",
    timeline: "Aug 2024 – Dec 2024",
    whatIBuilt: [
      "Designed low- and high-fidelity wireframes for 20+ screens",
      "Orchestrated a large-scale user survey to capture use-cases and product feedback",
      "Built an AI chatbot prototype using OpenAI, Mapbox, and Yelp APIs to suggest road trip itineraries",
    ],
    challenges: [
      "Designing a planning flow that stays flexible without overwhelming users",
      "Integrating multiple data sources (maps/places) into coherent itineraries",
    ],
    techStack: ["Figma", "SwiftUI", "Swift", "Photoshop", "OpenAI API", "Mapbox", "Yelp API"],
    links: {
      // TODO: add a repo or demo link if you have one
    },
  },
]
