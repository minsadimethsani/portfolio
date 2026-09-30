export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  category: "Mobile" | "AI & ML" | "Web";
  tags: string[];
  image: string;
  featured?: boolean;
  status: "Completed" | "Ongoing" | "Prototype";
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    icon: string;
    description?: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description?: string;
  badge?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  badge?: string;
  responsibilities: string[];
}

export interface ReferenceItem {
  name: string;
  title: string;
  institution: string;
  email: string;
  phone: string;
}

export interface ServiceItem {
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export const personalInfo = {
  name: "Minsadi Methsani Peiris",
  heroName: "Minsadi Methsani",
  shortName: "Minsadi",
  role: "Full Stack Developer",
  subRole: "Next.js • React • Node.js • Python • Mobile & Applied AI",
  university: "Rajarata University of Sri Lanka",
  location: "Nugegoda, Sri Lanka",
  phone: "+94 70 233 4112",
  email: "mmethsani@gmail.com",
  linkedin: "https://www.linkedin.com/in/minsadimethsani",
  github: "https://github.com/minsadimethsani",
  portfolioUrl: "https://portfolio-mu-black-82.vercel.app/",
  availability: "Available for Software Engineering Roles",
  summary:
    "Full-Stack Software Engineer with hands-on experience building production web applications, cross-platform mobile solutions, and applied deep learning models. Proficient in Next.js, React, Node.js, and Python, with a strong foundation in cloud deployment, database architecture, and technical problem-solving.",
};

export const experienceList: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Codezela Technologies",
    period: "April 2026 – Present",
    badge: "Current Role",
    responsibilities: [
      "Collaborating with cross-functional teams to design, develop, and deploy scalable software solutions and mobile applications.",
      "Utilizing modern frontend and backend technologies (Next.js, React, Node.js) to optimize application performance and build intuitive user interfaces.",
      "Participating in code reviews, debugging complex technical issues, and applying system design best practices to ensure high code quality.",
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    degree: "BSc. in Information Technology",
    institution: "Rajarata University of Sri Lanka",
    period: "2022 – 2026",
    badge: "Graduate",
    description:
      "Graduated with coursework and practical projects spanning Software Engineering, Database Systems, Web Development, Machine Learning, and Quality Assurance.",
  },
  {
    degree: "Certificate in Java Application Development using JavaSE",
    institution: "University of Colombo School of Computing (UCSC)",
    period: "Jan 2025 – Jun 2025",
    badge: "Certified",
    description:
      "Gained practical mastery in core Java OOP principles, exception handling, multithreading, and GUI design. Developed small-scale production applications.",
  },
  {
    degree: "Corporate Level Qualification",
    institution: "Institute of Chartered Accountants of Sri Lanka (CA Sri Lanka)",
    period: "2022 – 2024",
    badge: "Finance & Governance",
    description:
      "Qualified up to Corporate Level with command over financial reporting, advanced auditing, taxation, and corporate governance. Merges tech with strategic business analysis.",
  },
];

