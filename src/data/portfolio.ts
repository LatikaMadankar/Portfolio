import lexoImage from "@/assets/lexoai.png";
import securityImage from "@/assets/aivulneribility1.png";
import cloudImage from "@/assets/cloudsentinel.png";
import resumeAsset from "@/assets/Latika_Madankar_Resume.pdf";
import tongueTwisterImage from "@/assets/tonguetwister.png";

export const profile = {
  name: "Latika Madankar",
  email: "latika9511@gmail.com",
  githubUsername: "LatikaMadankar",
  github: "https://github.com/LatikaMadankar",
  linkedin: "https://www.linkedin.com/in/latika-madankar-9a51832a0",
  resume: resumeAsset,
  resumeUpdated: "November 2026",
};
export const filters = [
  "All",
  "AI/ML",
  "Full Stack",
  "Cybersecurity",
  "Computer Vision",
  "Developer Tools",
] as const;
export type ProjectFilter = (typeof filters)[number];
export type Project = {
  id: string;
  name: string;
  category: string;
  filters: ProjectFilter[];
  description: string;
  technologies: string[];
  features: string[];
  status: string;
  image?: string;
  visual?: "compiler" | "speech" | "plate";
  imageKind?: "screenshot" | "concept";
  problem: string;
  approach: string;
  architecture: string;
  considerations: string;
  learning: string;
  note?: string;
  github?: string;
  demo?: string;
};
export const projects: Project[] = [
  {
    id: "vulnerability-detector",
    name: "AI-Based Source Code Vulnerability Detector",
    category: "AI × Cybersecurity",
    filters: ["AI/ML", "Cybersecurity", "Developer Tools"],
    description:
      "A hybrid machine-learning and rule-based system to identify potential source code vulnerabilities.",
    technologies: ["Java", "TF-IDF", "SVM", "Security Rules"],
    features: [
      "Source code analysis",
      "ML-based vulnerability classification",
      "Rule-based security checks",
      "Risk scoring",
      "CWE-oriented vulnerability detection",
    ],
    status: "Academic project",
    image: securityImage,
    github: "https://github.com/LatikaMadankar/AI-Based-Source-Code-Vulnerability-Detector",
    problem:
      "Potential security issues can be easy to miss during everyday code review, especially without an additional analysis layer.",
    approach:
      "Combine TF-IDF code representations and SVM classification with explicit security rules rather than relying on a single detection method.",
    architecture:
      "Source code → feature extraction (TF-IDF) → SVM classification + security rules → risk scoring → CWE-oriented findings.",
    considerations:
      "False positives, dataset quality and the context of code snippets matter. Findings should support developer review, not replace it.",
    learning:
      "Focus areas: hybrid ML systems, security patterns and explainable feedback for developer-facing tools.",
    note: "Source code analysis prototype. Findings indicate potential issues and require manual verification.",
  },
  {
    id: "lexo-ai",
    name: "Lexo AI Chatbot",
    category: "AI × Conversational Interface",
    filters: ["AI/ML", "Full Stack"],
    description:
      "A full-stack AI chatbot with formatted responses and chat history, built around a clean conversational interface.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Generative AI API"],
    features: [
      "AI-powered chat interface",
      "Markdown and formatted responses",
      "Code syntax highlighting",
      "Chat history management",
      "Responsive React frontend",
      "REST API backend",
    ],
    status: "Full-stack project",
    image: lexoImage,
    imageKind: "screenshot",
    github: "https://github.com/LatikaMadankar/LexoAI-ChatBot",
    demo: "https://lexoai-chatbot-t03w.onrender.com/",
    problem:
      "The project explores how to make AI conversations readable and accessible in a full-stack web application.",
    approach:
      "Connect a React conversational interface to an Express REST API, a generative AI API and MongoDB.",
    architecture:
      "React interface → Node.js / Express REST API → generative AI API → formatted response; MongoDB supports chat history.",
    considerations:
      "Readable Markdown, code formatting and managing conversation state across the interface and server are the main engineering considerations.",
    learning:
      "Focus areas: MERN integration, asynchronous API requests, conversation state and presenting formatted AI output.",
    note: "Features verified against the public project README. Authentication, streaming and voice interaction are future improvements, not current features.",
  },
  {
    id: "tongue-twister",
    name: "Tongue Twister",
    category: "Full Stack × Speech",
    filters: ["AI/ML", "Full Stack"],
    description:
      "A multilingual tongue-twister app that evaluates pronunciation and tracks challenge progress.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Multilingual tongue twisters",
      "Speech recognition",
      "Pronunciation comparison",
      "Challenge tracking",
      "MongoDB integration",
      "Progress statistics",
    ],
    status: "Full-stack project",
    visual: "speech",
    image: tongueTwisterImage,
    imageKind: "screenshot",
    github: "https://github.com/LatikaMadankar/TongueTwist",
    demo: "https://tonguetwist-d5cb.onrender.com/",
    problem:
      "Pronunciation practice benefits from repeatable challenges and visible progress across attempts.",
    approach:
      "Combine browser speech recognition, multilingual challenges and a persistent progress workflow.",
    architecture:
      "React + Web Speech APIs → Express / Node.js API → MongoDB → progress statistics.",
    considerations:
      "Browser speech support, recognition accuracy and different languages need careful handling.",
    learning: "Focus areas: browser APIs, full-stack data flows and speech-based interaction.",
  },
  {
    id: "cloudsentinel",
    name: "CloudSentinel",
    category: "Cloud Security / AI",
    filters: ["AI/ML", "Cybersecurity", "Full Stack"],
    description:
      "An AI-assisted AWS monitoring dashboard that highlights suspicious activity and prioritizes security risks.",
    technologies: ["React", "TypeScript", "Python", "AWS", "XGBoost"],
    features: [
      "CloudTrail log analysis",
      "Risk scoring",
      "Security alerts",
      "Suspicious activity detection",
      "Security recommendations",
      "Dashboard visualization",
    ],
    status: "Security project",
    image: cloudImage,
    github: "https://github.com/LatikaMadankar/CloudSentinel",
    problem:
      "Cloud event streams can be difficult to review without a clear way to prioritize security signals.",
    approach:
      "Bring CloudTrail activity, ML-assisted risk scoring and security recommendations into a readable dashboard.",
    architecture:
      "CloudTrail logs → Python processing → XGBoost risk scoring → React / TypeScript dashboard.",
    considerations:
      "Noisy event streams and alert prioritization are important considerations; scoring needs context and verification.",
    learning:
      "Focus areas: cloud security telemetry, data-to-interface workflows and risk visualization.",
  },
  {
    id: "ai-compiler",
    name: "AI Compiler",
    category: "AI / Developer Tools",
    filters: ["AI/ML", "Developer Tools", "Full Stack"],
    description:
      "An intelligent coding assistant concept bringing AI analysis and useful suggestions into programming workflows.",
    technologies: ["Java", "React", "APIs", "AI"],
    features: [
      "Code input",
      "Code analysis",
      "Error assistance",
      "AI-powered suggestions",
      "Developer-focused interface",
    ],
    status: "Developer tool concept",
    visual: "compiler",
    github: "https://github.com/LatikaMadankar/AI-compiler",
    problem:
      "Moving between code, errors and external assistance can interrupt a learner’s programming workflow.",
    approach:
      "Design a single developer-focused interface for code input, analysis and AI-assisted error explanations.",
    architecture:
      "React code interface → API requests → Java / AI analysis → feedback and suggestions.",
    considerations:
      "Generated suggestions need review. Safe code handling and useful context are design considerations.",
    learning:
      "Focus areas: developer experience, API integration and practical uses of AI assistance.",
    note: "Concept project; no public deployment is supplied.",
  },
  {
    id: "anpr",
    name: "ANPR System",
    category: "Computer Vision",
    filters: ["Computer Vision", "AI/ML"],
    description:
      "A number plate recognition system that detects vehicle plates and extracts characters from images and video.",
    technologies: ["Python", "OpenCV", "EasyOCR", "Gradio"],
    features: [
      "Number plate detection",
      "OCR-based character recognition",
      "Image and video processing",
      "Skewed / angled plate handling",
      "Plate enhancement",
      "Detection confidence",
    ],
    status: "Computer vision project",
    visual: "plate",
    problem:
      "Vehicle plates can be difficult to read automatically when angle, lighting or image quality varies.",
    approach:
      "Apply image enhancement and plate detection before OCR, then surface recognition confidence.",
    architecture:
      "Image / video input → OpenCV preprocessing → plate detection → EasyOCR recognition → Gradio results.",
    considerations:
      "Skewed plates, motion blur and low contrast are key image-processing considerations.",
    learning:
      "Focus areas: OCR workflows, image enhancement and confidence-aware result presentation.",
  },
];
export const featuredProjectIds = ["vulnerability-detector", "tongue-twister", "lexo-ai"] as const;
export const supportingProjectIds = ["cloudsentinel", "anpr", "ai-compiler"] as const;
export function getFeaturedProjects() {
  return featuredProjectIds.flatMap((id) => projects.filter((project) => project.id === id));
}
export function getSupportingProjects() {
  return supportingProjectIds.flatMap((id) => projects.filter((project) => project.id === id));
}
export const interests = ["Photography", "Badminton", "Cars", "Technology", "Learning new things"];
export const skillGroups = [
  { name: "Programming", icon: "code", items: ["Java", "Python", "JavaScript", "SQL"] },
  { name: "Frontend", icon: "layout", items: ["React.js", "Tailwind CSS", "HTML", "CSS"] },
  { name: "Backend", icon: "server", items: ["Node.js", "Express.js", "REST APIs"] },
  { name: "Databases", icon: "database", items: ["MySQL", "MongoDB", "MongoDB Atlas"] },
  {
    name: "AI / Machine Learning",
    icon: "brain",
    items: [
      "Machine Learning",
      "NLP",
      "Computer Vision",
      "Generative AI",
      "RAG",
      "LangChain",
      "OpenCV",
    ],
  },
  {
    name: "Developer Tools",
    icon: "terminal",
    items: ["Git", "GitHub", "VS Code", "Google Colab", "Streamlit", "Postman / Thunder Client"],
  },
  {
    name: "CS Fundamentals",
    icon: "layers",
    items: ["DSA", "OOP", "DBMS", "Computer Networks", "Operating Systems"],
  },
  {
    name: "Currently Exploring",
    icon: "sparkles",
    items: ["DSA in Java", "Cybersecurity", "System Design", "AI Engineering"],
  },
];
export const journey = [
  {
    year: "2023 — 2027",
    title: "B.Tech Computer Science",
    description: "MIT ADT University. Building a foundation in computer science and engineering.",
  },
  {
    year: "Jul 2024",
    title: "Social Media Member",
    description: "GreeksforGreeks MIT-ADT Student Chapter. Managing social media and content for a student organization.",
  },
  {
    year: "Feb 2026",
    title: "Full-Stack Development",
    description:
      "Building web applications and REST APIs, connecting interfaces with practical backend systems.",
  },
  {
    year: "Nov 2026",
    title: "AI & Machine Learning",
    description:
      "Exploring computer vision, NLP, cybersecurity ML and generative AI through projects.",
  },
];
export const achievements = [
  {
    title: "Google Cloud Arcade",
    description:
      "Completed cloud-based technical challenges and received Google Arcade swags for active participation.",
    year: "Completed challenges",
    icon: "cloud",
  },
  {
    title: "Building Through Challenges",
    description:
      "Hackathon participation and academic projects across AI, security and software development.",
    year: "Ongoing",
    icon: "code",
  },
];
export const certifications = [
  {
    name: "IBM Generative AI Engineering Certificate",
    issuer: "IBM",
    status: "Oct 2026",
  },
  {
    name: "Full Stack Web Development (MERN)",
    issuer: "Apna College",
    status: "Feb 2026",
  },
  {
    name: "Microsoft AI & ML Engineering",
    issuer: "Microsoft",
    status: "Oct 2026",
  },
  {
    name: "Agile Project Management",
    issuer: "Google",
    status: "Oct 2025",
  },
  {
    name: "Data Modeling in Power BI",
    issuer: "Microsoft",
    status: "Apr 2026",
  },
];
export const learning = [
  {
    title: "DSA in Java",
    description: "Solving problems consistently and strengthening problem-solving skills.",
  },
  {
    title: "Advanced Full Stack",
    description: "Building complete applications with modern frontend and backend technologies.",
  },
  {
    title: "AI Engineering",
    description: "Exploring practical AI systems, RAG, NLP and computer vision.",
  },
  {
    title: "Software Engineering",
    description: "Improving code quality, architecture and engineering fundamentals.",
  },
];
export function getFilteredProjects(filter: ProjectFilter) {
  return projects.filter((project) => filter === "All" || project.filters.includes(filter));
}
export function portfolioHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
