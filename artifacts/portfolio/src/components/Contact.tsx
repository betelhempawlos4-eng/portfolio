import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact" className="min-h-[70vh] flex flex-col justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        <p className="text-primary font-mono mb-4">04. What's Next?</p>
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h2>
        <p className="text-lg text-muted-foreground mb-12">
          Although I'm not currently looking for any new opportunities, my inbox is always open. 
          Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <a 
          href="mailto:hello@alexrivera.dev" 
          className="inline-block px-8 py-4 rounded-md border-2 border-primary text-primary font-bold hover:bg-primary/10 transition-colors mb-16"
        >
          Say Hello
        </a>

        <div className="flex justify-center gap-8">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={24} />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={24} />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter size={24} />
            <span className="sr-only">Twitter</span>
          </a>
          <a href="mailto:hello@alexrivera.dev" className="text-muted-foreground hover:text-primary transition-colors">
            <Mail size={24} />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </motion.div>
    </Section>
  );
}
