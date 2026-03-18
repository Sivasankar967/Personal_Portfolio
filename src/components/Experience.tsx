import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  highlights: string[];
}

const experiences: ExperienceEntry[] = [
  {
    period: "Jul 2023 – Oct 2025",
    company: "Gigame Info Tech Solutions",
    role: "Frontend Developer",
    highlights: [
      "Stripe BNPL integrations (Affirm, Klarna, Afterpay)",
      "Calendar scheduling with real-time availability",
      "Video FAQ module + admin approval workflow",
      "Reusable React component library",
      "Email automation + HRMS modules"
    ]
  },
  {
    period: "Jan 2023 – Jun 2023",
    company: "Azure Soft Tech Solutions",
    role: "Frontend Developer",
    highlights: [
      "React feature development + optimization",
      "Cross-functional team collaboration"
    ]
  },
  {
    period: "Jun 2022 – Dec 2022",
    company: "Azure Soft Tech",
    role: "Intern Frontend Developer",
    highlights: [
      "Responsive UIs + REST API integration",
      "Bug fixing and UI refinements"
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <SectionWrapper id="experience" className="py-24 lg:py-48 px-6 lg:px-24 relative">
      <div className="mb-20">
        <h2 className="text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">Experience</h2>
        <p className="text-text-muted font-jetbrains uppercase tracking-widest text-sm">
          My professional journey
        </p>
      </div>

      <div className="relative">
        {/* Timeline Spine */}
        <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-aurora-accent via-fluid-blob-1 to-transparent opacity-30 hidden md:block" />

        <div className="flex flex-col gap-24">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.period + exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="relative md:pl-12"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-aurora-accent shadow-[0_0_10px_#4ecdc4] hidden md:block" />

              <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">{exp.company}</h3>
                  <p className="text-aurora-accent font-jetbrains text-sm uppercase tracking-widest">{exp.role}</p>
                </div>
                <span className="font-jetbrains text-xs text-text-muted bg-white/5 border border-white/5 px-4 py-2 rounded-full w-fit">
                  {exp.period}
                </span>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exp.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex gap-4 text-text-muted leading-relaxed group">
                    <span className="text-aurora-accent mt-1 transition-transform group-hover:translate-x-1">→</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
