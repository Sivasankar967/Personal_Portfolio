import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import MorphingBlob from './MorphingBlob';
import { ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  link?: string;
  fullWidth?: boolean;
}

const projects: Project[] = [
  {
    title: "Nova AI Chat",
    category: "AI · Streaming",
    description: "Real-time Gemini 2.0 Flash streaming chat with secure Express backend and animated dark UI",
    tech: ["React", "Express", "Gemini API", "Framer Motion"],
    link: "https://nova-ai-chat.vercel.app",
    fullWidth: true
  },
  {
    title: "Realtime Chat",
    category: "Socket.IO · JWT",
    description: "Instant messaging with auth, protected routes, and group chat systems",
    tech: ["React", "Socket.IO", "Node.js", "MongoDB"],
    link: "https://realtime-chat-application-beta-snowy.vercel.app/login"
  },
  {
    title: "DAG Pipeline",
    category: "Visual Builder",
    description: "Drag-and-drop workflow graph editor with live node/edge connections",
    tech: ["React", "React Flow", "Tailwind"],
    link: "https://dag-pipeline-designer.vercel.app"
  },
  {
    title: "Stripe BNPL",
    category: "Payments",
    description: "Affirm · Klarna · Afterpay checkout flows with secure Stripe API integration",
    tech: ["React", "Stripe API", "BNPL"],
  },
  {
    title: "GitHub Finder",
    category: "API Integration",
    description: "GitHub profile explorer with repos, followers and live search functionality",
    tech: ["React", "GitHub API", "Tailwind"],
    link: "https://github-user-finder-h4dn.vercel.app/"
  }
];

const ProjectCard = ({ project, index }: { project: Project, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-3xl bg-card-surface border border-white/5 backdrop-blur-md transition-all duration-500 hover:border-white/10 ${project.fullWidth ? 'lg:col-span-2' : ''}`}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <MorphingBlob 
          className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150" 
          color={index % 2 === 0 ? "bg-fluid-blob-1" : "bg-fluid-blob-2"}
          size="w-64 h-64"
          opacity={0.2}
        />
      </div>

      <div className="relative z-10 p-8 lg:p-12 flex flex-col h-full min-h-[400px]">
        <div className="flex justify-between items-start mb-12">
          <span className="font-jetbrains text-[10px] uppercase tracking-[0.3em] text-aurora-accent bg-aurora-accent/10 px-3 py-1 rounded-full">
            {project.category}
          </span>
          {project.link && (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="w-5 h-5 text-text-primary" />
            </a>
          )}
        </div>

        <div className="mt-auto">
          <h3 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tighter group-hover:text-aurora-accent transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-lg text-text-muted mb-8 max-w-lg leading-relaxed">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-3">
            {project.tech.map(t => (
              <span key={t} className="text-[10px] font-jetbrains uppercase tracking-widest text-text-muted/60 border border-white/5 px-3 py-1 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {project.link && (
        <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="absolute bottom-12 right-12 flex items-center gap-2 font-jetbrains text-xs uppercase tracking-widest text-aurora-accent">
            View Live <div className="w-6 h-px bg-aurora-accent" />
          </div>
        </div>
      )}
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <SectionWrapper id="work" className="py-24 lg:py-48 px-6 lg:px-24">
      <div className="mb-20">
        <h2 className="text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">Selected Works</h2>
        <p className="text-text-muted font-jetbrains uppercase tracking-widest text-sm">
          A collection of digital experiences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <ProjectCard key={project.title} project={project} index={idx} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
