import { SiReact, SiTypescript, SiNodedotjs, SiTailwindcss, SiNextdotjs, SiPostgresql } from "react-icons/si";
import { Section } from "./Section";
import { motion } from "framer-motion";

export function About() {
  const skills = [
    { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
    { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
  ];

  return (
    <Section id="about" className="bg-secondary/30 relative">
      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-6 flex items-center">
            <span className="text-primary mr-3">01.</span> About Me
          </h2>
          <p className="text-muted-foreground mb-4">
            Hello! My name is Alex and I enjoy creating things that live on the internet. 
            My interest in web development started back in 2018 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about layout and design!
          </p>
          <p className="text-muted-foreground">
            Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, a huge corporation, and a student-led design studio. My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.
          </p>
        </div>
        
        <div className="md:col-span-3">
          <h3 className="text-xl font-semibold mb-6">Core Technologies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center justify-center p-6 rounded-xl bg-background border border-white/5 hover:border-primary/50 transition-colors group"
              >
                <skill.icon className={`w-8 h-8 mb-3 ${skill.color} opacity-70 group-hover:opacity-100 transition-opacity`} />
                <span className="text-sm font-medium">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
