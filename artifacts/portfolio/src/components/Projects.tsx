import { Github, ExternalLink, Plus } from "lucide-react";
import { Section } from "./Section";
import { motion } from "framer-motion";

type Project = {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  accent: string;
  glow: string;
  links: { github: string; live: string };
  image?: string;
  placeholder?: boolean;
  comingSoon?: boolean;
};

const projects: Project[] = [
  {
    title: "EduAI",
    description: "An AI-powered educational platform designed to personalise learning for students. EduAI adapts content to individual learning styles, provides smart quizzes, and helps students track their academic progress with intelligent recommendations.",
    tech: ["React", "AI/ML", "Node.js", "JavaScript"],
    gradient: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
    accent: "#a855f7",
    glow: "rgba(168,85,247,0.4)",
    links: { github: "#", live: "https://eduai-3k9k.onrender.com/" },
  },
  {
    title: "Sign Language Translator",
    description: "A real-time sign language translation app that uses computer vision to detect and interpret hand gestures, converting them into readable text. Built to bridge communication gaps for the deaf and hard-of-hearing community.",
    tech: ["Python", "Computer Vision", "AI/ML", "React"],
    gradient: "linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)",
    accent: "#38bdf8",
    glow: "rgba(56,189,248,0.4)",
    links: { github: "#", live: "https://sign-language-translator-vq00.onrender.com/" },
  },
  {
    title: "CropDR",
    description: "An AI-powered crop disease detection app that helps farmers identify plant diseases from photos taken on their smartphones. Provides diagnosis and treatment recommendations to protect crops and improve agricultural outcomes.",
    tech: ["AI/ML", "React Native", "Python", "Computer Vision"],
    gradient: "linear-gradient(135deg, #34d399 0%, #6ead3a 100%)",
    accent: "#34d399",
    glow: "rgba(52,211,153,0.4)",
    links: { github: "#", live: "https://cropdr-dqqq.onrender.com" },
  },
  {
    title: "Hospital Management System",
    description: "A comprehensive hospital management system that streamlines patient registration, appointment scheduling, medical records, billing, and staff management — making hospital operations more efficient and organised.",
    tech: ["React", "Node.js", "PostgreSQL", "Express"],
    gradient: "linear-gradient(135deg, #f97316 0%, #fbbf24 100%)",
    accent: "#f97316",
    glow: "rgba(249,115,22,0.4)",
    links: { github: "#", live: "#" },
  },
  {
    title: "Portfolio Website",
    description: "This very portfolio — a fully responsive, animated personal website with a working contact form, email notifications, and PostgreSQL backend storage.",
    tech: ["React", "TypeScript", "Tailwind", "Node.js", "PostgreSQL"],
    gradient: "linear-gradient(135deg, #ec4899 0%, #818cf8 100%)",
    accent: "#ec4899",
    glow: "rgba(236,72,153,0.4)",
    links: { github: "#", live: "#" },
  },
  {
    title: "Add Your Project",
    description: "Space reserved for your next project. Share your GitHub link, live demo, project photo, and description — and this card will come to life.",
    tech: ["Coming Soon"],
    gradient: "linear-gradient(135deg, #818cf8 0%, #38bdf8 100%)",
    accent: "#818cf8",
    glow: "rgba(129,140,248,0.4)",
    links: { github: "#", live: "#" },
    comingSoon: true,
  },
];

function ProjectImage({ project }: { project: Project }) {
  if (project.comingSoon) {
    return (
      <div className="relative aspect-video overflow-hidden flex items-center justify-center" style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="absolute inset-0 opacity-20" style={{ background: project.gradient }} />
        <div className="relative z-10 flex flex-col items-center gap-3 text-center px-8">
          <div className="w-14 h-14 rounded-2xl border-2 border-dashed flex items-center justify-center" style={{ borderColor: `${project.accent}60` }}>
            <Plus size={24} style={{ color: project.accent }} />
          </div>
          <p className="text-sm font-bold" style={{ color: project.accent }}>Coming Soon</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden group">
      <div className="absolute inset-0" style={{ background: project.gradient, opacity: 0.85 }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <h3 className="text-2xl font-extrabold text-white/80 tracking-tight">{project.title}</h3>
      </div>
      <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {project.links.github !== "#" && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/60 text-white text-sm font-bold backdrop-blur-sm border border-white/20 hover:bg-black/80 transition-all"
          >
            <Github size={16} /> Code
          </a>
        )}
        {project.links.live !== "#" && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-bold"
            style={{ background: project.gradient }}
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        )}
        {project.links.github === "#" && project.links.live === "#" && (
          <span className="px-5 py-2.5 rounded-full bg-black/60 text-white/50 text-sm font-bold backdrop-blur-sm border border-white/10">
            Links coming soon
          </span>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <Section id="projects" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full blur-[140px] opacity-15" style={{ background: "radial-gradient(circle, #ec4899, #f97316)" }} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#ec4899" }}>03. selected work</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Things I've
            <span className="text-transparent bg-clip-text ml-3" style={{ backgroundImage: "linear-gradient(135deg, #ec4899, #f97316, #fbbf24)" }}>
              built
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title + index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl overflow-hidden border flex flex-col group transition-all duration-300"
              style={{
                borderColor: `${project.accent}33`,
                background: "rgba(255,255,255,0.03)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px ${project.glow}`;
                (e.currentTarget as HTMLElement).style.borderColor = `${project.accent}66`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = `${project.accent}33`;
              }}
            >
              <ProjectImage project={project} />

              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-extrabold mb-3" style={{ color: project.accent }}>{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: `${project.accent}18`, color: project.accent, border: `1px solid ${project.accent}40` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 p-6 rounded-2xl border border-dashed text-center"
          style={{ borderColor: "rgba(168,85,247,0.3)", background: "rgba(168,85,247,0.04)" }}
        >
          <p className="text-muted-foreground text-sm">
            <span className="font-bold" style={{ color: "#a855f7" }}>More projects coming soon.</span>{" "}
            Just let me know and I'll add your project links, photos, and descriptions here.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
