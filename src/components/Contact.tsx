import SectionWrapper from './SectionWrapper';
import MorphingBlob from './MorphingBlob';
import { Mail, Linkedin, Globe, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact" className="py-24 lg:py-48 px-6 lg:px-24 relative overflow-hidden">
      <MorphingBlob 
        className="bottom-[-20%] right-[-10%]" 
        color="bg-fluid-blob-3" 
        size="w-[800px] h-[800px]" 
        opacity={0.1} 
        duration="25s"
      />

      <div className="relative z-10 grid lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-6xl lg:text-8xl font-bold mb-8 tracking-tighter">
            Let's build <br />
            <span className="text-aurora-accent">something.</span>
          </h2>
          <p className="text-xl text-text-muted mb-16 max-w-md leading-relaxed">
            I'm currently open to full-time frontend roles and interesting projects.
          </p>

          <div className="flex flex-col gap-6">
            <a 
              href="mailto:sankarsiva6464@outlook.com"
              className="group flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-aurora-accent/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-aurora-accent/10 flex items-center justify-center text-aurora-accent">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-jetbrains uppercase tracking-widest text-text-muted mb-1">Email Me</p>
                <p className="text-lg font-medium">sankarsiva6464@outlook.com</p>
              </div>
            </a>

            <a 
              href="https://linkedin.com/in/siva-sankar-297192208"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-aurora-accent/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Linkedin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-jetbrains uppercase tracking-widest text-text-muted mb-1">LinkedIn</p>
                <p className="text-lg font-medium">siva-sankar-297192208</p>
              </div>
            </a>

            <a 
              href="https://sivasankar-portfolio-sigma.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-aurora-accent/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-warm-accent/10 flex items-center justify-center text-warm-accent">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-jetbrains uppercase tracking-widest text-text-muted mb-1">Vercel Portfolio</p>
                <p className="text-lg font-medium">sivasankar-portfolio-sigma</p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:pt-12">
          <form className="flex flex-col gap-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <label className="font-jetbrains text-[10px] uppercase tracking-widest text-text-muted">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-aurora-accent/50 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="font-jetbrains text-[10px] uppercase tracking-widest text-text-muted">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-aurora-accent/50 transition-colors"
                />
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <label className="font-jetbrains text-[10px] uppercase tracking-widest text-text-muted">Message</label>
              <textarea 
                rows={5}
                placeholder="Tell me about your project..."
                className="bg-white/5 border border-white/10 rounded-3xl px-6 py-4 outline-none focus:border-aurora-accent/50 transition-colors resize-none"
              />
            </div>
            <button 
              type="submit"
              className="group relative flex items-center justify-center gap-3 px-8 py-5 bg-aurora-accent text-background font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="relative z-10">Send Message</span>
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </form>
        </div>
      </div>

      <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        <p className="font-jetbrains text-[10px] uppercase tracking-widest text-text-muted/50">
          © 2024 Siva Sankar. Built with Organic Tech.
        </p>
        <div className="flex gap-8">
           {['Privacy', 'Terms', 'Github'].map(item => (
             <span key={item} className="font-jetbrains text-[10px] uppercase tracking-widest text-text-muted/50 hover:text-aurora-accent cursor-pointer transition-colors">
               {item}
             </span>
           ))}
        </div>
      </footer>
    </SectionWrapper>
  );
};

export default Contact;
