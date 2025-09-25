export const personalInfo = {
  name: "Bala Mathias",
  title: "Senior Fullstack Engineer",
  description: "I design and ship fast, accessible web & mobile apps with React, Next.js, and Django. Currently exploring Solana blockchain development.",
  email: "matiecodes@gmail.com",
  location: "Nigeria",
  availability: "Available for opportunities",
  links: {
    github: "https://github.com/balamathias",
    linkedin: "https://linkedin.com/in/balamathias-285b90274",
    twitter: "https://twitter.com/matiecodes",
    portfolio: "https://matiecodes.vercel.app",
  }
};

export const about = {
  bio: `I'm a Senior Fullstack Engineer with 5+ years of experience building modern web and mobile applications. I specialize in React, Next.js, and TypeScript, with a strong focus on user experience, performance optimization, and accessibility standards (WCAG 2.1 AA).

My expertise spans both frontend and full-stack development, with experience in Django/DRF APIs, real-time features using Django Channels, and modern databases like PostgreSQL and Supabase. I'm also passionate about mobile development with React Native and currently exploring blockchain development on Solana.

I'm product-minded, detail-oriented, and always eager to learn new technologies that can create better user experiences.`,
  communities: [
    "Millennium Campus Network - Campus Director",
    "The Bridge Fellowship - Member",
    "Solana Developers - Active Community Member"
  ]
};

export const skills = {
  frontend: [
    "React 19", "Next.js 14", "TypeScript", "JavaScript ES6+",
    "Tailwind CSS", "shadcn/ui", "Framer Motion", "React Query v5",
    "Zustand", "HTML5", "CSS3", "Responsive Design", "PWA"
  ],
  mobile: [
    "React Native", "Expo", "Mobile UI/UX", "App Store Deployment"
  ],
  backend: [
    "Python", "Django", "Django REST Framework", "Django Channels",
    "Node.js", "Express.js", "RESTful APIs", "WebSocket", "Real-time Apps"
  ],
  databases: [
    "PostgreSQL", "Supabase", "Firebase", "Appwrite", "MongoDB", "SQLite"
  ],
  tools: [
    "Git/GitHub", "Vercel", "Render", "Jest", "Testing Library",
    "Figma", "Trello", "Discord", "VS Code", "Docker"
  ],
  emerging: [
    "Solana Blockchain", "web3.js", "Rust (Basics)", "Web3 Development"
  ]
};

export const experience = [
  {
    title: "Frontend Developer",
    company: "LawStack",
    location: "Remote",
    period: "Sep 2024 - Present",
    type: "Contract",
    achievements: [
      "Leading frontend development for a comprehensive legal case management platform",
      "Implementing responsive UI components with React 19 and TypeScript",
      "Optimizing performance and reducing bundle size by 45% through code splitting"
    ]
  },
  {
    title: "Full Stack Developer",
    company: "Dayilo",
    location: "Remote",
    period: "May 2024 - Aug 2024",
    type: "Contract",
    achievements: [
      "Built a full-stack VTU (Virtual Top-Up) platform serving 400+ users",
      "Developed real-time transaction processing with Django Channels",
      "Implemented secure payment integrations and user authentication"
    ]
  },
  {
    title: "Frontend Developer",
    company: "Naijaschools",
    location: "Abuja, Nigeria",
    period: "Oct 2023 - Apr 2024",
    type: "Contract",
    achievements: [
      "Reduced JavaScript shipped per route by 56% through optimization",
      "Built responsive educational platform components with React and TypeScript",
      "Improved Core Web Vitals scores by 40% across all pages"
    ]
  },
  {
    title: "Full Stack Developer",
    company: "isubscribe",
    location: "Remote",
    period: "Dec 2022 - Sep 2023",
    type: "Contract",
    achievements: [
      "Developed subscription management platform with Django and React",
      "Implemented automated billing system processing 1000+ transactions monthly",
      "Built responsive dashboard with real-time analytics and reporting"
    ]
  }
];

