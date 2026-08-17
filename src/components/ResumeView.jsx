import { portfolioConfig } from '../config';

export default function ResumeView() {
  const { personal, skills, projects, certifications } = portfolioConfig;

  return (
    <div className="print-container hidden mx-auto max-w-[800px] p-8 text-black bg-white font-serif leading-relaxed text-sm">
      {/* Header Info */}
      <div className="text-center border-b-2 print-border pb-4 mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 print-text-dark font-sans">
          {personal.name}
        </h1>
        <p className="text-sm font-semibold text-gray-700 print-text-muted mt-1 uppercase tracking-wider font-sans">
          {personal.title}
        </p>
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 print-text-muted mt-3 font-mono">
          <div>📍 {personal.location}</div>
          <div>•</div>
          <div>✉️ {personal.email}</div>
          <div>•</div>
          <div>🔗 github.com/pandeyharsh9356</div>
          <div>•</div>
          <div>🔗 linkedin.com/in/harsh-pandey-9162913a7</div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="space-y-6 text-left">
        {/* Education Section */}
        <div>
          <h2 className="text-sm font-bold text-gray-800 print-text-dark uppercase tracking-widest border-b print-border pb-1 font-sans mb-3">
            Education
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between font-semibold text-gray-900 print-text-dark text-xs sm:text-sm">
                <span>{personal.degree.postgrad.name}</span>
                <span className="font-mono text-xs">{personal.degree.postgrad.status}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600 print-text-muted">
                <span>{personal.degree.postgrad.college} — {personal.degree.postgrad.university}</span>
                <span className="font-mono">Expected 2028</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                <strong>Focus:</strong> {personal.degree.postgrad.focus.join(', ')}
              </div>
            </div>
            <div>
              <div className="flex justify-between font-semibold text-gray-900 print-text-dark text-xs sm:text-sm">
                <span>{personal.degree.undergrad.name}</span>
                <span className="font-mono text-xs">{personal.degree.undergrad.status}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-600 print-text-muted">
                <span>{personal.degree.undergrad.college} — {personal.degree.undergrad.university}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div>
          <h2 className="text-sm font-bold text-gray-800 print-text-dark uppercase tracking-widest border-b print-border pb-1 font-sans mb-3">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <h3 className="font-bold text-gray-700 print-text-dark mb-1 font-sans">Languages</h3>
              <p className="text-gray-600 print-text-muted">
                {skills.languages.map(l => `${l.name} (${l.level})`).join(', ')}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-700 print-text-dark mb-1 font-sans">Web Stack &amp; Databases</h3>
              <p className="text-gray-600 print-text-muted">
                {skills.webAndCloud.map(w => w.name).join(', ')}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-700 print-text-dark mb-1 font-sans">Tools &amp; Infrastructure</h3>
              <p className="text-gray-600 print-text-muted">
                {skills.tools.map(t => t.name).join(', ')}
              </p>
            </div>
          </div>
        </div>

        {/* Experience & Leadership */}
        <div>
          <h2 className="text-sm font-bold text-gray-800 print-text-dark uppercase tracking-widest border-b print-border pb-1 font-sans mb-3">
            Experience &amp; Leadership
          </h2>
          <div>
            <div className="flex justify-between font-semibold text-gray-900 print-text-dark text-xs sm:text-sm">
              <span>{personal.about.leadership.title}</span>
              <span className="font-mono text-xs">Founder</span>
            </div>
            <p className="text-xs text-gray-600 print-text-muted leading-relaxed mt-1">
              {personal.about.leadership.description}
            </p>
          </div>
        </div>

        {/* Featured Projects */}
        <div>
          <h2 className="text-sm font-bold text-gray-800 print-text-dark uppercase tracking-widest border-b print-border pb-1 font-sans mb-3">
            Featured Projects
          </h2>
          <div className="space-y-4">
            {projects.map((project, idx) => (
              <div key={idx}>
                <div className="flex justify-between font-semibold text-gray-900 print-text-dark text-xs sm:text-sm">
                  <span>{project.title} — {project.subtitle}</span>
                  <span className="font-mono text-[10px] text-gray-500">{project.stack.join(', ')}</span>
                </div>
                <p className="text-xs text-gray-700 print-text-dark mt-0.5">{project.description}</p>
                <ul className="list-disc list-inside text-[11px] text-gray-600 print-text-muted mt-1 space-y-0.5 pl-2">
                  {project.highlights.map((highlight, hIdx) => (
                    <li key={hIdx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h2 className="text-sm font-bold text-gray-800 print-text-dark uppercase tracking-widest border-b print-border pb-1 font-sans mb-3">
            Certifications
          </h2>
          <ul className="list-disc list-inside text-xs text-gray-600 print-text-muted space-y-1 pl-2">
            {certifications.map((cert, idx) => (
              <li key={idx}>
                <strong>{cert.title}</strong> — {cert.issuer} (via {cert.platform}, Issued {cert.date})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
