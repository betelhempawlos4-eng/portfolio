import { SiReact, SiJavascript, SiHtml5, SiFigma, SiNodedotjs, SiTailwindcss, SiPython, SiCanva } from "react-icons/si";
import { Section } from "./Section";
import { motion } from "framer-motion";
import { BookOpen, Heart, Users, Palette, Paintbrush } from "lucide-react";

const skills = [
  { name: "HTML/CSS", icon: SiHtml5, color: "#E34F26", glow: "rgba(227,79,38,0.3)" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", glow: "rgba(247,223,30,0.3)" },
  { name: "React", icon: SiReact, color: "#61DAFB", glow: "rgba(97,218,251,0.3)" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", glow: "rgba(6,182,212,0.3)" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E", glow: "rgba(242,78,30,0.3)" },
  { name: "Canva", icon: SiCanva, color: "#00C4CC", glow: "rgba(0,196,204,0.3)" },
  { name: "Design Tools", icon: Paintbrush, color: "#FF9A00", glow: "rgba(255,154,0,0.3)" },
  { name: "Node.js", icon: SiNodedotjs, color: "#6ead3a", glow: "rgba(110,173,58,0.3)" },
  { name: "Python", icon: SiPython, color: "#3776AB", glow: "rgba(55,118,171,0.3)" },
];

const highlights = [
  { label: "Frontend", value: "HTML, CSS, JavaScript, React, Tailwind CSS" },
  { label: "Design", value: "Figma, Canva, Adobe Photoshop, UI/UX Design" },
  { label: "Backend", value: "Node.js, Python, REST APIs (beginner–intermediate)" },
  { label: "Other", value: "AI tools, Android development basics" },
];

const hobbies = [
  { icon: BookOpen, label: "Reading", desc: "Spiritual & educational books", color: "#a855f7" },
  { icon: Users, label: "Self-development talks", desc: "Discussing growth & personal development", color: "#ec4899" },
  { icon: Palette, label: "Designing", desc: "UI/UX, graphics & visual creativity", color: "#38bdf8" },
  { icon: Heart, label: "Community", desc: "Club leadership & teamwork", color: "#34d399" },
];

export function About() {
  return (
    <Section id="about" className="relative overflow-hidden">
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
              Hey! I'm Betelhem, a frontend developer, graphics designer, and aspiring full-stack developer. I love turning ideas into beautiful, functional digital experiences — whether that's a clean UI, a striking graphic, or a smart web app.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Beyond code and design, I'm passionate about self-development — I love reading spiritual and educational books, and I enjoy meaningful conversations about personal growth. I believe that the best developers are also curious, empathetic human beings.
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
            <h3 className="text-sm font-bold mb-6 text-muted-foreground uppercase tracking-widest">Core Technologies & Tools</h3>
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
                  <span className="text-xs font-bold text-center" style={{ color: skill.color }}>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Hobbies & Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-sm font-bold mb-6 text-muted-foreground uppercase tracking-widest">Hobbies & Interests</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {hobbies.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex flex-col gap-3 p-5 rounded-2xl border"
                style={{ background: `${h.color}08`, borderColor: `${h.color}30` }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${h.color}20` }}>
                  <h.icon size={20} style={{ color: h.color }} />
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: h.color }}>{h.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
