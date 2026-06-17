export function Footer() {
  return (
    <footer className="py-8 text-center border-t" style={{ borderColor: "rgba(168,85,247,0.15)" }}>
      <div className="container mx-auto px-6">
        <p className="font-mono text-sm text-muted-foreground">
          Designed & Built by{" "}
          <span className="font-bold text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #a855f7, #ec4899)" }}>
            Betelhem Pawlos Kefyalew
          </span>
        </p>
      </div>
    </footer>
  );
}
