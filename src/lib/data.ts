export const personalInfo = {
  name: "Bala Ladalo Daniel",
  title: "Frontend Web & Mobile Engineer",
  description: "I design and ship fast, accessible web & mobile apps with React, Next.js, and React Native. Currently exploring iOS development with Swift/SwiftUI.",
  email: "balaladalo@gmail.com",
  location: "Nigeria",
  availability: "Available for opportunities",
  links: {
    github: "https://github.com/Ladalo-Daniel",
    linkedin: "https://x.com/LadaloDaniel",
    twitter: "https://x.com/LadaloDaniel",
    portfolio: "https://ladalo.vercel.app",
  }
};

export const about = {
  bio: `I'm a Frontend Engineer with 4+ years of experience building modern web and mobile applications. I specialize in React, Next.js, React Native, and TypeScript, with a strong focus on user experience, performance optimization, and accessibility standards (WCAG 2.1 AA).

My expertise spans both web and mobile frontend and full-stack development, with intermediate experience in Node.js/Express.js, real-time features using WebSockets, and modern databases like MongoDB, PostgreSQL and Supabase. I'm also passionate about native mobile development for iOS platform; currently exploring iOS development with Swift/SwiftUI.

I'm product-minded, detail-oriented, and always eager to learn new technologies that can create better user experiences.`,
  communities: [
    "Scrimba Community - Member",
    "The Nigerian Programmers Society - Member",
    "Apple Developers - Active Community Member"
  ]
};

export const skills = {
  frontend: [
    "React 19", "Next.js 14", "TypeScript", "JavaScript ES6+",
    "Tailwind CSS", "shadcn/ui", "Framer Motion", "React Query v5",
    "Zustand", "HTML5", "CSS3", "Responsive Design", "PWA"
  ],
  mobile: [
    "React Native", "Expo", "Mobile UI/UX", "Swift/SwiftUI", "App Store Deployment"
  ],
  backend: [
    "Node.js", "Express.js", "RESTful APIs", "WebSocket", "Real-time Apps"
  ],
  databases: [
    "PostgreSQL", "Supabase", "Firebase", "Appwrite", "MongoDB", "SQLite"
  ],
  tools: [
    "Git/GitHub", "Vercel", "Render", "Jest", "Testing Library",
    "Figma", "Trello", "Discord", "Jira", "Slack", "VS Code", "Android Studio", "Xcode", "Docker"
  ],
  emerging: [
    "iOS Development", "Swift", "Swift UI"
  ]
};

export const experience = [
    {
    title: "Lead Frontend Developer",
    company: "iSubscribe Nigeria",
    // company: "Dailo Group Technologies Limited",
    location: "Remote",
    period: "May 2022 - Present",
    type: "Full-time",
    achievements: [
      "Led the development of the iSubscribe Web & Mobile App from conception to deployment (live on Play Store) for bill payments and digital services in Nigeria.",
      "Directed a small team, ensuring on-time delivery and code quality through code reviews and documentation",
      "Architected reusable components, integrated third-party APIs, and optimized performance for scalability.",
      "Mentored junior developers by providing technical guidance, conducting code reviews, and fostering best practices to improve their skills and productivity."
    ]
  },
  {
    title: "Frontend Web & Mobile Developer",
    company: "HuiosPay Finance Limited",
    location: "Hybrid/Abuja-Nigeria",
    period: "Feb 2023 - Present",
    type: "Full-time",
    achievements: [
      "Developed and maintained Treeps Mobile App (React Native, live on Google Play and Apple App Store) enabling seamless travel booking and management.",
      "Built and deployed Payslate Web and Payslate Payment Gateway Platforms using Next.js and React, improving payment processing efficiency. Implementing responsive UI components with React 19 and TypeScript",
      "Collaborated with backend engineers and designers to deliver responsive, high-performance products. Optimizing performance and reducing bundle size by 45% through code splitting",
      "Integrated APIs, optimized app speed, and implemented CI/CD pipelines for faster deployments."
    ]
  },
  {
    title: "Frontend Developer",
    company: "Classmigo Online Limited",
    location: "Remote",
    period: "Oct 2024 - July 2025",
    type: "Contract",
    achievements: [
      "Designed and developed the Classmigo Web platform, supporting education management and online learning for primary and secondary schools in Nigeria and the UK",
      "Delivered clean, maintainable code and collaborated with clients to align features with business needs.",
      "Implemented state management with Redux and handled backend integrations with REST APIs.",
      "Improved Core Web Vitals scores by 40% across all pages"
    ]
  },
  {
    title: "Frontend Developer",
    company: "SolidAck Limited",
    location: "Remote",
    period: "Jan 2023 - Feb 2025",
    type: "Freelance",
    achievements: [
      "Developed the frontend of SolidAck, a cooperative management app, providing user-friendly interfaces for member management, loan processing, investment tracking, and savings.",
      "Implemented dynamic forms and dashboards for efficient onboarding, loan applications, approvals, and repayment tracking with real-time updates.",
      "Built interactive investment and savings modules to simplify data visualization and user interaction.",
      "Collaborated with stakeholders to ensure the UI met cooperative-specific needs, prioritizing usability and accessibility."
    ]
  },
];