export const projects = [
  {
    name: "Open LawStack",
    description: "A lightweight comprehensive legal case management platform for law firms and legal professionals.",
    image: "/projects/lawstack-open.png",
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL"],
    impact: "Streamlined case management for 100+ legal professionals",
    link: "https://open.lawstack.me",
    github: "https://github.com/balamathias/lawstack"
  },
  {
    name: "isubscribe",
    description: "Subscription management platform with automated billing and customer management.",
    image: "/projects/isubscribe.png",
    tech: ["Django", "React", "PostgreSQL", "Stripe API"],
    impact: "Processing 1000+ monthly transactions with 99.9% uptime",
    link: "https://isubscribe.ng",
    github: "https://github.com/balamathias/isubscribe"
  },
  {
    name: "LawStack",
    description: "A comprehensive legal case management platform for law firms and legal professionals.",
    image: "/projects/lawstack-open.png",
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL"],
    impact: "Streamlined case management for 100+ legal professionals",
    link: "https://lawstack.me",
    github: "https://github.com/balamathias/lawstack_fe"
  },
  {
    name: "Nebulus",
    description: "A Decentralized Nostr relay filtering and aggregation app powered by AI with lightning and Solana payments.",
    image: "/projects/nebulus.png",
    tech: ["Next.js", "Node.js", "Google LLM"],
    impact: "Filtered and Summarized 100000+ relays for individuals",
    link: "https://nebulus.vercel.app",
    github: "https://github.com/balamathias/agentic-mini-apps"
  },
  {
    name: "Culinara",
    description: "A modern recipe sharing platform with social features and meal planning.",
    image: "/projects/culinara.png",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    impact: "10,000+ recipes shared by 500+ active users",
    link: "https://culinara-web.vercel.app",
    github: "https://github.com/balamathias/culinara"
  },
  {
    name: "Naijaschools Portal",
    description: "Educational platform connecting students with schools and learning resources.",
    image: "/projects/naijaschools.png",
    tech: ["React", "TypeScript", "Django REST", "PostgreSQL"],
    impact: "Served 10,000+ students across Nigeria",
    link: "https://naijaschools.vercel.app",
    github: "https://github.com/balamathias/naijaschools"
  },
  {
    name: "Yichelo",
    description: "Real-time chat application with file sharing and group messaging features.",
    image: "/projects/yichelo.png",
    tech: ["React Native", "Django Channels", "WebSocket", "PostgreSQL"],
    impact: "1000+ active users with real-time messaging",
    link: "https://yichelo.vercel.app",
    github: "https://github.com/balamathias/yichelo"
  },
];

export const certifications = [
  {
    title: "Software Engineering Program",
    institution: "ALX (Holberton Schools)",
    year: "2023",
    description: "Comprehensive software engineering program covering algorithms, data structures, and system design",
    skills: ['Linux', 'C', 'Rust', 'Datadog', 'DSA'],
    url: 'https://drive.google.com/file/d/1VqaA0ehn2HMC1xH_xzT4SIoMcfLeRX65/view?usp=sharing'
  },
  {
    title: "Django for Everybody Specialization",
    institution: "University of Michigan (Coursera)",
    year: "2022",
    description: "Complete Django web development course including database design and deployment",
    skills: ['Django', 'Python', 'REST APIs', 'PostgreSQL'],
    url: 'https://www.coursera.org/learn/django-for-everybody'
  },
  {
    title: "React Developer Certification",
    institution: "Scrimba/FreeCodeCamp",
    year: "2022",
    description: "Advanced React concepts, hooks, context API, and modern development patterns",
    skills: ['React', 'JavaScript', 'CSS', 'APIs'],
    url: 'https://scrimba.com/learn/react'
  },
  {
    title: "Python for Everybody",
    institution: "University of Michigan (Coursera)",
    year: "2021",
    description: "Python programming fundamentals and data structures",
    skills: ['Python', 'Data Structures', 'Algorithms'],
    url: 'https://www.coursera.org/learn/python-for-everybody'
  }
];

export const education = {
  degree: "Software Engineering",
  institution: "ALX (Holberton Schools)",
  period: "2022 - 2023",
  description: "Intensive software engineering program with focus on full-stack web development, algorithms, and system design"
};