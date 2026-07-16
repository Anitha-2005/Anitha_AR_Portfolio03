export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: "Web Development" | "AI & Machine Learning" | "All";
  github?: string;
  live?: string;
  image: string; // We'll use beautiful geometric CSS pattern or Unsplash placeholders
}

export interface Skill {
  name: string;
  level: number; // percentage (e.g. 90)
  category: "Programming" | "Frontend" | "Backend" | "Database" | "AI & ML" | "Tools";
}

export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  type: "internship" | "academic" | "achievement";
  bullets: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  details: string;
  iconType: "award" | "certificate" | "paper" | "code" | "zap";
}

export const PERSONAL_INFO = {
  name: "Anitha AR",
  title: "Software Developer & AI Enthusiast",
  roles: [
    "Software Developer",
    "AI Enthusiast",
    "Machine Learning Engineer",
    "Web Developer"
  ],
  introduction: "Motivated Computer Science and Engineering student with deep interest in Web Development, Data Science, and Machine Learning. Eager to build premium visual interfaces and robust predictive models.",
  aboutDetailed: "I am a Computer Science and Engineering undergraduate student at Nandha Engineering College in Erode, Tamil Nadu. With an academic track record of 8.955 CGPA, I combine strong theoretical foundations with intensive practical internships. My expertise spans building sleek responsive frontends using React and modern JavaScript, to creating machine learning models for deep learning classifications. I am highly driven by solving complex problems, writing beautiful clean code, and contributing to innovative tech solutions.",
  email: "anithaar111205@gmail.com",
  phone: "8610002159",
  location: "Perundurai, Erode, Tamil Nadu, India",
  github: "https://github.com/Anitha-2005",
  linkedin: "https://www.linkedin.com/in/anitha-ar-868b642a2/",
  cgpa: "8.955 CGPA",
  college: "Nandha Engineering College, Erode"
};

export const STATS = [
  { label: "Projects Completed", value: 5, target: 5, suffix: "" },
  { label: "Elite Certifications", value: 4, target: 4, suffix: "+" },
  { label: "Professional Internships", value: 2, target: 2, suffix: "" },
  { label: "Core Skills Learned", value: 12, target: 12, suffix: "+" }
];

export const PROJECTS: Project[] = [
  {
    id: "doctor-booking",
    title: "Online Doctor Appointment Booking System",
    description: "Developed an online doctor appointment booking system that enables patients to schedule appointments and manage healthcare consultations efficiently with a clean, patient-centric interactive calendar UI.",
    tags: ["React", "HTML5", "CSS3", "JavaScript", "Netlify"],
    category: "Web Development",
    live: "https://srisai-hospital.netlify.app/",
    github: "https://github.com/Anitha-2005",
    image: "https://images.unsplash.com/photo-1538108176447-280586497d96?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "diabetic-retinopathy",
    title: "Automated Diabetic Retinopathy Detection",
    description: "Developed a deep learning-based system to detect diabetic retinopathy from retinal fundus images for early disease diagnosis, achieving highly sensitive predictive classifications.",
    tags: ["Python", "Deep Learning", "TensorFlow", "Computer Vision"],
    category: "AI & Machine Learning",
    github: "https://github.com/Anitha-2005",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "email-spam",
    title: "Email Spam Detection System",
    description: "Developed a machine learning-based email spam detection system to classify emails as spam or non-spam. Presented a research paper on email spam detection using deep learning techniques at STESI-2026.",
    tags: ["Python", "Deep Learning", "NLP", "Scikit-Learn"],
    category: "AI & Machine Learning",
    github: "https://github.com/Anitha-2005",
    image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "portfolio",
    title: "Interactive Personal Portfolio",
    description: "Designed and developed this highly interactive personal portfolio website with custom neon glow glassmorphism effects to showcase my skills, projects, certifications, and achievements.",
    tags: ["React", "Tailwind CSS", "Motion", "Vite", "TypeScript"],
    category: "Web Development",
    live: "https://ais-dev-uxpliehkwsi6sgmvtpanp6-343714546157.asia-southeast1.run.app",
    github: "https://github.com/Anitha-2005",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "electricity-calculator",
    title: "Electricity Bill Calculator",
    description: "Developed a fully client-side utility bill calculator to compute electricity charges instantly based on power consumption units and localized tariff slab rates.",
    tags: ["HTML5", "CSS3", "JavaScript", "Algorithms"],
    category: "Web Development",
    github: "https://github.com/Anitha-2005",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
  }
];