export const referencesList: ReferenceItem[] = [
  {
    name: "Ms. W.B.P.N. Herath",
    title: "Lecturer",
    institution: "RUSL, Faculty of Applied Sciences",
    email: "piyumi@as.rjt.ac.lk",
    phone: "+94 77 588 7509",
  },
  {
    name: "Ms. T.M.O.K.K. Bandara",
    title: "Assistant Lecturer",
    institution: "RUSL, Faculty of Management Studies",
    email: "ovadinibandara1998@gmail.com",
    phone: "+94 76 259 8025",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Multi-paradigm languages for systems, web, and data analysis",
    skills: [
      { name: "Java", level: "Proficient", icon: "Coffee", description: "JavaSE, OOP, Multithreading, Enterprise" },
      { name: "Python", level: "Proficient", icon: "Terminal", description: "Model pipelines, AI/ML, Scripting" },
      { name: "TypeScript", level: "Proficient", icon: "Code", description: "Type-safe Next.js & React development" },
      { name: "JavaScript", level: "Expert", icon: "Code2", description: "ES6+, Async, Node.js runtime" },
      { name: "C & C++", level: "Intermediate", icon: "Cpu", description: "Algorithms, memory management, OOP" },
      { name: "SQL", level: "Proficient", icon: "Database", description: "Complex joins, indexing, query optimization" },
    ],
  },
  {
    title: "Frontend & Mobile",
    description: "Modern declarative frameworks for responsive web and native mobile apps",
    skills: [
      { name: "Next.js", level: "Expert", icon: "Sparkles", description: "App Router, SSR, Server Components" },
      { name: "React.js", level: "Expert", icon: "Component", description: "Hooks, state management, custom UI" },
      { name: "React Native", level: "Proficient", icon: "Smartphone", description: "Cross-platform iOS & Android mobile apps" },
      { name: "Flutter", level: "Intermediate", icon: "Layers", description: "Dart, widget trees, expressive mobile UI" },
      { name: "Tailwind CSS", level: "Expert", icon: "Palette", description: "Modern utility-first styling systems" },
      { name: "HTML5 & CSS3", level: "Expert", icon: "Layout", description: "Responsive layouts, animations, semantics" },
    ],
  },
  {
    title: "Backend & Cloud Databases",
    description: "Scalable server architectures, APIs, and cloud databases",
    skills: [
      { name: "Node.js", level: "Proficient", icon: "Server", description: "Event-driven runtime & backend microservices" },
      { name: "Express.js", level: "Proficient", icon: "Network", description: "RESTful API design and middleware" },
      { name: "PostgreSQL", level: "Proficient", icon: "Database", description: "Relational database schema & relations" },
      { name: "Firebase / Firestore", level: "Proficient", icon: "Cloud", description: "Realtime data, Auth, Cloud Functions" },
      { name: "MySQL", level: "Proficient", icon: "Database", description: "Relational database administration" },
      { name: "Vercel", level: "Expert", icon: "Zap", description: "CI/CD serverless cloud deployment" },
    ],
  },
  {
    title: "Machine Learning & Computer Vision",
    description: "Deep learning models, CNN classifiers, and data analysis pipelines",
    skills: [
      { name: "TensorFlow", level: "Proficient", icon: "Brain", description: "Deep learning model design & training" },
      { name: "Keras", level: "Proficient", icon: "Boxes", description: "Rapid neural network prototyping" },
      { name: "Computer Vision (CNNs)", level: "Proficient", icon: "Scan", description: "Convolutional image classification" },
      { name: "OpenCV", level: "Intermediate", icon: "Eye", description: "Image filtering, preprocessing & transforms" },
      { name: "Pandas & NumPy", level: "Proficient", icon: "BarChart3", description: "Feature engineering, dataset cleaning" },
    ],
  },
  {
    title: "Security & Developer Tools",
    description: "Version control, API testing, UI prototyping, and security utilities",
    skills: [
      { name: "Git & GitHub", level: "Expert", icon: "GitBranch", description: "Version control, PRs, collaborative workflows" },
      { name: "Postman", level: "Proficient", icon: "Send", description: "API endpoint testing, mocking & collections" },
      { name: "Figma", level: "Proficient", icon: "Figma", description: "Interactive wireframing & UX prototyping" },
      { name: "Wireshark & Nmap", level: "Intermediate", icon: "Shield", description: "Network packet analysis & port auditing" },
      { name: "Metasploit & Kali Linux", level: "Intermediate", icon: "TerminalSquare", description: "Vulnerability analysis & cybersecurity" },
    ],
  },
];

export const servicesList: ServiceItem[] = [
  {
    title: "Full-Stack Web Development",
    icon: "Globe",
    description: "Designing and deploying production-grade web applications utilizing Next.js, React, Node.js, and PostgreSQL/Firebase.",
    features: [
      "Next.js App Router & React server components",
      "Robust RESTful API design with Node.js & Express",
      "Relational & NoSQL database schemas (PostgreSQL, Firebase)",
      "Automated CI/CD deployment pipelines on Vercel",
    ],
  },
  {
    title: "Cross-Platform Mobile Development",
    icon: "Smartphone",
    description: "Building responsive, high-performance mobile applications with React Native, Android Studio, and offline persistence.",
    features: [
      "Native Android development with Java / Kotlin",
      "Cross-platform applications using React Native & Flutter",
      "Offline-first mobile storage with SQLite",
      "Figma-to-code pixel-perfect UI implementations",
    ],
  },
  {
    title: "Applied AI & Computer Vision",
    icon: "Brain",
    description: "Developing and integrating intelligent Convolutional Neural Networks (CNNs) and predictive algorithms into mobile & web platforms.",
    features: [
      "Real-time image classification and object recognition",
      "TensorFlow & Keras model training with Google Colab",
      "On-device mobile inference (TensorFlow Lite)",
      "Predictive Artificial Neural Networks (ANN) for analytics",
    ],
  },
];

