// Portfolio Data Configuration for Harsh Pandey

export const portfolioConfig = {
  personal: {
    name: "Harsh Pandey",
    title: "Full-Stack Developer & Aspiring AI/ML Engineer",
    location: "Ghatkopar, Mumbai, India",
    email: "pandeyharsh9356@gmail.com",
    degree: {
      undergrad: {
        name: "Bachelor of Science in Information Technology (B.Sc IT)",
        college: "Bunts Sangha Anna Leela College",
        university: "Mumbai University",
        status: "Completed"
      },
      postgrad: {
        name: "Master of Science in Information Technology (M.Sc IT)",
        college: "Bunts Sangha Anna Leela College",
        university: "Mumbai University",
        status: "Pursuing (Expected 2028)",
        focus: ["Artificial Intelligence", "Machine Learning", "Software Engineering"]
      }
    },
    tagline: "Building scalable web applications, REST APIs, and AI-driven solutions with clean code.",
    about: {
      bio: "I am a Full-Stack Developer and Aspiring AI/ML Engineer based in Mumbai, India. Currently pursuing my M.Sc in Information Technology, my academic focus centers on artificial intelligence, machine learning algorithms, and advanced software engineering. I design and build highly performant, type-safe full-stack web platforms and backend APIs.",
      leadership: {
        title: "Founder & Educator at SciCom Academy",
        description: "Leading digital strategy, technical communication instruction, and educational content delivery. Driving curriculum development and technical education for aspiring developers."
      }
    },
    socials: {
      github: "https://github.com/pandeyharsh9356",
      linkedin: "https://linkedin.com/in/harsh-pandey-9162913a7",
      whatsapp: "https://wa.me/918369494815", // Configurable WhatsApp URL
      email: "mailto:pandeyharsh9356@gmail.com"
    }
  },
  skills: {
    languages: [
      { name: "Python", level: "Advanced", icon: "Python" },
      { name: "Java", level: "Intermediate", icon: "Java" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "JS" },
      { name: "TypeScript", level: "Intermediate", icon: "TS" },
      { name: "HTML5", level: "Expert", icon: "HTML" },
      { name: "CSS3", level: "Advanced", icon: "CSS" }
    ],
    webAndCloud: [
      { name: "React.js", category: "Frontend" },
      { name: "Next.js 15", category: "Frontend/Backend" },
      { name: "Node.js", category: "Backend" },
      { name: "Express.js", category: "Backend" },
      { name: "MongoDB", category: "Database" },
      { name: "Firebase", category: "BaaS" },
      { name: "REST APIs", category: "Architecture" },
      { name: "Prisma ORM", category: "ORM" },
      { name: "Clerk Auth", category: "Auth" },
      { name: "UploadThing", category: "Storage" }
    ],
    tools: [
      { name: "Git & GitHub", type: "VCS" },
      { name: "VS Code", type: "IDE" },
      { name: "Postman", type: "API Testing" },
      { name: "Vercel & Netlify", type: "Deployment" }
    ]
  },
  projects: [
    {
      id: "docquery",
      title: "DocQuery",
      subtitle: "Document Intelligence Platform",
      description: "A multi-tenant software-as-a-service (SaaS) document intelligence platform that allows users to upload documents, extract structured insights, and query their files in real time.",
      stack: ["Next.js 15", "TypeScript", "Prisma ORM", "MongoDB", "Clerk", "UploadThing", "Vercel"],
      highlights: [
        "Multi-tenant authentication & access control via Clerk.",
        "Secure, high-speed file uploads integrated via UploadThing.",
        "Type-safe database interactions using Prisma ORM with MongoDB.",
        "Server-Side Rendered (SSR) pages utilizing the Next.js App Router for optimal SEO and performance."
      ],
      links: {
        live: "https://docquery-intel.vercel.app",
        github: "https://github.com/pandeyharsh9356/DocQuery"
      }
    },
    {
      id: "stylecart",
      title: "StyleCart",
      subtitle: "E-Commerce Fashion Platform",
      description: "A high-performance fashion retail application featuring real-time payment gateway integration, smooth product search filters, and an optimized admin panel dashboard.",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase Auth", "Razorpay API", "Tailwind CSS"],
      highlights: [
        "Razorpay Payment Gateway API integration supporting secure, live transaction processing.",
        "Firebase Google Authentication for fast, frictionless user onboarding.",
        "Dynamic MongoDB database models for orders, users, and scalable inventory catalog.",
        "Fully responsive UI styled using utility-first Tailwind classes."
      ],
      links: {
        live: "https://stylecart-shop.netlify.app",
        github: "https://github.com/pandeyharsh9356/StyleCart"
      }
    },
    {
      id: "apex-global-visas",
      title: "Apex Global Visas",
      subtitle: "Immigration Advisory Platform",
      description: "A professional agency platform built for immigration advisory services, featuring serverless lead capturing, contact forms, and client dashboard.",
      stack: ["React.js", "Tailwind CSS", "Node.js", "Netlify Serverless", "Resend API"],
      highlights: [
        "Production-ready business-to-client advisory web application.",
        "Serverless form handlers processing complex inquiries without dedicated backend instances.",
        "Automated custom email confirmations and lead routing via Resend API.",
        "Fully optimized performance, SEO metadata, and accessible forms."
      ],
      links: {
        live: "https://apexglobalvisas.com",
        github: "https://github.com/pandeyharsh9356/apex-global-visas"
      }
    }
  ],
  certifications: [
    {
      title: "Crash Course on Python",
      issuer: "Google",
      platform: "Coursera",
      credentialUrl: "https://coursera.org/verify/google-python",
      date: "2024"
    },
    {
      title: "Introduction to Artificial Intelligence (AI)",
      issuer: "IBM",
      platform: "Coursera",
      credentialUrl: "https://coursera.org/verify/ibm-ai-intro",
      date: "2025"
    }
  ]
};
