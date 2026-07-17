import { motion } from "framer-motion";
import { Section } from "./Section";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Secondary School Education",
    institution: "Nativity Girls' Catholic School",
    period: "Current",
    gpa: "",
    description: "Studying at Nativity Girls' Catholic School in Addis Ababa — an all-girls Catholic institution known for academic excellence and strong values. Active in multiple clubs and leadership roles throughout my time here.",
    highlights: [
      "Head / Merd of Interact Club",
      "Chair & President of Agriculture Club",
      "Secretary of STEM Club",
      "Member of ICT Club & Youth Aid Club",
      "Campus Ambassador",
      "IOY Ambassador — United Nations 2026–2027",
    ],
    courses: ["ICT / Computer Studies", "Basic Graphic Design", "Sciences", "Mathematics", "English"],
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
    icon: GraduationCap,
  },
];

export function Education() {
  return (
    <Section id="education" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] blur-[150px] opacity-15" style={{ background: "linear-gradient(90deg, #a855f7, #38bdf8)" }} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#a855f7" }}>02. education</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Academic
            <span className="text-transparent bg-clip-text ml-3" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #38bdf8)" }}>
              background
            </span>
          </h2>
        </motion.div>

        <div className="space-y-8 mb-20">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="rounded-3xl border p-8 transition-all duration-300"
              style={{ background: `${edu.color}08`, borderColor: `${edu.color}30` }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 60px ${edu.glow}`;
                (e.currentTarget as HTMLElement).style.borderColor = `${edu.color}60`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = `${edu.color}30`;
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: `${edu.color}20` }}>
                    <edu.icon size={22} style={{ color: edu.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold">{edu.degree}</h3>
                    <p className="font-semibold" style={{ color: edu.color }}>{edu.institution}</p>
                  </div>
                </div>
                <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                  <span className="text-xs font-mono px-3 py-1 rounded-full border" style={{ color: edu.color, borderColor: `${edu.color}40` }}>
                    {edu.period}
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-5">{edu.description}</p>

              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Key Achievements</p>
                <ul className="space-y-1.5">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: edu.color }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {edu.courses.map((c) => (
                  <span key={c} className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: `${edu.color}18`, color: edu.color }}>
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </Section>
  );
}
