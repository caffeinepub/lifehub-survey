import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-xs border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-teal">
            <span className="text-white font-serif text-sm font-bold">L</span>
          </div>
          <span className="font-serif text-xl text-foreground tracking-tight">
            LifeHub
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          <button
            type="button"
            data-ocid="nav.link.1"
            onClick={() => scrollToSection("features")}
            className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted"
          >
            Features
          </button>
          <button
            type="button"
            data-ocid="nav.link.2"
            onClick={() => scrollToSection("survey")}
            className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity shadow-teal"
          >
            Take Survey
          </button>
        </nav>
      </div>
    </header>
  );
}
