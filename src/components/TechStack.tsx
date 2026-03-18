import React from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const skills = [
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Framer Motion', category: 'Frontend' },
  
  { name: 'Redux', category: 'State' },
  { name: 'Zustand', category: 'State' },
  { name: 'React Query', category: 'State' },
  
  { name: 'Gemini AI', category: 'AI & Real-time' },
  { name: 'Socket.IO', category: 'AI & Real-time' },
  { name: 'WebSockets', category: 'AI & Real-time' },
  
  { name: 'Stripe', category: 'Payments' },
  { name: 'Klarna', category: 'Payments' },
  { name: 'Affirm', category: 'Payments' },
  { name: 'Afterpay', category: 'Payments' },
  
  { name: 'Vite', category: 'Tools' },
  { name: 'Git', category: 'Tools' },
  { name: 'Docker', category: 'Tools' },
  { name: 'Postman', category: 'Tools' },
];

const categories = Array.from(new Set(skills.map(s => s.category)));

const TechStack: React.FC = () => {
  return (
    <SectionWrapper id="tech" className="py-24 lg:py-48 px-6 lg:px-24">
      <div className="mb-20">
        <h2 className="text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">Tech Stack</h2>
        <p className="text-text-muted font-jetbrains uppercase tracking-widest text-sm">
          The instruments of my craft
        </p>
      </div>

      <div className="flex flex-col gap-16">
        {categories.map((cat, idx) => (
          <div key={cat} className="flex flex-col gap-6">
            <h4 className="font-jetbrains text-xs uppercase tracking-[0.3em] text-aurora-accent/60">
              {cat}
            </h4>
            <div className="flex flex-wrap gap-4">
              {skills
                .filter(s => s.category === cat)
                .map((skill, sIdx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ 
                      scale: 1.05, 
                      backgroundColor: 'rgba(78, 205, 196, 0.1)',
                      borderColor: 'rgba(78, 205, 196, 0.4)',
                      boxShadow: '0 0 20px rgba(78, 205, 196, 0.15)'
                    }}
                    transition={{ 
                      duration: 0.3,
                      delay: (idx * 0.1) + (sIdx * 0.05)
                    }}
                    className="px-6 py-3 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm cursor-default transition-all duration-300"
                  >
                    <span className="font-satoshi font-medium text-text-primary">{skill.name}</span>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default TechStack;
