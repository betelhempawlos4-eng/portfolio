import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import { Section } from "./Section";

export function Hero() {
  return (
    <Section id="home" className="relative pt-32 overflow-hidden">
      {/* Decorative noise/gradient behind hero */}
      <div className="absolute inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary border border-white/5 text-sm font-mono text-muted-foreground mb-6">
            <Terminal size={14} className="text-primary" />
            <span>sys.init()</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Building digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">
              experiences
            </span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg font-mono">
            I'm Alex Rivera, a full-stack developer specializing in React, TypeScript, and Node.js. 
            I craft scalable, polished products that people love to use.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center h-12 px-8 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center h-12 px-8 rounded-md bg-secondary text-foreground font-semibold hover:bg-secondary/80 transition-all group border border-white/5"
            >
              Get in touch
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden lg:block"
        >
          <div className="aspect-square rounded-2xl bg-secondary/30 border border-white/5 overflow-hidden relative group">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent mix-blend-overlay z-10" />
             <div className="w-full h-full p-8 flex flex-col font-mono text-sm text-muted-foreground/70">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-destructive/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 overflow-hidden opacity-50 select-none">
                  <p className="text-primary">{`const developer = {`}</p>
                  <p className="pl-4">{`name: "Alex Rivera",`}</p>
                  <p className="pl-4">{`role: "Full-Stack Engineer",`}</p>
                  <p className="pl-4">{`location: "San Francisco, CA",`}</p>
                  <p className="pl-4">{`skills: ["React", "TypeScript", "Node.js"],`}</p>
                  <p className="pl-4">{`passions: ["Clean Code", "UX/UI", "Performance"],`}</p>
                  <p className="pl-4">{`status: "Available for new opportunities"`}</p>
                  <p>{`};`}</p>
                  <br />
                  <p className="text-primary">{`function execute() {`}</p>
                  <p className="pl-4">{`return developer.build();`}</p>
                  <p>{`}`}</p>
                </div>
             </div>
          </div>
          {/* Abstract glow */}
          <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-full opacity-50" />
        </motion.div>
      </div>
    </Section>
  );
}
