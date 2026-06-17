import { motion } from "framer-motion";
import { Section } from "./Section";
import { Camera, ImagePlus, User } from "lucide-react";

const slots = [
  {
    id: 1,
    label: "Main Portrait",
    sublabel: "Best face-on photo",
    shape: "circle",
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
    glow: "rgba(168,85,247,0.5)",
    border: "rgba(168,85,247,0.5)",
    icon: User,
    size: "w-48 h-48",
  },
  {
    id: 2,
    label: "Action / Candid",
    sublabel: "You working or at an event",
    shape: "rounded",
    gradient: "linear-gradient(135deg, #ec4899, #f97316)",
    glow: "rgba(236,72,153,0.5)",
    border: "rgba(236,72,153,0.5)",
    icon: Camera,
    size: "w-52 h-64",
  },
  {
    id: 3,
    label: "Achievement / Award",
    sublabel: "Graduation, competition, etc.",
    shape: "circle",
    gradient: "linear-gradient(135deg, #38bdf8, #818cf8)",
    glow: "rgba(56,189,248,0.5)",
    border: "rgba(56,189,248,0.5)",
    icon: ImagePlus,
    size: "w-48 h-48",
  },
];

export function PhotoGallery() {
  return (
    <Section id="photos" className="relative overflow-hidden py-12">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse at center, rgba(168,85,247,0.4), transparent 70%)" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 relative z-10"
      >
        <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#a855f7" }}>your photos</p>
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Choose your
          <span className="text-transparent bg-clip-text ml-3" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899, #38bdf8)" }}>
            photo style
          </span>
        </h2>
        <p className="text-muted-foreground mt-3 text-sm max-w-md mx-auto">
          Pick the style you like — then upload your real photo and I'll place it in the design.
        </p>
      </motion.div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
        {slots.map((slot, index) => {
          const Icon = slot.icon;
          const isCircle = slot.shape === "circle";
          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.04 }}
              className="flex flex-col items-center gap-5 cursor-pointer group"
            >
              {/* Number badge */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold text-white"
                style={{ background: slot.gradient }}
              >
                {slot.id}
              </div>

              {/* Photo holder */}
              <div
                className={`${slot.size} relative flex items-center justify-center overflow-hidden border-2 border-dashed transition-all duration-300 ${isCircle ? "rounded-full" : "rounded-3xl"}`}
                style={{
                  borderColor: slot.border,
                  background: "rgba(255,255,255,0.03)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${slot.glow}, 0 0 80px ${slot.glow.replace("0.5", "0.2")}`;
                  (e.currentTarget as HTMLElement).style.borderStyle = "solid";
                  (e.currentTarget as HTMLElement).style.borderColor = slot.border.replace("0.5", "0.9");
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.borderStyle = "dashed";
                  (e.currentTarget as HTMLElement).style.borderColor = slot.border;
                }}
              >
                {/* Gradient inner glow */}
                <div
                  className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ background: slot.gradient }}
                />

                {/* Icon */}
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: slot.gradient.replace("135deg", "135deg").replace(")", ", 0.8)").replace("linear-gradient", "linear-gradient").replace(/#[a-fA-F0-9]{6}/g, (c) => c) }}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{ background: `${slot.glow.replace("0.5", "0.25")}`, border: `1px solid ${slot.border}` }}
                    >
                      <Icon size={24} style={{ color: slot.border.replace("rgba(", "").split(",")[0] + ", 0.9)" }} className="opacity-80 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p
                    className="text-xs font-mono opacity-60 group-hover:opacity-100 transition-opacity text-center px-4"
                    style={{ color: slot.border }}
                  >
                    + Upload Photo
                  </p>
                </div>
              </div>

              {/* Label */}
              <div className="text-center">
                <p className="font-bold text-sm text-foreground">{slot.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{slot.sublabel}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Style key */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="relative z-10 mt-14 flex flex-wrap justify-center gap-6 text-xs text-muted-foreground"
      >
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)" }} />
          Style 1: Circle frame (portrait)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-4 rounded-md inline-block" style={{ background: "linear-gradient(135deg, #ec4899, #f97316)" }} />
          Style 2: Rounded card (portrait / landscape)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: "linear-gradient(135deg, #38bdf8, #818cf8)" }} />
          Style 3: Circle frame (event photo)
        </span>
      </motion.div>
    </Section>
  );
}
