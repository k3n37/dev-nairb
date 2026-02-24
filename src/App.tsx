import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ArrowRight, 
  ExternalLink, 
  Terminal, 
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Cpu,
  Layers,
  Activity,
  Shield,
  Zap
} from 'lucide-react';
import { DOMAINS, METRICS, PROGRESSION, Domain } from './constants';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl">
    <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded bg-emerald-500 flex items-center justify-center">
          <Cpu className="w-6 h-6 text-zinc-950" />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-lg tracking-tighter text-white leading-none">DEV NAIRB</span>
          <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest mt-1">Systems Architect</span>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-10 text-xs font-mono uppercase tracking-widest">
        <a href="#domains" className="nav-link">Domains</a>
        <a href="#mastery" className="nav-link">Mastery</a>
        <a href="#lab" className="nav-link">Systems Lab</a>
        <a href="#about" className="nav-link">About</a>
      </div>
      <a href="#contact" className="btn-secondary text-xs uppercase tracking-widest py-2 px-4">
        Connect
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-48 pb-32 overflow-hidden">
    {/* Subtle radial glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full -z-10" />
    
    <div className="section-container text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-zinc-900 border border-white/5 text-zinc-500 text-[10px] font-mono uppercase tracking-[0.2em] mb-8">
          <Activity className="w-3 h-3 text-emerald-500" /> System Status: Operational
        </div>
        <h1 className="text-6xl md:text-8xl font-bold mb-10 leading-[0.9] tracking-tighter">
          Architecting Systems <br />
          <span className="emerald-gradient-text">Across Boundaries</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-zinc-500 mb-14 leading-relaxed font-light">
          Engineering infrastructure-grade software from core primitives to integrated platforms. 
          Specializing in distributed systems, high-performance backends, and resilient architectures.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          <a href="#domains" className="btn-primary flex items-center gap-2">
            Explore Systems <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#lab" className="btn-secondary flex items-center gap-2">
            View Systems Lab
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const DomainCard: React.FC<{ domain: Domain; onClick: () => void }> = ({ domain, onClick }) => {
  const Icon = domain.icon;
  return (
    <motion.div
      onClick={onClick}
      className="glass-card p-10 rounded-none border-l-2 border-l-transparent hover:border-l-emerald-500 cursor-pointer group relative"
    >
      <div className="flex justify-between items-start mb-8">
        <div className="w-12 h-12 rounded bg-zinc-900 border border-white/5 flex items-center justify-center group-hover:bg-emerald-500 group-hover:border-emerald-400 transition-all duration-500">
          <Icon className="w-6 h-6 text-zinc-400 group-hover:text-zinc-950 transition-colors" />
        </div>
        <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{domain.mastery}</span>
      </div>
      <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors">{domain.title}</h3>
      <p className="text-zinc-500 text-sm leading-relaxed mb-6 line-clamp-2">
        {domain.description}
      </p>
      <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        View Blueprint <ChevronRight className="w-3 h-3" />
      </div>
    </motion.div>
  );
};

const DomainModal = ({ domain, onClose }: { domain: Domain; onClose: () => void }) => {
  const Icon = domain.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
    >
      <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.98, opacity: 0 }}
        className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-zinc-900 border border-white/10 rounded-none p-10 md:p-16 shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-white/5 rounded transition-colors">
          <X className="w-6 h-6 text-zinc-500" />
        </button>

        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded bg-emerald-500 flex items-center justify-center">
                <Icon className="w-7 h-7 text-zinc-950" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">{domain.title}</h2>
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">{domain.mastery} Level</span>
              </div>
            </div>
            
            <p className="text-zinc-400 mb-10 leading-relaxed font-light">
              {domain.description}
            </p>

            <div className="space-y-10">
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4 border-b border-white/5 pb-2">Technical Depth</h4>
                <div className="flex flex-wrap gap-2">
                  {domain.concepts.map(c => (
                    <span key={c} className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[10px] font-mono uppercase tracking-wider">{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4 border-b border-white/5 pb-2">Stack Inventory</h4>
                <div className="flex flex-wrap gap-2">
                  {domain.technologies.map(t => (
                    <span key={t} className="px-3 py-1 border border-emerald-500/20 text-emerald-500 text-[10px] font-mono uppercase tracking-wider">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-16">
            <section>
              <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                <h4 className="text-lg font-bold flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-emerald-500" /> Flagship Implementation
                </h4>
                {domain.flagshipProject.repo && (
                  <a href={domain.flagshipProject.repo} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                )}
              </div>
              <div className="p-8 bg-zinc-950 border border-white/5">
                <h5 className="text-xl font-bold mb-4 text-white">{domain.flagshipProject.title}</h5>
                <p className="text-zinc-400 mb-6 leading-relaxed font-light">{domain.flagshipProject.description}</p>
                <div className="flex gap-4">
                  {domain.flagshipProject.tech.map(t => (
                    <span key={t} className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">{t}</span>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-lg font-bold mb-8 border-b border-white/5 pb-4">Supporting Systems</h4>
              <div className="grid sm:grid-cols-2 gap-6">
                {domain.subprojects.map(p => (
                  <div key={p.title} className="p-6 bg-zinc-950 border border-white/5 hover:border-emerald-500/30 transition-colors">
                    <h6 className="font-bold mb-2 text-zinc-200">{p.title}</h6>
                    <p className="text-xs text-zinc-500 mb-4 leading-relaxed">{p.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map(t => (
                        <span key={t} className="text-[9px] font-mono text-zinc-600 uppercase tracking-tighter">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-lg font-bold mb-8 border-b border-white/5 pb-4">Architectural Blueprint</h4>
              <div className="aspect-video bg-zinc-950 border border-white/5 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:30px_30px]" />
                <div className="text-center z-10 px-10">
                  <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-[0.3em] mb-4">System Topology Visualization</p>
                  <div className="w-48 h-px bg-zinc-800 mx-auto mb-4" />
                  <p className="text-xs text-zinc-700 italic">Encapsulating domain-specific data flow and service orchestration</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const MasterySection = () => (
  <section id="mastery" className="py-32 bg-zinc-900/10">
    <div className="section-container">
      <div className="text-center mb-24">
        <h2 className="text-4xl font-bold mb-6 tracking-tighter">Mastery Progression</h2>
        <p className="text-zinc-500 max-w-xl mx-auto font-light">
          A structured ladder reflecting the evolution of engineering depth from foundational theory to production-grade orchestration.
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto space-y-12">
        {PROGRESSION.map((p, i) => (
          <div key={p.stage} className="group flex items-start gap-12">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded bg-zinc-950 border border-white/10 flex items-center justify-center group-hover:border-emerald-500 transition-colors duration-500">
                <span className="text-zinc-600 group-hover:text-emerald-500 font-mono text-sm transition-colors">{String(i + 1).padStart(2, '0')}</span>
              </div>
              {i < PROGRESSION.length - 1 && <div className="w-px h-24 bg-zinc-800 my-4" />}
            </div>
            <div className="pt-2">
              <h4 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-emerald-400 transition-colors">{p.stage}</h4>
              <p className="text-zinc-500 leading-relaxed font-light">{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SystemsLab = () => (
  <section id="lab" className="py-32 relative">
    <div className="section-container">
      <div className="grid lg:grid-cols-12 gap-20 items-center">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-emerald-500 text-[10px] font-mono uppercase tracking-[0.3em] mb-6">
            <Zap className="w-3 h-3" /> Flagship Integrated System
          </div>
          <h2 className="text-5xl font-bold mb-8 leading-tight tracking-tighter">k3n37 Systems Lab</h2>
          <p className="text-zinc-500 text-lg mb-10 leading-relaxed font-light">
            A unified engineering sandbox where all 12 domains converge. This is not a project; it is a live, self-healing ecosystem orchestrated by a proprietary control plane.
          </p>
          
          <div className="space-y-8 mb-12">
            <div className="p-6 bg-zinc-900/50 border-l-2 border-emerald-500">
              <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-500" /> Zero-Trust Core
              </h4>
              <p className="text-sm text-zinc-500 font-light">Identity-aware proxying with hardware-backed MFA and automated threat mitigation.</p>
            </div>
            <div className="p-6 bg-zinc-900/50 border-l-2 border-emerald-500">
              <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-500" /> Real-time Observability
              </h4>
              <p className="text-sm text-zinc-500 font-light">Unified telemetry stack processing 50k+ metrics/sec with sub-second alerting latency.</p>
            </div>
          </div>

          <button className="btn-primary flex items-center gap-3">
            Enter Lab Environment <ExternalLink className="w-4 h-4" />
          </button>
        </div>
        
        <div className="lg:col-span-7">
          <div className="relative aspect-square bg-zinc-900/50 border border-white/5 rounded p-12 overflow-hidden">
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] [background-size:40px_40px]" />
            
            <div className="relative h-full flex flex-col items-center justify-center">
              {/* Central Node */}
              <div className="w-32 h-32 rounded bg-emerald-500 flex items-center justify-center z-10 shadow-[0_0_40px_rgba(16,185,129,0.1)]">
                <Layers className="w-12 h-12 text-zinc-950" />
              </div>
              
              {/* Orbiting Nodes */}
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <div 
                  key={angle}
                  className="absolute w-12 h-12 rounded bg-zinc-950 border border-emerald-500/30 flex items-center justify-center"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-140px) rotate(-${angle}deg)`
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
              ))}

              {/* Connecting Lines (SVG) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <circle cx="50%" cy="50%" r="140" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="4 4" />
              </svg>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.4em]">System Topology v4.2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="py-32 border-t border-white/5">
    <div className="section-container">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/devnairb/800/1000" 
            alt="Dev Nairb" 
            className="w-full h-full object-cover grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
          <div className="absolute bottom-10 left-10">
            <h3 className="text-3xl font-bold tracking-tighter">Dev Nairb</h3>
            <p className="text-emerald-500 font-mono text-xs uppercase tracking-widest mt-2">Principal Systems Engineer</p>
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-bold mb-10 tracking-tighter">Systems Thinking <br /><span className="text-emerald-500">as a First Principle</span></h2>
          <p className="text-zinc-500 text-lg mb-8 leading-relaxed font-light">
            I approach engineering as the art of managing complexity. My philosophy is rooted in the belief that robust systems are built from simple, well-defined primitives that interact through strict interfaces.
          </p>
          <p className="text-zinc-500 text-lg mb-12 leading-relaxed font-light">
            Whether optimizing a low-latency matching engine or architecting a multi-cloud platform, my focus remains on observability, resilience, and the reduction of entropy within the engineering lifecycle.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-zinc-500 hover:text-emerald-500 transition-colors flex items-center gap-2 text-xs font-mono uppercase tracking-widest">
              <Github className="w-5 h-5" /> GitHub
            </a>
            <a href="#" className="text-zinc-500 hover:text-emerald-500 transition-colors flex items-center gap-2 text-xs font-mono uppercase tracking-widest">
              <Linkedin className="w-5 h-5" /> LinkedIn
            </a>
            <a href="#" className="text-zinc-500 hover:text-emerald-500 transition-colors flex items-center gap-2 text-xs font-mono uppercase tracking-widest">
              <Mail className="w-5 h-5" /> Email
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="py-48 bg-zinc-950 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
    <div className="section-container text-center relative z-10">
      <h2 className="text-5xl md:text-7xl font-bold mb-10 tracking-tighter">Architect the <br /><span className="emerald-gradient-text">Next Great System</span></h2>
      <p className="max-w-xl mx-auto text-zinc-500 mb-16 font-light text-lg">
        Currently open to architectural consultations and high-impact systems engineering roles. 
        Let's discuss how we can build resilient infrastructure for the next generation.
      </p>
      <a 
        href="mailto:dev@nairb.systems" 
        className="inline-flex items-center gap-4 text-3xl md:text-4xl font-bold text-white hover:text-emerald-500 transition-colors tracking-tighter"
      >
        dev@nairb.systems <ArrowRight className="w-8 h-8" />
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-16 border-t border-white/5 bg-zinc-950">
    <div className="section-container flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center">
          <Cpu className="w-5 h-5 text-zinc-950" />
        </div>
        <span className="font-display font-bold text-sm tracking-tighter text-white uppercase">Dev Nairb Systems</span>
      </div>
      <div className="text-zinc-700 text-[10px] font-mono uppercase tracking-[0.3em]">
        &copy; {new Date().getFullYear()} DEV_NAIRB_SYSTEMS // CORE_ENGINE_v4.2
      </div>
      <div className="flex gap-10 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
        <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> System Online</span>
        <span className="flex items-center gap-2">Latency: 14ms</span>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);

  useEffect(() => {
    if (selectedDomain) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedDomain]);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        <section id="domains" className="py-32 border-t border-white/5">
          <div className="section-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
              <div>
                <div className="text-emerald-500 text-[10px] font-mono uppercase tracking-[0.4em] mb-4">System Map</div>
                <h2 className="text-5xl font-bold tracking-tighter">Engineering Domains</h2>
              </div>
              <p className="text-zinc-500 max-w-md font-light leading-relaxed">
                A comprehensive inventory of technical pillars, each representing a specialized layer within the broader systems ecosystem.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-t border-l border-white/5">
              {DOMAINS.map(domain => (
                <DomainCard 
                  key={domain.id} 
                  domain={domain} 
                  onClick={() => setSelectedDomain(domain)} 
                />
              ))}
            </div>
          </div>
        </section>

        <MasterySection />
        <SystemsLab />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      <AnimatePresence>
        {selectedDomain && (
          <DomainModal 
            domain={selectedDomain} 
            onClose={() => setSelectedDomain(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
