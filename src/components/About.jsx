import { GraduationCap, Award, Calendar, BookOpen, Users, Compass } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function About() {
  const { personal } = portfolioConfig;

  return (
    <section id="about" className="py-20 bg-zinc-900/30 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            About &amp; Leadership
          </h2>
          <div className="h-1 w-20 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-400 mt-4 sm:text-lg">
            A combination of academic rigor, leadership enterprise, and technical execution.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Block - Bio */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-xl h-full flex flex-col justify-center space-y-6">
              <div className="p-3 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-lg w-fit">
                <Compass size={24} />
              </div>
              <h3 className="font-display font-semibold text-2xl text-white">
                Personal Background
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
                {personal.about.bio}
              </p>
              <div className="pt-4 border-t border-zinc-800 text-zinc-500 text-xs sm:text-sm font-mono flex flex-wrap gap-x-6 gap-y-2">
                <div>📍 Mumbai, India</div>
                <div>✉️ pandeyharsh9356@gmail.com</div>
              </div>
            </div>
          </div>

          {/* Right Block - Academy & Education */}
          <div className="lg:col-span-7 space-y-6">
            {/* Leadership - SciCom Academy */}
            <div className="glass-card p-6 sm:p-8 rounded-xl relative overflow-hidden group">
              {/* Subtle background gradient glow */}
              <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-emerald-500/5 blur-2xl transition-all group-hover:scale-150 duration-500"></div>

              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="p-3 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 rounded-lg w-fit shrink-0">
                  <Award size={24} />
                </div>
                <div className="space-y-3 text-left">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                    Leadership Spotlight
                  </span>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-white">
                    {personal.about.leadership.title}
                  </h3>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                    {personal.about.leadership.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-zinc-950/40 p-2 rounded-lg border border-zinc-800/40">
                      <Users size={14} className="text-emerald-400" />
                      Content Strategy
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-zinc-950/40 p-2 rounded-lg border border-zinc-800/40">
                      <BookOpen size={14} className="text-emerald-400" />
                      Digital Strategy
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-zinc-950/40 p-2 rounded-lg border border-zinc-800/40">
                      <GraduationCap size={14} className="text-emerald-400" />
                      EdTech Delivery
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Qualification */}
            <div className="glass-card p-6 sm:p-8 rounded-xl text-left space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-lg w-fit">
                  <GraduationCap size={24} />
                </div>
                <h3 className="font-display font-semibold text-xl sm:text-2xl text-white">
                  Academic Record
                </h3>
              </div>

              {/* Timeline Container */}
              <div className="relative border-l border-zinc-800 pl-6 space-y-8 py-2">
                {/* M.Sc IT */}
                <div className="relative">
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 border-2 border-indigo-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-indigo-400 font-semibold">{personal.degree.postgrad.status}</span>
                      <span className="text-zinc-500 flex items-center gap-1">
                        <Calendar size={12} />
                        Expected 2028
                      </span>
                    </div>
                    <h4 className="font-display font-semibold text-base sm:text-lg text-white">
                      {personal.degree.postgrad.name}
                    </h4>
                    <p className="text-zinc-400 text-sm">
                      {personal.degree.postgrad.college} — {personal.degree.postgrad.university}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {personal.degree.postgrad.focus.map((topic, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* B.Sc IT */}
                <div className="relative">
                  <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 border-2 border-zinc-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-700"></span>
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-emerald-400 font-semibold">{personal.degree.undergrad.status}</span>
                    </div>
                    <h4 className="font-display font-semibold text-base sm:text-lg text-white">
                      {personal.degree.undergrad.name}
                    </h4>
                    <p className="text-zinc-400 text-sm">
                      {personal.degree.undergrad.college} — {personal.degree.undergrad.university}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
