import { motion } from "framer-motion";
import { Section } from "./Section";

const experiences = [
  {
    role: "MERD Officer",
    company: "Interact Club",
    period: "Current",
    description: "Serving as the MERD (Membership, Extension, Retention & Development) Officer — recruiting new members and promoting the club across school, supporting the creation of new Interact clubs in other communities, keeping current members active and engaged, and organising workshops and trainings to develop members into future leaders.",
    tech: ["Membership Growth", "Leadership Development", "Community Outreach", "Retention"],
    color: "#a855f7",
    glow: "rgba(168,85,247,0.25)",
  },
  {
    role: "Chair / President",
    company: "Agriculture Club",
    period: "Current",
    description: "Serving as Chair and President of the Agriculture Club — driving agricultural awareness projects, leading discussions on sustainable practices, and managing club activities and members.",
    tech: ["Leadership", "Project Management", "Sustainability", "Teamwork"],
    color: "#34d399",
    glow: "rgba(52,211,153,0.25)",
  },
  {
    role: "Secretary",
    company: "STEM Club",
    period: "Current",
    description: "Managing records, communications, and meeting notes for the STEM Club. Supporting club operations and helping coordinate STEM-related events and activities for students.",
    tech: ["Organisation", "STEM", "Record Keeping", "Communication"],
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.25)",
  },
  {
    role: "Member",
    company: "ICT Club",
    period: "Current",
    description: "Active member of the ICT Club — participating in technology workshops, collaborative projects, and skill-building sessions focused on programming, digital tools, and innovation.",
    tech: ["Programming", "Technology", "Collaboration", "Innovation"],
    color: "#ec4899",
    glow: "rgba(236,72,153,0.25)",
  },
  {
    role: "Member",
    company: "Youth Aid Club",
    period: "Current",
    description: "Contributing to the Youth Aid Club — supporting humanitarian initiatives, community outreach, and youth empowerment programmes that make a positive impact in the local community.",
    tech: ["Community Service", "Youth Empowerment", "Outreach", "Teamwork"],
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.25)",
  },
  {
    role: "Campus Ambassador",
    company: "International Model United Nations",
    period: "Current",
    description: "Serving as a Campus Ambassador for the International Model United Nations (IMUN) — promoting IMUN programmes and opportunities to fellow students, recruiting participants, and acting as the bridge between the school community and the organisation.",
    tech: ["Representation", "Public Speaking", "Networking", "Leadership"],
    color: "#f97316",
    glow: "rgba(249,115,22,0.25)",
  },
  {
    role: "Intern",
    company: "International Model United Nations",
    period: "Current",
    description: "Interning at the International Model United Nations (IMUN) — gaining hands-on experience in global affairs, diplomacy, and youth leadership. Supporting IMUN events, sessions, and initiatives that connect young people with the UN's mission and values.",
    tech: ["Diplomacy", "Youth Leadership", "UN Affairs", "International Relations"],
    color: "#818cf8",
    glow: "rgba(129,140,248,0.25)",
  },
  {
    role: "Founder & CEO",
    company: "B*P ProApp",
    period: "Current",
    description: "Founded B*P ProApp — a tech company focused on building innovative digital products and apps. Leading product vision, development, and design from the ground up, turning ideas into real-world software solutions.",
    tech: ["Entrepreneurship", "Product Design", "App Development", "Leadership"],
    color: "#ec4899",
    glow: "rgba(236,72,153,0.25)",
  },
  {
    role: "IOY Ambassador 2026–2027",
    company: "International Organization of Youth",
    period: "2026 — 2027",
    description: "Selected as an IOY (International Organization of Youth) Ambassador for 2026–2027 — representing youth voices on a global stage, promoting youth empowerment and development programmes, and participating in international events and initiatives.",
    tech: ["Youth Diplomacy", "Global Leadership", "Youth Empowerment", "International Affairs"],
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.25)",
  },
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
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#38bdf8" }}>04. leadership & clubs</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            My
            <span className="text-transparent bg-clip-text mx-3" style={{ backgroundImage: "linear-gradient(135deg, #38bdf8, #818cf8, #a855f7)" }}>
              journey
            </span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <div
            className="absolute left-8 top-0 bottom-0 w-0.5 hidden md:block"
            style={{ background: "linear-gradient(to bottom, #a855f7, #34d399, #38bdf8, #ec4899)" }}
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="md:pl-24 relative"
              >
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
