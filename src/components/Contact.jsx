import { Mail, Github, Linkedin, Phone } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function Contact() {
  const { personal } = portfolioConfig;

  const channels = [
    {
      title: "Email Address",
      value: personal.email,
      href: personal.socials.email,
      icon: <Mail size={24} />,
      colorClass: "text-indigo-400 bg-indigo-600/10 border-indigo-500/20 group-hover:bg-indigo-600/20",
      borderHover: "hover:border-indigo-500/30",
      cta: "Send Email"
    },
    {
      title: "WhatsApp Chat",
      value: "Message Direct",
      href: `${personal.socials.whatsapp}?text=Hi%20Harsh,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`,
      target: "_blank",
      rel: "noopener noreferrer",
      icon: <Phone size={24} />,
      colorClass: "text-emerald-400 bg-emerald-600/10 border-emerald-500/20 group-hover:bg-emerald-600/20",
      borderHover: "hover:border-emerald-500/30",
      cta: "Open Chat"
    },
    {
      title: "LinkedIn",
      value: "harsh-pandey",
      href: personal.socials.linkedin,
      target: "_blank",
      rel: "noopener noreferrer",
      icon: <Linkedin size={24} />,
      colorClass: "text-indigo-400 bg-indigo-600/10 border-indigo-500/20 group-hover:bg-indigo-600/20",
      borderHover: "hover:border-indigo-500/30",
      cta: "Connect"
    },
    {
      title: "GitHub",
      value: "pandeyharsh9356",
      href: personal.socials.github,
      target: "_blank",
      rel: "noopener noreferrer",
      icon: <Github size={24} />,
      colorClass: "text-emerald-400 bg-emerald-600/10 border-emerald-500/20 group-hover:bg-emerald-600/20",
      borderHover: "hover:border-emerald-500/30",
      cta: "View Projects"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-zinc-900/30 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Get in Touch
          </h2>
          <div className="h-1 w-20 bg-indigo-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-zinc-400 mt-4 sm:text-lg">
            Let's discuss new projects, AI/ML opportunities, or educational collaborations.
          </p>
        </div>

        {/* Contact Channels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {channels.map((channel, index) => (
            <a
              key={index}
              href={channel.href}
              target={channel.target}
              rel={channel.rel}
              className={`glass-card p-6 sm:p-8 rounded-xl text-center sm:text-left flex flex-col justify-between gap-6 transition-all duration-300 group ${channel.borderHover} hover:scale-[1.02] hover:shadow-lg`}
            >
              <div className="flex flex-col items-center sm:items-start gap-4">
                <div className={`p-3 border rounded-lg transition-colors ${channel.colorClass}`}>
                  {channel.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider">{channel.title}</h4>
                  <span className="text-sm font-semibold text-zinc-200 group-hover:text-white break-all block">{channel.value}</span>
                </div>
              </div>
              <div className="text-xs font-mono text-indigo-400 group-hover:text-emerald-400 transition-colors flex items-center justify-center sm:justify-start gap-1 font-bold">
                {channel.cta} →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
