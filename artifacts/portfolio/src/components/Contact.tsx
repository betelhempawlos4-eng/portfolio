import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "#", color: "#ffffff" },
  { icon: Linkedin, label: "LinkedIn", href: "#", color: "#0ea5e9" },
  { icon: Twitter, label: "Twitter/X", href: "#", color: "#38bdf8" },
  { icon: Mail, label: "Email", href: "mailto:alex.rivera@example.com", color: "#ec4899" },
];

export function Contact() {
  return (
    <Section id="contact" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(ellipse at center, rgba(168,85,247,0.5) 0%, rgba(236,72,153,0.3) 40%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] blur-[120px] opacity-30" style={{ background: "linear-gradient(90deg, #a855f7, #ec4899, #f97316)" }} />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-sm font-mono font-semibold mb-4" style={{ color: "#f97316" }}>06. get in touch</p>
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Get in
            <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899, #f97316, #fbbf24)" }}>
              touch
            </span>
          </h2>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Whether you're a professor, collaborator, fellow student, or just someone who loves great software — I'd love to connect. My inbox is always open.
          </p>

          <motion.a
            href="mailto:alex.rivera@example.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-white font-extrabold text-lg mb-16 transition-all"
            style={{
              background: "linear-gradient(135deg, #a855f7, #ec4899, #f97316)",
              boxShadow: "0 0 50px rgba(168,85,247,0.5), 0 0 100px rgba(236,72,153,0.2)"
            }}
            data-testid="link-email"
          >
            Say Hello
            <ArrowUpRight size={20} />
          </motion.a>

          <div className="flex justify-center gap-6 flex-wrap">
            {socials.map(({ icon: Icon, label, href, color }) => (
              <motion.a
                key={label}
                href={href}
                whileHover={{ scale: 1.2, y: -4 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="flex flex-col items-center gap-2 group"
                data-testid={`link-social-${label.toLowerCase()}`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300"
                  style={{ background: `${color}15`, borderColor: `${color}40` }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${color}60`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${color}80`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLElement).style.borderColor = `${color}40`;
                  }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">{label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
