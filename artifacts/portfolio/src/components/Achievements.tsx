import { motion } from "framer-motion";
import { Section } from "./Section";
import { Trophy, Users, FileText, Star, Cpu, Smartphone, Code2, Plus } from "lucide-react";

const achievements = [
  {
    icon: Users,
    title: "Head / Merd — Interact Club",
    category: "Leadership",
    year: "Current",
    description: "Leading the Interact Club — organising community service events, coordinating members, and representing the club in school-wide activities and outreach programmes.",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
  },
  {
    icon: Trophy,
    title: "Chair / President — Agriculture Club",
    category: "Leadership",
    year: "Current",
    description: "Serving as Chair and President of the Agriculture Club — driving agricultural awareness projects and leading sustainable development discussions among students.",
    color: "#34d399",
    glow: "rgba(52,211,153,0.3)",
  },
  {
    icon: Star,
    title: "Secretary — STEM Club",
    category: "Leadership",
    year: "Current",
    description: "Managing records, communications, and coordination for the STEM Club — supporting events, meetings, and student engagement in science and technology.",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.3)",
  },
  {
    icon: Users,
    title: "Member — ICT Club",
    category: "Membership",
    year: "Current",
    description: "Active member of the ICT Club — participating in technology workshops, collaborative coding projects, and skill-building sessions in programming and digital tools.",
    color: "#ec4899",
    glow: "rgba(236,72,153,0.3)",
  },
  {
    icon: Cpu,
    title: "Certificate — Artificial Intelligence",
    category: "Certificate",
    year: "2024",
    description: "Completed a certified programme in Artificial Intelligence — covering AI fundamentals, machine learning concepts, and practical applications of AI in modern technology.",
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.3)",
  },
  {
    icon: Code2,
    title: "Certificate — Fundamentals of Programming",
    category: "Certificate",
    year: "2024",
    description: "Certified in the Fundamentals of Programming — demonstrating proficiency in core programming concepts, problem-solving, algorithms, and logic-building skills.",
    color: "#f97316",
    glow: "rgba(249,115,22,0.3)",
  },
  {
    icon: Smartphone,
    title: "Certificate — Android Developer Fundamentals",
    category: "Certificate",
    year: "2024",
    description: "Completed Android Developer Fundamentals — gaining hands-on experience with Android Studio, app architecture, UI design for mobile, and the Android development lifecycle.",
    color: "#6ead3a",
    glow: "rgba(110,173,58,0.3)",
  },
  {
    icon: FileText,
    title: "Certificate — Graphic Design",
    category: "Certificate",
    year: "2023",
    description: "Certified in graphic design principles — covering typography, colour theory, layout design, and practical skills in design tools for digital and print media.",
    color: "#818cf8",
    glow: "rgba(129,140,248,0.3)",
  },
  {
    icon: Plus,
    title: "More Coming Soon…",
    category: "Achievement",
    year: "—",
    description: "Additional achievements, awards, and certificates will be added here. Watch this space for more milestones and accomplishments.",
    color: "#64748b",
    glow: "rgba(100,116,139,0.2)",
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
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#fbbf24" }}>05. clubs, certs &amp; achievements</p>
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
