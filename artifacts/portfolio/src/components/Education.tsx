import { motion } from "framer-motion";
import { Section } from "./Section";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const education = [
  {
    degree: "B.Sc. Computer Science",
    institution: "University of California, Berkeley",
    period: "2020 — 2024",
    gpa: "3.92 / 4.0",
    description: "Specialising in Human-Computer Interaction and Distributed Systems. Active member of the Berkeley AI Research (BAIR) student group and the ACM chapter.",
    highlights: [
      "Dean's List — All 8 semesters",
      "Undergraduate Research Award 2023",
      "Capstone: AI-assisted accessibility tools for the visually impaired",
    ],
    courses: ["Algorithms", "Operating Systems", "Machine Learning", "HCI", "Distributed Systems", "Computer Vision"],
    color: "#a855f7",
    glow: "rgba(168,85,247,0.3)",
    icon: GraduationCap,
  },
  {
    degree: "High School Diploma — Sciences Stream",
    institution: "San Francisco International High School",
    period: "2016 — 2020",
    gpa: "98% Average",
    description: "Graduated top of the year. Founded the school's first Coding Club, which grew to 60 members. Led a team to 2nd place at the State Science Fair with a machine learning plant-disease detector.",
    highlights: [
      "Valedictorian 2020",
      "State Science Fair — 2nd Place",
      "National Merit Scholarship Finalist",
    ],
    courses: ["AP Computer Science A", "AP Calculus BC", "AP Physics C", "AP Statistics"],
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.3)",
    icon: BookOpen,
  },
];

const certifications = [
  { name: "AWS Solutions Architect – Associate", issuer: "Amazon Web Services", year: "2023", color: "#f97316" },
  { name: "Google Professional Data Engineer", issuer: "Google Cloud", year: "2023", color: "#fbbf24" },
  { name: "Meta Front-End Developer Certificate", issuer: "Meta / Coursera", year: "2022", color: "#818cf8" },
  { name: "MongoDB Associate Developer", issuer: "MongoDB University", year: "2022", color: "#34d399" },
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
                  <span className="flex items-center gap-1.5 text-sm font-bold" style={{ color: edu.color }}>
                    <Award size={14} /> GPA: {edu.gpa}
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

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="text-2xl font-extrabold mb-8">
            Certifications &amp;
            <span className="text-transparent bg-clip-text ml-2" style={{ backgroundImage: "linear-gradient(135deg, #f97316, #fbbf24)" }}>
              Credentials
            </span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="p-5 rounded-2xl border text-center transition-all duration-300"
                style={{ background: `${cert.color}10`, borderColor: `${cert.color}30` }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${cert.color}40`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div className="w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: `${cert.color}25` }}>
                  <Award size={18} style={{ color: cert.color }} />
                </div>
                <p className="text-sm font-bold leading-snug mb-1">{cert.name}</p>
                <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                <p className="text-xs font-mono mt-2" style={{ color: cert.color }}>{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
