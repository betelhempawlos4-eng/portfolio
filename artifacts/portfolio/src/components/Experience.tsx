import { motion } from "framer-motion";
import { Section } from "./Section";

const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "Acme Corp",
    period: "2021 — Present",
    description: "Led frontend architecture for the core product dashboard, serving 200k+ users. Mentored junior developers and introduced modern testing practices, reducing production bug reports by 30%.",
    tech: ["React", "TypeScript", "Next.js", "GraphQL"],
    color: "#a855f7",
    glow: "rgba(168,85,247,0.25)",
  },
  {
    role: "Full-Stack Developer",
    company: "TechNova Solutions",
    period: "2019 — 2021",
    description: "Developed and maintained multiple client projects ranging from e-commerce platforms to internal CRM tools. Migrated legacy PHP applications to modern Node.js backends, cutting page load times by 60%.",
    tech: ["Node.js", "Express", "React", "PostgreSQL"],
    color: "#ec4899",
    glow: "rgba(236,72,153,0.25)",
  },
  {
    role: "Frontend Developer",
    company: "Creative Studio X",
    period: "2018 — 2019",
    description: "Built interactive landing pages and marketing websites for high-profile clients including Fortune 500 brands. Collaborated closely with designers to ensure pixel-perfect implementations across all devices.",
    tech: ["JavaScript", "HTML/CSS", "Vue.js", "Figma"],
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.25)",
  }
];

export function Experience() {
  return (
    <Section id="experience" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full blur-[130px] opacity-15" style={{ background: "radial-gradient(circle, #38bdf8, #818cf8)" }} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#38bdf8" }}>04. where i've worked</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            My
            <span className="text-transparent bg-clip-text mx-3" style={{ backgroundImage: "linear-gradient(135deg, #38bdf8, #818cf8, #a855f7)" }}>
              journey
            </span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical gradient line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-0.5 hidden md:block"
            style={{ background: "linear-gradient(to bottom, #a855f7, #ec4899, #38bdf8)" }}
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="md:pl-24 relative"
              >
                {/* Timeline dot */}
                <div
                  className="hidden md:flex absolute left-[22px] top-6 w-5 h-5 rounded-full items-center justify-center"
                  style={{ background: exp.color, boxShadow: `0 0 16px ${exp.glow}` }}
                >
                  <div className="w-2 h-2 rounded-full bg-background" />
                </div>

                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="p-7 rounded-2xl border transition-all duration-300 cursor-default"
                  style={{
                    background: `${exp.color}08`,
                    borderColor: `${exp.color}30`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 40px ${exp.glow}`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}60`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}30`;
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <h3 className="text-xl font-extrabold text-foreground">
                      {exp.role}
                      <span className="ml-2 font-bold" style={{ color: exp.color }}>@ {exp.company}</span>
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground px-3 py-1 rounded-full border" style={{ borderColor: `${exp.color}30`, color: exp.color }}>
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-5">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: `${exp.color}18`, color: exp.color }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
