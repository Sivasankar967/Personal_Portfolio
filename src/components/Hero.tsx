import React from 'react';
import { motion } from 'framer-motion';
import MorphingBlob from './MorphingBlob';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-between px-6 lg:px-24 overflow-hidden pt-20">
      {/* Background Blobs */}
      <MorphingBlob 
        className="top-[-10%] left-[-10%]" 
        color="bg-fluid-blob-1" 
        size="w-[500px] h-[500px]" 
        opacity={0.2} 
        duration="15s"
      />
      <MorphingBlob 
        className="bottom-[-10%] right-[-5%]" 
        color="bg-fluid-blob-2" 
        size="w-[600px] h-[600px]" 
        opacity={0.15} 
        duration="20s"
      />

      <div className="relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-aurora-accent animate-pulse" />
          <span className="font-jetbrains text-xs tracking-widest text-aurora-accent uppercase">
            Available for Opportunities ✦
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-7xl lg:text-9xl font-bold leading-none mb-4 tracking-tighter"
        >
          Siva <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-text-primary via-aurora-accent to-text-muted">
            Sankar
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl lg:text-4xl font-light text-text-muted mb-8"
        >
          Frontend React Developer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg lg:text-xl text-text-muted max-w-xl mb-12 leading-relaxed"
        >
          I build AI-powered · Real-time · Payment systems that users love to interact with.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-6"
        >
          <button className="group relative px-8 py-4 bg-text-primary text-background font-medium rounded-full overflow-hidden transition-all duration-300 hover:pr-12">
            <span className="relative z-10 flex items-center gap-2">
              View My Work <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
          <button className="px-8 py-4 border border-white/10 rounded-full font-medium transition-all duration-300 hover:bg-white/5 hover:border-white/20">
            Let's Talk
          </button>
        </motion.div>
      </div>

      {/* Right Side Morphing Object */}
      <div className="hidden lg:block relative w-1/3 h-[600px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-full h-full">
             <MorphingBlob 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150" 
              color="bg-aurora-accent" 
              size="w-96 h-96" 
              opacity={0.3} 
              duration="8s"
            />
             <MorphingBlob 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-125 mix-blend-overlay" 
              color="bg-fluid-blob-1" 
              size="w-80 h-80" 
              opacity={0.4} 
              duration="10s"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-jetbrains text-text-muted/50 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-aurora-accent/50 to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-aurora-accent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
