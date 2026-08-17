import { Terminal, Code, ArrowRight, FileText, Send } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function Hero() {
  const { personal } = portfolioConfig;

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-zinc-950 bg-grid-pattern"
    >
      {/* Background Glowing Ambient Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-indigo-600/10 blur-3xl animate-pulse-glow z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-emerald-600/10 blur-3xl animate-pulse-glow z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Area */}
        <div className="lg:col-span-7 text-left space-y-6 sm:space-y-8">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs sm:text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for Freelance & AI/ML Collaborations
          </div>

          {/* Headline & Title */}
          <div className="space-y-4">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
              Harsh Pandey
            </h1>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-gradient bg-linear-to-r from-indigo-400 via-indigo-200 to-emerald-400">
              Full-Stack Developer &amp; Aspiring AI/ML Engineer
            </h2>
          </div>

          {/* Tagline */}
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {personal.tagline}
          </p>

          {/* Call-to-Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleScroll('projects')}
              className="glow-btn px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-900/20"
            >
              View Projects
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => handleScroll('contact')}
              className="px-6 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 font-medium hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Contact Me
              <Send size={18} />
            </button>
            <a
              href="/Harsh_Pandey.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Harsh_Pandey.pdf"
              className="px-6 py-3 rounded-lg bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 font-medium hover:bg-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText size={18} />
              Download Resume
            </a>
          </div>
        </div>

        {/* Visual Mock Terminal */}
        <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none">
          <div className="w-full rounded-xl overflow-hidden glass-card shadow-2xl">
            {/* Top Bar */}
            <div className="bg-zinc-900/80 px-4 py-3 flex items-center justify-between border-b border-zinc-800">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
              </div>
              <div className="text-zinc-500 text-xs font-mono flex items-center gap-1.5">
                <Terminal size={12} />
                harsh_pandey.js
              </div>
              <div className="w-8"></div>
            </div>

            {/* Code Body */}
            <div className="p-5 sm:p-6 font-mono text-left text-xs sm:text-sm leading-relaxed space-y-4">
              <div>
                <span className="text-pink-500">const</span>{' '}
                <span className="text-blue-400">developer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">name:</span>{' '}
                <span className="text-emerald-300">"{personal.name}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">education:</span> &#123;
              </div>
              <div className="pl-8">
                <span className="text-zinc-400">degree:</span>{' '}
                <span className="text-emerald-300">"M.Sc IT"</span>,
              </div>
              <div className="pl-8">
                <span className="text-zinc-400">focus:</span> [
                <span className="text-amber-300">"AI/ML"</span>,{' '}
                <span className="text-amber-300">"Full-Stack"</span>]
              </div>
              <div className="pl-4">&#125;,</div>
              <div className="pl-4">
                <span className="text-zinc-400">skills:</span> [
                <span className="text-indigo-400">"React"</span>,{' '}
                <span className="text-indigo-400">"Node"</span>,{' '}
                <span className="text-indigo-400">"Python"</span>,{' '}
                <span className="text-indigo-400">"ML"</span>]
              </div>
              <div>&#125;;</div>

              <div className="pt-2 border-t border-zinc-800 text-zinc-500">
                // Ready to build the future.
              </div>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">&gt;</span>
                <span className="text-zinc-300 animate-pulse">|</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
