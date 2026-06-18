import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { Section } from "./Section";

function HeroPhoto() {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1e0a3c, #2d0a2e)" }}>
      {!failed && (
        <img
          src="/photos/hero.png"
          alt="Betelhem Pawlos Kefyalew"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
          style={{ display: loaded ? "block" : "none" }}
        />
      )}
      {(!loaded || failed) && (
        <span className="text-6xl font-extrabold text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899, #f97316)" }}>BPK</span>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <Section id="home" className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      {/* Floating gradient orbs */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-purple-600/30 blur-[120px] animate-pulse" />
        <div className="absolute top-[20%] right-[-8%] w-[400px] h-[400px] rounded-full bg-pink-500/25 blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-[10%] left-[30%] w-[350px] h-[350px] rounded-full bg-cyan-500/20 blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[50%] left-[10%] w-[250px] h-[250px] rounded-full bg-orange-500/15 blur-[80px] animate-pulse" style={{ animationDelay: "0.5s" }} />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border text-sm font-mono font-medium"
            style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(56,189,248,0.15))", borderColor: "rgba(168,85,247,0.4)", color: "#c084fc" }}
          >
            <BookOpen size={14} />
            <span>Developer · Researcher · University Applicant</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899, #f97316)" }}>
              Betelhem Pawlos Kefyalew
            </span>
          </h1>
          <p className="text-2xl md:text-3xl font-bold mb-6 text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #38bdf8, #818cf8)" }}>
            Developer · Researcher · Creator
          </p>
          <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
            I build thoughtful digital products, explore the intersection of software and human experience, and bring ideas to life through clean, purposeful code.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full font-bold text-white transition-all hover:scale-105 hover:shadow-2xl"
              style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)", boxShadow: "0 0 30px rgba(168,85,247,0.4)" }}
              data-testid="link-view-work"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full font-bold transition-all border hover:scale-105 group"
              style={{ borderColor: "rgba(168,85,247,0.5)", color: "#c084fc" }}
              data-testid="link-get-in-touch"
            >
              Get in touch
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 mt-12 flex-wrap">
            {[
              { value: "5+", label: "Years Coding" },
              { value: "40+", label: "Projects Built" },
              { value: "3", label: "Research Papers" },
              { value: "Dean's List", label: "Academic Honours" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-extrabold text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899)" }}>
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden lg:flex items-center justify-center"
        >
          <div className="relative w-80 h-80">
            <div
              className="absolute inset-0 rounded-full animate-spin"
              style={{ animationDuration: "8s", background: "conic-gradient(from 0deg, #a855f7, #ec4899, #f97316, #38bdf8, #a855f7)", padding: "3px" }}
            >
              <div className="w-full h-full rounded-full bg-background" />
            </div>
            <div className="absolute inset-[6px] rounded-full overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(236,72,153,0.2))" }}>
              <HeroPhoto />
            </div>

            {[
              { label: "React", color: "#61DAFB", top: "-10%", right: "-15%" },
              { label: "TypeScript", color: "#3178C6", bottom: "5%", right: "-20%" },
              { label: "Research", color: "#f97316", bottom: "-5%", left: "-5%" },
              { label: "Next.js", color: "#818cf8", top: "10%", left: "-20%" },
            ].map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.3 + 0.8, duration: 0.4, type: "spring" }}
                className="absolute px-3 py-1.5 rounded-full text-xs font-bold"
                style={{
                  top: badge.top,
                  bottom: badge.bottom,
                  left: badge.left,
                  right: badge.right,
                  background: `${badge.color}22`,
                  border: `1px solid ${badge.color}66`,
                  color: badge.color,
                  backdropFilter: "blur(8px)",
                }}
              >
                {badge.label}
              </motion.div>
            ))}
          </div>

          <div className="absolute inset-0 -z-10 blur-3xl opacity-40 rounded-full" style={{ background: "radial-gradient(circle, rgba(168,85,247,0.5), rgba(236,72,153,0.3), transparent)" }} />
        </motion.div>
      </div>
    </Section>
  );
}
