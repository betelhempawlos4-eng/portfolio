import { motion } from "framer-motion";
import { Section } from "./Section";
import { Trophy, Users, FileText, Star } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "State Science Fair — 2nd Place",
    category: "Competition",
    year: "2023",
    description: "Developed an ML model for early plant-disease detection from smartphone photos, achieving 94% accuracy on a custom dataset of 12,000 images.",
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.3)",
  },
  {
    icon: FileText,
    title: "Co-authored Research Paper",
    category: "Publication",
    year: "2023",
    description: "\"Accessible UI Patterns for Low-Vision Users\" published in the ACM CHI Student Research Competition proceedings. Peer-reviewed and presented in Hamburg.",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
  },
  {
    icon: Star,
    title: "Dean's List — 8 Consecutive Semesters",
    category: "Academic Excellence",
    year: "2020–2024",
    description: "Maintained a 3.9+ GPA across all four years while running multiple extracurricular projects, a research assistantship, and a part-time freelance practice.",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.3)",
  },
  {
    icon: Users,
    title: "Founded University Coding Club",
    category: "Leadership",
    year: "2021",
    description: "Started from 12 members; grew to 200+ active members in 2 years. Organised 3 hackathons, 20+ workshops, and secured $15,000 in sponsorship from tech companies.",
    color: "#34d399",
    glow: "rgba(52,211,153,0.3)",
  },
  {
    icon: Trophy,
    title: "Hackathon Winner — HackBerkeley 2022",
    category: "Competition",
    year: "2022",
    description: "Led a 4-person team to build \"SafeRoute\" — a real-time navigation app for wheelchair users — in 36 hours. Won Best Social Impact project out of 120 teams.",
    color: "#ec4899",
    glow: "rgba(236,72,153,0.3)",
  },
  {
    icon: FileText,
    title: "National Merit Scholarship Finalist",
    category: "Scholarship",
    year: "2020",
    description: "Selected as a National Merit Scholarship Finalist based on PSAT/NMSQT score in the top 1% nationwide and outstanding academic record.",
    color: "#f97316",
    glow: "rgba(249,115,22,0.3)",
  },
];

export function Achievements() {
  return (
    <Section id="achievements" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full blur-[150px] opacity-15" style={{ background: "radial-gradient(circle, #fbbf24, #f97316)" }} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#fbbf24" }}>05. awards &amp; achievements</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Awards &amp;
            <span className="text-transparent bg-clip-text ml-3" style={{ backgroundImage: "linear-gradient(135deg, #fbbf24, #f97316, #ec4899)" }}>
              milestones
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="p-7 rounded-3xl border flex flex-col gap-4 transition-all duration-300"
              style={{ background: `${item.color}08`, borderColor: `${item.color}30` }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 50px ${item.glow}`;
                (e.currentTarget as HTMLElement).style.borderColor = `${item.color}60`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = `${item.color}30`;
              }}
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${item.color}20` }}>
                  <item.icon size={22} style={{ color: item.color }} />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-bold" style={{ background: `${item.color}20`, color: item.color }}>
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">{item.year}</span>
                </div>
              </div>
              <div>
                <h3 className="text-base font-extrabold mb-2 leading-snug">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
