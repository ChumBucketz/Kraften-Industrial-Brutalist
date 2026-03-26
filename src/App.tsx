import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Linkedin, 
  ArrowRight,
  Monitor,
  Smartphone,
  Layers,
  Zap
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b",
      isScrolled ? "bg-paper/80 backdrop-blur-md py-4 border-ink/10" : "bg-transparent py-8 border-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-display text-2xl tracking-tighter hover:text-brand transition-colors">
          KRAFTEN<span className="text-brand">.</span>
        </a>
        
        <div className="hidden md:flex items-center gap-12">
          {['Work', 'Philosophy', 'Process', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="font-mono text-[10px] uppercase tracking-widest hover:text-brand transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="bg-ink text-paper px-6 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest hover:bg-brand transition-colors">
            Start Project
          </button>
        </div>

        <button 
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-paper border-b border-ink/10 p-6 md:hidden flex flex-col gap-6"
          >
            {['Work', 'Philosophy', 'Process', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="font-display text-4xl uppercase"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden px-6 pt-20">
      <motion.div 
        style={{ y: y1, opacity }}
        className="text-center z-10"
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand mb-6 block">
          Digital Design Monolith
        </div>
        <h1 className="font-display text-[18vw] md:text-[14vw] leading-[0.85] uppercase tracking-tighter mb-8">
          KRAFTEN<br />STUDIO
        </h1>
        <div className="max-w-xl mx-auto">
          <p className="text-lg md:text-xl font-light leading-relaxed text-ink/70 text-balance">
            We build digital experiences for brands that refuse to blend in. 
            High-performance design meets brutalist precision.
          </p>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-12 left-6 md:left-12 flex flex-col gap-4">
        <div className="font-mono text-[10px] uppercase tracking-widest opacity-40 vertical-rl transform rotate-180">
          Est. 2024 / London
        </div>
        <div className="w-px h-24 bg-ink/20 mx-auto" />
      </div>

      <div className="absolute bottom-12 right-6 md:right-12">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="font-mono text-[10px] uppercase tracking-widest opacity-40 flex items-center gap-4"
        >
          Scroll to explore <ArrowRight size={12} />
        </motion.div>
      </div>
      
      {/* Background Grid */}
      <div className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      id: '01',
      title: 'AETHER',
      category: 'Branding / Web',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000',
      size: 'large'
    },
    {
      id: '02',
      title: 'VORTEX',
      category: 'Product Design',
      image: 'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=1000',
      size: 'small'
    },
    {
      id: '03',
      title: 'MONOLITH',
      category: 'Identity',
      image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1000',
      size: 'small'
    },
    {
      id: '04',
      title: 'NEON',
      category: 'E-Commerce',
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1000',
      size: 'medium'
    }
  ];

  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-20 border-b border-ink/10 pb-8">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-brand mb-4 block">Selected Works</span>
          <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter">Portfolio</h2>
        </div>
        <div className="hidden md:block font-mono text-[10px] uppercase tracking-widest opacity-40 max-w-[200px] text-right">
          A collection of digital monoliths built for the bold.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "group relative overflow-hidden bg-ink cursor-pointer aspect-[4/5] md:aspect-auto",
              project.size === 'large' ? "md:col-span-8 md:h-[700px]" : 
              project.size === 'medium' ? "md:col-span-12 md:h-[500px]" : 
              "md:col-span-4 md:h-[500px]"
            )}
          >
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-brand mb-2 block">{project.category}</span>
                <h3 className="font-display text-4xl text-paper uppercase">{project.title}</h3>
              </div>
              <div className="w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center text-paper group-hover:bg-brand group-hover:border-brand transition-all">
                <ArrowUpRight size={20} />
              </div>
            </div>

            <div className="absolute top-8 left-8 font-mono text-xs text-paper/40">
              {project.id}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Philosophy = () => {
  return (
    <section id="philosophy" className="py-32 bg-ink text-paper overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-brand mb-6 block">Our Ethos</span>
            <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-8">
              Design is<br />not a<br />decoration.
            </h2>
            <p className="text-xl font-light text-paper/60 leading-relaxed max-w-md">
              We believe in functional brutalism. Stripping away the noise to reveal the core essence of a brand. No fluff, just impact.
            </p>
          </motion.div>
          
          <div className="absolute -left-20 top-0 hidden lg:block">
            <span className="vertical-rl font-mono text-[10px] uppercase tracking-[0.5em] opacity-20 transform rotate-180">
              KRAFTEN STUDIO / PHILOSOPHY
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: <Monitor size={24} />, title: 'Digital First', desc: 'Native to the screen.' },
            { icon: <Zap size={24} />, title: 'High Speed', desc: 'Performance is design.' },
            { icon: <Layers size={24} />, title: 'Structured', desc: 'Grid-based precision.' },
            { icon: <Smartphone size={24} />, title: 'Responsive', desc: 'Fluid monoliths.' }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 border border-paper/10 hover:border-brand/50 transition-colors group"
            >
              <div className="text-brand mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h4 className="font-mono text-xs uppercase tracking-widest mb-2">{item.title}</h4>
              <p className="text-xs text-paper/40">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Large Background Text */}
      <div className="absolute -bottom-20 -right-20 font-display text-[30vw] opacity-[0.02] pointer-events-none select-none uppercase leading-none">
        ETHOS
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      title: 'Discovery',
      desc: 'We dive deep into your brand DNA to find the unique angle that sets you apart.',
      tags: ['Research', 'Audit', 'Strategy']
    },
    {
      title: 'Architecture',
      desc: 'Building the structural foundation. Wireframes and user flows that prioritize clarity.',
      tags: ['UX Design', 'Flows', 'Structure']
    },
    {
      title: 'Execution',
      desc: 'Applying the Kraften aesthetic. High-contrast visuals and bold typography.',
      tags: ['UI Design', 'Motion', 'Visuals']
    },
    {
      title: 'Deployment',
      desc: 'Pixel-perfect development and optimization for a flawless launch.',
      tags: ['Dev', 'QA', 'Launch']
    }
  ];

  return (
    <section id="process" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="font-mono text-[10px] uppercase tracking-widest text-brand mb-4 block">The Workflow</span>
        <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter">Process</h2>
      </div>

      <div className="space-y-px bg-ink/10">
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-paper group py-12 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-start hover:bg-ink hover:text-paper transition-colors duration-500 px-4"
          >
            <div className="md:col-span-1 font-mono text-brand text-sm">
              0{idx + 1}
            </div>
            <div className="md:col-span-4">
              <h3 className="font-display text-4xl md:text-5xl uppercase tracking-tight group-hover:translate-x-4 transition-transform duration-500">
                {step.title}
              </h3>
            </div>
            <div className="md:col-span-4">
              <p className="text-lg font-light opacity-60 group-hover:opacity-100 transition-opacity">
                {step.desc}
              </p>
            </div>
            <div className="md:col-span-3 flex flex-wrap gap-2">
              {step.tags.map(tag => (
                <span key={tag} className="px-3 py-1 border border-ink/10 group-hover:border-paper/20 rounded-full font-mono text-[9px] uppercase tracking-widest">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="contact" className="py-40 px-6 bg-brand text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-[12vw] md:text-[10vw] leading-none uppercase tracking-tighter mb-12">
            Ready to build<br />a monolith?
          </h2>
          <button className="group flex items-center gap-6 mx-auto bg-ink text-paper px-12 py-6 rounded-full font-display text-2xl uppercase tracking-tight hover:scale-105 transition-all">
            Let's Talk <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Marquee Background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full opacity-10 pointer-events-none select-none">
        <div className="flex whitespace-nowrap font-display text-[20vw] uppercase tracking-tighter animate-marquee">
          START A PROJECT • START A PROJECT • START A PROJECT • START A PROJECT • 
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ink text-paper py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-4">
            <a href="#" className="font-display text-4xl tracking-tighter mb-8 block">
              KRAFTEN<span className="text-brand">.</span>
            </a>
            <p className="text-paper/40 font-light max-w-xs mb-8">
              A premium digital design studio building monoliths for brands that refuse to blend in.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-paper/10 flex items-center justify-center hover:bg-brand hover:border-brand transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 md:col-start-6">
            <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand mb-6">Navigation</h5>
            <ul className="space-y-4 font-mono text-[10px] uppercase tracking-widest">
              <li><a href="#work" className="hover:text-brand transition-colors">Work</a></li>
              <li><a href="#philosophy" className="hover:text-brand transition-colors">Philosophy</a></li>
              <li><a href="#process" className="hover:text-brand transition-colors">Process</a></li>
              <li><a href="#contact" className="hover:text-brand transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand mb-6">Services</h5>
            <ul className="space-y-4 font-mono text-[10px] uppercase tracking-widest text-paper/60">
              <li>Branding</li>
              <li>Web Design</li>
              <li>Product</li>
              <li>Motion</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand mb-6">Newsletter</h5>
            <div className="flex border-b border-paper/20 pb-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-none outline-none font-mono text-[10px] w-full placeholder:text-paper/20"
              />
              <button className="text-brand hover:translate-x-1 transition-transform">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-paper/10 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/20">
          <div>© 2024 KRAFTEN STUDIO. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-paper transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-paper transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Philosophy />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