export const projectsList: Project[] = [
  {
    id: "snake-id-app",
    title: "Real-Time Snake Identification App",
    slug: "snake-id",
    tagline: "Mobile image recognition system for real-time snake species identification and emergency first aid.",
    description:
      "Designed and developed an Android application for real-time snake identification using a Convolutional Neural Network (CNN) deep learning model. Assists users, rural health workers, and wildlife rescuers to identify snake species from camera snapshots, providing instant venom status and hospital contacts.",
    category: "Mobile",
    tags: ["Android Studio", "Google Colab", "Keras", "TensorFlow", "Figma"],
    image: "/snake.jpeg",
    featured: true,
    status: "Ongoing",
    caseStudyUrl: "/projects/snake-id",
    highlights: [
      "Real-time deep learning classification trained with TensorFlow & Keras",
      "Prototyped user interface and experience flows in Figma",
      "Species encyclopedia detailing toxicity, habitats, and medical first aid",
      "Emergency dialer for nearby hospital antivenom centers and wildlife rescue",
    ],
  },
  {
    id: "nayora-ecommerce",
    title: "Nayora Clothing E-Commerce Platform",
    slug: "nayora-clothing-ecommerce",
    tagline: "Full-stack e-commerce web platform featuring user authentication, product catalogs, and cart checkout.",
    description:
      "Designed and developed a production full-stack web application for an e-commerce fashion boutique. Features secure user authentication, interactive product filtering, real-time Firestore database synchronization, and a seamless shopping cart checkout experience.",
    category: "Web",
    tags: ["Next.js", "Firebase / Firestore", "Vercel", "Tailwind CSS"],
    image: "/agri-shop.jpg",
    featured: true,
    status: "Completed",
    liveUrl: "https://e-commerce-platform-for-nayora-clot.vercel.app/",
    highlights: [
      "Full-stack Next.js deployment live on Vercel with instant page loads",
      "Firebase Authentication and real-time Firestore product inventory",
      "Responsive shopping bag state management with item quantity modifiers",
      "Product showcase with dynamic category filtering and high-res previews",
    ],
  },
  {
    id: "care-pro-mobile",
    title: "Care Pro Mobile Application",
    slug: "care-pro",
    tagline: "Caregiver booking and appointment coordination mobile app with offline SQLite persistence.",
    description:
      "A cross-platform mobile application that facilitates seamless connection between users and nearby verified caregivers, enabling efficient caregiver booking, appointment coordination, and profile verification.",
    category: "Mobile",
    tags: ["React Native", "SQLite", "Figma", "UI/UX"],
    image: "/care-pro.jpg",
    featured: true,
    status: "Completed",
    highlights: [
      "Search, filter, and review verified caregivers and nurses nearby",
      "Offline-first appointment schedule synchronization using local SQLite",
      "Designed high-fidelity interactive user flows and components in Figma",
      "Intuitive booking flow tailored for senior accessibility and ease of use",
    ],
  },
  {
    id: "job-board-platform",
    title: "IT Industry Job Board Web App",
    slug: "it-job-board-platform",
    tagline: "Full-stack web application for discovering and publishing IT software industry careers.",
    description:
      "Designed and developed a full-stack web application for posting and finding jobs related to the IT industry. Implements relational database schema with PostgreSQL for applicant tracking, role listings, and recruiter submissions.",
    category: "Web",
    tags: ["Next.js", "PostgreSQL", "Vercel", "TypeScript"],
    image: "/student-ann.jpg",
    featured: true,
    status: "Completed",
    highlights: [
      "Full-stack Next.js with server actions and TypeScript safety",
      "Relational PostgreSQL database for job postings and candidate profiles",
      "Category and tech stack filtering (Frontend, Backend, DevOps, AI)",
      "Recruiter portal for managing applicant submissions and role statuses",
    ],
  },
  {
    id: "student-prediction-ann",
    title: "Student Academic Result Predictor",
    slug: "student-result-ann",
    tagline: "Artificial Neural Network model forecasting student performance to identify at-risk students early.",
    description:
      "Developed an Artificial Neural Network (ANN) predictive model analyzing student academic behavior, attendance, and assignment metrics to forecast examination results and enable early interventions.",
    category: "AI & ML",
    tags: ["TensorFlow", "Keras", "Pandas", "Google Colab", "ANN"],
    image: "/student-ann.jpg",
    featured: false,
    status: "Completed",
    highlights: [
      "Multi-layer Artificial Neural Network trained on academic behavioral datasets",
      "Early warning classification identifying students at risk of underperforming",
      "Comprehensive data preprocessing and correlation matrices with Pandas & NumPy",
      "Developed and evaluated across training epochs in Google Colab",
    ],
  },
];
