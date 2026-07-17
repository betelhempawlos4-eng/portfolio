import { motion } from "framer-motion";
import { Section } from "./Section";
import { Award, Plus } from "lucide-react";
import { useState } from "react";

type Certificate = {
  title: string;
  issuer: string;
  year: string;
  color: string;
  glow: string;
  file: string;
};

const certificates: Certificate[] = [
  {
    title: "Programming Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    year: "February 21, 2026",
    color: "#818cf8",
    glow: "rgba(129,140,248,0.35)",
    file: "/certificates/programming.png",
  },
  {
    title: "Global Chapters – Ethiopia – AI Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    year: "March 3, 2026",
    color: "#fbbf24",
    glow: "rgba(251,191,36,0.35)",
    file: "/certificates/ai.png",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    year: "April 5, 2026",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.35)",
    file: "/certificates/ai-fundamentals.png",
  },
  {
    title: "Data Science Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    year: "March 18, 2026",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.35)",
    file: "/certificates/data-science.png",
  },
  {
    title: "Global Chapters – Ethiopia – Data Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    year: "March 18, 2026",
    color: "#f97316",
    glow: "rgba(249,115,22,0.35)",
    file: "/certificates/data-fundamentals.png",
  },
  {
    title: "Global Chapters – Ethiopia – Android Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    year: "April 5, 2026",
    color: "#6ead3a",
    glow: "rgba(110,173,58,0.35)",
    file: "/certificates/android.png",
  },
  {
    title: "Android Developer Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    year: "April 5, 2026",
    color: "#34d399",
    glow: "rgba(52,211,153,0.35)",
    file: "/certificates/android-developer.png",
  },
  {
    title: "Graphic Design",
    issuer: "Certificate of Completion",
    year: "2023",
    color: "#818cf8",
    glow: "rgba(129,140,248,0.35)",
    file: "/certificates/graphic-design.png",
  },
  {
    title: "IOY Ambassador — United Nations",
    issuer: "International Organization for Youth",
    year: "2026–2027",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.35)",
    file: "/certificates/ioy-ambassador.png",
  },
  {
    title: "Campus Ambassador",
    issuer: "Certificate of Appointment",
    year: "Current",
    color: "#ec4899",
    glow: "rgba(236,72,153,0.35)",
    file: "/certificates/campus-ambassador.png",
  },
  {
    title: "Youth Aid Club",
    issuer: "Certificate of Appreciation",
    year: "Academic Year",
    color: "#34d399",
    glow: "rgba(52,211,153,0.35)",
    file: "/certificates/youth-aid-club.png",
  },
  {
    title: "ICT Club & Basic Graphic Design",
    issuer: "Certificate of Achievement",
    year: "6/26/2026",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.35)",
    file: "/certificates/ict-club.png",
  },
  {
    title: "Data Analytics & Visualization Using Python",
    issuer: "INFNOVA Technologies",
    year: "July 2026",
    color: "#f97316",
    glow: "rgba(249,115,22,0.35)",
    file: "/certificates/infnova-data-analytics.png",
  },
];

const placeholders = [
  { label: "Add Certificate", color: "#a855f7", glow: "rgba(168,85,247,0.2)" },
  { label: "Add Certificate", color: "#64748b", glow: "rgba(100,116,139,0.15)" },
];

function CertCard({ cert }: { cert: Certificate }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="rounded-3xl overflow-hidden border flex flex-col transition-all duration-300"
      style={{ borderColor: `${cert.color}35`, background: `${cert.color}07` }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 50px ${cert.glow}`;
        (e.currentTarget as HTMLElement).style.borderColor = `${cert.color}60`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.borderColor = `${cert.color}35`;
      }}
    >
      {/* Certificate image area */}
      <div
        className="relative aspect-[4/3] overflow-hidden flex items-center justify-center"
        style={{ background: `${cert.color}0d` }}
      >
        {!failed ? (
          <>
            <img
              src={cert.file}
              alt={cert.title}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              style={{ display: loaded ? "block" : "none" }}
            />
            {!loaded && <Placeholder color={cert.color} />}
          </>
        ) : (
          <Placeholder color={cert.color} />
        )}
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <Award size={16} style={{ color: cert.color }} />
          <h3 className="font-extrabold text-sm leading-snug">{cert.title}</h3>
        </div>
        <p className="text-xs text-muted-foreground">{cert.issuer}</p>
        <span
          className="self-start mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full"
          style={{ background: `${cert.color}20`, color: cert.color }}
        >
          {cert.year}
        </span>
      </div>
    </motion.div>
  );
}

function Placeholder({ color }: { color: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
      <div
        className="w-16 h-16 rounded-2xl border-2 border-dashed flex items-center justify-center"
        style={{ borderColor: `${color}50` }}
      >
        <Award size={28} style={{ color: `${color}80` }} />
      </div>
      <p className="text-xs font-semibold text-center" style={{ color: `${color}80` }}>
        Certificate image<br />coming soon
      </p>
    </div>
  );
}

export function Certificates() {
  return (
    <Section id="certificates" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-[500px] h-[400px] rounded-full blur-[150px] opacity-15"
          style={{ background: "radial-gradient(circle, #fbbf24, #f97316)" }} />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-mono font-semibold mb-2" style={{ color: "#fbbf24" }}>06. certifications</p>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            My
            <span className="text-transparent bg-clip-text ml-3" style={{ backgroundImage: "linear-gradient(135deg, #fbbf24, #f97316, #ec4899)" }}>
              certificates
            </span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl">
            Certified achievements across technology, design, and leadership. Certificate images will be displayed as soon as they are uploaded.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group"
            >
              <CertCard cert={cert} />
            </motion.div>
          ))}

          {/* Placeholder slots */}
          {placeholders.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (certificates.length + i) * 0.07 }}
              className="rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-3 p-10 min-h-[260px] transition-all duration-300"
              style={{ borderColor: `${p.color}35`, background: `${p.color}05` }}
            >
              <div
                className="w-14 h-14 rounded-2xl border-2 border-dashed flex items-center justify-center"
                style={{ borderColor: `${p.color}50` }}
              >
                <Plus size={24} style={{ color: `${p.color}70` }} />
              </div>
              <p className="text-sm font-bold text-center" style={{ color: `${p.color}80` }}>
                {p.label}
              </p>
              <p className="text-xs text-muted-foreground text-center">
                Just let me know the name &amp; I'll add it here
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
