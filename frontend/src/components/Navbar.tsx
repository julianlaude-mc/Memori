import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "../data/landing";
import { Brand } from "./Brand";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <Brand />

        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="primary-links"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={22} /> : <Menu size={23} />}
        </button>

        <div className={`nav-panel ${isOpen ? "is-open" : ""}`} id="primary-links">
          {navItems.map((item, index) => (
            <a className={index === 0 ? "is-active" : ""} href={item.href} key={item.href} onClick={() => setIsOpen(false)}>
              <span>{item.label}</span>
            </a>
          ))}
          <a className="nav-mobile-cta" href="#demo" onClick={() => setIsOpen(false)}>
            Request a Demo
          </a>
        </div>

        <a className="nav-cta" href="#demo">
          Request a Demo
        </a>
      </nav>
    </header>
  );
}
