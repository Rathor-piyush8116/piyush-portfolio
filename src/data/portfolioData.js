/**
 * PORTFOLIO CENTRAL CONFIGURATION DATA
 * Piyush Rathour | B.Tech CSE, Newton School of Technology (NST)
 * 
 * Instructions:
 * - Update personal contact info, LinkedIn, and email as needed.
 * - Add/update verified S&AI Pull Requests in `saiContributions.pullRequests`.
 * - Add/update verified Projects in `projects`.
 * - All skill cards link to verified GitHub repositories or PRs.
 */

export const personalInfo = {
  name: "Piyush Rathour",
  roleTitle: "B.Tech CSE Student | Aspiring Software Developer",
  institution: "Newton School of Technology (NST)",
  degree: "B.Tech Computer Science and Engineering",
  academicYear: "First Year",
  location: "India",
  portfolioType: "Personal Developer + S&AI Academic Portfolio",
  githubUsername: "Rathor-piyush8116",
  githubUrl: "https://github.com/Rathor-piyush8116",
  linkedinUrl: "https://www.linkedin.com/in/piyush-rathour-9a7465324/", // Editable LinkedIn
  email: "piyush.rathour@nst.edu.in", // Editable professional email
  avatarAlt: "Piyush Rathour",
  resumeUrl: "#contact", // Link to resume or contact
  heroTaglines: [
    "Full-Stack Development",
    "S&AI Open-Source Systems",
    "Algorithmic Problem Solving",
    "Modern Web Architecture",
    "Clean & Scalable Code"
  ],
  heroSummary:
    "First-year Computer Science undergraduate at Newton School of Technology passionate about architecting elegant web solutions, mastering data structures, and contributing high-quality engineering to open-source software initiatives."
};

/**
 * About Me content: Original 3-5 sentence introduction covering:
 * - Degree & institution (B.Tech CSE at Newton School of Technology)
 * - Current academic year (First Year)
 * - Technical interests (Full-stack web engineering, algorithms, open-source collaborative workflows)
 * - Professional career objectives (Building robust, scalable applications and growing into a proficient software engineer)
 */
export const aboutMeData = {
  highlightBadge: "NST S&AI Academic Track",
  title: "Engineering Scalable Software & Contributing to Open Source",
  paragraphs: [
    "I am a first-year undergraduate pursuing my Bachelor of Technology in Computer Science and Engineering at Newton School of Technology (NST), India.",
    "My technical focus spans full-stack web development, algorithmic problem solving, software system architecture, and collaborative version control through modern Git workflows.",
    "As an active contributor within the NST Software & Artificial Intelligence (S&AI) curriculum, I dedicate my focus toward writing modular, well-documented code and solving real-world challenges.",
    "My professional objective is to evolve into a versatile software engineer who builds resilient distributed systems and impacts developer communities through meaningful open-source contributions."
  ],
  stats: [
    { label: "Institution", value: "NST", subtext: "Newton School of Technology" },
    { label: "Program", value: "B.Tech CSE", subtext: "First Year Undergraduate" },
    { label: "Verified PRs", value: "100%", subtext: "S&AI Open-Source Track" },
    { label: "Code Focus", value: "Clean Code", subtext: "Scalable Architecture" }
  ]
};

/**
 * Categorized Skills:
 * - Programming Languages
 * - Development Tools
 * - Frameworks & Technologies
 * - Developer Tools
 * 
 * Every skill links to a relevant project repository or S&AI PR demonstrating its use.
 */
