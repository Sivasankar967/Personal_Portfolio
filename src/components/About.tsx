import React, { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const StatItem = ({ value, label, suffix = "", prefix = "" }: { value: number, label: string, suffix?: string, prefix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex items-baseline gap-1">
        <span className="text-5xl lg:text-7xl font-bold font-clash text-text-primary tracking-tighter">
          {prefix}{count}{suffix}
        </span>
      </div>
      <div className="h-1 w-12 bg-aurora-accent rounded-full mb-2" />
      <span className="font-jetbrains text-xs uppercase tracking-widest text-text-muted">{label}</span>
    </div>
  );
};

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="py-24 lg:py-48 px-6 lg:px-24">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 lg:gap-16">
          <StatItem value={2.9} label="Years Experience" suffix="+" />
          <StatItem value={10} label="Projects Shipped" suffix="+" />
          <StatItem value={3} label="BNPL Integrations" prefix="" />
          <StatItem value={100} label="Passion" suffix="%" />
        </div>

        <div className="flex flex-col gap-8">
          <motion.h3 
            className="text-3xl lg:text-5xl font-bold leading-tight"
          >
            I'm a Frontend Developer from Madurai, specializing in React ecosystems.
          </motion.h3>
          <motion.p className="text-xl text-text-muted leading-relaxed">
            From AI streaming interfaces to real-time chat systems to complex payment flows. 
            Currently deepening expertise in TypeScript to build more resilient and scalable applications.
          </motion.p>
          <div className="flex items-center gap-4 text-aurora-accent font-jetbrains text-sm uppercase tracking-widest">
            <span className="w-12 h-px bg-aurora-accent/30" />
            Based in Tamil Nadu, India
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
