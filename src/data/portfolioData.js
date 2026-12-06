/**
 * PORTFOLIO DATA CONFIGURATION — DIVYANSHI CHOUHAN
 * Central configuration file for all personal details, skills, projects,
 * experience, education, and credentials.
 * 
 * Strict Truthfulness Guarantee:
 * - Only verified and user-supplied information is populated.
 * - No fabricated statistics, project URLs, or achievements.
 * - Credential and project links are strictly as provided.
 */

export const personalInfo = {
  fullName: "Divyanshi Chouhan",
  firstName: "Divyanshi",
  lastName: "Chouhan",
  initials: "DC",
  role: "B.Tech CSE Student",
  degree: "B.Tech in Computer Science & Engineering",
  college: "Sushila Devi Bansal College of Technology",
  currentYear: "Third year",
  expectedGraduation: "2028",
  location: "Indore, Madhya Pradesh, India",
  email: "Divyashichouhan199@gmail.com",
  statusBadge: "Building Projects & Improving Skills",
  
  socialLinks: {
    github: "https://github.com/stonewap",
    linkedin: "https://www.linkedin.com/in/divyanshi-chouhan-140591335",
    resume: "https://1drv.ms/b/c/4849fe4dd3132d83/IQARW-WIlvBoTox4I0rlwi_iAZZ71IAlf7rjZs_kv9Dr_Nw?e=KjlvpZ",
  },

  hero: {
    greeting: "HEY, I’M DIVYANSHI CHOUHAN",
    headlineStatic: "I BUILD DIGITAL EXPERIENCES.",
    cyclingWords: [
      "Creative Websites.",
      "Useful Web Applications.",
      "Practical Software Projects."
    ],
    supportingText: "B.Tech Computer Science and Engineering student at Sushila Devi Bansal College of Technology, exploring frontend development, Python, SQL, data structures and algorithms, and practical software projects.",
    ctaPrimary: "Explore My Work",
    ctaSecondary: "Let’s Connect",
    ctaResume: "Download Resume",
  },

  about: {
    sectionHeading: "A LITTLE ABOUT ME",
    subheading: "Curious Developer & Engineering Student",
    introText: "I’m Divyanshi Chouhan, a third-year B.Tech Computer Science and Engineering student at Sushila Devi Bansal College of Technology in Indore, Madhya Pradesh. I enjoy building practical digital experiences and working on projects that combine web development, programming, databases, and interactive functionality. I’m continuously developing my skills through hands-on projects, technical learning, and professional experiences.",
    highlights: [
      {
        title: "Computer Science Engineering",
        description: "Pursuing core foundational computer science, software engineering principles, and systems architecture.",
        tag: "Core Academic"
      },
      {
        title: "Frontend Development",
        description: "Crafting responsive, clean user interfaces and interactive web components with modern web standards.",
        tag: "UI Engineering"
      },
      {
        title: "Python & SQL",
        description: "Writing clean application logic, data handling, and structured database queries for reliable storage.",
        tag: "Backend & Data"
      },
      {
        title: "Data Structures and Algorithms",
        description: "Deepening analytical problem-solving and algorithmic thinking using Python for optimized execution.",
        tag: "Problem Solving"
      },
      {
        title: "Practical Project Development",
        description: "Building functional software applications addressing real user flows and clean code architecture.",
        tag: "Implementation"
      }
    ]
  }
};

export const skillsData = [
  {
    category: "Web / Frontend",
    description: "Creating responsive, accessible, and interactive user interfaces.",
    skills: [
      { name: "HTML", description: "Semantic markup, accessibility, modern standards", icon: "Code2" },
      { name: "CSS", description: "Layouts, responsive styling, Flexbox & CSS Grid", icon: "Palette" },
      { name: "JavaScript", description: "ES6+, DOM manipulation, asynchronous programming", icon: "FileCode2" },
      { name: "React.js", description: "Component-based architecture, state management, hooks", icon: "Layers" }
    ]
  },
  {
    category: "Programming",
    description: "Core programming and logical scripting for versatile development.",
    skills: [
      { name: "Python", description: "Object-oriented programming, scripting, backend logic", icon: "Terminal" }
    ]
  },
  {
    category: "Database",
    description: "Relational data modeling and structured query execution.",
    skills: [
      { name: "SQL", description: "Database schemas, relational queries, structured storage", icon: "Database" }
    ]
  },
  {
    category: "Problem Solving",
    description: "Algorithmic thinking and data organization for computational efficiency.",
    skills: [
      { name: "Data Structures & Algorithms (DSA)", description: "Core data structures, algorithm design and analysis with Python", icon: "Cpu" }
    ]
  }
];