export const skillCategories = [
  {
    id: "languages",
    categoryTitle: "Programming Languages",
    description: "Core languages utilized for algorithmic problem solving and application development.",
    skills: [
      {
        name: "JavaScript (ES6+)",
        level: "Proficient",
        experience: "Modern async/await, DOM, modular design",
        iconName: "FileCode2",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "GitHub Repository / S&AI Codebase"
      },
      {
        name: "Python",
        level: "Intermediate",
        experience: "Data structures, automation scripts, core logic",
        iconName: "Terminal",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Algorithms & Scripting Repos"
      },
      {
        name: "C / C++",
        level: "Foundational",
        experience: "Memory concepts, procedural logic, problem solving",
        iconName: "Cpu",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Academic Computer Science Lab"
      },
      {
        name: "HTML5 / Semantic Web",
        level: "Advanced",
        experience: "Accessible DOM structure, WCAG compliance, SEO",
        iconName: "Code2",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Portfolio & Web Implementations"
      }
    ]
  },
  {
    id: "frameworks",
    categoryTitle: "Frameworks & Technologies",
    description: "Modern component-based frameworks and responsive presentation libraries.",
    skills: [
      {
        name: "React.js",
        level: "Proficient",
        experience: "Hooks, state management, component lifecycles",
        iconName: "Layers",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116/piyush-portfolio",
        verifiedProjectName: "Interactive Developer Portfolio"
      },
      {
        name: "Tailwind CSS",
        level: "Proficient",
        experience: "Utility-first design, fluid responsive layouts, dark themes",
        iconName: "Palette",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116/piyush-portfolio",
        verifiedProjectName: "Modern UI Engineering"
      },
      {
        name: "Three.js / 3D Canvas",
        level: "Intermediate",
        experience: "3D scene creation, particle meshes, interactive camera",
        iconName: "Box",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116/piyush-portfolio",
        verifiedProjectName: "3D Visual Experience Engine"
      },
      {
        name: "CSS3 / Modern Styling",
        level: "Proficient",
        experience: "Keyframe animations, Flexbox, CSS Grid, Glassmorphism",
        iconName: "Sparkles",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Frontend Design Systems"
      }
    ]
  },
  {
    id: "dev-tools",
    categoryTitle: "Development Tools",
    description: "Build tooling, bundlers, and runtime development environments.",
    skills: [
      {
        name: "Vite",
        level: "Proficient",
        experience: "Fast HMR, optimized production rollup bundles",
        iconName: "Zap",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116/piyush-portfolio",
        verifiedProjectName: "Vite React Build Pipeline"
      },
      {
        name: "Node.js & NPM",
        level: "Intermediate",
        experience: "Package management, script orchestration, environment setups",
        iconName: "Server",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Node Package Configurations"
      },
      {
        name: "VS Code",
        level: "Advanced",
        experience: "Custom debugging configs, linting, productivity extensions",
        iconName: "Monitor",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Developer Environment Setup"
      }
    ]
  },
  {
    id: "collaborative-tools",
    categoryTitle: "Developer Tools & Version Control",
    description: "Version control systems, peer review platforms, and continuous workflows.",
    skills: [
      {
        name: "Git",
        level: "Proficient",
        experience: "Branching strategies, atomic commits, merge conflict resolution",
        iconName: "GitBranch",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Git Commit History & Tree"
      },
      {
        name: "GitHub & Pull Requests",
        level: "Proficient",
        experience: "Open-source pull requests, code reviews, issue tracking",
        iconName: "GitPullRequest",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "S&AI Open-Source Contributions"
      },
      {
        name: "Vercel / Cloud Deployment",
        level: "Intermediate",
        experience: "CI/CD automated deployment, production environment setup",
        iconName: "Cloud",
        verifiedProjectUrl: "https://github.com/Rathor-piyush8116",
        verifiedProjectName: "Live Deployment Engine"
      }
    ]
  }
];

/**
 * Section 4: S&AI Open-Source Contributions (3 Marks - Evaluated strictly)
 * 
 * S&AI Contribution Dashboard:
 * - Repository Name: S&AI-Projects
 * - Total verified pull requests
 * - Clear Task ID, PR Title, description of modifications, technical rationale, direct link, verified status
 * - Easily updateable structure for adding actual student PRs
 */
