import { Award, CheckCircle, ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function Certifications() {
  const { certifications } = portfolioConfig;

  return (
    <section id="certifications" className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Licenses &amp; Certifications
          </h2>
          <div className="h-1 w-20 bg-emerald-400 mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-400 mt-4 sm:text-lg">
            Credential validations demonstrating expertise in foundations of computer science and Artificial Intelligence.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="glass-card p-6 sm:p-8 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-emerald-500/30 transition-all duration-300 relative group overflow-hidden"
            >
              {/* Subtle background gradient glow */}
              <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-indigo-500/5 blur-2xl group-hover:scale-150 duration-500"></div>

              <div className="flex items-center gap-4">
                {/* Certificate Icon Container */}
                <div className="p-3.5 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-lg shrink-0">
                  <Award size={24} />
                </div>
                <div className="text-left space-y-1">
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-white">
                    {cert.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400 font-mono">
                    <span className="font-bold text-zinc-300">{cert.issuer}</span>
                    <span className="text-zinc-600">•</span>
                    <span>{cert.platform}</span>
                    <span className="text-zinc-600">•</span>
                    <span>Issued {cert.date}</span>
                  </div>
                  
                  {/* Verified Check Badge */}
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-400 font-semibold mt-2">
                    <CheckCircle size={10} />
                    Credential Verified
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-2 sm:py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-white text-sm font-medium transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                Verify
                <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
