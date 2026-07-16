import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Award,
  FileText,
  Sparkles,
  Code,
  Cpu,
  ExternalLink,
  Terminal,
  Shield,
  BookOpen,
  ChevronRight,
  Download,
  Send,
  CheckCircle2,
  GraduationCap,
  Briefcase,
  Languages,
  Activity,
  Check,
  AlertCircle
} from "lucide-react";

import { PERSONAL_INFO, STATS, PROJECTS, SKILLS, TIMELINE, CERTIFICATIONS } from "./data";
import BackgroundEffect from "./components/BackgroundEffect";
import TypingEffect from "./components/TypingEffect";
import Header from "./components/Header";
import StatsSection from "./components/StatsSection";
import ProjectCard from "./components/ProjectCard";
import CertificateModal from "./components/CertificateModal";

export default function App() {
  // Preloader State
  const [loading, setLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);

  // Custom cursor position state
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // Projects filtering
  const [activeProjectFilter, setActiveProjectFilter] = useState<"All" | "Web Development" | "AI & Machine Learning">("All");

  // Skills filtering
  const [activeSkillCat, setActiveSkillCat] = useState<"All" | "Programming" | "Frontend" | "Backend" | "Database" | "AI & ML" | "Tools">("All");

  // Contact Form state & validation
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preloader count up
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 5);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Track mouse coordinates for trailing glow
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Handle resume file generation and download
  const handleDownloadResume = () => {
    const textContent = `
ANITHA AR
Perundurai, Erode, Tamil Nadu, India
Email: ${PERSONAL_INFO.email}
Phone: ${PERSONAL_INFO.phone}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}

=========================================
PROFESSIONAL SUMMARY
=========================================
${PERSONAL_INFO.introduction}

=========================================
EDUCATION
=========================================
* Bachelor of Engineering in Computer Science and Engineering
  Nandha Engineering College, Erode, Tamil Nadu
  Sep 2023 - Present | CGPA: ${PERSONAL_INFO.cgpa}

* HSC-State Board (82%)
  Pethal Achi Girls Higher Secondary School, Devakottai, Tamil Nadu
  Mar 2022 - May 2023

=========================================
EXPERIENCE & INTERNSHIPS
=========================================
* Web Development Intern | CODEBIND TECHNOLOGIES, Coimbatore
  June 2025 - July 2025
  - Learned web development concepts and technologies.
  - Developed responsive web pages using HTML, CSS, and JavaScript.
  - Assisted in testing and debugging websites.

* Data Science Intern | NXTLOGIC Software Solutions, Coimbatore
  Dec 2024 - Jan 2025
  - Completed training in Data Science and Machine Learning concepts.
  - Gained hands-on experience in data analysis using Python.
  - Worked with data preprocessing and visualization techniques.

=========================================
PROJECTS
=========================================
* Online Doctor Appointment Booking System (https://srisai-hospital.netlify.app/)
  Developed an online doctor appointment booking system enabling patients to schedule and manage consultations efficiently.

* Automated Diabetic Retinopathy Detection from Fundus Images
  Developed a deep learning-based system to detect diabetic retinopathy from retinal fundus images for early disease diagnosis.

* Email Spam Detection
  Developed a machine learning-based email spam detection system to classify emails. Presented a research paper at STESI-2026.

* Portfolio Website
  Designed and developed a premium interactive personal portfolio to showcase skills, projects, and achievements.

* Electricity Bill Calculator
  Developed a client-side calculator computing electricity charges based on power consumption units and tariff rates.

=========================================
PUBLICATIONS & CERTIFICATIONS
=========================================
* Research Paper on 'Email Spam Detection Using Deep Learning' presented at STESI-2026, Manipal University Jaipur.
* NPTEL - Cloud Computing (IIT Kharagpur) - Elite Certification.
* NPTEL - Forests and their Management (IIT Kanpur) - Elite Certification.
* Participated in National Level 24-Hour Hackathon'26, GenAI Spark, and Generative AI Workshops.
* Presented at Nandha Innovation Days '24 and '26.

=========================================
SKILLS SUMMARY
=========================================
* Programming Languages: C, Java, Python (Basic)
* Web Technologies: HTML, CSS, JavaScript, PHP
* Database: MySQL
* Data Analytics & Visualization: Tableau, Data Analysis
* Tools: VS Code, GitHub, MS Word, Excel, PowerPoint
* Languages: Tamil, English
    `;

    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ANITHA_AR_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Form Validation and submission
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    const errors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      errors.name = "Full Name is required";
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = "Email Address is required";
      valid = false;
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
      valid = false;
    }

    if (!formData.message.trim()) {
      errors.message = "Message cannot be empty";
      valid = false;
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters";
      valid = false;
    }

    if (!valid) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1200);
  };

  const filteredProjects = PROJECTS.filter((proj) => {
    if (activeProjectFilter === "All") return true;
    return proj.category === activeProjectFilter;
  });

  const filteredSkills = SKILLS.filter((sk) => {
    if (activeSkillCat === "All") return true;
    return sk.category === activeSkillCat;
  });

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-sky-500/30 selection:text-white overflow-hidden">
      
      {/* 1. Custom Trailing Hover Cursor Glow */}
      <div
        className="fixed w-96 h-96 rounded-full bg-sky-500/5 blur-[120px] pointer-events-none -z-10 transition-transform duration-300 -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />
      
      {/* Soft secondary trailing glow */}
      <div
        className="fixed w-80 h-80 rounded-full bg-indigo-500/4 blur-[100px] pointer-events-none -z-10 transition-transform duration-700 -translate-x-1/2 -translate-y-1/2 delay-75"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {/* 2. Interactive Network Line Background */}
      <BackgroundEffect />

      {/* 3. Tech-Hacker Digital Preloader Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-[#050811] z-[9999] flex flex-col items-center justify-center p-6"
          >
            <div className="max-w-md w-full space-y-6">
              <div className="flex items-center justify-center gap-2 text-sky-400 font-mono text-sm">
                <Terminal className="w-4 h-4 animate-pulse" />
                <span>SECURE PORTFOLIO SHELL v2.4.0</span>
              </div>
              
              <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500"
                  initial={{ width: "0%" }}
                  animate={{ width: `${loadPercent}%` }}
                  transition={{ ease: "easeInOut" }}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>LOADING ASSETS...</span>
                <span className="text-sky-400 font-bold">{Math.min(loadPercent, 100)}%</span>
              </div>

              <div className="text-center font-mono text-[10px] text-slate-600 mt-2">
                SYSTEM CORE ONLINE • PORT 3000 ACTIVE • AUTH SUCCESS
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Glass Header Navigation */}
      <Header personalInfo={PERSONAL_INFO} />

      {/* Main Content Layout Container */}
      <main className="relative pt-20">
        
        {/* ==========================================
            HERO SECTION
            ========================================== */}
        <section
          id="hero"
          className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 md:px-12 py-16"
        >
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Info Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-400 text-xs font-mono"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Ready for Opportunities
              </motion.div>

              <div className="space-y-2">
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-4xl md:text-6xl font-display font-black tracking-tight text-white leading-none"
                >
                  Hello, I'm <br />
                  <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                    {PERSONAL_INFO.name}
                  </span>
                </motion.h1>
                
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="h-10 text-xl md:text-2xl font-mono text-gray-300 font-semibold flex items-center gap-2"
                >
                  <span>I am a</span>
                  <TypingEffect strings={PERSONAL_INFO.roles} />
                </motion.div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl font-sans"
              >
                {PERSONAL_INFO.introduction}
              </motion.p>

              {/* Action Buttons Panel */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                {/* View Projects Anchor Button */}
                <a
                  href="#projects"
                  className="relative overflow-hidden group py-3 px-6 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-sm shadow-md shadow-sky-500/20 hover:shadow-sky-500/40 hover:scale-105 transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    View Projects
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>

                {/* Download Resume Button */}
                <button
                  onClick={handleDownloadResume}
                  className="flex items-center gap-1.5 py-3 px-6 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white hover:bg-white/10 hover:border-sky-400/30 transition-all duration-200 text-sm font-semibold group"
                >
                  <Download className="w-4 h-4 text-sky-400 group-hover:translate-y-0.5 transition-transform" />
                  Download Resume
                </button>

                {/* Contact Anchor Button */}
                <a
                  href="#contact"
                  className="flex items-center gap-1.5 py-3 px-6 rounded-xl bg-transparent border border-white/5 hover:border-blue-500/30 text-slate-300 hover:text-sky-300 transition-all duration-200 text-sm font-medium"
                >
                  Contact Me
                </a>
              </motion.div>
            </div>

            {/* Right Column: Holographic Abstract Rotating Orb / Avatar Portrait */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="relative w-72 h-72 md:w-96 md:h-96"
              >
                {/* Outer spin circle border */}
                <div className="absolute inset-0 rounded-full border border-dashed border-sky-500/20 animate-spin" style={{ animationDuration: "12s" }} />
                
                {/* Inner spin circle border reverse */}
                <div className="absolute inset-6 rounded-full border border-indigo-500/20 animate-spin" style={{ animationDuration: "18s", animationDirection: "reverse" }} />

                {/* Main animated orb card containing the floating shield */}
                <motion.div
                  animate={{
                     y: [0, -12, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-12 rounded-full bg-gradient-to-tr from-sky-500/10 via-blue-500/10 to-slate-500/5 backdrop-blur-md border border-white/10 flex items-center justify-center glow-cyan"
                >
                  {/* Decorative inner computer circuit logo */}
                  <div className="text-center space-y-1">
                    <Cpu className="w-12 h-12 text-sky-400 mx-auto animate-pulse" />
                    <span className="font-display font-black text-4xl text-gradient bg-gradient-to-tr from-white to-slate-400">
                      A AR
                    </span>
                    <p className="font-mono text-[9px] tracking-widest text-sky-400">
                      SECURE_SHELL
                    </p>
                  </div>
                </motion.div>
                
                {/* Surrounding orbit items */}
                <div className="absolute top-1/4 left-0 w-8 h-8 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                  <Code className="w-4 h-4 text-sky-400" />
                </div>
                <div className="absolute bottom-1/4 right-0 w-8 h-8 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                  <Shield className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="absolute -bottom-2 left-1/3 w-8 h-8 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                  <Award className="w-4 h-4 text-slate-400" />
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* ==========================================
            ABOUT SECTION
            ========================================== */}
        <section
          id="about"
          className="py-24 px-6 md:px-12 bg-gradient-to-b from-[#050811] via-[#091024] to-[#050811]"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
                Discover My Journey
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight">
                About <span className="text-gradient bg-gradient-to-r from-sky-400 to-blue-500">Me</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-sky-500 to-blue-500 mx-auto rounded-full mt-4" />
            </div>

            {/* Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Column: Core Introduction */}
              <div className="lg:col-span-7 space-y-6">
                <div className="glass-card p-8 rounded-3xl space-y-4">
                  <div className="flex items-center gap-2 text-sky-400 font-mono text-xs uppercase tracking-wider">
                    <Activity className="w-4 h-4" />
                    Career Objective & Motivation
                  </div>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {PERSONAL_INFO.aboutDetailed}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    My technical aspiration is to bridge the gap between software development and cognitive intelligence. Having trained extensively in data handling, modeling, and contemporary web technologies, I excel at creating responsive frontends backed by intelligent automation models.
                  </p>
                </div>

                {/* Core Strengths Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-2">
                    <h4 className="text-white font-semibold text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                      Technical Interests
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Exploratory Data Analysis, Natural Language Processing, Neural Networks, Cloud Deployments, and client-side framework engineering.
                    </p>
                  </div>

                  <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-2">
                    <h4 className="text-white font-semibold text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-400" />
                      Strengths & Values
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Detail-oriented problem solver, dedicated collaborator, active academic participant, and high adaptability to modern software tools.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Education details */}
              <div className="lg:col-span-5 space-y-6">
                <div className="glass-card p-8 rounded-3xl border border-white/5 space-y-6">
                  <div className="flex items-center gap-2.5 text-indigo-400 font-mono text-xs uppercase tracking-wider">
                    <GraduationCap className="w-5 h-5" />
                    Academic Timeline
                  </div>

                  {/* College */}
                  <div className="space-y-2 relative pl-6 border-l-2 border-white/5">
                    <div className="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-indigo-500 border border-gray-950" />
                    <span className="text-[10px] font-mono py-0.5 px-2 bg-indigo-500/15 text-indigo-400 border border-indigo-400/20 rounded-full">
                      Sep 2023 - Present
                    </span>
                    <h3 className="text-white font-bold text-sm md:text-base mt-2">
                      Bachelor of Engineering in Computer Science and Engineering
                    </h3>
                    <p className="text-slate-400 text-xs">
                      Nandha Engineering College, Erode, Tamil Nadu
                    </p>
                    <div className="flex items-center gap-1 text-sky-400 text-xs font-mono font-semibold mt-1">
                      <span>• {PERSONAL_INFO.cgpa}</span>
                    </div>
                  </div>

                  {/* High School */}
                  <div className="space-y-2 relative pl-6 border-l-2 border-white/5">
                    <div className="absolute -left-1.5 top-1 w-2.5 h-2.5 rounded-full bg-sky-500 border border-gray-950" />
                    <span className="text-[10px] font-mono py-0.5 px-2 bg-sky-500/15 text-sky-400 border border-sky-400/20 rounded-full">
                      Mar 2022 - May 2023
                    </span>
                    <h3 className="text-white font-bold text-sm mt-2">
                      HSC - Higher Secondary State Board
                    </h3>
                    <p className="text-slate-400 text-xs">
                      Pethal Achi Girls Higher Secondary School, Devakottai
                    </p>
                    <div className="text-sky-400 text-xs font-mono font-semibold mt-1">
                      <span>• Score: 82%</span>
                    </div>
                  </div>
                </div>

                {/* Additional Info Cards / Location */}
                <div className="glass-card p-6 rounded-2xl flex items-center justify-between border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">Location</span>
                      <span className="text-white text-xs font-semibold">{PERSONAL_INFO.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                      <Languages className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 block uppercase">Languages</span>
                      <span className="text-white text-xs font-semibold">Tamil, English</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Premium Counting Stats Cards nested here */}
            <StatsSection stats={STATS} />

          </div>
        </section>

        {/* ==========================================
            SKILLS SECTION
            ========================================== */}
        <section
          id="skills"
          className="py-24 px-6 md:px-12 bg-[#050811] relative"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
                Technical Capabilities
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight">
                Expertise & <span className="text-gradient bg-gradient-to-r from-sky-400 to-blue-500">Skills</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full mt-4" />
            </div>

            {/* Category selection bar */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto">
              {(["All", "Programming", "Frontend", "Backend", "Database", "AI & ML", "Tools"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveSkillCat(cat)}
                  className={`py-2 px-4 rounded-full text-xs font-mono transition-all duration-300 border ${
                    activeSkillCat === cat
                      ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white border-transparent glow-cyan"
                      : "bg-white/5 text-slate-400 border-white/5 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Skills dynamic grid layout */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((sk) => (
                  <motion.div
                    key={sk.name}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="glass-card p-6 rounded-2xl flex flex-col justify-between border border-white/5 hover:border-sky-500/20 group hover:-translate-y-1 transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono text-slate-500 tracking-wider">
                          {sk.category}
                        </span>
                        <span className="text-xs font-mono font-bold text-sky-400">
                          {sk.level}%
                        </span>
                      </div>
                      <h3 className="text-white font-bold text-sm md:text-base group-hover:text-sky-400 transition-colors">
                        {sk.name}
                      </h3>
                    </div>

                    {/* Styled neon animated horizontal progress bar */}
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden mt-6 border border-white/5">
                      <motion.div
                        className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sk.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

          </div>
        </section>

        {/* ==========================================
            PROJECTS SECTION
            ========================================== */}
        <section
          id="projects"
          className="py-24 px-6 md:px-12 bg-gradient-to-b from-[#050811] via-[#091024] to-[#050811] relative"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
                My Creations
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight">
                Featured <span className="text-gradient bg-gradient-to-r from-sky-400 to-blue-500">Projects</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-sky-500 to-blue-500 mx-auto rounded-full mt-4" />
            </div>

            {/* Category filter tabs */}
            <div className="flex items-center justify-center gap-3">
              {(["All", "Web Development", "AI & Machine Learning"] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveProjectFilter(filter)}
                  className={`py-2 px-5 rounded-full text-xs font-mono transition-all duration-300 border ${
                    activeProjectFilter === filter
                      ? "bg-gradient-to-r from-sky-500 to-blue-500 text-white border-transparent shadow-lg"
                      : "bg-white/5 text-slate-400 border-white/5 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Projects layout grid with AnimatePresence */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((proj) => (
                  <ProjectCard key={proj.id} project={proj} />
                ))}
              </AnimatePresence>
            </motion.div>

          </div>
        </section>

        {/* ==========================================
            EXPERIENCE & INTERNSHIP TIMELINE
            ========================================== */}
        <section
          id="experience"
          className="py-24 px-6 md:px-12 bg-[#050811] relative"
        >
          <div className="max-w-4xl mx-auto space-y-16">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
                Professional Milestones
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight">
                Work <span className="text-gradient bg-gradient-to-r from-sky-400 to-blue-500">Timeline</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full mt-4" />
            </div>

            {/* Vertical timeline items layout */}
            <div className="relative border-l-2 border-white/5 pl-6 md:pl-12 ml-4 md:ml-12 space-y-12">
              
              {TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative space-y-3"
                >
                  {/* Timeline point indicator */}
                  <div className="absolute -left-[31px] md:-left-[55px] top-1.5 w-4 h-4 rounded-full bg-[#050811] border-2 border-sky-400 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                  </div>

                  {/* Header labels */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase py-0.5 px-2 rounded bg-sky-500/10 text-sky-400 border border-sky-500/25">
                      {item.type}
                    </span>
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                  </div>

                  <div className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 space-y-3">
                    <h3 className="font-display font-black text-lg md:text-xl text-white">
                      {item.title}
                    </h3>
                    
                    <h4 className="font-mono text-xs text-indigo-400 font-semibold">
                      {item.organization}
                    </h4>

                    <div className="h-px bg-white/5 w-full my-3" />

                    <ul className="space-y-2 font-sans text-sm text-slate-400">
                      {item.bullets.map((bullet, bidx) => (
                        <li key={bidx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </motion.div>
              ))}

            </div>

          </div>
        </section>

        {/* ==========================================
            CERTIFICATIONS SECTION
            ========================================== */}
        <section
          id="certifications"
          className="py-24 px-6 md:px-12 bg-gradient-to-b from-[#050811] via-[#091024] to-[#050811] relative"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
                Achievements & Training
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight">
                Elite <span className="text-gradient bg-gradient-to-r from-sky-400 to-blue-500">Credentials</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-sky-500 to-blue-500 mx-auto rounded-full mt-4" />
            </div>

            {/* Grid display with modal activation capability */}
            <CertificateModal certificates={CERTIFICATIONS} />

          </div>
        </section>

        {/* ==========================================
            CONTACT SECTION
            ========================================== */}
        <section
          id="contact"
          className="py-24 px-6 md:px-12 bg-[#050811] relative"
        >
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <span className="text-xs font-mono text-sky-400 uppercase tracking-widest">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight">
                Contact <span className="text-gradient bg-gradient-to-r from-sky-400 to-blue-500">Me</span>
              </h2>
              <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto rounded-full mt-4" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
              
              {/* Left Column: Direct Contact Info */}
              <div className="lg:col-span-5 space-y-8 text-left">
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-white">
                    Let's discuss your next project!
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    I am actively seeking software internships, core developer opportunities, and research collaborations. Drop me a note and I will get back to you within 24 hours.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Email */}
                  <div className="glass-card p-4 rounded-xl flex items-center gap-4 border border-white/5">
                    <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Email Address</span>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="text-white text-sm font-semibold block hover:text-sky-400 transition-colors">
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="glass-card p-4 rounded-xl flex items-center gap-4 border border-white/5">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Phone Call</span>
                      <a href={`tel:${PERSONAL_INFO.phone}`} className="text-white text-sm font-semibold block hover:text-indigo-400 transition-colors">
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="glass-card p-4 rounded-xl flex items-center gap-4 border border-white/5">
                    <div className="w-10 h-10 rounded-lg bg-slate-500/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Base Station</span>
                      <span className="text-white text-sm font-semibold block">
                        {PERSONAL_INFO.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Connect buttons */}
                <div className="flex gap-4">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 py-3 px-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/30 text-slate-300 hover:text-white transition-all duration-200 text-xs font-mono"
                  >
                    <Linkedin className="w-4 h-4 text-indigo-400" />
                    LinkedIn Profile
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 py-3 px-5 rounded-xl bg-white/5 border border-white/10 hover:border-sky-400/30 text-slate-300 hover:text-white transition-all duration-200 text-xs font-mono"
                  >
                    <Github className="w-4 h-4 text-sky-400" />
                    GitHub Repository
                  </a>
                </div>
              </div>

              {/* Right Column: Professional validation contact form */}
              <div className="lg:col-span-7 glass-card p-8 rounded-3xl border border-white/5">
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleFormSubmit}
                      className="space-y-6"
                      noValidate
                    >
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                          Full Name
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Anitha AR"
                            className={`w-full py-3 px-4 rounded-xl bg-white/5 border text-sm text-white placeholder-slate-600 focus:outline-none transition-colors ${
                              formErrors.name
                                ? "border-red-500/50 focus:border-red-500"
                                : "border-white/10 focus:border-sky-500/50"
                            }`}
                          />
                          {formErrors.name && (
                            <div className="flex items-center gap-1 text-red-400 text-xs mt-1.5 font-mono">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.name}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="anithaar111205@gmail.com"
                            className={`w-full py-3 px-4 rounded-xl bg-white/5 border text-sm text-white placeholder-slate-600 focus:outline-none transition-colors ${
                              formErrors.email
                                ? "border-red-500/50 focus:border-red-500"
                                : "border-white/10 focus:border-blue-500/50"
                            }`}
                          />
                          {formErrors.email && (
                            <div className="flex items-center gap-1 text-red-400 text-xs mt-1.5 font-mono">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.email}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                          Message Body
                        </label>
                        <div className="relative">
                          <textarea
                            id="message"
                            name="message"
                            rows={4}
                            value={formData.message}
                            onChange={handleInputChange}
                            placeholder="Tell me about your development needs, project specs, or internship roles..."
                            className={`w-full py-3 px-4 rounded-xl bg-white/5 border text-sm text-white placeholder-slate-600 focus:outline-none transition-colors resize-none ${
                              formErrors.message
                                ? "border-red-500/50 focus:border-red-500"
                                : "border-white/10 focus:border-indigo-500/50"
                            }`}
                          />
                          {formErrors.message && (
                            <div className="flex items-center gap-1 text-red-400 text-xs mt-1.5 font-mono">
                              <AlertCircle className="w-3.5 h-3.5" />
                              {formErrors.message}
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm shadow-lg hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Establishing Connection...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Transmit Secure Message
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", damping: 20 }}
                      className="text-center py-12 space-y-6"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-bounce" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-display font-extrabold text-2xl text-white">
                          Securely Transmitted!
                        </h3>
                        <p className="text-slate-400 text-sm max-w-sm mx-auto">
                          Thank you! Your message has been encrypted and delivered safely to my server terminal. I look forward to connecting with you.
                        </p>
                      </div>

                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="py-2.5 px-6 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-xs font-mono"
                      >
                        Send Another Transmission
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer className="border-t border-white/5 py-8 bg-[#04060d] text-center text-xs text-slate-500 font-mono space-y-2 relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All Rights Reserved.</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
            <span>Handcrafted with React, Tailwind CSS, and Motion.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
