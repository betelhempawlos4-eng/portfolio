import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function NavAvatar() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="w-9 h-9 rounded-full overflow-hidden border-2 flex-shrink-0"
      style={{ borderColor: "rgba(168,85,247,0.7)", boxShadow: "0 0 12px rgba(168,85,247,0.4)" }}>
      {failed ? (
        <div className="w-full h-full" style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)" }} />
      ) : (
        <img src="/photos/avatar.png" alt="BPK" onError={() => setFailed(true)} className="w-full h-full object-cover" />
      )}
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Clubs", href: "#achievements" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 border-b" : "bg-transparent py-6"
      }`}
      style={scrolled ? {
        background: "rgba(10,5,25,0.85)",
        backdropFilter: "blur(20px)",
        borderColor: "rgba(168,85,247,0.2)"
      } : {}}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-6xl flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2.5"
        >
          <NavAvatar />
          <span className="text-2xl font-extrabold tracking-tight text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899)" }}>
            BPK<span className="text-foreground">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors relative group"
            >
              {link.name}
              <span
                className="absolute -bottom-1 left-0 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-full"
                style={{ background: "linear-gradient(90deg, #a855f7, #ec4899)" }}
              />
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-bold rounded-full text-white transition-all hover:scale-105 hover:shadow-lg"
            style={{
              background: "linear-gradient(135deg, #a855f7, #ec4899)",
              boxShadow: "0 0 20px rgba(168,85,247,0.3)"
            }}
          >
            Connect
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          data-testid="button-menu-toggle"
        >
          <span className={`w-6 h-0.5 bg-foreground transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-foreground transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 py-4 flex flex-col gap-4 border-t"
          style={{ background: "rgba(10,5,25,0.95)", borderColor: "rgba(168,85,247,0.2)" }}
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-muted-foreground hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
