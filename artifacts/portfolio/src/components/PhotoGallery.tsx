import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "./Section";
import { Camera } from "lucide-react";

const slots = [
  {
    id: 1,
    src: "/photos/photo-1.jpg",
    shape: "circle",
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
    glow: "rgba(168,85,247,0.5)",
    border: "rgba(168,85,247,0.5)",
    size: "w-44 h-44",
  },
  {
    id: 2,
    src: "/photos/photo-2.jpg",
    shape: "rounded",
    gradient: "linear-gradient(135deg, #ec4899, #f97316)",
    glow: "rgba(236,72,153,0.5)",
    border: "rgba(236,72,153,0.5)",
    size: "w-48 h-60",
  },
  {
    id: 3,
    src: "/photos/photo-3.jpg",
    shape: "circle",
    gradient: "linear-gradient(135deg, #38bdf8, #818cf8)",
    glow: "rgba(56,189,248,0.5)",
    border: "rgba(56,189,248,0.5)",
    size: "w-44 h-44",
  },
];

function PhotoSlot({ slot }: { slot: typeof slots[number] }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const borderRadius = slot.shape === "circle" ? "9999px" : "1.5rem";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.05 }}
      className={`${slot.size} relative flex items-center justify-center border-2 overflow-hidden transition-all duration-300 ${failed || !loaded ? "border-dashed" : "border-solid"}`}
      style={{
        borderRadius,
        borderColor: slot.border,
        background: loaded && !failed ? "transparent" : "rgba(255,255,255,0.03)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${slot.glow}, 0 0 80px ${slot.glow.replace("0.5", "0.15")}`;
        (e.currentTarget as HTMLElement).style.borderColor = slot.border.replace("0.5", "0.9");
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.borderColor = slot.border;
      }}
    >
      {/* gradient overlay always present */}
      <div
        className="absolute inset-0 opacity-10 transition-opacity duration-300 hover:opacity-20"
        style={{ background: slot.gradient }}
      />

      {/* actual photo */}
      {!failed && (
        <img
          src={slot.src}
          alt=""
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover z-10"
          style={{ display: loaded ? "block" : "none" }}
        />
      )}

      {/* placeholder camera shown until photo loads or if it fails */}
      {(!loaded || failed) && (
        <Camera
          size={28}
          className="relative z-10"
          style={{ color: slot.border.replace("0.5)", "0.7)") }}
        />
      )}
    </motion.div>
  );
}

export function PhotoGallery() {
  return (
    <Section id="photos" className="relative overflow-hidden py-16">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(ellipse at center, rgba(168,85,247,0.4), transparent 70%)" }} />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
        {slots.map((slot) => (
          <PhotoSlot key={slot.id} slot={slot} />
        ))}
      </div>
    </Section>
  );
}
