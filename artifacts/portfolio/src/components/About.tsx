import { SiReact, SiTypescript, SiNodedotjs, SiTailwindcss, SiNextdotjs, SiPostgresql, SiDocker, SiGraphql, SiPrisma } from "react-icons/si";
import { Section } from "./Section";
import { motion } from "framer-motion";

const skills = [
  { name: "React", icon: SiReact, color: "#61DAFB", glow: "rgba(97,218,251,0.3)" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", glow: "rgba(49,120,198,0.3)" },
  { name: "Node.js", icon: SiNodedotjs, color: "#6ead3a", glow: "rgba(110,173,58,0.3)" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", glow: "rgba(255,255,255,0.2)" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", glow: "rgba(6,182,212,0.3)" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", glow: "rgba(65,105,225,0.3)" },
  { name: "GraphQL", icon: SiGraphql, color: "#E10098", glow: "rgba(225,0,152,0.3)" },
  { name: "Docker", icon: SiDocker, color: "#2496ED", glow: "rgba(36,150,237,0.3)" },
  { name: "Prisma", icon: SiPrisma, color: "#a78bfa", glow: "rgba(167,139,250,0.3)" },
];

const highlights = [
  { label: "Languages", value: "TypeScript, JavaScript, Python, SQL" },
  { label: "Frontend", value: "React, Next.js, Tailwind, Framer Motion" },
  { label: "Backend", value: "Node.js, Express, GraphQL, REST APIs" },
  { label: "Databases", value: "PostgreSQL, MongoDB, Redis, Prisma" },
];

export function About() {
  return (
    <Section id="about" className="relative overflow-hidden">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[400px] rounded-full blur-[150px] opacity-20" style={{ background: "radial-gradient(circle, #a855f7, #ec4899)" }} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#a855f7" }}>01. about me</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            The person behind
            <span className="text-transparent bg-clip-text ml-3" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899, #f97316)" }}>
              the code
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 space-y-4"
          >
            <p className="text-muted-foreground leading-relaxed">
              Hey! I'm Alex, and I've been turning ideas into fast, accessible web experiences since 2018. What started as hacking together CSS on Tumblr turned into a full-blown obsession with how software feels — not just how it works.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I've shipped products at agencies, startups, and enterprise companies alike. I care deeply about the details — from API design to pixel-perfect UI — and I believe the best code is code that makes users forget they're using software.
            </p>
            <div className="mt-6 space-y-3">
              {highlights.map((h) => (
                <div key={h.label} className="flex gap-3 text-sm">
                  <span className="font-bold shrink-0" style={{ color: "#a855f7" }}>{h.label}:</span>
                  <span className="text-muted-foreground">{h.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="md:col-span-3">
            <h3 className="text-lg font-bold mb-6 text-muted-foreground uppercase tracking-widest text-sm">Core Technologies</h3>
            <div className="grid grid-cols-3 gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="flex flex-col items-center justify-center p-5 rounded-2xl border transition-all duration-300 cursor-default"
                  style={{
                    background: `${skill.glow.replace("0.3", "0.08")}`,
                    borderColor: `${skill.color}33`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 24px ${skill.glow}`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${skill.color}88`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLElement).style.borderColor = `${skill.color}33`;
                  }}
                >
                  <skill.icon className="w-8 h-8 mb-2.5" style={{ color: skill.color }} />
                  <span className="text-xs font-bold" style={{ color: skill.color }}>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