export const projects = [
  {
    name: "isubscribe",
    description: "One of the leading web and mobile platforms for seamless bill payments and mobile top-ups in Nigeria.",
    image: "/projects/isubscribe.png",
    tech: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
    impact: "Processing 1000+ monthly transactions with 99.9% uptime",
    link: "https://isubscribe.ng",
    github: "https://github.com/Ladalo-Daniel"
  },
  {
    name: "Payslate",
    description: "Payslate is a product of Huiospay Limited , which gives users the ability to easily access payments for services by different organizations, while making the process of auditing and account reconciliation easy.",
    image: "/projects/lawstack-open.png",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    impact: "Streamlined case management for 100+ legal professionals",
    link: "https://open.lawstack.me",
    github: "https://github.com/Ladalo-Daniel"
  },
  {
    name: "LawStack",
    description: "A comprehensive legal case management platform for law firms and legal professionals.",
    image: "/projects/lawstack-open.png",
    tech: ["React 19", "TypeScript", "Tailwind CSS"],
    impact: "Streamlined case management for 100+ legal professionals",
    link: "https://lawstack.me",
    github: "https://github.com/Ladalo-Daniel"
  },
  {
    name: "Classmigo",
    description: "Classmigo is an innovative online learning platform that's changing the way students learn in primary and secondary schools around the world.",
    image: "/projects/nebulus.png",
    tech: ["Next.js", "TypeScript", "React Native", "Tailwind CSS"],
    impact: "5TB+ data stored and synchronized",
    link: "https://classmigo.com/",
    github: "https://github.com/Ladalo-Daniel"
  },
  {
    name: "Naijaschools Portal",
    description: "Educational platform connecting students with schools and learning resources.",
    image: "/projects/naijaschools.png",
    tech: ["React", "TypeScript", "Django REST", "PostgreSQL"],
    impact: "Served 10,000+ students across Nigeria",
    link: "https://naijaschools.vercel.app",
    github: ""
  },
  {
    name: "Pear Consulting",
    description: "Pear Consulting is a premier HR consulting firm dedicated to transforming workplaces by providing expert human resources solutions.",
    image: "/projects/pear.png",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    impact: "1000+ active users with real-time updates",
    link: "https://pearx.africa/",
    github: "https://github.com/Ladalo-Daniel"
  },
];

export const certifications = [
  {
    title: "Software Engineering Program",
    institution: "ALX Africa (Holberton Schools)",
    year: "2024",
    description: "Comprehensive software engineering program covering frontend, backend, algorithms, data structures, and system design",
    skills: ['Linux', 'C', 'React', "HTML", "CSS", "UI/UX", 'Datadog', 'DSA'],
    url: 'https://drive.google.com/file/d/1pS1ziVzcw3L4E8j-W82ZiFVuf8HXpYPb/view?usp=sharing'
  },
  {
    title: "The Ultimate React Course 2025: React, Next.js, Redux & More",
    institution: "Udemy - By Jonas Schmedtmann.",
    year: "2023",
    description: "I Mastered modern React from beginner to advanced! Next.js, Context API, React Query, Redux, Tailwind, advanced patterns.",
    skills: ['React', 'Next.js', 'Redux', 'JavaScript', 'CSS', 'Tailwind CSS'],
    url: 'https://www.udemy.com/course/the-ultimate-react-course/learn/lecture/43783626?start=0'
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
    title: "Swift/SwiftUI Programming",
    institution: "Swift Getting Started - Swift by Sundell",
    year: "2025",
    description: "Swift programming fundamentals and app development",
    skills: ['Swift', 'SwiftUI', 'Xcode'],
    url: 'https://www.swift.org/getting-started/swiftui/'
  }
];

export const education = {
  degree: "Bsc. Computer Science",
  institution: "National Open University of Nigeria",
  period: "2022 - 2026",
  description: ""
};