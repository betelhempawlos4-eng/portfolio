import { motion } from "framer-motion";
import { Section } from "./Section";
import { Trophy, Users, Star, Heart, Plus } from "lucide-react";

const clubs = [
  {
    icon: Users,
    title: "MERD Officer",
    org: "Interact Club",
    category: "Leadership",
    description: "Responsible for Membership, Extension, Retention & Development — growing the club, keeping members active, expanding to other schools, and developing future leaders through workshops and trainings.",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
  },
  {
    icon: Trophy,
    title: "Chair & President",
    org: "Agriculture Club",
    category: "Leadership",
    description: "Leading the Agriculture Club — organising agricultural awareness projects, driving sustainable development discussions, and managing club activities and members.",
    color: "#34d399",
    glow: "rgba(52,211,153,0.3)",
  },
  {
    icon: Star,
    title: "Secretary",
    org: "STEM Club",
    category: "Leadership",
    description: "Managing records, communications, and coordination for the STEM Club — supporting events, meetings, and student engagement in science and technology.",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.3)",
  },
  {
    icon: Users,
    title: "Member",
    org: "ICT Club",
    category: "Membership",
    description: "Active member of the ICT Club — participating in technology workshops, collaborative coding projects, and skill-building sessions in programming and digital tools.",
    color: "#ec4899",
    glow: "rgba(236,72,153,0.3)",
  },
  {
    icon: Heart,
    title: "Member",
    org: "Youth Aid Club",
    category: "Membership",
    description: "Contributing to the Youth Aid Club — supporting humanitarian initiatives, community outreach, and youth empowerment programmes that make a positive impact.",
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.3)",
  },
  {
    icon: Plus,
    title: "More Coming Soon",
    org: "—",
    category: "Achievement",
    description: "Additional club memberships and leadership roles will be added here.",
    color: "#64748b",
    glow: "rgba(100,116,139,0.2)",
  },
];

export function Achievements() {
  return (
    <Section id="achievements" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full blur-[150px] opacity-15" style={{ background: "radial-gradient(circle, #a855f7, #ec4899)" }} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#a855f7" }}>05. clubs & leadership</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Clubs &amp;
            <span className="text-transparent bg-clip-text ml-3" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899, #fbbf24)" }}>
              leadership
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((item, index) => (
            <motion.div
              key={item.title + item.org}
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
                <span className="text-xs px-2.5 py-0.5 rounded-full font-bold self-start" style={{ background: `${item.color}20`, color: item.color }}>
                  {item.category}
                </span>
              </div>
              <div>
                <h3 className="text-base font-extrabold leading-snug">{item.title}</h3>
                <p className="text-sm font-semibold mb-2" style={{ color: item.color }}>{item.org}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
