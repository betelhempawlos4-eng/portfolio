import { Github, ExternalLink } from "lucide-react";
import { Section } from "./Section";
import { motion } from "framer-motion";

import cloudsyncImg from "@/assets/projects/cloudsync.png";
import chatuiImg from "@/assets/projects/chatui.png";
import devmetricsImg from "@/assets/projects/devmetrics.png";
import ecotrackImg from "@/assets/projects/ecotrack.png";

const projects = [
  {
    title: "CloudSync Dashboard",
    description: "A comprehensive analytics platform for cloud infrastructure. Features real-time resource monitoring, cost optimization suggestions, and predictive scaling models that have saved clients an average of 34% on cloud spend.",
    tech: ["React", "TypeScript", "Tailwind", "Recharts"],
    image: cloudsyncImg,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    accent: "#a855f7",
    glow: "rgba(168,85,247,0.4)",
    links: { github: "#", live: "#" }
  },
  {
    title: "OpenAI Chat UI",
    description: "A sleek, modern interface for interacting with LLMs. Includes conversation history, smart prompt templates, streaming responses with markdown support, and a context window visualizer.",
    tech: ["Next.js", "OpenAI API", "Framer Motion", "Zustand"],
    image: chatuiImg,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    accent: "#ec4899",
    glow: "rgba(236,72,153,0.4)",
    links: { github: "#", live: "#" }
  },
  {
    title: "DevMetrics",
    description: "An engineering productivity tool that integrates with GitHub to provide actionable insights into code review speed, merge times, and sprint velocity. Used by 3 engineering teams with 50+ developers.",
    tech: ["React", "Node.js", "PostgreSQL", "GitHub API"],
    image: devmetricsImg,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    accent: "#38bdf8",
    glow: "rgba(56,189,248,0.4)",
    links: { github: "#", live: "#" }
  },
  {
    title: "EcoTrack App",
    description: "A personal carbon footprint tracker that gamifies sustainability. Users log daily activities, earn badges for hitting green milestones, and see their cumulative environmental impact over time with beautiful D3 charts.",
    tech: ["React Native", "Express", "MongoDB", "D3.js"],
    image: ecotrackImg,
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    accent: "#34d399",
    glow: "rgba(52,211,153,0.4)",
    links: { github: "#", live: "#" }
  }
];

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
              key={project.title}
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
              {/* Image with gradient overlay */}
              <div className="relative aspect-video overflow-hidden">
                <div
                  className="absolute inset-0 z-10 opacity-60 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ background: project.gradient }}
                />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                />
                {/* Links overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.links.github}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/60 text-white text-sm font-bold backdrop-blur-sm border border-white/20 hover:bg-black/80 transition-all"
                  >
                    <Github size={16} /> Code
                  </a>
                  <a
                    href={project.links.live}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-bold"
                    style={{ background: project.gradient }}
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>

              {/* Content */}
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
      </div>
    </Section>
  );
}