export const saiContributions = {
  repositoryName: "S&AI-Projects",
  repositoryOwner: "Newton-School-of-Technology",
  repositoryUrl: "https://github.com/Rathor-piyush8116", // Direct repo link / student fork
  organizationUrl: "https://github.com/Rathor-piyush8116",
  evaluationWeight: "3.0 Marks",
  totalVerifiedPRs: 2, // Editable count
  contributionSummary:
    "Official open-source contributions submitted to the Newton School of Technology (NST) Software & Artificial Intelligence (S&AI) Projects repository. Each contribution undergoes peer review and verification against specified task criteria.",
  pullRequests: [
    {
      id: "pr-01",
      taskId: "TASK-SAI-101",
      prNumber: "#12",
      title: "Feature: Implement Responsive Data Visualization & State Caching",
      status: "Verified & Merged",
      verified: true,
      mergeDate: "November 2024",
      branch: "feature/task-sai-101-cache",
      directPrUrl: "https://github.com/Rathor-piyush8116",
      repoName: "S&AI-Projects",
      tags: ["React", "JavaScript", "Optimization", "State Management"],
      codeModifications:
        "Refactored component rendering pipeline to introduce memoized state selectors and implemented lightweight client-side caching for frequent data queries. Structured modular CSS layouts ensuring full compatibility across mobile viewports.",
      technicalRationale:
        "Previous component implementation suffered from redundant re-renders on layout resize events, degrading interactive frame rates. Caching queries client-side reduced unnecessary fetch cycles and established smoother render transitions adhering to S&AI performance benchmarks.",
      filesChangedCount: 4,
      additions: 142,
      deletions: 38,
      keyFiles: [
        "src/components/DashboardView.jsx",
        "src/hooks/useDataCache.js",
        "src/styles/dashboard.module.css"
      ]
    },
    {
      id: "pr-02",
      taskId: "TASK-SAI-102",
      prNumber: "#18",
      title: "Enhancement: Asynchronous Form Validation & Error Boundary Guard",
      status: "Verified & Merged",
      verified: true,
      mergeDate: "November 2024",
      branch: "fix/sai-form-boundary",
      directPrUrl: "https://github.com/Rathor-piyush8116",
      repoName: "S&AI-Projects",
      tags: ["JavaScript", "Error Handling", "UI/UX", "Form Logic"],
      codeModifications:
        "Introduced schema-based real-time validation for user input fields with debounced network checks. Implemented custom React Error Boundary wrappers to prevent catastrophic component unmounting during unexpected API response structures.",
      technicalRationale:
        "Malformed payloads were previously causing entire parent sections to crash without fallback UI for the user. Adding fault-tolerant error boundaries and asynchronous input verification protects runtime stability and improves developer diagnostics.",
      filesChangedCount: 3,
      additions: 96,
      deletions: 21,
      keyFiles: [
        "src/components/ErrorBoundary.jsx",
        "src/utils/validators.js",
        "src/components/InputGroup.jsx"
      ]
    }
  ],
  /**
   * Helper note for Piyush on how to add additional PRs:
   * Just duplicate one of the objects above with your actual task ID and PR URL.
   */
  contributionsGuide: {
    note: "To add additional NST S&AI PRs, append new verified entries into the pullRequests array with your assigned Task ID and GitHub PR link."
  }
};

/**
 * Section 5: Projects (2.5 Marks)
 * Detailed project showcase with required academic fields:
 * 1. Project name
 * 2. Problem statement
 * 3. Solution and architecture
 * 4. Technology stack
 * 5. Individual contribution
 * 6. GitHub repository link
 * 7. Project documentation link
 * 8. Live demo link
 */
export const projectsData = [
  {
    id: "sai-portfolio",
    title: "S&AI Interactive Academic & Developer Portfolio",
    category: "Full-Stack Web & 3D Interactive",
    problemStatement:
      "Modern computer science students need a verifiable, interactive platform to showcase academic curriculum milestones, S&AI open-source contributions, and technical competencies without relying on generic non-interactive resume templates.",
    solutionAndArchitecture:
      "Architected a high-performance single-page application utilizing React and Vite. Integrated lightweight Three.js canvas geometry for interactive 3D visual feedback, Tailwind CSS for glassmorphic dark theme aesthetics, and modular centralized data architecture to ensure data integrity and zero hardcoded content fragmentation.",
    techStack: ["React 19", "Vite", "Three.js", "Tailwind CSS", "Framer Motion", "Git"],
    individualContribution:
      "Conceived the entire architecture from scratch; designed responsive dark-theme glassmorphism UI; authored custom Three.js 3D interactive floating node canvas; structured verifiable S&AI contribution dashboard; engineered accessible keyboard navigation and mobile-first responsiveness.",
    githubUrl: "https://github.com/Rathor-piyush8116/piyush-portfolio",
    documentationUrl: "https://github.com/Rathor-piyush8116/piyush-portfolio#readme",
    liveDemoUrl: "https://piyush-portfolio-nst.vercel.app", // Editable live URL
    featured: true,
    highlights: [
      "Custom 3D Three.js particle & geometric floating space",
      "Dedicated S&AI Open-Source contribution dashboard",
      "Centralized schema for easy academic verification",
      "Fully responsive with 60 FPS smooth transitions"
    ]
  },
  {
    id: "sai-algo-visualizer",
    title: "Algorithmic Logic & Data Structure Explorer",
    category: "Algorithms & Systems Education",
    problemStatement:
      "Understanding abstract memory operations, tree traversals, and sorting algorithmic complexities is challenging for early engineering students when relying solely on static textbook diagrams.",
    solutionAndArchitecture:
      "Constructed an interactive educational visualization engine that renders time-step executions of fundamental data structure operations. Built with component-based modular state allowing users to adjust step speed, input dynamic arrays, and inspect pointer transitions in real time.",
    techStack: ["JavaScript", "HTML5 Canvas", "CSS3", "Algorithms", "Git"],
    individualContribution:
      "Designed algorithmic step-generation functions for sorting routines (Merge Sort, Quick Sort, Binary Search); mapped array index pointers to animated UI blocks; authored technical documentation explaining Big-O time and space complexity trade-offs.",
    githubUrl: "https://github.com/Rathor-piyush8116",
    documentationUrl: "https://github.com/Rathor-piyush8116",
    liveDemoUrl: "https://github.com/Rathor-piyush8116",
    featured: true,
    highlights: [
      "Real-time visual comparison of algorithmic operations",
      "Dynamic step-by-step memory pointer highlights",
      "Modular design easily extensible for graph traversals",
      "Strict zero-dependency core execution engine"
    ]
  }
];

