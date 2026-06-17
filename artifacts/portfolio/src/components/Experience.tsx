import { motion } from "framer-motion";
import { Section } from "./Section";

const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "Acme Corp",
    period: "2021 — Present",
    description: "Led the frontend architecture for the core product dashboard. Mentored junior developers and introduced modern testing practices reducing bug reports by 30%.",
    tech: ["React", "TypeScript", "Next.js", "GraphQL"]
  },
  {
    role: "Full-Stack Developer",
    company: "TechNova Solutions",
    period: "2018 — 2021",
    description: "Developed and maintained multiple client projects ranging from e-commerce platforms to internal CRM tools. Migrated legacy PHP applications to modern Node.js backends.",
    tech: ["Node.js", "Express", "React", "PostgreSQL"]
  },
  {
    role: "Frontend Developer",
    company: "Creative Studio X",
    period: "2016 — 2018",
    description: "Built interactive landing pages and marketing websites for high-profile clients. Collaborated closely with designers to ensure pixel-perfect implementations.",
    tech: ["JavaScript", "HTML/CSS", "Vue.js", "Figma"]
  }
];

export function Experience() {
  return (
    <Section id="experience" className="bg-secondary/10 relative">
      <h2 className="text-3xl font-bold mb-16 flex items-center">
        <span className="text-primary mr-3">03.</span> Where I've Worked
      </h2>

      <div className="max-w-3xl mx-auto">
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline Line (Mobile) */}
              <div className="md:hidden absolute left-0 top-2 bottom-[-48px] w-px bg-border last:bottom-0" />
              {/* Timeline Dot (Mobile) */}
              <div className="md:hidden absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-primary" />

              <div className="grid md:grid-cols-4 gap-4 md:gap-8 items-start">
                <div className="md:col-span-1 text-sm font-mono text-muted-foreground pt-1">
                  {exp.period}
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-xl font-bold text-foreground">
                    {exp.role} <span className="text-primary">@ {exp.company}</span>
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {exp.tech.map(tech => (
                      <li key={tech} className="text-sm font-mono text-primary/80 bg-primary/10 px-3 py-1 rounded-full">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
