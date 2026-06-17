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
    description: "A comprehensive analytics platform for cloud infrastructure. Features real-time resource monitoring, cost optimization suggestions, and predictive scaling models.",
    tech: ["React", "TypeScript", "Tailwind", "Recharts"],
    image: cloudsyncImg,
    links: { github: "#", live: "#" }
  },
  {
    title: "OpenAI Chat UI",
    description: "A sleek, modern interface for interacting with LLMs. Includes conversation history, prompt templates, and streaming responses with markdown support.",
    tech: ["Next.js", "OpenAI API", "Framer Motion", "Zustand"],
    image: chatuiImg,
    links: { github: "#", live: "#" }
  },
  {
    title: "DevMetrics",
    description: "An engineering productivity tool that integrates with GitHub to provide actionable insights into code review speed, merge times, and sprint velocity.",
    tech: ["React", "Node.js", "PostgreSQL", "GitHub API"],
    image: devmetricsImg,
    links: { github: "#", live: "#" }
  },
  {
    title: "EcoTrack App",
    description: "A personal carbon footprint tracker that gamifies sustainability. Users can log daily activities and see their environmental impact over time.",
    tech: ["React Native", "Express", "MongoDB", "D3.js"],
    image: ecotrackImg,
    links: { github: "#", live: "#" }
  }
];

export function Projects() {
  return (
    <Section id="projects">
      <h2 className="text-3xl font-bold mb-12 flex items-center">
        <span className="text-primary mr-3">02.</span> Selected Work
      </h2>
      
      <div className="space-y-24">
        {projects.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={project.title} className="relative grid md:grid-cols-12 gap-8 items-center group">
              {/* Image */}
              <motion.div 
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`md:col-span-7 relative z-10 rounded-xl overflow-hidden ${isEven ? 'md:col-start-1' : 'md:col-start-6'}`}
              >
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full object-cover aspect-video grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </motion.div>
              
              {/* Content */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`md:col-span-6 relative z-20 ${isEven ? 'md:col-start-7 md:text-right' : 'md:col-start-1 md:text-left'}`}
              >
                <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold text-foreground mb-6">{project.title}</h3>
                
                <div className="bg-secondary/95 backdrop-blur border border-white/5 p-6 rounded-xl shadow-2xl mb-6 relative">
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                
                <ul className={`flex flex-wrap gap-4 font-mono text-sm text-muted-foreground mb-8 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                  {project.tech.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                
                <div className={`flex items-center gap-4 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                  <a href={project.links.github} className="text-muted-foreground hover:text-primary transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.links.live} className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
