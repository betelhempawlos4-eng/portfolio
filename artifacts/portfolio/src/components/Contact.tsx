import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, Linkedin, Twitter, Mail, ArrowUpRight, Send, CheckCircle, Loader } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";

const socials = [
  { icon: Github, label: "GitHub", href: "#", color: "#ffffff" },
  { icon: Linkedin, label: "LinkedIn", href: "#", color: "#0ea5e9" },
  { icon: Twitter, label: "Twitter/X", href: "#", color: "#38bdf8" },
  { icon: Mail, label: "Email", href: "mailto:betelhem@example.com", color: "#ec4899" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = useSubmitContact({
    mutation: {
      onSuccess: () => {
        setSent(true);
        setForm({ name: "", email: "", message: "" });
      },
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submit.mutate({ data: form });
  }

  return (
    <Section id="contact" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(ellipse at center, rgba(168,85,247,0.5) 0%, rgba(236,72,153,0.3) 40%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] blur-[120px] opacity-30" style={{ background: "linear-gradient(90deg, #a855f7, #ec4899, #f97316)" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono font-semibold mb-4" style={{ color: "#f97316" }}>06. get in touch</p>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            Let's
            <span className="text-transparent bg-clip-text mx-3" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899, #f97316)" }}>
              connect
            </span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Whether you're a professor, collaborator, or just someone who loves great software — I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center p-12 rounded-3xl border gap-4"
                style={{ background: "rgba(52,211,153,0.08)", borderColor: "rgba(52,211,153,0.3)" }}
              >
                <CheckCircle size={48} style={{ color: "#34d399" }} />
                <h3 className="text-xl font-extrabold" style={{ color: "#34d399" }}>Message sent!</h3>
                <p className="text-muted-foreground text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 text-sm font-bold underline underline-offset-4"
                  style={{ color: "#34d399" }}
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-bold mb-2 text-muted-foreground">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Smith"
                    className="w-full px-4 py-3 rounded-xl border bg-background/50 text-foreground placeholder:text-muted-foreground/50 outline-none transition-all focus:ring-2"
                    style={{ borderColor: "rgba(168,85,247,0.3)" }}
                    onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(168,85,247,0.8)"; }}
                    onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(168,85,247,0.3)"; }}
                    data-testid="input-contact-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 text-muted-foreground">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@university.edu"
                    className="w-full px-4 py-3 rounded-xl border bg-background/50 text-foreground placeholder:text-muted-foreground/50 outline-none transition-all"
                    style={{ borderColor: "rgba(236,72,153,0.3)" }}
                    onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(236,72,153,0.8)"; }}
                    onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(236,72,153,0.3)"; }}
                    data-testid="input-contact-email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 text-muted-foreground">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project, research, or just say hello..."
                    className="w-full px-4 py-3 rounded-xl border bg-background/50 text-foreground placeholder:text-muted-foreground/50 outline-none transition-all resize-none"
                    style={{ borderColor: "rgba(56,189,248,0.3)" }}
                    onFocus={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(56,189,248,0.8)"; }}
                    onBlur={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(56,189,248,0.3)"; }}
                    data-testid="input-contact-message"
                  />
                </div>

                {submit.error && (
                  <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
                )}

                <motion.button
                  type="submit"
                  disabled={submit.isPending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-4 rounded-xl font-extrabold text-white flex items-center justify-center gap-3 transition-all disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)", boxShadow: "0 0 30px rgba(168,85,247,0.4)" }}
                  data-testid="button-contact-submit"
                >
                  {submit.isPending ? (
                    <><Loader size={18} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </motion.button>
              </>
            )}
          </motion.form>

          {/* Right side — email + socials */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            <div className="p-7 rounded-3xl border" style={{ background: "rgba(168,85,247,0.06)", borderColor: "rgba(168,85,247,0.25)" }}>
              <p className="text-sm text-muted-foreground mb-3 font-mono">Or send an email directly</p>
              <a
                href="mailto:betelhem@example.com"
                className="inline-flex items-center gap-2 font-bold text-lg hover:underline underline-offset-4 transition-all"
                style={{ color: "#c084fc" }}
                data-testid="link-email"
              >
                betelhem@example.com
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-5">Find me on</p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.04, y: -2 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="flex items-center gap-3 p-4 rounded-2xl border transition-all duration-200"
                    style={{ background: `${color}10`, borderColor: `${color}30` }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px ${color}40`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${color}60`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                      (e.currentTarget as HTMLElement).style.borderColor = `${color}30`;
                    }}
                    data-testid={`link-social-${label.toLowerCase().replace("/", "-")}`}
                  >
                    <Icon size={20} style={{ color }} />
                    <span className="text-sm font-bold" style={{ color }}>{label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
