import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  ArrowRight, 
  Cpu, 
  Heart, 
  Users, 
  Layers, 
  ChevronRight,
  Settings,
  Sparkles,
  Zap
} from 'lucide-react';

const SavvyLogo = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center md:items-start ${className}`}>
    <div className="flex items-center space-x-3">
      <div className="logo-icon group-hover:scale-110 transition-transform duration-500">
        <div className="w-4 h-4 bg-white/20 rounded-full blur-[2px]"></div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-brand font-extrabold text-2xl tracking-tighter text-white">SAVVY IT</span>
        <span className="font-serif italic text-[10px] text-zinc-400 tracking-wide mt-0.5">Technology, made simple.</span>
      </div>
    </div>
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center bg-black/40 backdrop-blur-md border-b border-white/5">
    <a href="#" className="group">
      <SavvyLogo />
    </a>
    <div className="hidden md:flex space-x-10 text-[10px] font-bold tracking-[0.3em] text-zinc-500">
      <a href="#pillar-1" className="hover:text-white transition-colors">FOUNDATION</a>
      <a href="#pillar-2" className="hover:text-white transition-colors">HEART</a>
      <a href="#pillar-3" className="hover:text-white transition-colors">FUTURE</a>
    </div>
    <button className="px-6 py-2 rounded-full bg-white text-black text-[10px] font-bold tracking-widest hover:bg-zinc-200 transition-all uppercase">
      Contact
    </button>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-32 text-center overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>
    <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-pink-600/5 rounded-full blur-[120px] pointer-events-none"></div>
    
    <div className="max-w-5xl mx-auto z-10">
      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold tracking-[0.2em] text-zinc-400 mb-8 uppercase">
        <Sparkles className="w-3 h-3 text-blue-400" />
        <span>Elevating the Human Experience</span>
      </div>
      
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.05] gradient-text max-w-4xl mx-auto">
        Whether you're an individual, a small business, or a scaling enterprise, we provide the intelligent support systems to make you unstoppable.
      </h1>
      
      <p className="font-serif italic text-xl md:text-2xl text-zinc-500 mb-12 max-w-2xl mx-auto">
        Technology, made simple.
      </p>
      
      <div className="flex flex-col md:flex-row gap-8 justify-center mt-4">
        <button className="group relative flex flex-col items-start p-10 rounded-3xl glass hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-700 w-full md:w-80 text-left">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
             <Users className="w-5 h-5 text-blue-400" />
          </div>
          <span className="text-zinc-500 text-xs font-bold mb-1 uppercase tracking-widest">Individual</span>
          <span className="text-2xl font-bold tracking-tight mb-6 uppercase">PERSONAL EDGE</span>
          <div className="mt-auto flex items-center text-xs font-bold tracking-widest text-blue-400 group-hover:translate-x-2 transition-transform uppercase">
            Start Journey <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </button>

        <button className="group relative flex flex-col items-start p-10 rounded-3xl glass hover:bg-white/[0.04] hover:border-pink-500/30 transition-all duration-700 w-full md:w-80 text-left">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
             <Layers className="w-5 h-5 text-pink-400" />
          </div>
          <span className="text-zinc-500 text-xs font-bold mb-1 uppercase tracking-widest">Business</span>
          <span className="text-2xl font-bold tracking-tight mb-6 uppercase">ENTERPRISE CLASS</span>
          <div className="mt-auto flex items-center text-xs font-bold tracking-widest text-pink-400 group-hover:translate-x-2 transition-transform uppercase">
            Scalability <ArrowRight className="ml-2 w-4 h-4" />
          </div>
        </button>
      </div>
    </div>
  </section>
);

const PillarOne = () => (
  <section id="pillar-1" className="py-32 px-6 bg-zinc-950/50">
    <div className="max-w-6xl mx-auto">
      <div className="pillar-title mb-6">PILLAR 01: FOUNDATION</div>
      <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">IT Support Refined & Humanized</h2>
      <p className="text-xl text-zinc-400 max-w-2xl mb-20 leading-relaxed font-light">
        Technical excellence for everyone. We eliminate friction so you can focus on what matters most.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <div className="space-y-12">
          <div className="flex items-center space-x-4 border-b border-white/5 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Personal Edge</h3>
          </div>
          <div className="space-y-10">
            {[
              { title: "Home Office Setup", desc: "Executive-level productivity environments for your residence." },
              { title: "Device Security", desc: "Protecting your personal data across mobile and desktop devices." },
              { title: "Personal IT Concierge", desc: "Direct access to technical assistance for any personal project." }
            ].map((item, i) => (
              <div key={i} className="group relative pl-8 py-2">
                <div className="absolute left-0 top-0 h-full w-px bg-zinc-800 group-hover:bg-blue-400 transition-colors"></div>
                <h4 className="font-bold text-xl mb-2 group-hover:text-blue-100 transition-colors">{item.title}</h4>
                <p className="text-zinc-500 text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <div className="flex items-center space-x-4 border-b border-white/5 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-pink-400">Enterprise Class</h3>
          </div>
          <div className="space-y-10">
            {[
              { title: "Security & Compliance", desc: "Proactive threat defense and compliance for scaling teams." },
              { title: "Cloud Architecture", desc: "Transition your legacy systems to robust Azure/AWS environments." },
              { title: "Proactive Defense", desc: "Proactive threat defense and compliance for scaling teams." }
            ].map((item, i) => (
              <div key={i} className="group relative pl-8 py-2">
                <div className="absolute left-0 top-0 h-full w-px bg-zinc-800 group-hover:bg-pink-400 transition-colors"></div>
                <h4 className="font-bold text-xl mb-2 group-hover:text-pink-100 transition-colors">{item.title}</h4>
                <p className="text-zinc-500 text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PillarTwo = () => (
  <section id="pillar-2" className="py-32 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <div>
          <div className="pillar-title mb-6">PILLAR 02: HEART</div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-tight">Strategic Empowerment</h2>
          <p className="text-xl text-zinc-400 mb-12 leading-relaxed font-light">
            Technology only works if people can use it confidently. We don't just provide tools; we amplify your ability to use them.
          </p>
          <div className="grid grid-cols-1 gap-6">
            {[
              "AI Literacy and real world use-cases",
              "Practical training and enablement",
              "Clear documentation and SOPs"
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-5 group p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <ChevronRight className="w-4 h-4" />
                </div>
                <span className="text-zinc-300 font-medium text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-pink-500/10 rounded-[40px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <div className="relative glass p-12 md:p-16 rounded-[40px] border-white/10 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-1000 rotate-12">
              <Heart className="w-48 h-48" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-pink-500/10 rounded-2xl flex items-center justify-center mb-8">
                <Zap className="w-6 h-6 text-pink-400" />
              </div>
              <p className="text-2xl leading-relaxed text-zinc-200 font-light italic font-serif">
                "Exclusive training resources, workshops, corporate trainings and individual coaching that builds real understanding."
              </p>
              <div className="mt-12 flex items-center space-x-6">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-zinc-900 border-2 border-zinc-950 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                      0{i}
                    </div>
                  ))}
                </div>
                <div className="h-px w-12 bg-zinc-800"></div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.3em]">Enabling Mastery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PillarThree = () => (
  <section id="pillar-3" className="py-40 px-6 bg-zinc-950 relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-900/5 to-transparent opacity-50"></div>
    
    <div className="max-w-6xl mx-auto relative z-10">
      <div className="pillar-title mb-6 text-center md:text-left">PILLAR 03: FUTURE</div>
      <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center md:text-left tracking-tight">Intelligent Systems</h2>
      
      <div className="mb-24 text-center">
        <blockquote className="text-3xl md:text-5xl font-serif italic mb-10 leading-snug text-zinc-300 max-w-4xl mx-auto">
          “Our value is not in our ability to be a machine, but in our ability to be a human.”
        </blockquote>
        <div className="flex items-center justify-center space-x-4">
          <div className="h-px w-8 bg-zinc-800"></div>
          <cite className="text-zinc-500 font-bold uppercase tracking-[0.4em] text-xs">Deepak Chopra</cite>
          <div className="h-px w-8 bg-zinc-800"></div>
        </div>
      </div>

      <div className="glass p-10 md:p-20 rounded-[48px] border-white/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[100px] -mr-48 -mt-48 transition-all group-hover:bg-blue-500/10"></div>
        <h3 className="text-2xl md:text-3xl font-bold mb-12 text-zinc-100 uppercase tracking-widest leading-snug max-w-2xl">
          Applied intelligence that actually works in real systems and real businesses, with real people.
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16 pt-16 border-t border-white/5">
          <div className="flex flex-col group/item">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover/item:scale-110 transition-transform">
              <Settings className="w-7 h-7 text-blue-400" />
            </div>
            <h4 className="text-xl font-bold mb-5 uppercase tracking-widest text-white">For individuals</h4>
            <p className="text-zinc-400 leading-relaxed text-lg font-light">
              We look at how you manage your life— tasks, reminders, paperwork, schedules…and make it simpler using smart automation.
            </p>
          </div>
          
          <div className="flex flex-col group/item">
            <div className="w-14 h-14 bg-pink-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover/item:scale-110 transition-transform">
              <Cpu className="w-7 h-7 text-pink-400" />
            </div>
            <h4 className="text-xl font-bold mb-5 uppercase tracking-widest text-white">For businesses</h4>
            <p className="text-zinc-400 leading-relaxed text-lg font-light">
              We map workflows, systems, and data flows to translate operational complexity into intelligent, scalable systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 px-6 bg-zinc-950 border-t border-white/5">
    <div className="max-w-6xl mx-auto flex flex-col items-center">
      <SavvyLogo className="mb-12" />
      <div className="flex flex-wrap justify-center gap-12 text-[10px] font-bold tracking-[0.4em] text-zinc-500 mb-16 uppercase">
        <a href="#pillar-1" className="hover:text-white transition-colors">Foundation</a>
        <a href="#pillar-2" className="hover:text-white transition-colors">Heart</a>
        <a href="#pillar-3" className="hover:text-white transition-colors">Future</a>
        <a href="#" className="hover:text-white transition-colors">Privacy</a>
        <a href="#" className="hover:text-white transition-colors">Terms</a>
      </div>
      <div className="w-full pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold tracking-widest text-zinc-600 uppercase">
        <p>&copy; {new Date().getFullYear()} Savvy IT Solutions. Redefining human-tech interaction.</p>
        <p className="mt-4 md:mt-0">Made simple. Made human.</p>
      </div>
    </div>
  </footer>
);

const App = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.2,
      rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.pillar-title').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <PillarOne />
      <PillarTwo />
      <PillarThree />
      <Footer />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);