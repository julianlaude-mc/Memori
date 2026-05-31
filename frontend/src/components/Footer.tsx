import { ArrowRight } from "lucide-react";
import { footerLinks } from "../data/landing";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="footer footer-transition" id="contact">
      <div className="footer-grid reveal">
        <div className="footer-brand">
          <Brand />
          <p>Intelligent, unified systems for organizations that need continuity, clarity, and purpose.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          {footerLinks.map((link) => (
            <a href={`#${link.toLowerCase()}`} key={link}>
              {link}
            </a>
          ))}
        </nav>
        <div>
          <h2>Contact</h2>
          <a href="mailto:hello@memori.systems">hello@memori.systems</a>
          <span>Manila, Philippines</span>
        </div>
        <div className="footer-action">
          <h2>Get Started</h2>
          <a className="footer-demo" href="#demo">
            Request a Demo <ArrowRight size={16} />
          </a>
        </div>
      </div>
      <div className="footer-bottom reveal">
        <span>&copy; {new Date().getFullYear()} Memori. All rights reserved.</span>
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms of Use</a>
      </div>
    </footer>
  );
}