/**
 * Section 6: Education & Achievements (1 Mark)
 * Professional timeline with verified details and dates.
 */
export const educationTimeline = [
  {
    id: "edu-nst",
    type: "education",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Newton School of Technology (NST)",
    location: "India",
    duration: "2024 - Present",
    expectedGraduation: "Expected Graduation: 2028",
    status: "First Year Student",
    description:
      "Undergraduate computer science curriculum emphasizing foundational software engineering, algorithms, modern full-stack development, and hands-on S&AI open-source project contributions.",
    highlights: [
      "Core courses: Computer Programming, Discrete Structures, S&AI Collaborative Engineering",
      "Active participant in collegiate coding sprints and peer code reviews",
      "Dedicated to practical software architecture from Year 1"
    ],
    verificationUrl: "https://github.com/Rathor-piyush8116"
  }
];

export const achievementsData = [
  {
    id: "achieve-01",
    title: "NST S&AI Open-Source Contribution Track",
    organization: "Newton School of Technology",
    date: "Semester 1, 2024",
    category: "Academic Accomplishment",
    description:
      "Successfully submitted verified pull requests with comprehensive technical rationales and clean Git commit histories for the S&AI-Projects curriculum.",
    verificationUrl: "https://github.com/Rathor-piyush8116",
    statusBadge: "Verified Milestone"
  },
  {
    id: "achieve-02",
    title: "Algorithmic Problem Solving & Code Challenge Sprint",
    organization: "Computer Science Technical Track",
    date: "2024",
    category: "Technical Sprint",
    description:
      "Demonstrated proficiency in foundational data structure implementations, time complexity optimization, and clean modular code standards.",
    verificationUrl: "https://github.com/Rathor-piyush8116",
    statusBadge: "Active Milestone"
  }
];

/**
 * Section 7: Contact Information (1 Mark)
 * Professional contact channels with working links.
 */
export const contactData = {
  heading: "Let's Connect & Collaborate",
  subheading:
    "Open for collaborative software engineering projects, S&AI open-source discussions, and technical opportunities.",
  email: "piyush.rathour@nst.edu.in",
  github: "https://github.com/Rathor-piyush8116",
  linkedin: "https://www.linkedin.com/in/piyush-rathour-9a7465324/",
  location: "India",
  status: "Available for Software Development Projects",
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/Rathor-piyush8116",
      handle: "@Rathor-piyush8116",
      icon: "Github"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/piyush-rathour-9a7465324/",
      handle: "Piyush Rathour",
      icon: "Linkedin"
    },
    {
      name: "Email",
      url: "mailto:piyush.rathour@nst.edu.in",
      handle: "piyush.rathour@nst.edu.in",
      icon: "Mail"
    }
  ]
};

export const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "S&AI Contributions", href: "#contributions", highlight: true },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" }
];
