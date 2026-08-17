import { Code2, Globe, Wrench, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function Skills() {
  const { skills } = portfolioConfig;

  return (
    <section id="skills" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Technical Skills
          </h2>
          <div className="h-1 w-20 bg-emerald-400 mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-400 mt-4 sm:text-lg">
            A comprehensive list of core technologies, environments, and languages I work with.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Category 1: Languages */}
          <div className="glass-card p-6 sm:p-8 rounded-xl flex flex-col space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
                <Code2 size={24} />
              </div>
              <h3 className="font-display font-semibold text-xl text-white">
                Programming Languages
              </h3>
            </div>
            <div className="h-[1px] bg-zinc-800"></div>
            <div className="space-y-4 flex-grow text-left">
              {skills.languages.map((skill, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-zinc-200">{skill.name}</span>
                    <span className="text-xs font-mono text-zinc-500">{skill.level}</span>
                  </div>
                  {/* Progress Indicator */}
                  <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/40">
                    <div
                      className={`h-full rounded-full bg-linear-to-r from-indigo-500 to-emerald-400`}
                      style={{
                        width:
                          skill.level === 'Expert'
                            ? '95%'
                            : skill.level === 'Advanced'
                            ? '85%'
                            : '70%',
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category 2: Web Stack & Cloud */}
          <div className="glass-card p-6 sm:p-8 rounded-xl flex flex-col space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 rounded-lg">
                <Globe size={24} />
              </div>
              <h3 className="font-display font-semibold text-xl text-white">
                Web Stack &amp; Cloud
              </h3>
            </div>
            <div className="h-[1px] bg-zinc-800"></div>
            <div className="flex flex-wrap gap-2.5 flex-grow content-start">
              {skills.webAndCloud.map((skill, index) => (
                <div
                  key={index}
                  className="px-3 py-2 rounded-lg bg-zinc-900/60 border border-zinc-800/60 hover:border-emerald-500/30 hover:bg-zinc-900 transition-colors flex flex-col items-start gap-0.5"
                >
                  <span className="text-sm font-medium text-zinc-200">{skill.name}</span>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {skill.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category 3: Tools & Utilities */}
          <div className="glass-card p-6 sm:p-8 rounded-xl flex flex-col space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
                <Wrench size={24} />
              </div>
              <h3 className="font-display font-semibold text-xl text-white">
                Tools &amp; Infrastructure
              </h3>
            </div>
            <div className="h-[1px] bg-zinc-800"></div>
            <div className="space-y-4 flex-grow text-left">
              {skills.tools.map((tool, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-zinc-900/30 border border-zinc-800/50 hover:bg-zinc-900/50 transition-colors"
                >
                  <span className="text-sm font-medium text-zinc-200">{tool.name}</span>
                  <span className="text-xs font-mono text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                    {tool.type}
                  </span>
                </div>
              ))}
              
              <div className="pt-6 border-t border-zinc-800 mt-2 space-y-3">
                <h4 className="text-xs font-mono font-semibold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-indigo-400" />
                  Engineering Standards
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Focus on building RESTful API design, database schemas, secure multi-tenant authentication, and serverless architectures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
