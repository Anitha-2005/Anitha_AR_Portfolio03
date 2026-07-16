import React, { useState } from "react";
import { Github, ExternalLink, Code } from "lucide-react";
import { motion } from "motion/react";
import { Project } from "../data";

interface ProjectCardProps {
  project: Project;
  key?: string;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Calculate rotation angles based on cursor position relative to card center
    const rX = -(y / (box.height / 2)) * 8; // max 8 deg
    const rY = (x / (box.width / 2)) * 8; // max 8 deg

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="perspective-[1000px] w-full"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.15s ease-out",
        }}
        className="glass-card group w-full h-full rounded-2xl overflow-hidden flex flex-col justify-between border border-white/8 hover:border-sky-500/30 transition-all duration-300 hover:glow-cyan"
      >
        {/* Project Card Content Wrapper */}
        <div className="flex flex-col h-full">
          {/* Card Image Cover */}
          <div className="relative w-full h-48 overflow-hidden bg-[#050811]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/80 to-transparent z-10" />
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
              loading="lazy"
            />
            {/* Category Pill Tag */}
            <span className="absolute top-4 left-4 z-20 text-[10px] font-mono tracking-widest uppercase py-1 px-2.5 rounded-full bg-slate-900/90 text-sky-400 border border-sky-500/20 backdrop-blur-md">
              {project.category}
            </span>
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col justify-between flex-grow">
            <div>
              <h3 className="font-display font-bold text-lg text-white group-hover:text-sky-400 transition-colors duration-300 flex items-center gap-2">
                <Code className="w-4 h-4 text-sky-400" />
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed font-sans">
                {project.description}
              </p>
            </div>

            {/* Tags list */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono py-0.5 px-2 rounded-md bg-white/5 border border-white/5 text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Links Footer Panel */}
        <div className="border-t border-white/5 bg-white/1 px-6 py-4 flex items-center justify-between">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white flex items-center gap-1.5 text-xs font-mono group/btn"
            >
              <Github className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
              Source Code
            </a>
          ) : (
            <span className="text-xs text-slate-600 font-mono">Private Repo</span>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 hover:text-sky-300 flex items-center gap-1.5 text-xs font-mono font-semibold"
            >
              Live Demo
              <ExternalLink className="w-3.5 h-3.5 animate-pulse" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
