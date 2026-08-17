import { ExternalLink, Github, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function Projects() {
  const { projects } = portfolioConfig;

  return (
    <section id="projects" className="py-20 bg-zinc-900/30 border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Featured Projects
          </h2>
          <div className="h-1 w-20 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-400 mt-4 sm:text-lg">
            A showcase of production-ready web platforms, full-stack applications, and backend systems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="glass-card rounded-xl flex flex-col justify-between overflow-hidden group transition-all duration-300 relative"
            >
              {/* Top border glowing line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-indigo-500 to-emerald-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

              {/* Project Card Content */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* Header Info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
                      <Layers size={20} />
                    </span>
                    <div className="flex gap-2">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github size={18} />
                      </a>
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors"
                        title="Live Demonstration"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-white pt-2 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-widest">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed text-left">
                  {project.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 text-left">
                  <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    Key Architecture Highlights
                  </h4>
                  <ul className="space-y-1.5 text-xs text-zinc-400">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 size={12} className="text-emerald-400 mt-0.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack Footer */}
              <div className="px-6 sm:px-8 py-4 bg-zinc-950/60 border-t border-zinc-900 flex flex-wrap gap-1.5">
                {project.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
