import { useState, useEffect } from 'react';
import { ArrowUp, Terminal, Heart } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ResumeView from './components/ResumeView';
import { portfolioConfig } from './config';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { personal } = portfolioConfig;

  // Track scroll position to show back-to-top button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-indigo-500/30 selection:text-white">
      {/* Site Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      {/* Sleek Glassmorphic Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950/60 py-8 text-center text-xs text-zinc-500 font-mono relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex justify-center items-center gap-1.5 text-zinc-400">
            <Terminal size={14} className="text-emerald-400" />
            <span>Compiled successfully. Zero warnings.</span>
          </div>
          <div className="flex justify-center items-center gap-1">
            <span>Built with React &amp; Tailwind v4 by</span>
            <span className="text-zinc-300 font-semibold">{personal.name}</span>
            <span>using</span>
            <Heart size={10} className="text-rose-500 fill-rose-500" />
          </div>
          <div className="text-[10px] text-zinc-600">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Print-Only Resume Component (Hidden from screen view) */}
      <ResumeView />

      {/* Floating Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3 rounded-lg bg-zinc-900/80 backdrop-blur-md border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800/80 hover:border-zinc-700 transition-all duration-300 shadow-xl cursor-pointer z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        title="Back to Top"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