export const projectsData = [
  {
    id: "dairy-management",
    title: "Dairy Products Management System",
    category: "Software & Database",
    tagline: "Product records and inventory data management",
    description: "Developed a system to manage dairy products and maintain product records using Python and an SQL database.",
    technologies: ["Python", "SQL"],
    features: [
      "Product record management",
      "Database operations",
      "Organized data storage"
    ],
    githubUrl: "https://github.com/Stonewap/Dairy_product_management-Syastem",
    demoUrl: null, // No live demo URL provided
    notice: "Configured strictly according to user specifications. Backend database and Python application records.",
    colorTheme: {
      gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      accent: "#2563EB"
    }
  },
  {
    id: "proxispeak",
    title: "ProxiSpeak",
    category: "Web Application",
    tagline: "Location-aware audio discovery application",
    description: "Developed a location-based audio application that allows users to discover and play audio when they enter a specified geographical range.",
    contribution: "Frontend development and audio functionality",
    technologies: [
      "HTML5",
      "React.js",
      "JavaScript",
      "Geolocation API",
      "Web Audio API",
      "Tailwind CSS",
      "REST APIs"
    ],
    features: [
      "Geolocation-based audio discovery",
      "Geographical range detection",
      "Audio file display",
      "Audio playback"
    ],
    githubUrl: "https://github.com/Stonewap/-proxispeak",
    demoUrl: null,
    notice: "Developed frontend interface and audio functionality. Built with modern web geolocation & audio APIs.",
    colorTheme: {
      gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      accent: "#7C3AED"
    }
  },
  {
    id: "lodge-booking",
    title: "Lodge Booking Management System",
    category: "Web Application",
    tagline: "Simplified lodging exploration & booking interface",
    description: "Developed a web-based application to simplify lodge booking and help users explore lodging options and manage booking information.",
    technologies: ["HTML5", "CSS", "Tailwind CSS", "JavaScript"],
    features: [
      "Lodge listings",
      "Booking management",
      "Organized user interface"
    ],
    githubUrl: "https://github.com/Stonewap/Online-lodge-booking-website",
    demoUrl: null,
    notice: "Responsive web interface for exploring accommodation listings and managing booking records.",
    colorTheme: {
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      accent: "#059669"
    }
  }
];

export const experienceData = [
  {
    id: "infotact-internship",
    role: "Frontend Developer Intern",
    company: "Infotact Technology",
    period: "October 2026 – January 2027",
    status: "Active / Planned Role",
    workArea: "Frontend Creation",
    description: "Engaging in frontend creation, implementing responsive layouts and modern interactive components for web applications.",
    type: "Internship"
  }
];

export const educationData = [
  {
    id: "sushila-devi-bansal-btech",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Sushila Devi Bansal College of Technology",
    currentYear: "Third year",
    location: "Indore, Madhya Pradesh, India",
    period: "Expected 2028",
    status: "In Progress",
    description: "Focusing on fundamental computer science disciplines including data structures, algorithms, databases, object-oriented programming, and modern software development practices."
  }
];

export const certificationsData = [
  {
    id: "cert-1",
    name: "The Basics of Google Cloud Compute – Infrastructure Modernization",
    type: "Google Cloud Skill Badge",
    issuer: "Google Cloud",
    category: "Cloud",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-2",
    name: "GitHub Foundations",
    type: "Certification",
    issuer: "GitHub",
    category: "Development",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-3",
    name: "Google Developers – AI-powered Travel App Solution",
    type: "Google Developers Badge",
    issuer: "Google Developers",
    category: "AI",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-4",
    name: "Kaggle 5-Day Agentic AI Workshop by Google",
    type: "Workshop Completion",
    issuer: "Kaggle",
    category: "AI",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-5",
    name: "Microsoft AI Skills Navigator",
    type: "Skill Achievement",
    issuer: "Microsoft",
    category: "AI",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-6",
    name: "Smart India Hackathon (SIH) Participant",
    type: "Participation Achievement",
    issuer: "Smart India Hackathon",
    category: "Workshops & Participation",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-7",
    name: "Google Workshop Participant",
    type: "Workshop",
    issuer: "Google",
    category: "Workshops & Participation",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-8",
    name: "ECSoC 2026",
    type: "Certificate of Participation",
    issuer: "ECSoC",
    category: "Workshops & Participation",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-9",
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    type: "Professional Certification",
    issuer: "Oracle",
    category: "Cloud",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-10",
    name: "Google AI Essentials",
    type: "Course Completion",
    issuer: "Google",
    category: "AI",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-11",
    name: "Introduction to IoT and Digital Transformation",
    type: "Course Certificate",
    issuer: "Technical Learning Provider",
    category: "Development",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-12",
    name: "Introduction to Internet of Things (IoT)",
    type: "Course Certificate",
    issuer: "Technical Learning Provider",
    category: "Development",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-13",
    name: "TCS iON Career Edge – Young Professional",
    type: "Professional Readiness Certificate",
    issuer: "TCS iON",
    category: "Professional Skills",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  },
  {
    id: "cert-14",
    name: "Introduction & Intermediate Git",
    type: "Technical Course Completion",
    issuer: "Development Education Provider",
    category: "Development",
    issueDate: null,
    credentialId: null,
    verificationUrl: null
  }
];

export const navigationLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" }
];
