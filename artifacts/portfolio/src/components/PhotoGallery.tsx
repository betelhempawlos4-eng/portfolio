import { motion } from "framer-motion";
import { Section } from "./Section";
import { Camera } from "lucide-react";

const slots = [
  {
    id: 1,
    shape: "circle",
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
    glow: "rgba(168,85,247,0.5)",
    border: "rgba(168,85,247,0.5)",
    size: "w-44 h-44",
  },
  {
    id: 2,
    shape: "rounded",
    gradient: "linear-gradient(135deg, #ec4899, #f97316)",
    glow: "rgba(236,72,153,0.5)",
    border: "rgba(236,72,153,0.5)",
    size: "w-48 h-60",
  },
  {
    id: 3,
    shape: "circle",
    gradient: "linear-gradient(135deg, #38bdf8, #818cf8)",
    glow: "rgba(56,189,248,0.5)",
    border: "rgba(56,189,248,0.5)",
    size: "w-44 h-44",
  },
];

export function PhotoGallery() {
  return (
    <Section id="photos" className="relative overflow-hidden py-16">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse at center, rgba(168,85,247,0.4), transparent 70%)" }} />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
        {slots.map((slot, index) => (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -10, scale: 1.05 }}
            className={`${slot.size} relative flex items-center justify-center border-2 border-dashed cursor-pointer transition-all duration-300 ${slot.shape === "circle" ? "rounded-full" : "rounded-3xl"}`}
            style={{
              borderColor: slot.border,
              background: "rgba(255,255,255,0.03)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${slot.glow}, 0 0 80px ${slot.glow.replace("0.5", "0.15")}`;
              (e.currentTarget as HTMLElement).style.borderStyle = "solid";
              (e.currentTarget as HTMLElement).style.borderColor = slot.border.replace("0.5", "0.9");
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
              (e.currentTarget as HTMLElement).style.borderStyle = "dashed";
              (e.currentTarget as HTMLElement).style.borderColor = slot.border;
            }}
          >
            <div
              className="absolute inset-0 opacity-10 hover:opacity-20 transition-opacity duration-300"
              style={{ background: slot.gradient, borderRadius: "inherit" }}
            />
            <Camera size={28} style={{ color: slot.border.replace("rgba(", "rgba(").replace("0.5)", "0.7)") }} className="relative z-10" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