export const SKILLS: Skill[] = [
  // Programming Languages
  { name: "C Language", level: 85, category: "Programming" },
  { name: "Java SE", level: 80, category: "Programming" },
  { name: "Python", level: 85, category: "Programming" },
  
  // Frontend
  { name: "HTML5 & CSS3", level: 95, category: "Frontend" },
  { name: "JavaScript (ES6+)", level: 90, category: "Frontend" },
  { name: "React.js", level: 85, category: "Frontend" },
  { name: "Tailwind CSS", level: 90, category: "Frontend" },
  
  // Backend & Database
  { name: "PHP", level: 75, category: "Backend" },
  { name: "Node.js (Express)", level: 70, category: "Backend" },
  { name: "MySQL Database", level: 80, category: "Database" },
  
  // AI & ML
  { name: "Machine Learning", level: 80, category: "AI & ML" },
  { name: "Deep Learning (CNN/RNN)", level: 75, category: "AI & ML" },
  { name: "Data Analysis & Preprocessing", level: 85, category: "AI & ML" },
  
  // Tools
  { name: "Git & GitHub", level: 85, category: "Tools" },
  { name: "Tableau", level: 75, category: "Tools" },
  { name: "VS Code", level: 90, category: "Tools" }
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "web-intern",
    title: "Web Development Intern",
    organization: "CODEBIND TECHNOLOGIES, Coimbatore",
    location: "Coimbatore, India",
    period: "June 2025 - July 2025",
    type: "internship",
    bullets: [
      "Deepened knowledge of modern web development concepts, responsive design layouts, and semantic HTML.",
      "Developed interactive and fully responsive web pages using HTML, CSS, JavaScript, and associated frameworks.",
      "Assisted senior engineers in testing, debugging cross-browser code, and maintaining client websites."
    ]
  },
  {
    id: "data-science-intern",
    title: "Data Science Intern",
    organization: "NXTLOGIC Software Solutions, Coimbatore",
    location: "Coimbatore, India",
    period: "Dec 2024 - Jan 2025",
    type: "internship",
    bullets: [
      "Completed intensive hands-on training in core Data Science, Machine Learning, and Neural Network architectures.",
      "Gained comprehensive experience in exploratory data analysis (EDA), cleaning, and modeling using Python.",
      "Implemented multiple data preprocessing workflows and developed visualizations utilizing Matplotlib and Seaborn."
    ]
  },
  {
    id: "college",
    title: "B.E. in Computer Science and Engineering",
    organization: "Nandha Engineering College, Erode",
    location: "Erode, Tamil Nadu",
    period: "Sep 2023 - Present",
    type: "academic",
    bullets: [
      "Maintaining an outstanding Academic GPA of 8.955/10 CGPA.",
      "Actively participating in research workshops, hackathons, and innovative project presentation days.",
      "Core coursework includes: Data Structures, Database Systems, Design and Analysis of Algorithms, Artificial Intelligence."
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "stesi",
    title: "Research Paper Publication",
    issuer: "STESI-2026 Conference, Manipal University Jaipur",
    year: "2026",
    details: "Presented and published a research paper titled 'Email Spam Detection Using Deep Learning' exploring dense and recurrent network performance.",
    iconType: "paper"
  },
  {
    id: "nptel-cloud",
    title: "NPTEL - Cloud Computing",
    issuer: "IIT Kharagpur (Elite Certification)",
    year: "2025",
    details: "Earned Elite status certification focusing on distributed systems, virtualization, and cloud security architecture.",
    iconType: "certificate"
  },
  {
    id: "nptel-forests",
    title: "NPTEL - Forests and their Management",
    issuer: "IIT Kanpur (Elite Certification)",
    year: "2024",
    details: "Earned Elite status certification in resource management, showing cross-disciplinary dedication.",
    iconType: "award"
  },
  {
    id: "hackathon",
    title: "National Level 24-Hour Hackathon'26",
    issuer: "Nandha Engineering College",
    year: "2026",
    details: "Participated in the intense 24-hour developer hackathon, building prototype solutions within standard web stacks under time pressure.",
    iconType: "zap"
  },
  {
    id: "innovation-day-26",
    title: "Project Presenter: Email Spam Detection",
    issuer: "Nandha Innovation Day'26",
    year: "2026",
    details: "Presented an advanced deep-learning-based spam detection project utilizing custom recurrent NLP encoders.",
    iconType: "code"
  },
  {
    id: "innovation-day-24",
    title: "Project Presenter: Heart Disease Prediction",
    issuer: "Nandha Innovation Day'24",
    year: "2024",
    details: "Presented a heart disease predictive modeling solution using machine learning algorithms like Decision Trees and Random Forests.",
    iconType: "award"
  }
];
